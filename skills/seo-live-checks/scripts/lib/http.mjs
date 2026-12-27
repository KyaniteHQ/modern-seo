import http from 'node:http';
import https from 'node:https';
import { pipeline } from 'node:stream';
import { createBrotliDecompress, createGunzip, createInflate } from 'node:zlib';

// A generic, honest name. These checks never pretend to be Googlebot: a firewall that verifies
// crawlers would answer differently, and the result would say nothing about the real Googlebot.
export const USER_AGENT = 'Mozilla/5.0 (compatible; seo-site-check/1.0)';
export const AGENT_TOKEN = 'seo-site-check';
const MAX_DOWNLOAD = 20 * 1024 * 1024;
const REDIRECTS = [301, 302, 303, 307, 308];

/** `keepHash` is for browser checks: servers never see the part after #, but an app may use it to choose the page. */
export function parseTarget(input, { keepHash = false } = {}) {
  let u;
  try { u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(input ?? '') && !/^localhost:|^[\w.-]+:\d+/i.test(input) ? input : `https://${input}`); } catch { throw new Error(`Not a URL: ${input}`); }
  if (!/^https?:$/.test(u.protocol)) throw new Error(`Only http and https URLs are supported, not ${u.protocol}`);
  if (u.username || u.password) throw new Error('Put no user name or password in the URL.');
  if (!keepHash) u.hash = '';
  return u.href;
}

/** Response headers with every line kept apart: joining two X-Robots-Tag lines changes what they mean. */
class HeaderLines {
  constructor(raw) {
    this.lines = [];
    for (let i = 0; i < raw.length; i += 2) this.lines.push([raw[i].toLowerCase(), raw[i + 1]]);
  }
  all(name) { return this.lines.filter(([k]) => k === name).map(([, v]) => v); }
  get(name) { const found = this.all(name); return found.length ? found.join(', ') : null; }
  get bytes() { return this.lines.reduce((n, [k, v]) => n + k.length + v.length + 4, 0); }
}

const timeout = () => Object.assign(new Error('timed out'), { name: 'TimeoutError' });
const DECODERS = { gzip: createGunzip, 'x-gzip': createGunzip, deflate: createInflate, br: createBrotliDecompress };

