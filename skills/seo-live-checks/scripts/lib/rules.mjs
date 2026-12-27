// Rules shared by the page check, the browser check, and the crawl.
import { NOT_CANONICAL } from './html.mjs';
import { normalize } from './robots.mjs';

export const DOCS = {
  robotsMeta: 'https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag',
  noindex: 'https://developers.google.com/search/docs/crawling-indexing/block-indexing',
  robotsTxt: 'https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec',
  technical: 'https://developers.google.com/search/docs/essentials/technical',
  canonical: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls',
  hreflang: 'https://developers.google.com/search/docs/specialty/international/localized-versions',
  redirects: 'https://developers.google.com/search/docs/crawling-indexing/301-redirects',
  siteMove: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes',
  title: 'https://developers.google.com/search/docs/appearance/title-link',
  snippet: 'https://developers.google.com/search/docs/appearance/snippet',
  sitemap: 'https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap',
  sizeLimit: 'https://developers.google.com/search/docs/crawling-indexing/googlebot',
  head: 'https://developers.google.com/search/docs/crawling-indexing/valid-page-metadata',
  js: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics',
  mobile: 'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing',
  links: 'https://developers.google.com/search/docs/crawling-indexing/links-crawlable',
  sdGallery: 'https://developers.google.com/search/docs/appearance/structured-data/search-gallery',
  richResultsTest: 'https://search.google.com/test/rich-results',
};

const VALUES = /^(max-snippet|max-image-preview|max-video-preview|unavailable_after)$/i;

/**
 * Indexing rules that apply to Google, from the X-Robots-Tag lines and the robots and googlebot
 * meta tags. A name before the rules of a header line holds for that line only.
 */
export function googleDirectives(headerLines, robotsMeta) {
  const found = [];
  // A date can hold a comma ("Friday, 25-Jun-10"), which does not separate rules.
  const split = (text) => text.replace(/\b((?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?),/gi, '$1').split(',');
  const push = (where, part) => { const rule = part.trim().toLowerCase().replace(/\s*:\s*/, ':'); if (rule) found.push({ rule, where }); };
  for (const line of headerLines ?? []) {
    let agent = null;
    for (const part of split(line)) {
      const m = part.match(/^\s*([a-z0-9_-]+)\s*:\s*(.*)$/i);
      const named = m && !VALUES.test(m[1]);
      if (named) agent = m[1].toLowerCase();
      if (agent === null || agent === 'googlebot') push('X-Robots-Tag', named ? m[2] : part);
    }
  }
  for (const m of robotsMeta) split(m.content).forEach((part) => push(`meta ${m.agent}`, part));
  const where = (...rules) => found.find((f) => rules.includes(f.rule))?.where ?? null;
  const date = found.find((f) => f.rule.startsWith('unavailable_after:'));
  const until = date ? Date.parse(date.rule.slice('unavailable_after:'.length)) : NaN;
  const expired = until < Date.now() ? `${date.where}, ${date.rule}` : null;
  return { all: found, noindex: where('noindex', 'none') ?? expired, until: until >= Date.now() ? new Date(until).toISOString() : null, nosnippet: where('nosnippet', 'max-snippet:0') };
}

// The Library of Congress list of ISO 639-1, and the ISO 3166-1 alpha-2 codes. Google supports no others.
const LANGUAGES = new Set('aa ab ae af ak am an ar as av ay az ba be bg bi bm bn bo br bs ca ce ch co cr cs cu cv cy da de dv dz ee el en eo es et eu fa ff fi fj fo fr fy ga gd gl gn gu gv ha he hi ho hr ht hu hy hz ia id ie ig ii ik io is it iu ja jv ka kg ki kj kk kl km kn ko kr ks ku kv kw ky la lb lg li ln lo lt lu lv mg mh mi mk ml mn mr ms mt my na nb nd ne ng nl nn no nr nv ny oc oj om or os pa pi pl ps pt qu rm rn ro ru rw sa sc sd se sg si sk sl sm sn so sq sr ss st su sv sw ta te tg th ti tk tl tn to tr ts tt tw ty ug uk ur uz ve vi vo wa wo xh yi yo za zh zu'.split(' '));
const REGIONS = new Set('AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' '));

/** ISO 639-1 language, optional ISO 15924 script, optional ISO 3166-1 alpha-2 region, or x-default. */
export function hreflangProblem(code) {
  if (/^x-default$/i.test(code)) return null;
  const [language, ...rest] = code.split('-');
  if (!LANGUAGES.has(language.toLowerCase())) return `starts with "${language}", which is not an ISO 639-1 language code`;
  if (/^[a-z]{4}$/i.test(rest[0] ?? '')) rest.shift();
  if (!rest.length) return null;
  const region = rest.join('-');
  if (region.toUpperCase() === 'UK') return 'uses region "UK"; the code for the United Kingdom is "GB"';
  return REGIONS.has(region.toUpperCase()) ? null : `uses region "${region}", which is not an ISO 3166-1 alpha-2 country code`;
}

/** Reads Link header lines: [{ url, rel, hreflang }]. `url` is null when the address is not valid. */
export function parseLinks(lines, base) {
  const links = [];
  for (const [, raw, rest] of lines.join(', ').matchAll(/<([^>]*)>((?:\s*;\s*[\w*-]+(?:\s*=\s*(?:"[^"]*"|[^\s;,"]*))?)*)/g)) {
    const attrs = {};
    for (const [, name, quoted, bare] of rest.matchAll(/;\s*([\w*-]+)(?:\s*=\s*(?:"([^"]*)"|([^\s;,"]*)))?/g)) attrs[name.toLowerCase()] ??= quoted ?? bare ?? '';
    let url;
    try { url = new URL(raw, base).href; } catch { url = null; }
    links.push({ raw, url, attrs, rel: (attrs.rel ?? '').toLowerCase().split(/\s+/), hreflang: attrs.hreflang ?? null });
  }
  return links;
}

/** Every canonical and hreflang that Google reads for a page: in <head> and in Link headers. */
export function linkFacts(facts, headers, pageUrl) {
  const links = parseLinks(headers.all('link'), pageUrl);
  return {
    canonicals: [...facts.canonicals, ...links.filter((l) => l.rel.includes('canonical') && !NOT_CANONICAL.some((a) => a in l.attrs)).map(({ raw, url }) => ({ raw, url }))],
    hreflang: [...facts.hreflang, ...links.filter((l) => l.rel.includes('alternate') && l.hreflang).map(({ raw, url, hreflang }) => ({ lang: hreflang, raw, url }))],
  };
}

export const isAbsolute = (href) => /^https?:\/\//i.test(href);
/** An address without its #part, in one spelling: %d0 and %D0 are the same. */
export const plainUrl = (u) => { const x = new URL(u); return x.origin + normalize(x.pathname + x.search); };
export const sameUrl = (a, b) => { try { return plainUrl(a) === plainUrl(b); } catch { return false; } };
export const RETIRED_RICH_RESULTS = { FAQPage: '2026-05-07', HowTo: '2023-09-13' };
export const GOOGLEBOT_LIMIT = 2 * 1024 * 1024;
