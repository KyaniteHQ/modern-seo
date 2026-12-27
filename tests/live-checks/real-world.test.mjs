// Input as real sites send it. Each test is a fault that a review of the scripts reproduced.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { readWalk } from '../../skills/seo-live-checks/scripts/agent-walk.mjs';
import { checkPage } from '../../skills/seo-live-checks/scripts/check-page.mjs';
import { checkRender } from '../../skills/seo-live-checks/scripts/check-render.mjs';
import { crawl } from '../../skills/seo-live-checks/scripts/crawl.mjs';
import { findBrowser, launch } from '../../skills/seo-live-checks/scripts/lib/browser.mjs';
import { extractFacts, parseHtml, parseRefresh, words } from '../../skills/seo-live-checks/scripts/lib/html.mjs';
import { readSitemap } from '../../skills/seo-live-checks/scripts/lib/sitemap.mjs';
import { readResult } from '../../skills/seo-live-checks/scripts/run-lighthouse.mjs';
import { startFixture } from './fixture-site.mjs';

const TEXT = '<h1>Road freight</h1><p>We run three trucks a week from Istanbul to Berlin. Transit takes five days, and customs papers are included in the price.</p>';
const page = (head, body = TEXT, extra = {}) => () => ({ type: 'text/html; charset=utf-8', body: `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width"><title>Road freight ${body.length}</title><meta name="description" content="d">${head}</head><body>${body}</body></html>`, ...extra });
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
const crawlOn = (routes, options) => on(routes, async (s) => ({ data: (await crawl(`${s.base}/`, { delayMs: 0, ...options })).data, hits: s.hits }));
const pageOn = (routes, path = '/', options = {}) => on(routes, async (s) => (await checkPage(s.base + path, { skipSitemap: true, ...options })).data);

test('crawl: a site that blocks Googlebot does not pass', async () => {
  const { data } = await crawlOn({ '/robots.txt': text('User-agent: Googlebot\nDisallow: /'), '/': page('', `${TEXT}<a href="/a">a</a>`), '/a': page('') });
  assert.equal(data.findings.find((f) => f.id === 'googlebot-blocked').level, 'blocker');
  assert.equal(data.facts['Pages open to indexing'], 0);
});
test('crawl: noindex on the start page, canonicals to another host and to a dead page', async () => {
  const start = await crawlOn({ '/': page('<meta name="robots" content="noindex">') });
  assert.equal(start.data.findings.find((f) => f.id === 'noindex-start').level, 'blocker');
  assert.ok(ids((await crawlOn({ '/': page('<link rel="canonical" href="https://staging.example/">') })).data).includes('canonical-other-host'));
  assert.ok(ids((await crawlOn({ '/': page('<link rel="canonical" href="/nowhere">') })).data).includes('canonical-target'));
});
test('crawl: a page behind a redirect is checked too', async () => {
  const to = (location) => () => ({ status: 301, headers: { location } });
  const { data } = await crawlOn({ '/': page('', `${TEXT}<a href="/a">a</a><a href="/b">b</a>`), '/a': to('/a/'), '/a/': page('<meta name="robots" content="noindex">'), '/b': to('/b/'), '/b/': page('<link rel="canonical" href="/b/"><link rel="canonical" href="/">') });
  for (const id of ['noindex-linked', 'canonical-conflict', 'link-to-redirect']) assert.ok(ids(data).includes(id), id);
});
test('crawl: robots.txt is read before a redirect is followed, on every host', async () => {
  const inside = await on({ '/robots.txt': text('User-agent: *\nDisallow: /private/'), '/': () => ({ status: 302, headers: { location: '/private/x' } }), '/private/x': page('') }, async (s) => { await assert.rejects(crawl(`${s.base}/`, { delayMs: 0 }), /robots\.txt/); return s.hits.map((h) => h.path); });
  assert.ok(!inside.includes('/private/x'));
  const other = await startFixture({ '/robots.txt': text('User-agent: *\nDisallow: /'), '/': page('') });
  try {
    await on({ '/': page('', `${TEXT}<a href="/out">x</a>`), '/out': () => ({ status: 302, headers: { location: `${other.base}/` } }) }, async (s) => { const { data } = await crawl(`${s.base}/`, { delayMs: 0 }); assert.ok(data.skipped.some((x) => x.what.includes('another host'))); });
    assert.ok(!other.hits.some((h) => h.path === '/'));
  } finally { await other.close(); }
});
test('crawl: links that change something, more spellings', async () => {
  const bad = ['/cart/add/5', '/logoff', '/account/cancel-subscription', '/cart/empty', '/shop?add-to-cart=7'];
  const { hits } = await crawlOn({ '/': page('', TEXT + bad.map((b) => `<a href="${b}">x</a>`).join('')) });
  assert.deepEqual(hits.filter((h) => !['/', '/robots.txt', '/sitemap.xml'].includes(h.path)), []);
});
test('crawl: a sitemap of another host is reported, and a page without a content type is read', async () => {
  const { data } = await crawlOn({ '/': page('', `${TEXT}<a href="/a">a</a>`), '/a': page('<meta name="robots" content="noindex">', TEXT, { type: undefined }), '/sitemap.xml': () => ({ type: 'application/xml', body: '<urlset><url><loc>https://www.example.com/</loc></url></urlset>' }) });
  assert.ok(ids(data).includes('sitemap-other-host'));
  assert.ok(ids(data).includes('noindex-linked'));
});
test('crawl: ?p=1 and ?p=2 are pages of their own, so shared titles are reported', async () => {
  const same = (body) => () => ({ type: 'text/html', body: `<title>Same</title>${body}` });
  const s = await startFixture({ '/robots.txt': text(''), '/': same('<a href="/x?p=1">1</a><a href="/y?p=2">2</a>'), '/x': same('one'), '/y': same('two') });
  try { assert.ok(ids((await crawl(`${s.base}/`, { delayMs: 0 })).data).includes('title-duplicate')); } finally { await s.close(); }
});

