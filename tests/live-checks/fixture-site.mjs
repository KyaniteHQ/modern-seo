// A small local site with planted faults. Each page has one or more known problems,
// so tests can check that the tools report exactly those and nothing else.
import { createServer } from 'node:http';

const page = ({ head = '', body = '', title = 'A clear page title', canonical, lang = 'en' }) => (base, path) => ({
  type: 'text/html; charset=utf-8',
  body: `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">` +
    `${title === null ? '' : `<title>${title}</title>`}<meta name="description" content="What this page is about.">` +
    `${canonical === null ? '' : `<link rel="canonical" href="${canonical ?? base + path}">`}${head.replaceAll('BASE', base)}</head><body>${body.replaceAll('BASE', base)}</body></html>`,
});
const TEXT = '<main><h1>Road freight to Germany</h1><p>We run three trucks a week from Istanbul to Berlin. Transit takes five days, and customs papers are included in the price.</p></main>';

export const ROUTES = {
  '/robots.txt': (base) => ({ type: 'text/plain', body: `User-agent: GPTBot\nDisallow: /\n\nUser-agent: OAI-SearchBot\nDisallow: /private/\n\nUser-agent: *\nDisallow: /blocked\nDisallow: /private/\nAllow: /private/open\nDisallow: /never-crawl\n\nSitemap: ${base}/sitemap.xml\n` }),
  '/sitemap.xml': (base) => ({ type: 'application/xml', body: `<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', '/clean', '/noindex', '/orphan', '/gone', '/moved'].map((p) => `<url><loc>${base}${p}</loc></url>`).join('')}</urlset>` }),
  '/': page({ title: 'Fixture home', body: `${TEXT}<a href="/clean">Clean</a> <a href="/noindex">Noindex</a> <a href="/gone">Gone</a> <a href="/moved">Moved</a> <a href="/same-title-1">One</a> <a href="/same-title-2">Two</a> <a href="/en">English</a> <a href="/never-crawl">Never</a> <a href="https://other.example/">Elsewhere</a> <a href="/clean#part">Part</a>` }),
  '/clean': page({ body: `${TEXT}<a href="/">Home</a>`, head: '<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Organization","name":"Fixture"}]}</script>' }),
  '/noindex': page({ title: 'Hidden page', body: TEXT, head: '<meta name="ROBOTS" content="NoIndex, follow">' }),
  '/header-noindex': (base, path) => ({ ...page({ body: TEXT })(base, path), headers: { 'x-robots-tag': 'otherbot: nofollow, googlebot: noindex' } }),
  '/other-bot-header': (base, path) => ({ ...page({ body: TEXT })(base, path), headers: { 'x-robots-tag': 'otherbot: noindex, nofollow' } }),
  '/nosnippet': page({ body: TEXT, head: '<meta name="robots" content="max-snippet: 0">' }),
  '/partly-hidden': page({ body: `${TEXT}<p data-nosnippet>Internal note</p>` }),
  '/blocked': page({ body: TEXT, head: '<meta name="robots" content="noindex">' }),
  '/broken-head': page({ title: null, body: TEXT, canonical: '/broken-head', head: '<link rel="canonical" href="BASE/other"><script type="application/ld+json">{"@type": "Article",}</script>' }),
  '/two-titles': page({ body: `${TEXT}<svg><title>Icon</title></svg>`, head: '<title>Second title</title>' }),
  '/svg-title': page({ body: `${TEXT}<svg><title>Icon</title></svg>` }),
  '/faq': page({ body: TEXT, head: '<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage"}</script>' }),
  '/bad-hreflang': page({ body: TEXT, head: '<link rel="alternate" hreflang="en-UK" href="BASE/en"><link rel="alternate" hreflang="de" href="/de">' }),
  '/en': page({ title: 'English', body: `${TEXT}<a href="/de">Deutsch</a> <a href="/fr">Francais</a>`, head: '<link rel="alternate" hreflang="en" href="BASE/en"><link rel="alternate" hreflang="de" href="BASE/de"><link rel="alternate" hreflang="fr" href="BASE/fr">' }),
  '/de': page({ title: 'Deutsch', lang: 'de', body: TEXT, head: '<link rel="alternate" hreflang="de" href="BASE/de"><link rel="alternate" hreflang="en" href="BASE/en">' }),
  '/fr': page({ title: 'Francais', lang: 'fr', body: TEXT, head: '<link rel="alternate" hreflang="fr" href="BASE/fr">' }),
  '/same-title-1': page({ title: 'Shared title', body: TEXT.repeat(2) }),
  '/same-title-2': page({ title: 'Shared title', body: TEXT.repeat(2) }),
  '/orphan': page({ title: 'Orphan', body: TEXT }),
  '/never-crawl': page({ title: 'Must not be fetched', body: TEXT }),
  '/js-content': page({ title: 'App', body: '<div id="app"></div><script src="/app.js"></script>' }),
  '/app.js': () => ({ type: 'text/javascript', body: `setTimeout(() => { document.getElementById('app').innerHTML = ${JSON.stringify(TEXT)}; }, 300);` }),
  '/js-noindex': page({ body: `${TEXT}<script>const m=document.createElement('meta');m.name='robots';m.content='noindex';document.head.append(m)</script>` }),
  '/js-unhides': page({ body: `${TEXT}<script>document.querySelector('meta[name=robots]').remove()</script>`, head: '<meta name="robots" content="noindex">' }),
  '/js-canonical': page({ body: `${TEXT}<script>document.querySelector('link[rel=canonical]').href='/other'</script>` }),
  '/js-errors': page({ body: `${TEXT}<img src="/missing.png" alt=""><script>throw new Error('planted failure')</script>` }),
  '/fake-links': page({ body: `${TEXT}<a onclick="location='/clean'">Our prices</a><a id="top">Plain anchor</a>` }),
  '/script-blocked': page({ body: `${TEXT}<script src="/private/app.js"></script>` }),
  '/private/app.js': () => ({ type: 'text/javascript', body: '1' }),
  '/mobile-less': page({ title: 'Mobile', body: `${TEXT}<div id="more">Extra desktop paragraph about pallets, insurance, customs brokers, transit guarantees, refrigerated trailers, dangerous goods permits, and night delivery.</div><script>if (innerWidth < 600) { document.getElementById('more').remove(); document.title = 'Other title'; }</script>` }),
  '/wide': page({ body: `${TEXT}<div style="width:900px">Wide table</div>` }),
  '/lighthouse-bad': page({ title: null, body: `${TEXT}<form tooldescription="Sends a message"><input type="text" name="q"><button></button></form><a href="/clean">Click here</a>`, head: '<meta name="robots" content="noindex">' }),
  '/agent-good': page({ title: 'Search rooms', body: `<main><h1>Search rooms</h1><form method="post" action="/book"><label for="c">City</label><input id="c" name="city" style="height:30px"><label for="d">Arrival</label><input id="d" type="date" style="height:30px"><button type="button" style="height:30px" onclick="document.getElementById('o').textContent='Filters open'">Show filters</button><button style="height:30px">Continue</button></form><p id="o" role="status"></p></main>` }),
  '/agent-bad': page({ title: 'Bad form', body: `<main><h1>Bad form</h1><input id="x" style="height:30px;width:200px"><button style="width:30px;height:30px"></button><div role="button" onclick="1" style="width:90px;height:30px">Pick a date</div><div style="position:relative;width:120px;height:40px"><button style="width:120px;height:40px">Next step</button><div style="position:absolute;inset:0"></div></div><button style="width:12px;height:12px;padding:0;overflow:hidden">Tiny</button></main>` }),
  '/agent-header': page({ title: 'Header', body: `<header id="h" style="position:fixed;top:0;height:40px;transition:transform .3s"><a href="/clean" style="display:block;height:40px;width:80px">Prices</a></header><main style="padding-top:60px"><h1>Header</h1><div style="height:3000px"></div><button style="height:30px">Load more</button></main><script>let y=0;addEventListener('scroll',()=>{h.style.transform=scrollY>y?'translateY(-60px)':'none';y=scrollY})</script>` }),
  '/agent-list': page({ title: 'List', body: `<main><h1 id="t">Start</h1><div id="l"></div></main><script>if (location.hash === '#/results') { t.textContent = 'Results'; l.innerHTML = '<button style="height:30px">Select</button>'.repeat(4) + '<input type="range" style="height:30px">'; }</script>` }),
  '/agent-trap': page({ title: 'Trap', body: `<main><h1>Trap</h1><button style="height:30px" onkeydown="if (event.key === 'Tab') event.preventDefault()">Stay here</button><button style="height:30px">Never reached</button></main>` }),
  '/agent-sneaky': page({ title: 'Sneaky', body: `<main><h1>Sneaky</h1><button style="height:30px" onclick="fetch('/write',{method:'POST',body:'a'}).catch(()=>{});navigator.sendBeacon('/write','b');const x=new XMLHttpRequest();x.open('POST','/write');x.send('c');const f=document.createElement('form');f.method='post';f.action='/write';document.body.append(f);f.submit()">Show more</button></main>` }),
  '/agent-early': page({ title: 'Early', head: '<script>const f = window.fetch.bind(window); const s = HTMLFormElement.prototype.submit;</script>', body: `<main><h1>Early</h1><button style="height:30px" onclick="f('/write',{method:'POST',body:'a'}).catch(()=>{});const x=document.createElement('form');x.method='post';x.action='/write';document.body.append(x);s.call(x)">Show more</button></main>` }),
  '/agent-frame': page({ title: 'Frame', body: `<main><h1>Frame</h1><iframe title="Form" srcdoc="${'<input aria-label=x>'.repeat(15)}"></iframe><button style="height:30px">After</button></main>` }),
  '/agent-commit': page({ title: 'Commit', body: `<main><h1>Commit</h1>${['Unsubscribe', 'Close account', 'Konto löschen', 'Résilier', 'Add to cart', 'Siparişi tamamla'].map((n) => `<button type="button" style="height:30px" onclick="fetch('/pressed')">${n}</button>`).join('')}</main>` }),
  '/big': page({ body: `${TEXT}<!--${'x'.repeat(2.2 * 1024 * 1024)}-->` }),
  '/moved': () => ({ status: 302, headers: { location: '/moved-2' } }),
  '/moved-2': () => ({ status: 301, headers: { location: '/clean' } }),
  '/loop': () => ({ status: 301, headers: { location: '/loop-2' } }),
  '/loop-2': () => ({ status: 301, headers: { location: '/loop' } }),
  '/challenge': () => ({ status: 403, headers: { 'cf-mitigated': 'challenge' }, type: 'text/html', body: '<title>Just a moment...</title><meta name="robots" content="noindex">' }),
  '/file.pdf': () => ({ type: 'application/pdf', body: '%PDF-1.4' }),
  '/gone': () => ({ status: 404, type: 'text/html', body: '<title>Not found</title>' }),
};

export async function startFixture(routes = ROUTES) {
  const hits = [];
  const server = createServer(async (req, res) => {
    const path = new URL(req.url, 'http://x').pathname;
    hits.push({ method: req.method, path, at: Date.now() });
    const make = routes[path] ?? (() => ({ status: 404, type: 'text/html', body: '<title>Not found</title>' }));
    const { status = 200, type, headers = {}, body = '', delay = 0 } = make(`http://127.0.0.1:${server.address().port}`, path);
    if (delay) await new Promise((ok) => setTimeout(ok, delay).unref());
    res.writeHead(status, { ...(type && { 'content-type': type }), ...headers });
    res.end(body);
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  return { base: `http://127.0.0.1:${server.address().port}`, hits, close: () => new Promise((ok) => { server.closeAllConnections(); server.close(ok); }) };
}
