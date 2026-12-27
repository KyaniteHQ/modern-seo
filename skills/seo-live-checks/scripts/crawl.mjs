#!/usr/bin/env node
// Small crawl: one site, one request at a time, at most 100 pages, robots.txt obeyed.
import { pathToFileURL } from 'node:url';
import { AGENT_TOKEN, get, getRobots, isHtml, looksBlocked, parseTarget, reason } from './lib/http.mjs';
import { readSitemaps } from './lib/sitemap.mjs';
import { extractFacts, parseRefresh } from './lib/html.mjs';
import { isAllowed, parseRobots, rulesFor } from './lib/robots.mjs';
import { parseArgs, Report, runCli } from './lib/report.mjs';
import { DOCS, googleDirectives, linkFacts, plainUrl, sameUrl } from './lib/rules.mjs';

const USAGE = `Usage: node crawl.mjs <url> [--max 50] [--delay 1000] [--json]
Follows links and the sitemap on one host, one page at a time, and obeys robots.txt.
--max    pages to read, up to 100 (default 50)
--delay  milliseconds between requests, at least 250 (default 1000). A longer Crawl-delay in robots.txt wins.
Exit codes: 0 no blocker, 1 blocker found, 2 could not run.`;

export const MAX_PAGES = 100;
const FILES = /\.(?:jpe?g|png|gif|webp|avif|svg|ico|css|js|mjs|json|xml|txt|pdf|zip|gz|mp4|webm|mp3|woff2?|docx?|xlsx?|pptx?|dmg|exe|rss|atom)$/i;
// Opening some links changes something, even with GET. The crawl leaves these alone.
const ACTIONS = /(?:log[-_]?(?:out|off)|sign[-_]?(?:out|off)|unsubscribe|unfollow|deactivate|cancel|delete|remove|(?:add|move)[-_/]?to[-_/]?(?:cart|basket|bag|wishlist)|(?:cart|basket|bag|wishlist)\/(?:add|clear|empty|update)|empty[-_]?(?:cart|basket)|[?&](?:action|do|add|token|add-to-cart|remove_item)=)/i;
const SITEMAP_FILES = 20; // Each one costs a pause.
const PER_PATH = 5; // Filters and calendars can create endless ?a=b addresses.

// Google: pages in a numbered series may share a title (pagination doc, updated 2025-12-10).
const LATER_PAGE = /(?:\/page[-/]?\d+(?:\.html?)?\/?$)|[?&](?:page|paged|pg)=\d+/i;

/** The same site for the start address: only http or https and a leading "www." may differ. */
export const sameSite = (a, b) => { const [x, y] = [a, b].map((u) => new URL(u).host.replace(/^www\./, '')); return x === y; };

const isWeb = (u) => { try { return /^https?:$/.test(new URL(u).protocol); } catch { return false; } };
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const list = (items, n = 8) => (items.length > n ? [...items.slice(0, n), `... and ${items.length - n} more`] : items);