// https://developers.google.com/search/docs/crawling-indexing/301-redirects, Google's own three examples
test('refresh redirects are read as Google documents them', () => {
  const base = 'https://example.com/a';
  assert.deepEqual(parseRefresh('0; url=https://example.com/newlocation', base), { seconds: 0, url: 'https://example.com/newlocation' });
  assert.deepEqual(parseRefresh('0; url=https://www.example.com/newlocation', base), { seconds: 0, url: 'https://www.example.com/newlocation' });
  assert.deepEqual(parseRefresh('5; url=https://example.com/newlocation', base), { seconds: 5, url: 'https://example.com/newlocation' });
  assert.deepEqual(parseRefresh("0;URL='/b'", base), { seconds: 0, url: 'https://example.com/b' });
  for (const reload of ['30', '', undefined, '5;']) assert.equal(parseRefresh(reload, base), null);
});
test('page check: a refresh to another page is reported, and its target is not called checked', async () => {
  for (const route of [page('<meta http-equiv="refresh" content="0; url=/new">'), page('', TEXT, { headers: { refresh: '0; url=/new' } })]) {
    const data = await pageOn({ '/': route });
    assert.ok(ids(data).includes('refresh-redirect'));
    assert.ok(data.skipped.some((x) => x.what.includes('/new')));
  }
});
test('browser check: a redirect by JavaScript or refresh is reported', { skip }, async () => {
  for (const head of ['<script>location.replace("/new")</script>', '<meta http-equiv="refresh" content="0; url=/new">']) {
    const found = await on({ '/': page(head), '/new': page('<meta name="robots" content="noindex">') }, async (s) => (await checkRender(`${s.base}/`, browser)).data);
    assert.deepEqual(ids(found), ['client-redirect']);
  }
});

