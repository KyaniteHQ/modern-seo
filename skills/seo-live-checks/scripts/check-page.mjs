#!/usr/bin/env node
// Page check: what one URL returns over plain HTTP. Needs only Node 20+.
import { pathToFileURL } from 'node:url';
import { get, getRobots, isHtml as looksHtml, looksBlocked, parseTarget, reason } from './lib/http.mjs';
import { extractFacts, parseRefresh } from './lib/html.mjs';
import { readSitemaps } from './lib/sitemap.mjs';
import { crawlerAccess, isAllowed, parseRobots, rulesFor } from './lib/robots.mjs';
import { parseArgs, Report, runCli } from './lib/report.mjs';
import { DOCS, GOOGLEBOT_LIMIT, googleDirectives, hreflangProblem, isAbsolute, linkFacts, RETIRED_RICH_RESULTS, sameUrl } from './lib/rules.mjs';

const USAGE = `Usage: node check-page.mjs <url> [--json] [--skip-sitemap]
Reads one page, its robots.txt, and its sitemap over plain HTTP. Sends GET requests only.
Exit codes: 0 no blocker, 1 blocker found, 2 could not run.`;

export async function checkPage(target, { skipSitemap = false, sitemapBudgetMs } = {}) {
  const r = new Report('Page check', target);
  const res = await get(target);

  const hops = res.chain.filter((s) => s.location);
  if (hops.length) r.fact('Redirects', hops.map((s) => `${s.status} ${s.url} -> ${s.location}`));
  if (res.error) {
    r.add('blocker', 'redirect-error', `${res.error}. Google cannot reach a page here.`, { evidence: res.chain.map((s) => `${s.status} ${s.url}`), source: DOCS.redirects });
    r.ran('Redirect chain');
    r.skip('Everything on the page', 'the address never reached a page');
    return r;
  }
  r.ran('Redirect chain and final status');
  r.fact('Final URL', res.url);
  r.fact('Status', res.status);
  if (hops.length > 1) r.add('fix', 'redirect-chain', `${hops.length} redirects before the page. Point links and redirects straight at the final URL.`, { source: DOCS.siteMove });
  const temporary = hops.filter((s) => [302, 303, 307].includes(s.status));
  if (temporary.length) r.add('check', 'temporary-redirect', 'A temporary redirect is used. If the move is permanent, use 301 or 308.', { evidence: temporary.map((s) => `${s.status} ${s.url}`), source: DOCS.redirects });

  const robotsFile = await getRobots(res.url);
  const robots = parseRobots(robotsFile.body);
  r.fact('robots.txt', `${robotsFile.state} (${robotsFile.status ?? robotsFile.note})`);
  let googlebotBlocked = false;
  if ([401, 403].includes(robotsFile.status)) r.skip('Whether Google gets robots.txt', `the server refused it to this tool (HTTP ${robotsFile.status}). If Google gets the same answer, it reads that as no rules`);
  if (robotsFile.state === 'challenged') { /* listed under NOT CHECKED below */ } else if (robotsFile.state === 'server-error' || robotsFile.state === 'unreachable') {
    r.add('blocker', 'robots-unreadable', 'robots.txt could not be read. Google can stop crawling the site until it answers.', { evidence: `${robotsFile.url}: ${robotsFile.status ?? robotsFile.note}`, source: DOCS.robotsTxt });
  } else {
    const access = crawlerAccess(robots, res.url);
    r.fact('Crawler access from robots.txt', access.map((a) => `${a.allowed ? 'allowed' : 'BLOCKED'}  ${a.token} (${a.use})${a.rule ? `  [${a.via}] ${a.rule}` : ''}`));
    for (const a of access.filter((x) => !x.allowed)) {
      const evidence = `robots.txt group "${a.via}": ${a.rule}`;
      if (a.token === 'Googlebot') { googlebotBlocked = true; r.add('blocker', 'googlebot-blocked', 'robots.txt blocks Googlebot from this page.', { evidence, source: DOCS.technical }); }
      else if (a.kind === 'search') r.add('check', 'search-crawler-blocked', `robots.txt blocks ${a.token} (${a.use}). This can reduce or remove visibility there. Confirm it is intended.`, { evidence });
      else r.add('info', 'ai-control', `robots.txt opts out of ${a.token} (${a.use}). This is a policy choice, not a Google Search problem.`, { evidence });
    }
  }
  // A redirect only helps if Googlebot may open the address that sends it.
  for (const hop of hops) {
    const file = new URL(hop.url).origin === new URL(res.url).origin ? robotsFile : await getRobots(hop.url);
    if (file.state === 'ok' && !isAllowed(rulesFor(parseRobots(file.body), 'Googlebot').rules, hop.url).allowed) r.add('blocker', 'redirect-blocked', 'robots.txt blocks Googlebot from an address that redirects, so Google cannot see the redirect.', { evidence: hop.url, source: DOCS.robotsTxt });
  }
  if (['ok', 'missing'].includes(robotsFile.state)) r.ran('robots.txt rules for 10 crawler names (rules only, not firewall behavior)');
  else r.skip('robots.txt rules for each crawler', robotsFile.note ?? 'the file could not be read');
  r.skip('Whether the firewall lets real crawlers in', 'only server logs or Search Console can show that');

  const blocked = looksBlocked(res);
  if (blocked) {
    r.add('check', 'tool-blocked', `Nothing on the page was judged, because ${blocked}. Real crawlers may be treated differently.`, { evidence: `HTTP ${res.status} ${res.url}` });
    r.skip('Everything on the page', 'this tool was refused');
    return r;
  }
  if (res.status !== 200) {
    r.add('blocker', 'status', `The page answers HTTP ${res.status}. Google indexes pages that return 200.`, { source: DOCS.technical });
    r.skip('Everything on the page', `HTTP ${res.status}`);
    return r;
  }

  const type = res.headers.get('content-type') ?? '';
  const isHtml = looksHtml(res);
  const facts = isHtml ? extractFacts(res.body, res.url) : null;
  const directives = googleDirectives(res.headers.all('x-robots-tag'), facts?.robotsMeta ?? []);
  const refresh = parseRefresh(res.headers.get('refresh'), res.url) ?? facts?.refresh;
  if (refresh && !sameUrl(refresh.url, res.url)) {
    r.add('check', 'refresh-redirect', `The page sends visitors to another address ${refresh.seconds ? `after ${refresh.seconds} seconds. Google reads that as a temporary redirect` : 'at once. Google reads that as a permanent redirect'}. A redirect from the server is safer.`, { evidence: `${res.url} -> ${refresh.url}`, source: DOCS.redirects });
    r.skip(`The page it leads to, ${refresh.url}`, 'run this check on that address too');
  }
  r.fact('Content type', type || '(none sent)');
  r.fact('Size', `${(res.bytes / 1024).toFixed(0)} KB uncompressed`);
  if (directives.all.length) r.fact('Robots rules on the page', directives.all.map((d) => `${d.rule} (${d.where})`));
  if (directives.noindex) r.add('blocker', 'noindex', `The page is set to noindex (${directives.noindex}), so Google will drop it from Search. Fine only if that is intended.`, { source: DOCS.noindex });
  if (directives.noindex && googlebotBlocked) r.add('fix', 'noindex-unseen', 'robots.txt blocks the page, so Google cannot see its noindex. To remove the page, allow crawling.', { source: DOCS.noindex });
  if (directives.until) r.add('check', 'unavailable-after', 'The page asks search engines to drop it after a date. Confirm it is intended.', { evidence: directives.until, source: DOCS.robotsMeta });
  if (directives.nosnippet) r.add('blocker', 'nosnippet', `The page forbids snippets (${directives.nosnippet}), so it cannot be used in AI Overviews or AI Mode.`, { source: DOCS.robotsMeta });
  r.ran('noindex and snippet rules in headers and HTML');
  if (!isHtml) { r.skip('Title, canonical, hreflang, and structured data', `the page is not HTML (${type})`); return r; }
  if (res.bytes + res.headerBytes > GOOGLEBOT_LIMIT) r.add('fix', 'too-large', 'The HTML is over 2 MB. Googlebot ignores everything after the first 2 MB.', { evidence: `${(res.bytes / 1048576).toFixed(2)} MB`, source: DOCS.sizeLimit });

  const outside = Object.entries(facts.outsideHead).filter(([, found]) => found.length);
  if (outside.length) {
    r.add('fix', 'outside-head', `Google reads these tags only in <head>, and here they come after it ended${['body', 'text'].includes(facts.headEnd) ? '' : ` at <${facts.headEnd}>, which is not allowed there`}.`, { evidence: outside.map(([name, found]) => `${name}: ${found.join(', ').slice(0, 200)}`), source: DOCS.head });
  }
  r.ran('Tags after the end of <head>');

  const titles = facts.titles.filter(Boolean);
  r.fact('Title', titles[0] ?? '(none)');
  if (!titles.length) r.add('fix', 'title-missing', 'The page has no title.', { source: DOCS.title });
  if (facts.titles.length > 1) r.add('fix', 'title-multiple', `The page has ${facts.titles.length} title elements.`, { evidence: facts.titles, source: DOCS.title });
  r.fact('Meta description', facts.descriptions[0] || '(none)');
  if (!facts.descriptions[0]) r.add('check', 'description-missing', 'No meta description. Google can write its own snippet; a good description helps on important pages.', { source: DOCS.snippet });
  r.fact('Main headings (h1)', facts.h1Count);
  r.fact('Words in the raw HTML', facts.words);
  if (facts.words < 20 && facts.hasScripts) r.add('check', 'empty-html', 'The raw HTML has almost no text, so the content probably needs JavaScript. Google can render it, but not every crawler runs JavaScript. Confirm with check-render.mjs, or in URL Inspection if no browser is available.', { evidence: `${facts.words} words, ${facts.h1Count} main headings`, source: DOCS.js });
  r.ran('Title, description, headings, and page size');

  const { canonicals, hreflang } = linkFacts(facts, res.headers, res.url);
  const invalid = canonicals.filter((c) => !c.url);
  if (invalid.length) r.add('fix', 'canonical-invalid', 'A canonical is not a valid address, so it says nothing.', { evidence: invalid.map((c) => c.raw || '(empty)'), source: DOCS.canonical });
  const canon = canonicals.filter((c) => c.url);
  const distinct = [...new Set(canon.map((c) => c.url))];
  r.fact('Canonical', canon.length ? distinct.join(', ') : '(none)');
  if (distinct.length > 1) r.add('fix', 'canonical-conflict', 'The page names more than one canonical URL.', { evidence: distinct.map(String), source: DOCS.canonical });
  else if (!canon.length) { if (!invalid.length) r.add('check', 'canonical-missing', 'No canonical. Google will choose one itself; a self-referencing canonical makes your choice clear.', { source: DOCS.canonical }); } else {
    if (canon.some((c) => !isAbsolute(c.raw))) r.add('fix', 'canonical-relative', 'The canonical is not a full URL. Google advises absolute URLs.', { evidence: canon[0].raw || '(empty)', source: DOCS.canonical });
    if (!sameUrl(distinct[0], res.url)) r.add('check', 'canonical-elsewhere', 'The canonical points to a different URL, which asks Google to index that one instead. Confirm it is intended.', { evidence: `${res.url} -> ${distinct[0]}`, source: DOCS.canonical });
  }
  r.ran('Canonical in HTML and headers');

  if (hreflang.length) {
    r.fact('hreflang', hreflang.map((h) => `${h.lang} -> ${h.url}`));
    const bad = hreflang.map((h) => ({ ...h, why: hreflangProblem(h.lang) })).filter((h) => h.why);
    if (bad.length) r.add('fix', 'hreflang-code', 'Some hreflang codes are not valid.', { evidence: bad.map((h) => `"${h.lang}" ${h.why}`), source: DOCS.hreflang });
    const relative = hreflang.filter((h) => !isAbsolute(h.raw));
    if (relative.length) r.add('fix', 'hreflang-relative', 'hreflang links must be full URLs.', { evidence: relative.map((h) => h.raw), source: DOCS.hreflang });
    // The canonical is the page's own address when only the host differs, as on a test server, or
    // only the part after "?", as with a tracking parameter. Another path can be another language.
    const at = new URL(res.url);
    const ownNames = [res.url, ...distinct.filter((c) => { const x = new URL(c); return x.origin !== at.origin || x.pathname === at.pathname; })];
    if (!hreflang.some((h) => h.url && ownNames.some((own) => sameUrl(h.url, own)))) r.add('fix', 'hreflang-self', 'The page does not list itself in its own hreflang set.', { source: DOCS.hreflang });
    r.ran('hreflang codes, full URLs, and self-reference');
    r.skip('Whether the other language pages link back', 'run crawl.mjs');
  } else r.fact('hreflang', '(none in the HTML or headers; sitemaps were not checked for it)');

  if (facts.jsonLd.length) {
    const types = [...new Set(facts.jsonLd.flatMap((j) => j.types))];
    r.fact('Structured data types', types.join(', ') || '(none readable)');
    for (const j of facts.jsonLd.filter((x) => !x.ok)) r.add('fix', 'jsonld-invalid', 'A JSON-LD block is not valid JSON, so it is ignored.', { evidence: j.error });
    for (const t of types.filter((x) => x in RETIRED_RICH_RESULTS)) r.add('info', 'retired-type', `${t} markup is harmless, but its rich result ended on ${RETIRED_RICH_RESULTS[t]}.`, { source: DOCS.sdGallery });
    r.ran('JSON-LD syntax and types');
  } else r.fact('Structured data types', '(no JSON-LD in the raw HTML)');
  r.skip('Rich result eligibility', `use the Rich Results Test, ${DOCS.richResultsTest}`);

  if (skipSitemap) r.skip('Sitemap', 'turned off');
  else {
    const declared = robots.sitemaps.length > 0;
    const { pages, files, complete } = await readSitemaps(declared ? robots.sitemaps : [new URL('/sitemap.xml', res.url).href], { budgetMs: sitemapBudgetMs });
    const good = files.filter((f) => !f.error);
    const listed = [...pages.keys()].some((p) => sameUrl(p, res.url));
    r.fact('Sitemap', good.length ? `${pages.size} URLs in ${good.length} file(s); this page is ${listed ? 'listed' : complete ? 'not listed' : 'not listed in the part read'}` : '(none found)');
    const unread = files.filter((f) => f.unread);
    if (unread.length || !complete) r.skip('Part of the sitemap', unread.length ? `this tool could not read ${unread.length} file(s), such as ${unread[0].url} (${unread[0].error})` : 'only the first files were read');
    if (declared) files.filter((f) => f.error && !f.unread).forEach((f) => r.add('fix', 'sitemap-broken', 'A sitemap named in robots.txt cannot be read.', { evidence: `${f.url}: ${f.error}`, source: DOCS.sitemap }));
    else if (!good.length && !unread.length) r.add('check', 'sitemap-missing', 'No sitemap in robots.txt or at /sitemap.xml. It may sit elsewhere; small, well-linked sites can do without one.', { source: DOCS.sitemap });
    if (good.length && listed && directives.noindex) r.add('fix', 'sitemap-noindex', 'The sitemap lists this page, but the page is noindex.', { source: DOCS.sitemap });
    r.ran('Sitemap');
  }
  r.skip('Whether Google has indexed the page', 'use URL Inspection in Search Console');
  r.skip('Content added by JavaScript', 'run check-render.mjs, or URL Inspection in Search Console if there is no browser here');
  r.skip('Agent tools (WebMCP) and llms.txt', 'run run-lighthouse.mjs or agent-walk.mjs; neither matters for Google Search');
  return r;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await runCli(USAGE, async (argv) => {
    const { opts, rest } = parseArgs(argv, { json: 'flag', 'skip-sitemap': 'flag' });
    if (rest.length !== 1) throw new Error('Give exactly one URL.');
    const target = parseTarget(rest[0]);
    let report;
    try { report = await checkPage(target, { skipSitemap: opts['skip-sitemap'] }); } catch (e) { throw new Error(`${target}: ${reason(e)}`); }
    if (rest[0].includes('#')) report.skip('The part of the address after #', 'servers never receive it. If the site uses it to choose a page, Google generally does not treat that as a separate page');
    report.print(opts.json);
    return report.exitCode;
  });
}
