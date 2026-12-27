// More input as real sites send it: the faults that a second review of the scripts reproduced.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { readWalk } from '../../skills/seo-live-checks/scripts/agent-walk.mjs';
import { checkPage } from '../../skills/seo-live-checks/scripts/check-page.mjs';
import { checkRender } from '../../skills/seo-live-checks/scripts/check-render.mjs';
import { crawl } from '../../skills/seo-live-checks/scripts/crawl.mjs';
import { findBrowser, launch } from '../../skills/seo-live-checks/scripts/lib/browser.mjs';
import { sameUrl } from '../../skills/seo-live-checks/scripts/lib/rules.mjs';
import { readSitemap } from '../../skills/seo-live-checks/scripts/lib/sitemap.mjs';
import { startFixture } from './fixture-site.mjs';

const TEXT = '<h1>Road freight</h1><p>We run three trucks a week from Istanbul to Berlin. Transit takes five days, and customs papers are included in the price.</p>';
const page = (head = '', body = TEXT, extra = {}) => () => ({ type: 'text/html; charset=utf-8', body: `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width"><title>Road freight ${body.length}</title><meta name="description" content="d">${head}</head><body>${body}</body></html>`, ...extra });
const text = (body, extra) => () => ({ type: 'text/plain', body, ...extra });
const ids = (data) => data.findings.map((f) => f.id);
const skip = findBrowser() ? false : 'no Chromium-based browser on this machine';
let browser;
before(async () => { if (!skip) browser = await launch(); });
after(() => browser?.close());
async function on(routes, check) {
  const s = await startFixture({ '/robots.txt': text(''), ...routes });
  try { return await check(s); } finally { await s.close(); }
}
const crawlOn = (routes) => on(routes, async (s) => (await crawl(`${s.base}/`, { delayMs: 0 })).data);
const pageOn = (routes, path = '/') => on(routes, async (s) => (await checkPage(s.base + path, { skipSitemap: true })).data);
const renderOn = (routes) => on(routes, async (s) => (await checkRender(`${s.base}/`, browser)).data);

