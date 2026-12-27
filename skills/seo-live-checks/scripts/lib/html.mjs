// A small, tolerant HTML reader. It covers what the checks need (tags, attributes,
// text) without installing a parser. It is not a full HTML5 parser.
import { decodeEntities } from './entities.mjs';

const RAW_TEXT = new Set(['script', 'style', 'noscript', 'template', 'textarea', 'title']);
const HIDDEN_TEXT = new Set(['script', 'style', 'noscript', 'template', 'title']);
// Google: "Once Google detects one of these invalid elements, it assumes the end of the <head> element".
const HEAD_ELEMENTS = new Set(['title', 'meta', 'link', 'script', 'style', 'base', 'noscript', 'template', 'html', 'head']);
const SPACE = /[\t\n\f\r ]/;

/** Reads the attributes that start at `at`. Returns { attrs, end }, or null when the tag never closes. */
function readTag(html, at) {
  const attrs = {};
  const n = html.length;
  let i = at;
  while (i < n) {
    while (i < n && (SPACE.test(html[i]) || html[i] === '/')) i++;
    if (html[i] === '>') return { attrs, end: i + 1 };
    const start = i++;
    while (i < n && !SPACE.test(html[i]) && !'/>='.includes(html[i])) i++;
    const name = html.slice(start, i).toLowerCase();
    while (i < n && SPACE.test(html[i])) i++;
    let value = '';
    if (html[i] === '=') {
      i++;
      while (i < n && SPACE.test(html[i])) i++;
      const quote = html[i] === '"' || html[i] === "'" ? html[i] : null;
      if (quote) i++;
      const from = i;
      if (quote) {
        i = html.indexOf(quote, i);
        if (i < 0) return null;
      } else while (i < n && !SPACE.test(html[i]) && html[i] !== '>') i++;
      value = decodeEntities(html.slice(from, i));
      if (quote) i++;
    }
    if (!(name in attrs)) attrs[name] = value;
  }
  return null;
}

/**
 * Returns { tags: [{ name, attrs, content?, inHead }], text, headEnd }. `content` is set for raw-text
 * elements. `headEnd` is what ended the <head>: "body", an element that may not be there, or "text".
 * Walks forward once, as browsers do, so broken HTML can't make it slow.
 */
export function parseHtml(html) {
  const tags = [];
  const text = [];
  let headEnd = null;
  let at = 0;
  const addText = (from, to) => {
    const part = html.slice(from, to);
    text.push(part);
    if (!headEnd && /[^\s\uFEFF]/.test(part)) headEnd = 'text';
  };
  while (at < html.length) {
    const open = html.indexOf('<', at);
    if (open < 0) { addText(at, html.length); break; }
    addText(at, open);
    if (html.startsWith('<!--', open)) {
      const end = html.indexOf('-->', open + 4);
      at = end < 0 ? html.length : end + 3;
      continue;
    }
    const next = html[open + 1] ?? '';
    const closing = next === '/';
    let i = open + (closing ? 2 : 1);
    if (!/[a-z]/i.test(html[i] ?? '')) {
      if (closing || next === '!' || next === '?') {
        const end = html.indexOf('>', open);
        at = end < 0 ? html.length : end + 1;
      } else { addText(open, open + 1); at = open + 1; }
      continue;
    }
    const start = i;
    while (i < html.length && !SPACE.test(html[i]) && html[i] !== '/' && html[i] !== '>') i++;
    const name = html.slice(start, i).toLowerCase();
    const read = readTag(html, i);
    if (!read) break;
    at = read.end;
    text.push(' ');
    if (closing) continue;
    if (!headEnd && !HEAD_ELEMENTS.has(name)) headEnd = name;
    const tag = { name, attrs: read.attrs, inHead: !headEnd };
    tags.push(tag);
    // A <template shadowrootmode> is text of the page that the server sent: declarative shadow DOM.
    if (RAW_TEXT.has(name) && !('shadowrootmode' in tag.attrs)) {
      const close = new RegExp(`</${name}(?=[\\s/>])[^>]*>`, 'gi');
      close.lastIndex = at;
      const end = close.exec(html);
      tag.content = html.slice(at, end ? end.index : html.length);
      if (!HIDDEN_TEXT.has(name)) text.push(tag.content);
      at = end ? close.lastIndex : html.length;
    }
  }
  return { tags, headEnd, text: decodeEntities(text.join('')).replace(/\s+/g, ' ').trim() };
}

const squash = (s) => decodeEntities(s ?? '').replace(/\s+/g, ' ').trim();
// Google: canonicals "with hreflang, lang, media, and type attributes are not used for canonicalization".
export const NOT_CANONICAL = ['hreflang', 'lang', 'media', 'type'];
const relHas = (t, v) => (t.attrs.rel ?? '').toLowerCase().split(/\s+/).includes(v);

