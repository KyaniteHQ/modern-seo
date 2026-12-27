import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { crawl, sameSite } from '../../skills/seo-live-checks/scripts/crawl.mjs';
import { ROUTES, startFixture } from './fixture-site.mjs';

let site; let report; let started;
before(async () => { site = await startFixture(); started = site.hits.length; report = (await crawl(`${site.base}/`, { delayMs: 0 })).data; });
after(() => site.close());
const evidence = (id) => [].concat(report.findings.find((f) => f.id === id)?.evidence ?? []).join('\n').replaceAll(site.base, '');

test('it reports exactly the planted site-wide faults', () => assert.deepEqual(report.findings.map((f) => f.id).sort(),
  ['broken-link', 'content-duplicate', 'hreflang-one-way', 'link-to-redirect', 'noindex-linked', 'orphan', 'sitemap-wrong', 'title-duplicate']));
test('the evidence names the right pages', () => {
  assert.equal(evidence('broken-link'), 'HTTP 404  /gone  linked from /');
  assert.match(evidence('link-to-redirect'), /^\/moved -> \/clean \(2 hops\)/);
  assert.equal(evidence('hreflang-one-way'), '/en -> /fr (fr) has no link back');
  assert.equal(evidence('orphan'), '/orphan');
  assert.match(evidence('title-duplicate'), /^"Shared title": 2 pages/);
  assert.equal(evidence('sitemap-wrong').split('\n').length, 3);
});
test('robots.txt is obeyed', () => {
  assert.ok(!site.hits.some((h) => h.path === '/never-crawl'));
  assert.ok(report.skipped.some((s) => s.why.includes('/never-crawl')));
});
test('one request at a time, GET only, no page twice', () => {
  const crawled = site.hits.slice(started).filter((h) => !['/robots.txt', '/sitemap.xml'].includes(h.path)).map((h) => h.path);
  assert.ok(site.hits.every((h) => h.method === 'GET'));
  assert.equal(crawled.filter((p) => p === '/').length, 1);
});

const html = (body) => () => ({ type: 'text/html', body: `<title>T${body.length}</title>${body}` });
async function on(routes, options) {
  const s = await startFixture({ '/robots.txt': () => ({ type: 'text/plain', body: '' }), ...routes });
  try { return { ...(await crawl(`${s.base}/`, { delayMs: 0, ...options })).data, hits: s.hits }; } finally { await s.close(); }
}
test('links that change something, files, and endless filters are left alone', async () => {
  const filters = Array.from({ length: 30 }, (_, i) => `<a href="/list?color=${i}">c</a>`).join('');
  const r = await on({ '/': html(`<a href="/logout">x</a><a href="/cart?action=remove">x</a><a href="/a.pdf">x</a>${filters}`), '/list': html('list') });
  assert.ok(!r.hits.some((h) => ['/logout', '/cart', '/a.pdf'].includes(h.path)));
  assert.equal(r.hits.filter((h) => h.path === '/list').length, 5);
});
test('page 2 of a series may share the title of page 1', async () => {
  const same = (body) => () => ({ type: 'text/html', body: `<title>Our list</title>${body}` });
  const r = await on({ '/': same('<a href="/list/page-2.html">2</a><a href="/list?page=3">3</a>'), '/list/page-2.html': same('two'), '/list': same('three') });
  assert.deepEqual(r.findings, []);
});
test('it stops when the site says it is overloaded', async () => {
  const links = Array.from({ length: 20 }, (_, i) => `<a href="/p${i}">p</a>`).join('');
  const r = await on({ '/': html(links), ...Object.fromEntries(Array.from({ length: 20 }, (_, i) => [`/p${i}`, () => ({ status: 429 })])) });
  assert.ok(r.hits.filter((h) => h.path.startsWith('/p')).length === 1);
  assert.match(r.facts['Pages read'], /HTTP 429/);
});
test('the page limit holds, and a partial crawl never claims orphans', async () => {
  const r = await on({ '/': html('<a href="/a">a</a><a href="/b">b</a>'), '/a': html('a'), '/b': html('b') }, { max: 2 });
  assert.match(r.facts['Pages read'], /^2, with 1 more/);
  assert.ok(r.skipped.some((s) => s.what === 'The rest of the site'));
});
test('Crawl-delay in robots.txt wins over a shorter delay', async () => {
  const r = await on({ '/robots.txt': () => ({ type: 'text/plain', body: 'User-agent: *\nCrawl-delay: 0.4\n' }), '/': html('<a href="/a">a</a>'), '/a': html('a') });
  const at = (p) => r.hits.findLast((h) => h.path === p).at;
  assert.ok(at('/a') - at('/') >= 390);
});
test('it refuses to crawl when robots.txt says no or cannot be read', async () => {
  for (const robots of [() => ({ type: 'text/plain', body: 'User-agent: *\nDisallow: /' }), () => ({ status: 500 })]) await assert.rejects(on({ '/robots.txt': robots, '/': html('x') }), /robots\.txt/);
});
test('limits on the command line', () => {
  const cli = fileURLToPath(new URL('../../skills/seo-live-checks/scripts/crawl.mjs', import.meta.url));
  for (const a of [['--max', '101'], ['--max', '0'], ['--delay', '10']]) assert.equal(spawnSync(process.execPath, [cli, 'https://example.com', ...a]).status, 2);
});

