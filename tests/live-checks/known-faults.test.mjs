// The faults that reviews found in the first version of these scripts. The examples come from
// Google's docs where Google has one; the page is named above each test.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { checkPage } from '../../skills/seo-live-checks/scripts/check-page.mjs';
import { checkRender } from '../../skills/seo-live-checks/scripts/check-render.mjs';
import { crawl } from '../../skills/seo-live-checks/scripts/crawl.mjs';
import { readWalk } from '../../skills/seo-live-checks/scripts/agent-walk.mjs';
import { findBrowser, launch } from '../../skills/seo-live-checks/scripts/lib/browser.mjs';
import { isAllowed, parseRobots, rulesFor } from '../../skills/seo-live-checks/scripts/lib/robots.mjs';
import { hreflangProblem } from '../../skills/seo-live-checks/scripts/lib/rules.mjs';
import { startFixture } from './fixture-site.mjs';

const TEXT = '<h1>Road freight</h1><p>We run three trucks a week from Istanbul to Berlin. Transit takes five days, and customs papers are included in the price.</p>';
const html = (head, body = TEXT, headers = {}) => () => ({ type: 'text/html; charset=utf-8', headers, body: `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width"><title>Road freight</title><meta name="description" content="d">${head}</head><body>${body}</body></html>` });
const self = (path) => (base) => html(`<link rel="canonical" href="${base}${path}">`)();
const with_ = (path, headers) => (base) => ({ ...self(path)(base), headers });

// "Using the X-Robots-Tag HTTP header": rules without a user agent are valid for all crawlers.
const TWO_HEADERS = ['otherbot: noindex, nofollow', 'noindex'];
const ROUTES = {
  '/two-headers': with_('/two-headers', { 'x-robots-tag': TWO_HEADERS }),
  // Google's own pair: neither line keeps the page out of Google.
  '/google-pair': with_('/google-pair', { 'x-robots-tag': ['googlebot: nofollow', 'otherbot: noindex, nofollow'] }),
  '/other-then-snippet': with_('/other-then-snippet', { 'x-robots-tag': ['otherbot: noarchive', 'nosnippet'] }),
  // "Combining multiple X-Robots-Tag headers": this date has passed.
  '/expired': with_('/expired', { 'x-robots-tag': ['noimageindex', 'unavailable_after: 25 Jun 2010 15:00:00 PST'] }),
  '/header-noindex': with_('/header-noindex', { 'x-robots-tag': 'noindex' }),
  '/canonical-in-body': (base) => html('', `<link rel="canonical" href="${base}/canonical-in-body">${TEXT}`)(),
  // "Use valid HTML to specify page metadata": an img ends the head.
  '/broken-head': (base) => html(`<img src="/pixel.gif" alt=""><link rel="canonical" href="${base}/broken-head"><link rel="alternate" hreflang="en" href="${base}/broken-head">`)(),
  '/bad-link-header': with_('/bad-link-header', { link: '<http://[bad>; rel="canonical"' }),
  '/header-canonical': () => html('', TEXT, { link: '</style.css>; rel=preload, <http://127.0.0.1:1/other>; rel="canonical"' })(),
  '/gone-page': () => ({ ...html('')(), status: 404 }),
};
let site; let browser;
const skip = findBrowser() ? false : 'no Chromium-based browser on this machine';
before(async () => { site = await startFixture({ '/robots.txt': () => ({ type: 'text/plain', body: 'User-agent: *\nDisallow: /secret\n' }), ...ROUTES, '/secret': self('/secret') }); if (!skip) browser = await launch(); });
after(async () => { await browser?.close(); await site.close(); });
const page = async (path) => (await checkPage(site.base + path, { skipSitemap: true })).data;
const ids = (data) => data.findings.map((f) => f.id);
const rendered = async (path) => { const r = await checkRender(site.base + path, browser); return { ids: ids(r.data), exit: r.exitCode }; };

test('page check: a general noindex after a header for another bot is found', async () => {
  assert.ok(ids(await page('/two-headers')).includes('noindex'));
  assert.ok(ids(await page('/other-then-snippet')).includes('nosnippet'));
  assert.deepEqual(ids(await page('/google-pair')), []);
});
test('page check: an unavailable_after date in the past keeps the page out', async () => assert.ok(ids(await page('/expired')).includes('noindex')));
test('page check: canonical and hreflang outside <head> do not count', async () => {
  const body = await page('/canonical-in-body');
  assert.ok(ids(body).includes('outside-head'));
  assert.equal(body.facts.Canonical, '(none)');
  assert.ok(ids(await page('/broken-head')).includes('outside-head'));
});
test('page check: a malformed Link header is a finding, not a crash', async () => assert.ok(ids(await page('/bad-link-header')).includes('canonical-invalid')));
test('browser check: noindex in a header is a blocker', { skip }, async () => {
  for (const path of ['/header-noindex', '/two-headers', '/expired']) { const r = await rendered(path); assert.ok(r.ids.includes('noindex'), path); assert.equal(r.exit, 1); }
});
test('browser check: an error status and a robots.txt block are blockers', { skip }, async () => {
  assert.equal((await rendered('/gone-page')).exit, 1);
  assert.equal((await rendered('/secret')).exit, 1);
});
test('crawl: header noindex, header canonicals, and canonical conflicts', async () => {
  const links = ['/a', '/b', '/c'].map((p) => `<a href="${p}">x</a>`).join('');
  const s = await startFixture({
    '/robots.txt': () => ({ type: 'text/plain', body: '' }),
    '/': html('', TEXT + links),
    '/a': html('', `${TEXT}a`, { 'x-robots-tag': TWO_HEADERS }),
    '/b': (base) => html('', `${TEXT}b`, { link: `<${base}/gone>; rel="canonical"` })(),
    '/c': (base) => html(`<link rel="canonical" href="${base}/c"><link rel="canonical" href="${base}/a">`, `${TEXT}c`)(),
    '/gone': () => ({ status: 404, type: 'text/html', body: 'x' }),
    '/sitemap.xml': (base) => ({ type: 'application/xml', body: `<urlset>${['/gone'].map((p) => `<url><loc>${base}${p}</loc></url>`).join('')}</urlset>` }),
  });
  try {
    const found = ids((await crawl(`${s.base}/`, { delayMs: 0 })).data);
    for (const id of ['noindex-linked', 'canonical-target', 'canonical-conflict']) assert.ok(found.includes(id), id);
  } finally { await s.close(); }
});

