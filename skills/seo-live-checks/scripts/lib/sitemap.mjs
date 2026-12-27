// Reads sitemaps in the formats that Google reads: XML, RSS 2.0, Atom 1.0 and text.
// https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
import { gunzipSync } from 'node:zlib';
import { get, isHtml, looksBlocked, reason } from './http.mjs';

const MAX_UNPACKED = 60 * 1024 * 1024;
const VALUE = '(\\s*(?:<!\\[CDATA\\[)?[^<]*)';
// A name with or without a prefix, but not the image and video addresses inside an entry.
const LOC = new RegExp(`<(?!image:|video:)(?:[\\w-]+:)?loc>${VALUE}</`, 'gi');
const LINK = new RegExp(`<link>${VALUE}</link>`, 'gi');
const plain = (list) => list.map((s) => s.replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, '').trim().replace(/&amp;/g, '&')).filter(Boolean);
const found = (text, pattern) => plain([...text.matchAll(pattern)].map((m) => m[1]));
const has = (body, name) => new RegExp(`<(?:[\\w-]+:)?${name}[\\s>]`, 'i').test(body);

/** The addresses in a sitemap file, or null when it has none of the known formats. */
export function readSitemap(body) {
  if (has(body, 'sitemapindex')) return { isIndex: true, locs: found(body, LOC) };
  if (has(body, 'urlset')) return { isIndex: false, locs: found(body, LOC) };
  if (has(body, 'rss')) return { isIndex: false, locs: body.split(/<item[\s>]/i).slice(1).flatMap((item) => found(item, LINK).slice(0, 1)) };
  if (has(body, 'feed')) {
    const links = body.split(/<entry[\s>]/i).slice(1).map((entry) => (entry.match(/<link\b[^>]*>/gi) ?? []).find((l) => !/\brel=/i.test(l) || /\brel=["']alternate["']/i.test(l)));
    return { isIndex: false, locs: plain(links.map((l) => l?.match(/\bhref=["']([^"']+)["']/i)?.[1] ?? '')) };
  }
  const lines = body.replace(/^\uFEFF/, '').split(/[\r\n]+/).map((l) => l.trim()).filter(Boolean);
  return lines.length && lines.every((l) => /^https?:\/\/\S+$/i.test(l)) ? { isIndex: false, locs: lines } : null;
}

/**
 * Page addresses from sitemaps, following one level of index. Stops at `limit` addresses, `maxFiles`
 * requests, or `budgetMs`. `refusal` can give a reason not to open an address, and `pause` waits before
 * each request; waiting does not use up the budget. A file that is slow, refused to this tool, or in an
 * unknown format is "unread", not broken: it says nothing about what Google gets.
 */
export async function readSitemaps(urls, { limit = 5000, maxFiles = 51, budgetMs = 20000, refusal = async () => null, pause = async () => {} } = {}) {
  let deadline = Date.now() + budgetMs;
  let asked = 0;
  const pages = new Map();
  const files = [];
  const queue = urls.map((url) => ({ url, depth: 0 }));
  while (queue.length && asked < maxFiles && pages.size < limit && deadline - Date.now() > 1000) {
    const { url, depth } = queue.shift();
    const failed = (error, unread = false) => files.push({ url, error, unread });
    const why = await refusal(url);
    if (why) { failed(why, true); continue; }
    asked++;
    const paused = Date.now();
    await pause(url);
    deadline += Date.now() - paused;
    let res;
    try { res = await get(url, { timeoutMs: Math.max(1000, Math.min(10000, deadline - Date.now())), mayFollow: async (u) => !(await refusal(u)) }); } catch (e) { failed(reason(e), e?.name === 'TimeoutError'); continue; }
    if (res.kept) { failed(`redirects to ${res.url}: ${await refusal(res.url)}`, true); continue; }
    if (res.error) { failed(res.error); continue; }
    const refused = looksBlocked(res);
    if (refused) { failed(refused, true); continue; }
    if (res.status !== 200) { failed(`HTTP ${res.status}`); continue; }
    let body = res.body;
    if (res.buffer[0] === 0x1f && res.buffer[1] === 0x8b) {
      try { body = gunzipSync(res.buffer, { maxOutputLength: MAX_UNPACKED }).toString('utf8'); } catch { failed('a gzip file that cannot be unpacked'); continue; }
    }
    const read = readSitemap(body);
    if (!read) {
      if (!body.trim()) failed('the file is empty');
      else if (isHtml(res)) failed('an HTML page, not a sitemap');
      else failed('a format this tool does not know', true);
      continue;
    }
    files.push({ url, isIndex: read.isIndex, count: read.locs.length });
    if (!read.isIndex) read.locs.forEach((l) => pages.set(l, url));
    else if (depth === 0) queue.push(...read.locs.map((l) => ({ url: l, depth: 1 })));
  }
  return { pages, files, complete: queue.length === 0 && !files.some((f) => f.unread) };
}