test('HTML: quotes inside unquoted values, unclosed tags, named entities', () => {
  const facts = extractFacts("<head><meta name=k content=Bob's><meta name=robots content=noindex><link rel=canonical href=/a&amp;b></head>", 'https://e.com/');
  assert.equal(facts.robotsMeta[0].content, 'noindex');
  assert.equal(facts.canonicals[0].url, 'https://e.com/a&b');
  assert.equal(parseHtml('<body>Gr&uuml;&szlig;e &Ouml;l &euro;5 &amp;amp;').text, 'Grüße Öl €5 &amp;');
  const started = Date.now();
  parseHtml('<a '.repeat(350000));
  parseHtml('<a href="'.repeat(100000));
  parseHtml('<!--'.repeat(250000));
  assert.ok(Date.now() - started < 3000);
});
test('HTML: canonicals that Google ignores do not cause a conflict', async () => {
  const media = '<link rel="canonical" href="/m" media="print">';
  assert.deepEqual(ids(await on({ '/': (base) => page(`<link rel="canonical" href="${base}/">${media}`)() }, async (s) => (await checkPage(`${s.base}/`, { skipSitemap: true })).data)), []);
  const facts = extractFacts(`<head>${['hreflang="en"', 'lang="en"', 'type="text/html"'].map((a) => `<link rel="canonical" href="/x" ${a}>`).join('')}</head>`, 'https://e.com/');
  assert.deepEqual(facts.canonicals, []);
});
test('text in Japanese, Chinese or Thai counts as text', () => {
  for (const sample of ['私たちは毎週イスタンブールからベルリンまで三台のトラックを走らせています', '我们每周有三辆卡车从伊斯坦布尔开往柏林运输时间为五天', 'เราเดินรถบรรทุกสามคันต่อสัปดาห์จากอิสตันบูลไปเบอร์ลิน']) assert.ok(words(sample).length >= 20, sample);
  assert.equal(words('three trucks a week').length, 4);
});
test('page check: UTF-16 with a byte order mark is read', async () => {
  const body = Buffer.from('\uFEFF<html><head><title>T</title><meta name="robots" content="noindex"></head><body>x</body></html>', 'utf16le');
  assert.ok(ids(await pageOn({ '/': () => ({ type: 'text/html', body }) })).includes('noindex'));
});

// https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap: XML, RSS, Atom and text
test('sitemaps in every format that Google reads', () => {
  const want = ['https://www.example.com/file1.html', 'https://www.example.com/file2.html'];
  for (const [kind, body] of Object.entries({
    text: `\uFEFF${want.join('\r\n')}\r\n`,
    xml: `<urlset>${want.map((u) => `<url><loc>${u}</loc><image:image><image:loc>https://cdn.example/i.jpg</image:loc></image:image></url>`).join('')}</urlset>`,
    prefixed: `<sm:urlset xmlns:sm="x">${want.map((u) => `<sm:url><sm:loc><![CDATA[${u}]]></sm:loc></sm:url>`).join('')}</sm:urlset>`,
    rss: `<rss version="2.0"><channel><link>https://www.example.com/</link>${want.map((u) => `<item><title>t</title><link>${u}</link></item>`).join('')}</channel></rss>`,
    atom: `<feed xmlns="http://www.w3.org/2005/Atom"><link href="https://www.example.com/"/>${want.map((u) => `<entry><link rel="edit" href="https://x/e"/><link href="${u}"/></entry>`).join('')}</feed>`,
  })) assert.deepEqual(readSitemap(body), { isIndex: false, locs: want }, kind);
  assert.deepEqual(readSitemap('<sitemapindex><sitemap><loc>https://e.com/a.xml</loc></sitemap></sitemapindex>'), { isIndex: true, locs: ['https://e.com/a.xml'] });
  assert.equal(readSitemap('{"a":1}'), null);
});
test('a sitemap that refuses this tool is "not checked", an HTML page instead of one is broken', async () => {
  const at = (sitemap) => on({ '/robots.txt': (base) => ({ type: 'text/plain', body: `Sitemap: ${base}/s.xml` }), '/': page(''), '/s.xml': sitemap }, async (s) => (await checkPage(`${s.base}/`)).data);
  const refused = await at(() => ({ status: 403, type: 'text/html', body: 'no' }));
  assert.ok(!ids(refused).includes('sitemap-broken'));
  assert.ok(refused.skipped.some((x) => x.what === 'Part of the sitemap'));
  assert.ok(ids(await at(page(''))).includes('sitemap-broken'));
});
test('page check: an unreadable robots.txt is not listed as checked, and a WAF challenge is not a page', async () => {
  const data = await pageOn({ '/robots.txt': () => ({ status: 503 }), '/': page('') });
  assert.ok(!data.ran.some((x) => x.startsWith('robots.txt rules')));
  assert.ok(data.skipped.some((x) => x.what.startsWith('robots.txt rules')));
  assert.deepEqual(ids(await pageOn({ '/': () => ({ status: 202, headers: { 'x-amzn-waf-action': 'challenge' }, type: 'text/html', body: '' }) })), ['tool-blocked']);
});