/** One GET request, no redirects followed, no cookies. The body is decompressed and cut at MAX_DOWNLOAD. */
function request(url, timeoutMs) {
  return new Promise((ok, fail) => {
    const headers = { 'user-agent': USER_AGENT, accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', 'accept-encoding': 'gzip, deflate, br' };
    const req = (url.startsWith('https:') ? https : http).get(url, { headers, agent: false, maxHeaderSize: 256 * 1024 });
    const timer = setTimeout(() => { fail(timeout()); req.destroy(); }, timeoutMs);
    const done = (settle, value) => { clearTimeout(timer); settle(value); };
    req.on('error', (e) => done(fail, e));
    req.on('response', (res) => {
      const lines = new HeaderLines(res.rawHeaders);
      const answer = (buffer) => { done(ok, { status: res.statusCode, headers: lines, buffer }); req.destroy(); };
      if (REDIRECTS.includes(res.statusCode) && lines.get('location') !== null) { answer(Buffer.alloc(0)); return; }
      const chunks = [];
      let size = 0;
      let finished = false;
      const collect = (chunk) => {
        if (finished) return;
        size += chunk.length;
        chunks.push(chunk);
        if (size > MAX_DOWNLOAD) { finished = true; answer(Buffer.concat(chunks)); }
      };
      const end = (e) => { if (finished) return; finished = true; if (e) done(fail, e); else answer(Buffer.concat(chunks)); };
      const decode = DECODERS[(lines.get('content-encoding') ?? '').trim().toLowerCase()];
      const body = decode ? pipeline(res, decode(), () => {}) : res;
      body.on('data', collect);
      body.on('end', () => end());
      body.on('error', end);
      res.on('error', end);
    });
  });
}

/** GET with every redirect recorded. `mayFollow` can refuse the next address, for a crawl that obeys robots.txt. */
export async function get(url, { maxHops = 10, timeoutMs = 20000, mayFollow = () => true } = {}) {
  const chain = [];
  let current = url;
  for (let hop = 0; hop <= maxHops; hop++) {
    const res = await request(current, timeoutMs);
    const location = res.headers.all('location')[0];
    const step = { url: current, status: res.status };
    chain.push(step);
    if (REDIRECTS.includes(res.status) && location) {
      let next;
      // Node reads header bytes as Latin-1; addresses that are not ASCII arrive as UTF-8.
      try { next = new URL(Buffer.from(location, 'latin1').toString('utf8'), current); } catch { next = null; }
      if (!next || !/^https?:$/.test(next.protocol)) return { error: `Redirect to an invalid address: ${location}`, chain, url: current, status: res.status };
      step.location = next.href;
      next.hash = '';
      if (chain.some((s) => s.url === next.href)) return { error: 'Redirect loop', chain, url: next.href, status: res.status };
      if (!(await mayFollow(next.href))) return { error: 'Redirects to an address that this crawl may not open', kept: true, chain, url: next.href, status: res.status };
      current = next.href;
      continue;
    }
    return { url: current, status: res.status, headers: res.headers, buffer: res.buffer, body: decodeBody(res.buffer, res.headers.get('content-type')), bytes: res.buffer.length, headerBytes: res.headers.bytes, chain };
  }
  return { error: `More than ${maxHops} redirects`, chain, url: current, status: null };
}

function decodeBody(buffer, contentType) {
  const mark = buffer.subarray(0, 3).toString('hex');
  const marked = mark === 'efbbbf' ? 'utf-8' : mark.startsWith('fffe') ? 'utf-16le' : mark.startsWith('feff') ? 'utf-16be' : null;
  if (marked) return new TextDecoder(marked).decode(buffer);
  const charset = /charset=["']?([\w-]+)/i.exec(contentType ?? '')?.[1] ?? /<meta[^>]+charset=["']?([\w-]+)/i.exec(buffer.subarray(0, 2048).toString('latin1'))?.[1] ?? 'utf-8';
  try { return new TextDecoder(charset).decode(buffer); } catch { return new TextDecoder().decode(buffer); }
}

/** A firewall or bot-check page: anything read from it says nothing about the real page. */
export function looksBlocked(res) {
  if (!res.headers) return null;
  if (res.headers.get('cf-mitigated')) return `the CDN answered with a bot check (cf-mitigated: ${res.headers.get('cf-mitigated')})`;
  if (/challenge|captcha/i.test(res.headers.get('x-amzn-waf-action') ?? '')) return 'the firewall answered with a bot check (x-amzn-waf-action)';
  if ([401, 403, 429].includes(res.status)) return `the server refused this tool (HTTP ${res.status})`;
  if (res.status === 503 && /captcha|challenge|verify you are human/i.test(res.body)) return 'the server answered with a bot check (HTTP 503)';
  return null;
}

export async function getRobots(origin) {
  const url = new URL('/robots.txt', origin).href;
  try {
    const res = await get(url, { maxHops: 5, timeoutMs: 15000 });
    if (res.error) return { url, status: res.status, state: 'missing', note: res.error, body: '' };
    if (res.headers.get('cf-mitigated') || res.headers.get('x-amzn-waf-action')) return { url, status: res.status, state: 'challenged', note: `robots.txt: ${looksBlocked(res) ?? 'a firewall answered instead of the site'}`, body: '' };
    if (res.status === 429 || res.status >= 500) return { url, status: res.status, state: 'server-error', body: '' };
    if (res.status >= 400) return { url, status: res.status, state: 'missing', body: '' };
    return { url, status: res.status, state: 'ok', body: res.body };
  } catch (e) {
    return { url, status: null, state: 'unreachable', note: reason(e), body: '' };
  }
}

/** HTML by its header, or by its content when the server names no type. */
export function isHtml(res) {
  const type = res.headers.get('content-type');
  return type ? /html/i.test(type) : /<(?:!doctype html|html|head|body|title)\b/i.test(res.body.slice(0, 5000));
}

export const reason = (e) => (e?.name === 'TimeoutError' ? 'timed out' : e?.cause?.code ?? e?.cause?.message ?? e?.message ?? String(e));