// robots-meta-tag: Google "will respect robots meta tags in the body section of an HTML document as well".
test('noindex in the body counts, in all three checks', { skip }, async () => {
  const routes = { '/': page('', `<meta name="robots" content="noindex">${TEXT}`) };
  assert.ok(ids(await pageOn(routes)).includes('noindex'));
  assert.ok(ids(await renderOn(routes)).includes('noindex'));
  assert.ok(ids(await crawlOn(routes)).includes('noindex-start'));
});
test('browser check: a bot check that only the browser gets is not judged', { skip }, async () => {
  let asked = 0;
  const challenge = () => (asked++ ? { status: 403, type: 'text/html', body: '<title>Just a moment</title><meta name="robots" content="noindex">' } : page()());
  const data = await renderOn({ '/': challenge });
  assert.ok(data.skipped.some((s) => s.what === 'Everything on the page'));
  assert.ok(!data.findings.some((f) => ['blocker', 'fix'].includes(f.level)));
});
test('crawl: a start page that does not work is a blocker', async () => {
  for (const status of [404, 500, 503]) assert.equal((await crawlOn({ '/': page('', TEXT, { status }) })).findings.find((f) => f.id === 'start-page')?.level, 'blocker', String(status));
});
test('addresses are compared without regard to the spelling of percent codes', async () => {
  assert.ok(sameUrl('https://e.com/%d0%bc%d0%b8%d1%80/?a=%c3%a9', 'https://e.com/мир/?a=é#x'));
  assert.ok(!sameUrl('https://e.com/a%2Fb', 'https://e.com/a/b'));
  const path = '/%D0%BC%D0%B8%D1%80/';
  const route = (base) => page(`<link rel="canonical" href="${base}${path.toLowerCase()}"><link rel="alternate" hreflang="ru" href="${base}${path.toLowerCase()}">`)();
  assert.deepEqual(ids(await pageOn({ [path]: route }, path)), []);
  const data = await crawlOn({ '/': page('', `${TEXT}<a href="/мир/">x</a>`), [path]: route, [path.toLowerCase()]: route, '/sitemap.xml': (base) => ({ type: 'application/xml', body: `<urlset><url><loc>${base}${path.toLowerCase()}</loc></url></urlset>` }) });
  assert.deepEqual(ids(data), []);
  assert.equal(data.facts['Pages open to indexing'], 2);
});
test('crawl: a sitemap index with many files is read, and what is left is named', async () => {
  const files = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`/s${i}.xml`, (base) => ({ type: 'application/xml', body: `<urlset><url><loc>${base}/p${i}</loc></url></urlset>` })]));
  const index = (n) => (base) => ({ type: 'application/xml', body: `<sitemapindex>${Array.from({ length: n }, (_, i) => `<sitemap><loc>${base}/s${i}.xml</loc></sitemap>`).join('')}</sitemapindex>` });
  assert.match((await crawlOn({ '/': page(), '/sitemap.xml': index(12), ...files(12) })).facts.Sitemap, /^12 addresses on this host$/);
  assert.ok((await crawlOn({ '/': page(), '/sitemap.xml': index(60), ...files(60) })).skipped.some((s) => s.what === 'Part of the sitemap'));
});
test('agent walk: an error page is "could not run", never a pass', () => {
  const walk = (more) => readWalk({ title: '404 Not Found', finalUrl: 'https://e.com/x', total: 0, measured: 0, controls: [], tabs: 0, webmcp: null, steps: [], ...more }, 'u', []);
  assert.throws(() => walk({ status: 404 }), /HTTP 404/);
  assert.throws(() => walk({ status: 0, finalUrl: 'chrome-error://chromewebdata/' }), /could not open/);
});
test('a robots.txt behind a bot check is "not checked", and the crawl stays away', async () => {
  const routes = { '/robots.txt': () => ({ status: 403, headers: { 'cf-mitigated': 'challenge' }, type: 'text/html', body: '' }), '/': page() };
  const data = await pageOn(routes);
  assert.ok(data.skipped.some((s) => s.what.startsWith('robots.txt rules')));
  assert.ok(!('Crawler access from robots.txt' in data.facts));
  await assert.rejects(crawlOn(routes), /robots\.txt could not be read/);
  assert.ok((await pageOn({ ...routes, '/robots.txt': () => ({ status: 403 }) })).skipped.some((s) => s.what === 'Whether Google gets robots.txt'));
});
test('browser check: text inside web components counts', { skip }, async () => {
  const data = await renderOn({ '/': page('', `<x-app><span slot="a">Slotted words here</span></x-app><script>customElements.define('x-app',class extends HTMLElement{connectedCallback(){this.attachShadow({mode:'open'}).innerHTML=${JSON.stringify(`${TEXT}<slot name="a"></slot><a href="/x">x</a>`)}}})</script>`) });
  assert.ok(!ids(data).includes('empty-page'));
  assert.equal(data.facts['Links with href after rendering'], 1);
});
test('browser check: a canonical that Google ignores is not called added by JavaScript', { skip }, async () => {
  assert.ok(!ids(await renderOn({ '/': page('<link rel="canonical" hreflang="en" href="/">') })).includes('js-canonical'));
});
test('crawl: HTTP 503 to this tool is not called a broken link', async () => {
  const data = await crawlOn({ '/': page('', `${TEXT}<a href="/a">a</a>`), '/a': () => ({ status: 503 }) });
  assert.ok(!ids(data).includes('broken-link'));
  assert.ok(data.skipped.some((s) => s.why.includes('HTTP 503')));
});
test('long response headers are read', async () => {
  const link = Array.from({ length: 400 }, (_, i) => `</assets/chunk-${i}-0123456789abcdef.js>; rel=preload; as=script`).join(', ');
  assert.ok(link.length > 20000);
  assert.deepEqual(ids(await pageOn({ '/': (base) => page(`<link rel="canonical" href="${base}/">`, TEXT, { headers: { link } })() })), []);
});
test('sitemap addresses with square brackets are kept', () => {
  assert.deepEqual(readSitemap('<urlset><url><loc>https://e.com/?f[color]=red</loc></url><url><loc><![CDATA[https://e.com/?f[a]=1&b=2]]></loc></url></urlset>').locs, ['https://e.com/?f[color]=red', 'https://e.com/?f[a]=1&b=2']);
});
test('Lighthouse: an installed version other than 13 is not used', { skip: skip || process.platform === 'win32' }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'old-lighthouse-'));
  try {
    for (const name of ['lighthouse', 'npm']) { writeFileSync(join(dir, name), `#!/bin/sh\n${name === 'npm' ? 'exit 1' : 'echo 11.4.0'}\n`); chmodSync(join(dir, name), 0o755); }
    const cli = fileURLToPath(new URL('../../skills/seo-live-checks/scripts/run-lighthouse.mjs', import.meta.url));
    const run = spawnSync(process.execPath, [cli, 'https://example.com'], { encoding: 'utf8', env: { ...process.env, PATH: [dir, dirname(process.execPath), '/usr/bin', '/bin'].join(delimiter) } });
    assert.equal(run.status, 2);
    assert.match(run.stderr, /not on this machine/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
test('names with a hyphen that commit to something', { skip: spawnSync('python3', ['--version']).status !== 0 && 'no Python' }, async () => {
  const file = fileURLToPath(new URL('../../skills/seo-live-checks/scripts/lib/agent-walk.py', import.meta.url));
  const code = "import re,sys\nsrc=open(sys.argv[1],encoding='utf8').read()\nstart=src.index('COMMITS =');exec(src[start:src.index('MAX_CONTROLS',start)])\nfor n in sys.argv[2:]: print(bool(COMMITS.search(n)))";
  const check = (...names) => new Promise((ok) => { const c = spawn('python3', ['-c', code, file, ...names]); let out = ''; c.stdout.on('data', (d) => { out += d; }); c.on('close', () => ok(out.trim().split('\n'))); });
  assert.deepEqual(new Set(await check('Sign-up', 'Sign out', 'Log-out', 'Check-out', 'Unsubscribe', 'Jetzt kaufen', 'Satın al', 'Supprimer', 'Close your account')), new Set(['True']));
  assert.deepEqual(new Set(await check('Show filters', 'Next', 'Menu', 'Search', 'Mehr anzeigen')), new Set(['False']));
});
test('a page on a test server lists itself in hreflang under its real address', async () => {
  const head = (lang) => `<link rel="canonical" href="https://shop.example/"><link rel="alternate" hreflang="${lang}" href="https://shop.example/${lang === 'en' ? '' : 'de/'}">`;
  assert.ok(!ids(await pageOn({ '/': page(head('en')) })).includes('hreflang-self'));
  assert.ok(ids(await pageOn({ '/': page(head('de')) })).includes('hreflang-self'));
});

// Found when the same reviewer looked at the fixes.
test('a sitemap address in CDATA on a line of its own is read', () => {
  assert.deepEqual(readSitemap('<urlset><url><loc>\n  <![CDATA[https://a.com/b]]>\n</loc></url></urlset>').locs, ['https://a.com/b']);
});
test('crawl: addresses are asked for as the site writes them', async () => {
  const seen = [];
  const lower = (path) => (base) => { seen.push(path); return path === path.toLowerCase() ? page('', TEXT)(base) : { status: 301, headers: { location: path.toLowerCase() } }; };
  const { data } = { data: await crawlOn({ '/': page('', `${TEXT}<a href="/%d0%bc">x</a>`), '/%d0%bc': lower('/%d0%bc'), '/%D0%BC': lower('/%D0%BC') }) };
  assert.deepEqual(seen, ['/%d0%bc']);
  assert.ok(!ids(data).includes('link-to-redirect'));
});
test('crawl: HTTP 503 is no fault of the sitemap either', async () => {
  const data = await crawlOn({ '/': page(), '/a': () => ({ status: 503 }), '/sitemap.xml': (base) => ({ type: 'application/xml', body: `<urlset><url><loc>${base}/a</loc></url></urlset>` }) });
  assert.ok(!ids(data).includes('sitemap-wrong'));
});
test('browser check: shadow DOM that the server sent is not "only after JavaScript"', { skip }, async () => {
  assert.ok(!ids(await renderOn({ '/': page('', `<x-a><template shadowrootmode="open">${TEXT}</template></x-a>`) })).includes('js-content'));
});
test('a translation whose canonical is another language still has to list itself', async () => {
  const data = await pageOn({ '/de': (base) => page(`<link rel="canonical" href="${base}/en"><link rel="alternate" hreflang="en" href="${base}/en">`)() }, '/de');
  assert.ok(ids(data).includes('hreflang-self'));
});
test('a tracking parameter does not make a page miss itself in hreflang', async () => {
  const data = await pageOn({ '/de': (base) => page(`<link rel="canonical" href="${base}/de"><link rel="alternate" hreflang="de" href="${base}/de">`)() }, '/de?utm_source=mail');
  assert.deepEqual(ids(data), ['canonical-elsewhere']);
});
