import assert from 'node:assert/strict';
import { spawnSync, spawn } from 'node:child_process';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkPage } from '../../skills/seo-live-checks/scripts/check-page.mjs';
import { crawlerAccess, isAllowed, parseRobots, rulesFor } from '../../skills/seo-live-checks/scripts/lib/robots.mjs';
import { googleDirectives, hreflangProblem } from '../../skills/seo-live-checks/scripts/lib/rules.mjs';
import { parseTarget } from '../../skills/seo-live-checks/scripts/lib/http.mjs';
import { ROUTES, startFixture } from './fixture-site.mjs';

let site;
before(async () => { site = await startFixture(); });
after(() => site.close());
const ids = async (path) => (await checkPage(site.base + path)).data.findings.map((f) => f.id).sort();

test('a clean page gives only the expected GPTBot note', async () => assert.deepEqual(await ids('/clean'), ['ai-control']));

for (const [path, expected] of Object.entries({
  '/noindex': ['noindex', 'sitemap-noindex'],
  '/header-noindex': ['noindex'],
  '/other-bot-header': [],
  '/nosnippet': ['nosnippet'],
  '/partly-hidden': [],
  '/blocked': ['googlebot-blocked', 'noindex', 'noindex-unseen', ...Array(4).fill('search-crawler-blocked'), ...Array(3).fill('ai-control')],
  '/broken-head': ['canonical-conflict', 'jsonld-invalid', 'title-missing'],
  '/two-titles': ['title-multiple'],
  '/svg-title': [],
  '/faq': ['retired-type'],
  '/js-content': ['empty-html'],
  '/bad-hreflang': ['hreflang-code', 'hreflang-relative', 'hreflang-self'],
  '/en': [],
  '/big': ['too-large'],
  '/moved': ['redirect-chain', 'temporary-redirect'],
  '/challenge': ['tool-blocked'],
  '/gone': ['status'],
  '/file.pdf': [],
})) test(`${path} reports exactly its planted faults`, async () => assert.deepEqual(await ids(path), [...expected, 'ai-control'].sort()));

test('a redirect loop is a blocker', async () => assert.deepEqual(await ids('/loop'), ['redirect-error']));

test('a slow sitemap is reported as not checked, never as broken', async () => {
  const slow = await startFixture({ ...ROUTES, '/sitemap.xml': () => ({ delay: 60000, type: 'application/xml', body: '' }) });
  try {
    const started = Date.now();
    const { data } = await checkPage(`${slow.base}/clean`, { sitemapBudgetMs: 1500 });
    assert.ok(Date.now() - started < 5000);
    assert.ok(!data.findings.some((f) => f.id.startsWith('sitemap')));
    assert.ok(data.skipped.some((s) => s.what === 'Part of the sitemap'));
  } finally { await slow.close(); }
});

test('only GET requests are sent', () => assert.deepEqual([...new Set(site.hits.map((h) => h.method))], ['GET']));

test('robots.txt precedence follows Google\'s documented examples', () => {
  // https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec, "Order of precedence for rules"
  for (const [allow, disallow, path, want] of [
    ['/p', '/', '/page', true], ['/folder', '/folder', '/folder/page', true], ['/page', '/*.htm', '/page.htm', false],
    ['/page', '/*.ph', '/page.php5', true], ['/$', '/', '/', true], ['/$', '/', '/page.htm', false],
  ]) {
    const { rules } = rulesFor(parseRobots(`User-agent: *\nAllow: ${allow}\nDisallow: ${disallow}`), 'Googlebot');
    assert.equal(isAllowed(rules, `https://example.com${path}`).allowed, want, `${allow} vs ${disallow} on ${path}`);
  }
});

test('robots.txt groups: named groups replace *, repeats merge, Applebot falls back to Googlebot', () => {
  const r = parseRobots('User-agent: Googlebot\nDisallow: /a\n\nUser-agent: *\nDisallow: /\n\nuser-agent: googlebot\ndisallow: /b # note');
  const on = (path) => Object.fromEntries(crawlerAccess(r, `https://e.com${path}`).map((c) => [c.token, c.allowed]));
  assert.equal(on('/c').Googlebot, true);
  assert.equal(on('/a').Googlebot, false);
  assert.equal(on('/b').Googlebot, false);
  assert.equal(on('/c').Applebot, true);
  assert.equal(on('/c').Bingbot, false);
});

test('X-Robots-Tag rules for other bots are ignored', () => {
  assert.equal(googleDirectives(['otherbot: noindex, nofollow'], []).noindex, null);
  assert.equal(googleDirectives(['noindex, otherbot: nofollow'], []).noindex, 'X-Robots-Tag');
  assert.equal(googleDirectives(['unavailable_after: 25 Jun 2030 15:00:00 PST'], []).noindex, null);
});

test('hreflang codes', () => {
  for (const ok of ['en', 'en-GB', 'x-default', 'zh-Hant-TW', 'uk']) assert.equal(hreflangProblem(ok), null, ok);
  for (const bad of ['en-UK', 'english', 'gb-xx-yy', 'xx']) assert.ok(hreflangProblem(bad), bad);
});

test('only http and https targets are accepted', () => {
  assert.equal(parseTarget('example.com/a#b'), 'https://example.com/a');
  assert.equal(parseTarget('https://example.com/a#/b', { keepHash: true }), 'https://example.com/a#/b');
  assert.equal(parseTarget('localhost:3000'), 'https://localhost:3000/');
  for (const bad of ['file:///etc/passwd', 'javascript:alert(1)', 'https://u:p@example.com']) assert.throws(() => parseTarget(bad));
});

const cli = fileURLToPath(new URL('../../skills/seo-live-checks/scripts/check-page.mjs', import.meta.url));
test('exit codes: 0 clean, 1 blocker, 2 could not run', async () => {
  const run = (...a) => new Promise((ok) => spawn(process.execPath, [cli, ...a], { stdio: 'ignore' }).on('exit', ok));
  assert.equal(await run(`${site.base}/clean`), 0);
  assert.equal(await run(`${site.base}/noindex`), 1);
  assert.equal(await run('http://127.0.0.1:1/'), 2);
  assert.equal(await run(`${site.base}/clean`, '--typo'), 2);
  assert.equal(spawnSync(process.execPath, [cli]).status, 2);
});
test('a robots.txt line of blanks is read at once', () => {
  const started = performance.now();
  const r = parseRobots(`User-agent: *\n${' '.repeat(400000)}x\n  Disallow :  /a b  # note\n: no name\nSitemap: https://e.com/s.xml`);
  assert.ok(performance.now() - started < 1000);
  assert.deepEqual(r.groups[0].rules, [{ allow: false, path: '/a b' }]);
  assert.deepEqual(r.sitemaps, ['https://e.com/s.xml']);
});
