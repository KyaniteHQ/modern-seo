"""Lists Google's documentation pages and saves the raw answers."""

import gzip
import html
import json
import re
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ORIGIN = "https://developers.google.com"
SITEMAP = f"{ORIGIN}/sitemap.xml"
MENU_PAGES = ("/search/docs", "/crawling/docs/about-crawling")
CHANGE_LOG = "/search/updates"
AGENT = "docs-copy-refresh/1.0"


class CaptureError(Exception):
    pass


def in_scope(path):
    return (
        path == "/search/docs" or path.startswith(("/search/docs/", "/crawling/docs/"))
    ) and "." not in path.rsplit("/", 1)[-1]


def path_of(url):
    """The page path of a developers.google.com address, or None for any other address."""
    match = re.fullmatch(r"(?:https?://developers\.google\.com)?(/[^?#]*)(\?[^#]*)?(#.*)?", url)
    if not match or (match[2] and "hl=" in match[2]):
        return None
    return match[1].rstrip("/") or "/"


def request(url, attempts=4):
    """Returns (status, final address, body). Raises CaptureError when no answer arrives."""
    for attempt in range(attempts):
        try:
            asked = urllib.request.Request(
                url, headers={"User-Agent": AGENT, "Accept-Encoding": "gzip"}
            )
            with urllib.request.urlopen(asked, timeout=90) as answer:
                body = answer.read()
                if answer.headers.get("Content-Encoding") == "gzip":
                    body = gzip.decompress(body)
                return answer.status, answer.geturl(), body
        except urllib.error.HTTPError as error:
            if error.code in (404, 410):
                return error.code, error.geturl(), b""
            failure = f"HTTP {error.code}"
        except (OSError, EOFError) as error:
            failure = str(error)
        time.sleep(2**attempt)
    raise CaptureError(f"{url}: {failure}")


def pages_in_menu(text):
    found = set()
    for address in re.findall(r'href="([^"]+)"', text):
        path = path_of(html.unescape(address))
        if path and in_scope(path):
            found.add(path)
    return found


def body_of(url, get):
    status, _, body = get(url)
    if status != 200:
        raise CaptureError(f"{url}: HTTP {status}")
    return body.decode()


def addresses_in(url, element, get, containing=""):
    """The addresses in a sitemap file, and how many it has. Stops when it can't read all of them."""
    text = body_of(url, get)
    found = re.findall(r"<loc>([^<]*)</loc>", text)
    whole = f"<{element}" in text and text.rstrip().endswith(f"</{element}>")
    if not whole or not found or len(found) != text.count("<loc"):
        raise CaptureError(f"{url}: not a whole {element} file")
    return [html.unescape(a).strip() for a in found if containing in a], len(found)


def list_pages(get=request):
    """Returns the pages of the sitemap, those of the side menus, and the raw answers behind them."""
    parts, _ = addresses_in(SITEMAP, "sitemapindex", get)
    with ThreadPoolExecutor(4) as pool:
        read = list(pool.map(lambda url: addresses_in(url, "urlset", get, "/docs"), parts))
    found = [address for addresses, _ in read for address in addresses]
    menus = [body_of(ORIGIN + path, get) for path in MENU_PAGES]
    for path, text in zip(MENU_PAGES, menus):
        side = re.search(r"<devsite-book-nav.*?</devsite-book-nav>", text, re.DOTALL)
        section = path.rpartition("/docs")[0] + "/docs/"
        if not side or not any(page.startswith(section) for page in pages_in_menu(side[0])):
            raise CaptureError(f"{path}: no whole side menu")
    sitemap = {path for path in map(path_of, found) if path and in_scope(path)}
    menu = set().union(*map(pages_in_menu, menus))
    if not sitemap:
        raise CaptureError("the sitemap lists no documentation page")
    counts = {url: count for url, (_, count) in zip(parts, read)}
    raw = {
        "sitemap.txt": "\n".join(found),
        "sitemap-parts.json": json.dumps(counts, indent=1),
        "menus.html": "\n".join(menus),
    }
    return sitemap, menu, raw


def file_of(path):
    return path.lstrip("/") + ".md"


def save_page(path, folder, get=request):
    """Saves both versions of a page. Returns where Google sent the request."""
    status, final, page = get(ORIGIN + path)
    if status != 200:
        return {"status": status, "final": final}
    landed = path_of(final)
    if landed == path:
        code, _, markdown = get(f"{ORIGIN}{path}.md.txt")
        if code != 200:
            raise CaptureError(f"{path}: no Markdown version (HTTP {code})")
        for kind, body in (("html", page), ("md", markdown)):
            target = folder / kind / file_of(path)
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(body)
    return {"status": status, "final": final}


def ask(paths, action):
    with ThreadPoolExecutor(6) as pool:
        return dict(zip(paths, pool.map(action, paths)))


def old_addresses(folder, answers):
    """Documentation addresses that a saved article links to and that were not asked yet."""
    found = set()
    for file in (folder / "html").rglob("*.md"):
        article = file.read_text().partition("devsite-article-body")[2]
        found |= pages_in_menu(article)
    return sorted(found - set(answers))


def capture(folder, known=(), get=request):
    """Saves every listed page, and asks each known page that is no longer listed."""
    folder = Path(folder)
    sitemap, menu, raw = list_pages(get)
    listed = sitemap | menu | {CHANGE_LOG}
    answers, todo = {}, listed | set(known)
    while todo:
        answers |= ask(sorted(todo), lambda path: save_page(path, folder, get))
        landed = {path_of(a["final"]) for a in answers.values() if a["status"] == 200}
        todo = {p for p in landed if p and in_scope(p)} - set(answers)
    old = ask(old_addresses(folder, answers), lambda path: get(ORIGIN + path)[:2])
    record = {
        "listed": sorted(listed),
        "answers": answers,
        "old": {path: {"status": s, "final": f} for path, (s, f) in old.items()},
    }
    for name, text in raw.items():
        (folder / name).write_text(text)
    (folder / "capture.json").write_text(json.dumps(record, indent=1, sort_keys=True))
    return record
