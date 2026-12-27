// robots.txt matching as Google documents it (updated 2026-12-04):
// https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec

const MAX_BYTES = 500 * 1024; // Google ignores anything after 500 KiB.

export function parseRobots(body) {
  const lines = Buffer.from(body).subarray(0, MAX_BYTES).toString('utf8').replace(/^\uFEFF/, '').split(/\r\n|\r|\n/);
  const groups = [];
  const sitemaps = [];
  let current = null;
  let collectingAgents = false;
  for (const line of lines) {
    // Plain cuts instead of a pattern, so that no line can make this slow.
    const text = line.split('#', 1)[0];
    const colon = text.indexOf(':');
    const key = text.slice(0, Math.max(colon, 0)).trim().toLowerCase();
    if (!key) continue;
    const value = text.slice(colon + 1).trim();
    if (key === 'sitemap') { sitemaps.push(value); continue; }
    if (key === 'user-agent') {
      if (!collectingAgents) { current = { agents: [], rules: [], crawlDelay: null }; groups.push(current); }
      current.agents.push(value.toLowerCase());
      collectingAgents = true;
    } else if (current && (key === 'allow' || key === 'disallow')) {
      collectingAgents = false;
      if (value) current.rules.push({ allow: key === 'allow', path: value });
    } else if (current && key === 'crawl-delay') {
      // Not a rule for Google, so it must not end the list of user agents ("Grouping of rules").
      if (value && Number(value) >= 0) current.crawlDelay = Number(value);
    }
  }
  return { groups, sitemaps };
}

/** The merged rules for a token. `named` says whether robots.txt names that token itself. */
export function rulesFor(robots, token) {
  const t = token.toLowerCase();
  let groups = robots.groups.filter((g) => g.agents.some((a) => a.replace(/[/*].*$/, '') === t && a !== '*'));
  const named = groups.length > 0;
  if (!named) groups = robots.groups.filter((g) => g.agents.includes('*'));
  return { named, rules: groups.flatMap((g) => g.rules), crawlDelay: groups.map((g) => g.crawlDelay).find((d) => d !== null) ?? null };
}

/** One spelling for each address: raw characters are encoded, needlessly encoded ones are decoded. */
export const normalize = (p) => {
  const encoded = p.replace(/[^\x21\x23-\x3B\x3D\x3F-\x5B\x5D\x5F\x61-\x7A\x7E]+/g, (s) => encodeURIComponent(s.toWellFormed?.() ?? s));
  return encoded.replace(/%[0-9a-f]{2}/gi, (h) => {
    const c = String.fromCharCode(parseInt(h.slice(1), 16));
    return /[A-Za-z0-9\-._~]/.test(c) ? c : h.toUpperCase();
  });
};

/** A rule as Google compares it: "The trailing wildcard is ignored." Its length decides which rule wins. */
const pattern = (path) => normalize(path).replace(/\*+$/, '');

/** Glob match from the start of the path. Walks the text once for each part, so no rule can make it slow. */
function matches(rule, path) {
  const anchored = rule.endsWith('$');
  const parts = (anchored ? rule.slice(0, -1) : rule).split('*');
  if (!path.startsWith(parts[0])) return false;
  let at = parts[0].length;
  if (parts.length === 1) return !anchored || at === path.length;
  for (const part of parts.slice(1, anchored ? -1 : undefined)) {
    const found = path.indexOf(part, at);
    if (found < 0) return false;
    at = found + part.length;
  }
  const last = parts.at(-1);
  return !anchored || (path.endsWith(last) && path.length - last.length >= at);
}

/** Longest matching rule wins; on a tie the least restrictive (allow) wins. */
export function isAllowed(rules, url) {
  const u = new URL(url);
  const path = normalize(u.pathname + u.search);
  if (path === '/robots.txt') return { allowed: true, rule: null };
  let best = null;
  for (const r of rules) {
    if (!r.path.startsWith('/') && !r.path.startsWith('*')) continue;
    const rule = pattern(r.path);
    if (!matches(rule, path)) continue;
    if (!best || rule.length > best.length || (rule.length === best.length && r.allow)) best = { ...r, length: rule.length };
  }
  return { allowed: best ? best.allow : true, rule: best ? `${best.allow ? 'Allow' : 'Disallow'}: ${best.path}` : null };
}

/** Crawlers worth reporting, what blocking affects, and the documented fallback if the token isn't named. */
export const CRAWLERS = [
  { token: 'Googlebot', use: 'Google Search, AI Overviews, AI Mode', kind: 'search' },
  { token: 'Bingbot', use: 'Bing, Microsoft Copilot', kind: 'search' },
  { token: 'OAI-SearchBot', use: 'ChatGPT search', kind: 'search' },
  { token: 'Claude-SearchBot', use: 'Claude search', kind: 'search' },
  { token: 'PerplexityBot', use: 'Perplexity', kind: 'search' },
  { token: 'Applebot', use: 'Siri, Spotlight, Safari', kind: 'search', fallback: 'Googlebot' },
  { token: 'Google-Extended', use: 'Gemini training and Gemini app grounding (not Search)', kind: 'ai-control' },
  { token: 'GPTBot', use: 'OpenAI training', kind: 'ai-control' },
  { token: 'ClaudeBot', use: 'Anthropic training', kind: 'ai-control' },
  { token: 'CCBot', use: 'Common Crawl datasets', kind: 'ai-control' },
];

export function crawlerAccess(robots, url) {
  return CRAWLERS.map((c) => {
    let r = rulesFor(robots, c.token);
    let via = r.named ? c.token : '*';
    if (!r.named && c.fallback) {
      const f = rulesFor(robots, c.fallback);
      if (f.named) { r = f; via = c.fallback; }
    }
    return { ...c, ...isAllowed(r.rules, url), via };
  });
}