export async function crawl(target, { max = 50, delayMs = 1000, onPage = () => {} } = {}) {
  const r = new Report('Small crawl', target);
  // Addresses are compared in one spelling, and asked for in the spelling that the site uses.
  const written = new Map();
  const clean = (u) => {
    const key = plainUrl(u);
    if (!written.has(key)) { const x = new URL(u); x.hash = ''; written.set(key, x.href); }
    return key;
  };
  // robots.txt comes first, for every host that the start address leads to.
  const files = new Map();
  const robotsAt = async (u) => {
    const { origin: at } = new URL(u);
    if (!files.has(at)) {
      const file = await getRobots(at);
      if (!['ok', 'missing'].includes(file.state)) throw new Error(`robots.txt could not be read (${file.status ?? file.note}), so a polite crawler must stay away`);
      files.set(at, parseRobots(file.body));
    }
    return files.get(at);
  };
  const mayOpen = async (u) => isAllowed(rulesFor(await robotsAt(u), AGENT_TOKEN).rules, u).allowed;
  const refusal = 'robots.txt asks crawlers not to read this page';
  if (!(await mayOpen(target))) throw new Error(refusal);
  const first = await get(target, { mayFollow: async (u) => sameSite(u, target) && (await mayOpen(u)) });
  if (first.kept && !sameSite(first.url, target)) throw new Error(`it redirects to another site, ${first.url}, which was not opened. If that site should be tested, give its address`);
  if (first.error) throw new Error(first.kept ? refusal : first.error);
  if (looksBlocked(first)) throw new Error(looksBlocked(first));
  const start = clean(first.url);
  const { origin } = new URL(start);
  const here = (u) => { try { return new URL(u).origin === origin; } catch { return false; } };
  const robots = await robotsAt(start);
  const mine = rulesFor(robots, AGENT_TOKEN);
  const google = rulesFor(robots, 'Googlebot').rules;
  const pauseFor = (group) => Math.max(delayMs, Math.min((group.crawlDelay ?? 0) * 1000, 30000));
  const wait = pauseFor(mine);
  const allowed = (u) => isAllowed(mine.rules, u).allowed;

  const sitemap = await readSitemaps(robots.sitemaps.length ? robots.sitemaps : [new URL('/sitemap.xml', origin).href], {
    budgetMs: 15000,
    maxFiles: SITEMAP_FILES,
    // A sitemap can be on another host. The robots.txt of the host that serves it decides.
    // An address that is not valid goes on to the reader, which reports it.
    refusal: async (u) => { if (!isWeb(u)) return null; try { return (await mayOpen(u)) ? null : 'robots.txt asks crawlers not to read it'; } catch { return 'the robots.txt of its host could not be read'; } },
    pause: async (u) => { if (isWeb(u)) await sleep(pauseFor(rulesFor(await robotsAt(u), AGENT_TOKEN))); },
  });
  const listed = [...sitemap.pages.keys()];
  const inSitemap = new Set(listed.filter(here).map(clean));

  const pages = new Map(); // address asked for -> what came back
  const linkedFrom = new Map(); // address -> pages that link to it
  const left = { robots: new Set(), actions: new Set(), files: new Set(), variants: new Set(), nofollow: new Set() };
  const queue = [start];
  const queued = new Set(queue);
  const perPath = new Map();
  const offer = (u, urgent) => {
    if (queued.has(u)) return;
    const x = new URL(u);
    if (FILES.test(x.pathname)) { left.files.add(u); return; }
    if (ACTIONS.test(x.pathname + x.search)) { left.actions.add(u); return; }
    if (!allowed(u)) { left.robots.add(u); return; }
    if (x.search) {
      const n = (perPath.get(x.pathname) ?? 0) + 1;
      if (n > PER_PATH) { left.variants.add(u); return; }
      perPath.set(x.pathname, n);
    }
    queued.add(u);
    if (urgent) queue.unshift(u); else queue.push(u);
  };

  let failuresInRow = 0;
  let stopReason = null;
  let addedSitemap = false;
  while (pages.size < max) {
    if (!queue.length && !addedSitemap) { addedSitemap = true; inSitemap.forEach((u) => offer(u)); }
    if (!queue.length) break;
    const url = queue.shift();
    if (pages.size) await sleep(wait);
    let page;
    try {
      const res = pages.size ? await get(written.get(url), { mayFollow: (u) => here(u) && allowed(u) }) : first;
      page = { url, final: res.url ? clean(res.url) : null, status: res.status, hops: pages.size ? res.chain.filter((s) => s.location).length : 0, error: res.error ?? null };
      if (res.kept) page.kept = here(res.url) ? 'robots' : 'elsewhere';
      if (!res.error && (res.status === 429 || res.status === 503)) stopReason = `the site answered HTTP ${res.status}, so the crawl stopped`;
      if (!res.error && res.status === 503) page.refused = 'busy';
      if (!res.error && looksBlocked(res)) page.refused = 'refused';
      if (!res.error && res.status === 200 && isHtml(res)) {
        const f = extractFacts(res.body, res.url);
        const { canonicals, hreflang } = linkFacts(f, res.headers, res.url);
        const refresh = parseRefresh(res.headers.get('refresh'), res.url) ?? f.refresh;
        Object.assign(page, {
          html: true,
          title: f.titles.find(Boolean) ?? null,
          noindex: googleDirectives(res.headers.all('x-robots-tag'), f.robotsMeta).noindex,
          canonicals: [...new Set(canonicals.filter((c) => c.url).map((c) => clean(c.url)))],
          hreflang: hreflang.filter((h) => h.url && /^https?:/.test(h.url)),
          refresh: refresh && !sameUrl(refresh.url, res.url) ? clean(refresh.url) : null,
          lateTags: Object.entries(f.outsideHead).filter(([, list]) => list.length).map(([name]) => name),
          text: f.text,
        });
        for (const l of f.links) {
          if (!l.url || !here(l.url)) continue;
          const to = clean(l.url);
          if (!linkedFrom.has(to)) linkedFrom.set(to, new Set());
          linkedFrom.get(to).add(page.final);
          if (/\bnofollow\b/i.test(l.rel)) { if (!queued.has(to)) left.nofollow.add(to); } else offer(to);
        }
        for (const u of [...page.canonicals, ...page.hreflang.map((h) => clean(h.url)), ...(page.refresh ? [page.refresh] : [])]) if (here(u)) offer(u, true);
      }
      failuresInRow = 0;
    } catch (e) {
      page = { url, status: null, hops: 0, error: reason(e) };
      if (++failuresInRow >= 5) stopReason = 'five requests in a row failed';
    }
    pages.set(url, page);
    onPage(page, pages.size, queue.length);
    if (stopReason) break;
  }

  const all = [...pages.values()];
  const complete = !stopReason && !queue.length && addedSitemap;
  const from = (u) => [...(linkedFrom.get(u) ?? [])];
  const where = (u) => { const s = from(u); return s.length ? `linked from ${s[0]}${s.length > 1 ? ` and ${s.length - 1} more` : ''}` : inSitemap.has(u) ? 'in the sitemap' : 'from a canonical, hreflang, or the start address'; };
  // Every page once, by the address where it was found in the end.
  const byFinal = new Map(all.filter((p) => p.html).map((p) => [p.final, p]));
  const good = [...byFinal.values()];
  const closed = good.filter((p) => !isAllowed(google, p.final).allowed);
  const elsewhere = (p) => p.canonicals.filter((c) => !sameUrl(c, p.final));
  const indexable = good.filter((p) => !p.noindex && !p.refresh && !elsewhere(p).length && !closed.includes(p));

  if (first.chain.length > 1) r.fact('Start address', `${target} redirects to ${first.url}`);
  r.fact('Pages read', `${pages.size}${complete ? ', everything found' : `, with ${queue.length} more waiting${stopReason ? `; ${stopReason}` : ` (limit ${max})`}`}`);
  r.fact('Pause between requests', `${wait} ms`);
  r.fact('Pages open to indexing', indexable.length);
  r.fact('Sitemap', inSitemap.size ? `${inSitemap.size} addresses on this host${sitemap.complete ? '' : ' (only part was read)'}` : listed.length ? `${listed.length} addresses, none on this host` : '(no addresses found)');

  const opening = pages.get(start);
  if (!opening.html && opening.refused !== 'refused') r.add('blocker', 'start-page', opening.status === 200 ? 'The start page is not HTML, so there was nothing to follow.' : `The start page answers ${opening.error ?? `HTTP ${opening.status}`}. Google indexes pages that return 200.`, { evidence: start, source: DOCS.technical });
  if (closed.length) {
    const atStart = closed.some((p) => sameUrl(p.final, start));
    r.add(atStart ? 'blocker' : 'check', 'googlebot-blocked', `robots.txt blocks Googlebot from ${closed.length} page(s) that this tool may read${atStart ? ', the start page included' : '. Confirm it is intended'}.`, { evidence: list(closed.map((p) => p.final)), source: DOCS.robotsTxt });
  }
  r.ran('robots.txt rules for Googlebot, on every page read');

  const kept = all.filter((p) => p.kept === 'robots');
  if (kept.length) r.skip(`${kept.length} redirect(s)`, `robots.txt asks crawlers not to open the target, such as ${kept[0].final}`);
  const gone = all.filter((p) => p.kept === 'elsewhere');
  if (gone.length) r.skip(`${gone.length} address(es) that redirect to another host`, `such as ${gone[0].url} -> ${gone[0].final}`);
  const broken = all.filter((p) => !p.refused && !p.kept && (p.error || p.status >= 400));
  const busy = all.filter((p) => p.refused === 'busy');
  if (busy.length) r.skip(`${busy.length} address(es)`, `the site answered HTTP 503 to this tool, such as ${busy[0].url}`);
  const brokenLinks = broken.filter((p) => from(p.url).length);
  if (brokenLinks.length) r.add('fix', 'broken-link', `${brokenLinks.length} address(es) that pages link to do not work.`, { evidence: list(brokenLinks.map((p) => `${p.error ?? `HTTP ${p.status}`}  ${p.url}  ${where(p.url)}`)) });
  const refused = all.filter((p) => p.refused === 'refused');
  if (refused.length) r.skip(`${refused.length} page(s)`, 'the site refused this tool, which says nothing about real crawlers');
  const redirected = all.filter((p) => p.hops && !p.error && from(p.url).length);
  if (redirected.length) r.add('check', 'link-to-redirect', `${redirected.length} linked address(es) redirect. Link straight to the final page.`, { evidence: list(redirected.map((p) => `${p.url} -> ${p.final} (${p.hops} hop${p.hops > 1 ? 's' : ''})  ${where(p.url)}`)), source: DOCS.redirects });
  const refreshing = good.filter((p) => p.refresh);
  if (refreshing.length) r.add('check', 'refresh-redirect', `${refreshing.length} page(s) send visitors on with a refresh. Google reads that as a redirect.`, { evidence: list(refreshing.map((p) => `${p.final} -> ${p.refresh}`)), source: DOCS.redirects });
  const other = all.filter((p) => !p.html && !p.error && !p.refused && p.status === 200);
  if (other.length) r.skip(`${other.length} address(es) that are not HTML`, `such as ${other[0].url}`);
  r.ran('Internal links: broken or redirected');

  const late = good.filter((p) => p.lateTags.length);
  if (late.length) r.add('fix', 'outside-head', `${late.length} page(s) have tags after the end of <head> that Google reads only inside it.`, { evidence: list(late.map((p) => `${p.final}: ${p.lateTags.join(', ')}`)), source: DOCS.head });
  const untitled = good.filter((p) => !p.title);
  if (untitled.length) r.add('fix', 'title-missing', `${untitled.length} page(s) have no title.`, { evidence: list(untitled.map((p) => p.final)), source: DOCS.title });
  const group = (key) => {
    const groups = new Map();
    for (const p of indexable) if (p[key]) groups.set(p[key], [...(groups.get(p[key]) ?? []), p]);
    return [...groups.values()].filter((g) => g.length > 1);
  };
  const titles = group('title').map((g) => g.filter((p) => !LATER_PAGE.test(p.final))).filter((g) => g.length > 1);
  if (titles.length) r.add('check', 'title-duplicate', `${titles.length} title(s) are shared by several indexable pages in the raw HTML. Google advises distinct titles.`, { evidence: list(titles.map((g) => `"${g[0].title}": ${g.length} pages, such as ${g.slice(0, 2).map((p) => p.final).join(' and ')}`)), source: DOCS.title });
  const copies = group('text').filter((g) => g[0].text.length > 200);
  if (copies.length) r.add('check', 'content-duplicate', `${copies.length} group(s) of indexable pages have exactly the same text in the raw HTML.`, { evidence: list(copies.map((g) => g.slice(0, 3).map((p) => p.final).join(' = '))), source: DOCS.canonical });
  r.ran('Titles and exact duplicate text');

  const conflicts = good.filter((p) => p.canonicals.length > 1);
  if (conflicts.length) r.add('fix', 'canonical-conflict', `${conflicts.length} page(s) name more than one canonical URL.`, { evidence: list(conflicts.map((p) => `${p.final}: ${p.canonicals.join(', ')}`)), source: DOCS.canonical });
  const named = good.flatMap((p) => elsewhere(p).map((c) => ({ p, c, t: pages.get(c) })));
  const abroad = named.filter(({ c }) => !here(c));
  if (abroad.length) r.add('check', 'canonical-other-host', `${abroad.length} canonical(s) point to another host, which asks Google to index the page there instead. Confirm it is intended.`, { evidence: list(abroad.map(({ p, c }) => `${p.final} -> ${c}`)), source: DOCS.canonical });
  const badCanon = named.filter(({ t }) => t && !t.refused && (t.kept || t.error || t.status !== 200 || t.hops || t.noindex));
  if (badCanon.length) r.add('fix', 'canonical-target', 'Some canonicals point to a page that is broken, redirected, or noindex.', { evidence: list(badCanon.map(({ p, t }) => `${p.final} -> ${t.url} (${t.kept || t.hops ? 'redirects' : t.error ?? (t.noindex ? 'noindex' : `HTTP ${t.status}`)})`)), source: DOCS.canonical });
  const unseen = named.filter(({ c, t }) => here(c) && (!t || t.refused));
  if (unseen.length) r.skip(`${unseen.length} canonical target(s)`, `not read, such as ${unseen[0].c}`);
  const hidden = good.filter((p) => p.noindex);
  const startHidden = hidden.find((p) => sameUrl(p.final, start));
  if (startHidden) r.add('blocker', 'noindex-start', `The start page is set to noindex (${startHidden.noindex}). Fine only if that is intended.`, { evidence: startHidden.final, source: DOCS.noindex });
  const promoted = hidden.filter((p) => p !== startHidden && [...linkedFrom].some(([to]) => sameUrl(pages.get(to)?.final ?? to, p.final)));
  if (promoted.length) r.add('check', 'noindex-linked', `${promoted.length} linked page(s) are noindex. Confirm it is intended.`, { evidence: list(promoted.map((p) => p.final)), source: DOCS.noindex });
  r.ran('Canonicals and noindex pages');

  const withLang = [...byFinal.values()].filter((p) => p.hreflang.length);
  if (withLang.length) {
    const oneWay = []; let unread = 0;
    for (const p of withLang) for (const h of p.hreflang) {
      const to = clean(h.url);
      if (sameUrl(to, p.final)) continue;
      const t = pages.get(to);
      if (!t) { unread++; continue; }
      if (t.refused) { unread++; continue; }
      if (t.kept || t.error || t.status !== 200 || t.hops || t.noindex) oneWay.push(`${p.final} -> ${to} (${t.kept || t.hops ? 'redirects' : t.error ?? (t.noindex ? 'noindex' : `HTTP ${t.status}`)})`);
      else if (!t.hreflang?.some((b) => sameUrl(b.url, p.final))) oneWay.push(`${p.final} -> ${to} (${h.lang}) has no link back`);
    }
    if (oneWay.length) r.add('fix', 'hreflang-one-way', 'Some hreflang links are not returned or do not work, so Google ignores them.', { evidence: list(oneWay), source: DOCS.hreflang });
    r.ran(`hreflang return links on ${withLang.length} page(s)`);
    if (unread) r.skip(`${unread} hreflang target(s)`, 'on another host, past the page limit, or not readable for this tool');
  } else r.skip('hreflang return links', 'no page read has hreflang in its HTML or headers; sitemaps were not checked for it');

  const foreign = listed.filter((u) => !here(u));
  if (foreign.length) r.add('check', 'sitemap-other-host', `${foreign.length} sitemap address(es) are on another host or protocol than this site. They were not read.`, { evidence: list(foreign, 3), source: DOCS.sitemap });
  const unreadFiles = sitemap.files.filter((f) => f.unread);
  if (unreadFiles.length) r.skip(`${unreadFiles.length} sitemap file(s)`, `this tool could not read them, such as ${unreadFiles[0].url} (${unreadFiles[0].error})`);
  const badFiles = robots.sitemaps.length ? sitemap.files.filter((f) => f.error && !f.unread) : [];
  if (badFiles.length) r.add('fix', 'sitemap-broken', 'A sitemap named in robots.txt cannot be read.', { evidence: list(badFiles.map((f) => `${f.url}: ${f.error}`)), source: DOCS.sitemap });
  if (inSitemap.size) {
    const wrong = [...inSitemap].map((u) => pages.get(u)).filter((p) => p && !p.refused && (p.kept || p.error || p.status !== 200 || p.hops || p.noindex || p.canonicals?.some((c) => !sameUrl(c, p.final))));
    if (wrong.length) r.add('fix', 'sitemap-wrong', `${wrong.length} sitemap address(es) should not be listed. List only working, indexable, canonical pages.`, { evidence: list(wrong.map((p) => `${p.url} (${p.kept || p.hops ? 'redirects' : p.error ?? (p.status !== 200 ? `HTTP ${p.status}` : p.noindex ? 'noindex' : 'canonical points elsewhere')})`)), source: DOCS.sitemap });
    r.ran('Sitemap addresses that were read');
    if (complete) {
      const orphans = [...inSitemap].filter((u) => !sameUrl(u, start) && pages.get(u)?.html && !from(u).some((s) => !sameUrl(s, u)));
      if (orphans.length) r.add('check', 'orphan', `${orphans.length} sitemap page(s) have no link from any page read.`, { evidence: list(orphans), source: DOCS.links });
      r.ran('Sitemap pages without internal links');
    } else r.skip('Sitemap pages without internal links', 'the crawl did not read the whole site');
  }

  if (!complete) r.skip('The rest of the site', stopReason ?? `the crawl stops at ${max} pages`);
  if (left.robots.size) r.skip(`${left.robots.size} address(es)`, `robots.txt asks crawlers to stay away, such as ${[...left.robots][0]}`);
  if (left.actions.size) r.skip(`${left.actions.size} link(s) that may change something`, `such as ${[...left.actions][0]}`);
  if (left.variants.size) r.skip(`${left.variants.size} more versions of the same path`, `only ${PER_PATH} per path are read, such as ${[...left.variants][0]}`);
  if (left.files.size) r.skip(`${left.files.size} linked file(s)`, 'images, PDFs, and other files are not opened');
  if (left.nofollow.size) r.skip(`${left.nofollow.size} nofollow link(s)`, 'not followed');
  if (inSitemap.size && !sitemap.complete) r.skip('Part of the sitemap', 'it has more files or addresses than this tool reads');
  r.skip('Links to other sites and links added by JavaScript', 'only plain HTML links on this host are followed');
  r.skip('Titles, text, canonicals and noindex set by JavaScript', 'run check-render.mjs on a page of each type');
  return r;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await runCli(USAGE, async (argv) => {
    const { opts, rest } = parseArgs(argv, { json: 'flag', max: 'number', delay: 'number' });
    if (rest.length !== 1) throw new Error('Give exactly one URL.');
    if (opts.max !== undefined && (opts.max < 1 || opts.max > MAX_PAGES)) throw new Error(`--max must be 1 to ${MAX_PAGES}. For a whole large site, use a dedicated crawler.`);
    if (opts.delay !== undefined && opts.delay < 250) throw new Error('--delay must be at least 250.');
    const target = parseTarget(rest[0]);
    let report;
    try {
      report = await crawl(target, { max: opts.max, delayMs: opts.delay, onPage: (p, n, q) => { if (n % 10 === 0) console.error(`${n} read, ${q} waiting`); } });
    } catch (e) { throw new Error(`${target}: ${reason(e)}`); }
    report.print(opts.json);
    return report.exitCode;
  });
}