const cli = (name) => fileURLToPath(new URL(`../../skills/seo-live-checks/scripts/${name}`, import.meta.url));
test('text from a page cannot forge lines of the report', async () => {
  const { Report } = await import('../../skills/seo-live-checks/scripts/lib/report.mjs');
  const r = new Report('T', 'x'); r.fact('Title', 'a\n\nNOT CHECKED\n  nothing skipped'); r.add('check', 'i', 'm', { evidence: 'b\u2028RAN' });
  const lines = []; const log = console.log; console.log = (x) => lines.push(x);
  try { r.print(false); } finally { console.log = log; }
  assert.equal(lines.join('\n').split('\n').filter((l) => l.startsWith('NOT CHECKED')).length, 1);
});
test('Lighthouse: a failed run never shows an older saved report', { skip: skip || process.platform === 'win32' }, () => {
  const dir = mkdtempSync(join(tmpdir(), 'fake-lighthouse-'));
  try {
    writeFileSync(join(dir, 'lighthouse'), '#!/bin/sh\n[ "$1" = "--version" ] && { echo 13.9.1; exit 0; }\nexit 1\n'); chmodSync(join(dir, 'lighthouse'), 0o755);
    const saved = join(dir, 'old.json'); writeFileSync(saved, '{"old":true}');
    const run = spawnSync(process.execPath, [cli('run-lighthouse.mjs'), 'https://example.com', '--save', saved], { encoding: 'utf8', env: { ...process.env, PATH: [dir, dirname(process.execPath), process.env.PATH].join(delimiter) } });
    assert.equal(run.status, 2);
    assert.equal(readFileSync(saved, 'utf8'), '{"old":true}');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
test('Lighthouse: performance audits that failed are "not checked"', () => {
  const lcp = { title: 'Largest Contentful Paint', scoreDisplayMode: 'error', errorMessage: 'NO_LCP', score: null };
  const { data } = readResult({ lighthouseVersion: '13.9.1', configSettings: { formFactor: 'mobile' }, audits: { lcp }, categories: { performance: { title: 'Performance', score: null, auditRefs: [{ id: 'lcp' }] } } }, 'https://e.com');
  assert.ok(data.skipped.some((x) => x.what.includes('performance audit')));
  assert.ok(!data.ran.includes('Performance audits'));
});
test('agent walk: a dangerous tool without any hints is reported', () => {
  const tools = [{ name: 'delete_account', description: '', annotations: null }];
  const { data } = readWalk({ title: 't', finalUrl: 'https://e.com/', total: 0, measured: 0, controls: [], tabs: 0, webmcp: { supported: true, forms: [], tools }, steps: [] }, 'u', []);
  assert.ok(ids(data).includes('webmcp-consequential'));
});
