#!/usr/bin/env node
// Browser check: raw HTML against the rendered page, and mobile against desktop.
import { pathToFileURL } from 'node:url';
import { DEVICES, launch, visit } from './lib/browser.mjs';
import { get, getRobots, isHtml, looksBlocked, parseTarget } from './lib/http.mjs';
import { extractFacts, parseRefresh, words } from './lib/html.mjs';
import { isAllowed, parseRobots, rulesFor } from './lib/robots.mjs';
import { parseArgs, Report, runCli } from './lib/report.mjs';
import { DOCS, googleDirectives, sameUrl } from './lib/rules.mjs';

const USAGE = `Usage: node check-render.mjs <url> [--json]
Opens the page in a separate headless Chrome, Chromium, Brave, or Edge, as mobile and as desktop.
Needs Node 22+ and one of those browsers (set CHROME_PATH if it is not found).
Exit codes: 0 no blocker, 1 blocker found, 2 could not run.`;

/* Runs inside the page. */
const collect = () => {
  // Google "flattens the shadow DOM and light DOM", so read both. Each text node is one entry,
  // so that words in neighboring boxes do not run together.
  const text = [];
  const roots = [document];
  const read = (node) => {
    if (node.nodeType === Node.TEXT_NODE) { text.push(node.nodeValue); return; }
    if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/i.test(node.nodeName)) return;
    if (node.shadowRoot) { roots.push(node.shadowRoot); read(node.shadowRoot); return; }
    if (node.nodeName === 'SLOT' && node.assignedNodes().length) { node.assignedNodes().forEach(read); return; }
    node.childNodes.forEach(read);
  };
  if (document.body) read(document.body);
  const every = (selector) => roots.flatMap((root) => [...root.querySelectorAll(selector)]);
  const types = new Set();
  const visitNode = (n) => { if (Array.isArray(n)) n.forEach(visitNode); else if (n && typeof n === 'object') { [].concat(n['@type'] ?? []).forEach((t) => types.add(String(t))); visitNode(n['@graph']); } };
  document.querySelectorAll('script[type^="application/ld+json" i]').forEach((s) => { try { visitNode(JSON.parse(s.textContent)); } catch { /* the page check reports this */ } });
  return {
    url: location.href,
    title: document.title,
    text: text.join(' ').replace(/\s+/g, ' ').trim(),
    canonicals: [...new Set([...document.head.querySelectorAll('link[rel~="canonical" i]:not([hreflang]):not([lang]):not([media]):not([type])')].map((l) => l.href))],
    robotsMeta: [...document.querySelectorAll('meta[name="robots" i],meta[name="googlebot" i]')].map((m) => ({ agent: m.name.toLowerCase(), content: m.content })),
    h1Count: every('h1').length,
    links: every('a[href]').length,
    fakeLinks: every('a:not([href])').filter((a) => a.textContent.trim() && (a.onclick || a.hasAttribute('onclick') || a.getAttribute('role') === 'link' || getComputedStyle(a).cursor === 'pointer')).map((a) => a.textContent.trim().slice(0, 60)),
    types: [...types].sort(),
    viewport: document.querySelector('meta[name="viewport" i]')?.content ?? null,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  };
};