function jsonLdTypes(node, out = new Set()) {
  if (Array.isArray(node)) node.forEach((n) => jsonLdTypes(n, out));
  else if (node && typeof node === 'object') {
    [].concat(node['@type'] ?? []).forEach((t) => out.add(String(t)));
    if (node['@graph']) jsonLdTypes(node['@graph'], out);
  }
  return out;
}

/** "5; url=/new" from a refresh tag or header: { seconds, url }, or null when it only reloads the page. */
export function parseRefresh(value, base) {
  const m = /^\s*(\d*)(?:\.\d*)?\s*(?:[;,]|\s)\s*(?:url\s*=\s*)?(?:"([^"]*)|'([^']*)|(.*))/i.exec(value ?? '');
  const raw = (m?.[2] ?? m?.[3] ?? m?.[4] ?? '').trim();
  if (!raw) return null;
  try { return { seconds: Number(m[1]), url: new URL(raw, base).href }; } catch { return null; }
}

/** Pulls the SEO facts out of a page. URLs are resolved against <base href> or the page URL. */
export function extractFacts(html, pageUrl) {
  const { tags, text, headEnd } = parseHtml(html);
  const baseTag = tags.find((t) => t.name === 'base' && t.attrs.href);
  let base = pageUrl;
  try { if (baseTag) base = new URL(baseTag.attrs.href, pageUrl).href; } catch { /* a base that is no address has no effect */ }
  const resolve = (href) => { try { return new URL(href, base).href; } catch { return null; } };
  // Only <head> counts, also for titles: <title> inside inline SVG is an accessible name.
  const head = tags.filter((t) => t.inHead);
  const late = tags.filter((t) => !t.inHead);
  const meta = (name, from = head) => from.filter((t) => t.name === 'meta' && (t.attrs.name ?? '').toLowerCase() === name).map((t) => t.attrs.content ?? '');
  const links = (from, rel) => from.filter((t) => t.name === 'link' && relHas(t, rel));
  const canonicals = (from) => links(from, 'canonical').filter((t) => !NOT_CANONICAL.some((a) => a in t.attrs)).map((t) => ({ raw: t.attrs.href ?? '', url: resolve(t.attrs.href ?? '') }));
  const hreflang = (from) => links(from, 'alternate').filter((t) => t.attrs.hreflang).map((t) => ({ lang: t.attrs.hreflang, raw: t.attrs.href ?? '', url: resolve(t.attrs.href ?? '') }));
  const jsonLd = tags.filter((t) => t.name === 'script' && /^application\/ld\+json/i.test((t.attrs.type ?? '').trim())).map((t) => {
    try { return { ok: true, types: [...jsonLdTypes(JSON.parse(t.content))] }; } catch (e) { return { ok: false, error: e.message, types: [] }; }
  });
  return {
    titles: head.filter((t) => t.name === 'title').map((t) => squash(t.content)),
    descriptions: meta('description').map(squash),
    // Google "will respect robots meta tags in the body section of an HTML document as well".
    robotsMeta: ['robots', 'googlebot'].flatMap((n) => meta(n, tags).map((content) => ({ agent: n, content }))),
    viewport: meta('viewport', tags)[0] ?? null,
    refresh: tags.filter((t) => t.name === 'meta' && /^\s*refresh\s*$/i.test(t.attrs['http-equiv'] ?? '')).map((t) => parseRefresh(t.attrs.content, base)).find(Boolean) ?? null,
    lang: tags.find((t) => t.name === 'html')?.attrs.lang ?? null,
    canonicals: canonicals(head),
    hreflang: hreflang(head),
    headEnd,
    /** Tags that Google reads only in <head>, found after it ended. */
    outsideHead: {
      canonical: canonicals(late).map((c) => c.raw),
      hreflang: hreflang(late).map((h) => h.lang),
      description: meta('description', late),
    },
    h1Count: tags.filter((t) => t.name === 'h1').length,
    jsonLd,
    links: tags.filter((t) => t.name === 'a' && t.attrs.href !== undefined).map((t) => ({ raw: t.attrs.href, url: resolve(t.attrs.href), rel: t.attrs.rel ?? '' })),
    anchorsWithoutHref: tags.filter((t) => t.name === 'a' && t.attrs.href === undefined && (t.attrs.onclick !== undefined || t.attrs.role === 'link')).length,
    hasScripts: tags.some((t) => t.name === 'script' && !/json/i.test(t.attrs.type ?? '')),
    text,
    words: words(text).length,
  };
}

// Scripts written without spaces between words count by character.
const NO_SPACES = ['Han', 'Hiragana', 'Katakana', 'Thai', 'Lao', 'Khmer', 'Myanmar'].map((s) => `\\p{Script=${s}}`).join('');
const WORD = new RegExp(`[${NO_SPACES}]|(?:(?![${NO_SPACES}])[\\p{L}\\p{N}])+`, 'gu');
/** Words, for counting and comparing texts. */
export const words = (text) => text.toLowerCase().match(WORD) ?? [];