// "The hreflang attribute": "other codes that aren't listed in those standards, such as es-419, aren't supported".
test('hreflang: only ISO 639-1 languages and ISO 3166-1 regions', () => {
  for (const bad of ['es-419', 'en-EU', 'en-UK', 'uk-', 'be-', 'iw', 'eng']) assert.ok(hreflangProblem(bad), bad);
  for (const ok of ['en-US', 'en-us', 'zh-Hant', 'x-default', 'de-CH']) assert.equal(hreflangProblem(ok), null, ok);
});

// "How Google interprets the robots.txt specification"
const allowed = (robots, path, token = 'Googlebot') => isAllowed(rulesFor(parseRobots(robots), token).rules, `https://example.com${path}`).allowed;
test('robots.txt: a line that Google ignores does not split a group', () => {
  // "Grouping of rules", with Google's sitemap line, and with the crawl-delay line that hid the fault.
  for (const line of ['sitemap: https://example.com/sitemap.xml', 'crawl-delay: 10', 'host: example.com']) {
    assert.equal(allowed(`user-agent: Googlebot\n${line}\n\nuser-agent: b\ndisallow: /`, '/'), false, line);
  }
});
test('robots.txt: raw and percent-encoded paths are the same rule, so allow wins the tie', () => {
  for (const [a, b] of [['/foo/bar/ツ', '/foo/bar/%E3%83%84'], ['/foo/bar/%E3%83%84', '/foo/bar/ツ']]) assert.equal(allowed(`user-agent: *\nallow: ${a}\ndisallow: ${b}`, '/foo/bar/ツ'), true);
});
test('robots.txt: the trailing wildcard is ignored, also when lengths are compared', () => {
  assert.equal(allowed('user-agent: *\nallow: /fish\ndisallow: /fish*', '/fish'), true);
  assert.equal(allowed('user-agent: *\nallow: /\ndisallow: /*', '/x'), true);
});
test('robots.txt: Google\'s table of example path matches', () => {
  const table = {
    '/': [['/', '/a/b'], []], '/*': [['/', '/a/b'], []], '/$': [['/'], ['/a']],
    '/fish': [['/fish', '/fish.html', '/fish/salmon.html', '/fishheads', '/fishheads/yummy.html', '/fish.php?id=anything'], ['/Fish.asp', '/catfish', '/?id=fish', '/desert/fish']],
    '/fish*': [['/fish', '/fish.html', '/fish/salmon.html', '/fishheads', '/fishheads/yummy.html', '/fish.php?id=anything'], ['/Fish.asp', '/catfish', '/?id=fish', '/desert/fish']],
    '/fish/': [['/fish/', '/fish/?id=anything', '/fish/salmon.htm'], ['/fish', '/fish.html', '/animals/fish/', '/Fish/Salmon.asp']],
    '/*.php': [['/index.php', '/filename.php', '/folder/filename.php', '/folder/filename.php?parameters', '/folder/any.php.file.html', '/filename.php/'], ['/', '/windows.PHP']],
    '/*.php$': [['/filename.php', '/folder/filename.php'], ['/filename.php?parameters', '/filename.php/', '/filename.php5', '/windows.PHP']],
    '/fish*.php': [['/fish.php', '/fishheads/catfish.php?parameters'], ['/Fish.PHP']],
  };
  for (const [rule, [yes, no]] of Object.entries(table)) {
    for (const p of yes) assert.equal(allowed(`user-agent: *\ndisallow: ${rule}`, p), false, `${rule} should match ${p}`);
    for (const p of no) assert.equal(allowed(`user-agent: *\ndisallow: ${rule}`, p), true, `${rule} should not match ${p}`);
  }
});

test('agent walk: the newer WebMCP API is reported as not checked, never as absent', () => {
  const walk = (webmcp) => readWalk({ title: 't', finalUrl: 'https://e.com/', total: 0, measured: 0, controls: [], tabs: 0, webmcp, steps: [] }, 'u', []).data;
  const r = walk({ supported: false, newer: true, forms: [], tools: [] });
  assert.match(r.skipped.find((s) => s.what.includes('WebMCP')).why, /toolManager/);
});