/** Words in `whole` that `part` lacks, counting repeats. */
export function missingWords(whole, part) {
  const have = new Map();
  for (const w of words(part)) have.set(w, (have.get(w) ?? 0) + 1);
  const all = words(whole);
  const missing = all.filter((w) => { const n = have.get(w) ?? 0; if (n) have.set(w, n - 1); return !n; });
  return { missing, total: all.length, share: all.length ? missing.length / all.length : 0 };
}
const pct = (n) => `${Math.round(n * 100)}%`;
const sample = (list) => `examples: ${[...new Set(list)].slice(0, 12).join(' ')}`;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export async function checkRender(target, browser) {
  const r = new Report('Browser check', target);
  const raw = await get(target);
  if (raw.error) throw new Error(raw.error);
  const blocked = looksBlocked(raw);
  if (blocked) throw new Error(`${blocked}, so there is no raw page to compare`);
  if (raw.status === 200 && !isHtml(raw)) throw new Error('the address is not an HTML page');
  const before = extractFacts(raw.body, raw.url);
  const [mobile, desktop, robotsFile] = await Promise.all([visit(browser, target, DEVICES.mobile, collect), visit(browser, target, DEVICES.desktop, collect), getRobots(raw.url)]);
  const m = mobile.page;
  const d = desktop.page;
  if (mobile.document?.status !== raw.status) r.add('check', 'status-differs', 'The browser and the plain request got different status codes. A bot rule may treat them differently.', { evidence: `plain ${raw.status}, browser ${mobile.document?.status}` });

  if (raw.status !== 200) {
    r.add('blocker', 'status', `The page answers HTTP ${raw.status}. Google indexes pages that return 200.`, { source: DOCS.technical });
    r.skip('Everything on the page', `HTTP ${raw.status}`);
    return r;
  }
  if (robotsFile.state === 'ok' && !isAllowed(rulesFor(parseRobots(robotsFile.body), 'Googlebot').rules, raw.url).allowed) r.add('blocker', 'googlebot-blocked', 'robots.txt blocks Googlebot from this page, so Google never renders it.', { source: DOCS.technical });
  else if (['server-error', 'unreachable'].includes(robotsFile.state)) r.add('blocker', 'robots-unreadable', 'robots.txt could not be read. Google can stop crawling the site until it answers.', { evidence: `${robotsFile.url}: ${robotsFile.status ?? robotsFile.note}`, source: DOCS.robotsTxt });

  r.fact('Browser', browser.product);
  const refused = [mobile, desktop].find((v) => v.document?.status >= 400);
  if (refused) {
    r.skip('Everything on the page', `the browser got HTTP ${refused.document.status} where a plain request got 200, probably from a bot check`);
    return r;
  }
  // The page itself can send the browser on: with JavaScript, a refresh tag, or a refresh header.
  if (mobile.opened.length > 1 && !sameUrl(m.url, raw.url)) {
    const refresh = parseRefresh(raw.headers.get('refresh'), raw.url) ?? before.refresh;
    r.add('check', 'client-redirect', refresh ? 'The page sends visitors on with a refresh, not with a redirect from the server.' : 'JavaScript sends visitors to another address. Google might never see that if rendering fails. A redirect from the server is safer.', { evidence: `${raw.url} -> ${m.url}`, source: DOCS.redirects });
    r.ran('Where the browser ends up');
    r.skip(`The page it leads to, ${m.url}`, 'run the checks on that address too');
    r.skip('Raw HTML against the rendered page, and mobile against desktop', 'the browser left the address');
    return r;
  }
  r.fact('Words', `raw HTML ${before.words}, rendered mobile ${words(m.text).length}, rendered desktop ${words(d.text).length}`);
  r.fact('Title after rendering', m.title || '(none)');
  r.fact('Links with href after rendering', m.links);
  if (mobile.timedOut || desktop.timedOut) r.add('info', 'busy-page', 'The page was still loading after 25 seconds, so late content may be missing here.');

  const js = missingWords(m.text, before.text);
  r.fact('Text that appears only after JavaScript', `${pct(js.share)} (${js.missing.length} of ${js.total} words)`);
  if (js.share >= 0.5 && js.total >= 5) r.add('check', 'js-content', 'Most of the text appears only after JavaScript runs. Google can render it, but later and with more ways to fail, and not every crawler runs JavaScript. Prefer server rendering for main content.', { evidence: sample(js.missing), source: DOCS.js });
  else if (js.missing.length >= 20 && js.share >= 0.1) r.add('info', 'js-content-part', 'Some text appears only after JavaScript runs. Check that it is not your main content.', { evidence: sample(js.missing), source: DOCS.js });
  if (js.total < 5) r.add('check', 'empty-page', 'The rendered page has almost no text.', { evidence: m.text || '(empty)' });

  const header = raw.headers.all('x-robots-tag');
  const rawRules = googleDirectives(header, before.robotsMeta);
  const newRules = googleDirectives(header, m.robotsMeta);
  if (rawRules.noindex && newRules.noindex) r.add('blocker', 'noindex', `The page is noindex (${newRules.noindex}). Fine only if that is intended.`, { source: DOCS.noindex });
  else if (newRules.noindex) r.add('blocker', 'js-adds-noindex', 'JavaScript adds noindex to the page.', { source: DOCS.js });
  else if (rawRules.noindex) r.add('blocker', 'js-removes-noindex', 'The raw HTML says noindex and JavaScript removes it. Google may skip JavaScript once it sees noindex.', { source: DOCS.js });
  if (rawRules.nosnippet || newRules.nosnippet) r.add('blocker', 'nosnippet', `The page forbids snippets (${newRules.nosnippet ?? `${rawRules.nosnippet}, removed by JavaScript`}), so it cannot be used in AI Overviews or AI Mode.`, { source: DOCS.robotsMeta });
  const rawCanon = [...new Set(before.canonicals.map((c) => c.url))];
  if (rawCanon.length && !same([...rawCanon].sort(), [...m.canonicals].sort())) r.add('fix', 'js-changes-canonical', 'JavaScript changes the canonical. Google says to keep it the same as in the raw HTML.', { evidence: `${rawCanon.join(', ')} -> ${m.canonicals.join(', ') || '(removed)'}`, source: DOCS.js });
  if (!rawCanon.length && m.canonicals.length) r.add('info', 'js-canonical', 'The canonical is added by JavaScript. Google supports this but recommends HTML.', { evidence: m.canonicals, source: DOCS.js });
  if (m.fakeLinks.length) r.add('fix', 'links-without-href', 'Some links have no href, so crawlers cannot follow them.', { evidence: m.fakeLinks.slice(0, 5), source: DOCS.links });
  r.ran('Raw HTML against the rendered mobile page');

  const parity = missingWords(d.text, m.text);
  r.fact('Desktop text missing on mobile', `${pct(parity.share)} (${parity.missing.length} of ${parity.total} words)`);
  if (parity.missing.length >= 10 && parity.share >= 0.1) r.add('check', 'mobile-missing-text', 'The mobile page lacks text that desktop has. Google indexes the mobile version. Pages with rotating content can also cause this.', { evidence: sample(parity.missing), source: DOCS.mobile });
  for (const [key, name] of [['title', 'title'], ['robotsMeta', 'robots rules'], ['canonicals', 'canonical'], ['types', 'structured data types']]) {
    if (!same(m[key], d[key])) r.add('fix', `mobile-${key}`, `Mobile and desktop have a different ${name}.`, { evidence: [`mobile: ${JSON.stringify(m[key])}`, `desktop: ${JSON.stringify(d[key])}`], source: DOCS.mobile });
  }
  if (!m.viewport) r.add('fix', 'viewport-missing', 'There is no viewport tag, so phones show a shrunken desktop page.');
  if (m.overflow > 5) r.add('check', 'mobile-overflow', `On a 412-pixel-wide phone the page scrolls sideways by ${m.overflow} pixels.`);
  r.ran('Mobile against desktop: text, title, robots rules, canonical, structured data, layout width');

  const errors = [...new Set([...mobile.errors, ...desktop.errors])];
  if (errors.length) r.add('check', 'js-errors', `The page logged ${errors.length} JavaScript error(s). Check that none stops main content.`, { evidence: errors.slice(0, 5) });
  const origin = new URL(raw.url).origin;
  const failed = [...new Set([...mobile.failed, ...desktop.failed])];
  const own = failed.filter((f) => f.includes(` ${origin}/`));
  if (own.length) r.add('check', 'failed-requests', `${own.length} file(s) from this site failed to load.`, { evidence: own.slice(0, 5) });
  if (failed.length > own.length) r.add('info', 'failed-other', `${failed.length - own.length} file(s) from other sites failed to load.`, { evidence: failed.filter((f) => !own.includes(f)).slice(0, 5) });
  r.ran('JavaScript errors and failed files');
  if (robotsFile.state === 'ok') {
    const { rules } = rulesFor(parseRobots(robotsFile.body), 'Googlebot');
    const hidden = mobile.requests.filter((q) => ['Script', 'Stylesheet', 'XHR', 'Fetch'].includes(q.type) && q.url.startsWith(`${origin}/`) && !isAllowed(rules, q.url).allowed);
    if (hidden.length) r.add('check', 'blocked-resources', 'robots.txt blocks Googlebot from files this page uses. If they build the main content, Google cannot see it.', { evidence: [...new Set(hidden.map((q) => `${q.type} ${q.url}`))].slice(0, 5), source: DOCS.js });
    r.ran('Own scripts, styles, and data calls against robots.txt');
  } else if (robotsFile.state === 'missing') r.ran('Own files against robots.txt (there is none, so nothing is blocked)');
  else r.skip('Files blocked by robots.txt', `robots.txt was ${robotsFile.state}`);
  r.skip('Files on other hosts against their robots.txt', 'only this site\'s robots.txt was read');
  r.skip('Text that the design hides on phones', 'only text missing from the mobile page itself is counted');
  r.skip('Content behind a click, scroll, or login', 'the page was only opened');
  r.skip('What Googlebot itself renders', 'this is a normal browser; use URL Inspection in Search Console');
  return r;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await runCli(USAGE, async (argv) => {
    const { opts, rest } = parseArgs(argv, { json: 'flag' });
    if (rest.length !== 1) throw new Error('Give exactly one URL.');
    const target = parseTarget(rest[0], { keepHash: true });
    const browser = await launch();
    try {
      const report = await checkRender(target, browser);
      report.print(opts.json);
      return report.exitCode;
    } finally { await browser.close(); }
  });
}