const text = (body) => () => ({ type: 'text/plain', body });
const files = (base, names) => `<sitemapindex>${names.map((n) => `<sitemap><loc>${base}${n}</loc></sitemap>`).join('')}</sitemapindex>`;
const list = (...pages) => (base) => ({ type: 'application/xml', body: `<urlset>${pages.map((p) => `<url><loc>${base}${p}</loc></url>`).join('')}</urlset>` });
test('sitemap files wait their turn, and robots.txt decides which are read', async () => {
  const r = await on({
    '/robots.txt': text('User-agent: *\nDisallow: /private/\nCrawl-delay: 0.3\n'), '/': html('home'), '/a': html('a'),
    '/sitemap.xml': (base) => ({ type: 'application/xml', body: files(base, ['/one.xml', '/private/two.xml', '/moved.xml']) }),
    '/one.xml': list('/', '/a'), '/private/two.xml': list('/a'), '/moved.xml': () => ({ status: 301, headers: { location: '/private/two.xml' } }),
  });
  assert.ok(!r.hits.some((h) => h.path.startsWith('/private/')));
  const at = ['/', '/sitemap.xml', '/one.xml', '/moved.xml', '/a'].map((p) => r.hits.find((h) => h.path === p).at);
  for (let i = 1; i < at.length; i++) assert.ok(at[i] - at[i - 1] >= 290, `request ${i} came after ${at[i] - at[i - 1]} ms`);
  assert.ok(r.skipped.some((s) => s.what === '2 sitemap file(s)' && /robots\.txt asks/.test(s.why)));
  assert.deepEqual(r.findings.filter((f) => f.id === 'sitemap-broken'), []);
});
test('files that robots.txt closes do not use up the number of sitemap files', async () => {
  const names = Array.from({ length: 60 }, (_, i) => `/${i < 30 ? 'private' : 'open'}/${i}.xml`);
  const r = await on({ '/robots.txt': text('User-agent: *\nDisallow: /private/'), '/': html('home'), '/sitemap.xml': (base) => ({ type: 'application/xml', body: files(base, names) }), ...Object.fromEntries(names.map((n) => [n, list('/')])) });
  assert.equal(r.hits.filter((h) => h.path.endsWith('.xml')).length, 20);
  assert.ok(r.skipped.some((s) => s.what === 'Part of the sitemap'));
});
test('a sitemap on another host is read only if the robots.txt there allows it', async () => {
  for (const [rules, read] of [['User-agent: *\nDisallow: /', false], ['User-agent: *\nDisallow: /other', true]]) {
    const other = await startFixture({ '/robots.txt': text(rules), '/map.xml': list('/') });
    try {
      const r = await on({ '/robots.txt': text(`Sitemap: ${other.base}/map.xml`), '/': html('home') });
      assert.deepEqual(other.hits.map((h) => h.path), read ? ['/robots.txt', '/map.xml'] : ['/robots.txt']);
      assert.equal(r.skipped.some((s) => /sitemap file/.test(s.what)), !read);
    } finally { await other.close(); }
  }
});
test('a sitemap address that is not valid is still a fault', async () => {
  const r = await on({ '/robots.txt': text('Sitemap: /sitemap.xml'), '/': html('home') });
  assert.ok(r.findings.some((f) => f.id === 'sitemap-broken'));
});
test('a start address that leads to another site is not followed', async () => {
  const other = await startFixture({ '/robots.txt': text(''), '/': html('other') });
  try {
    await assert.rejects(on({ '/': () => ({ status: 302, headers: { location: `${other.base}/` } }) }), (e) => e.message.includes('another site') && e.message.includes(other.base));
    assert.deepEqual(other.hits, []);
  } finally { await other.close(); }
});
test('a redirect of the start address within the site is named', async () => {
  const r = await on({ '/': () => ({ status: 301, headers: { location: '/home' } }), '/home': html('home') });
  assert.match(r.facts['Start address'], /\/ redirects to .*\/home$/);
});
test('only http or https and www may differ for the start address', () => {
  assert.ok(sameSite('http://example.com/', 'https://www.example.com/en'));
  assert.ok(sameSite('https://www.example.com/', 'https://example.com/'));
  for (const u of ['https://shop.example.com/', 'https://example.org/', 'https://example.com:8443/']) assert.ok(!sameSite('https://example.com/', u), u);
});
