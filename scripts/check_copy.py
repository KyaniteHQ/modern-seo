"""Compares the copy of the docs with Google's own answers.

Shares no code with the scripts that make the copy, so that one mistake can't hide in both.

  check_copy.py COPY            pages, index, contents lists and local links, without internet
  check_copy.py COPY CAPTURE    also every page, word, code block and link against saved answers
"""

import difflib
import html
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, unquote, urljoin

SITE = "https://developers.google.com"
TICK = "`"
WORD = re.compile(r"[^\W_]+|[✓✗]")
SIGNS = {"compare-yes": "✓", "compare-no": "✗"}
LIST_NUMBER = re.compile(r"^([ >]*(?:- +)*)(?:\d+\. +)+", re.M)
CALLOUT = re.compile(r"\[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]")
MARK = re.compile(r"\{#[^\s{}]+\}")
# Everything in a line of the copy that is not plain text.
INLINE = re.compile(
    rf"(?<!{TICK})(?P<ticks>{TICK}+)(?!{TICK})(?P<code>.*?)(?<!{TICK})(?P=ticks)(?!{TICK})"
    rf"|{MARK.pattern}|{CALLOUT.pattern}|<br>|(?P<open>!?\[)|(?P<close>\])(?:\((?P<to>[^()\s]*)\))?",
    re.DOTALL,
)
COLUMN = re.compile(r"<!-- column: (.*) -->")
SHARED = re.compile(r"<!-- (.*): as in the row above -->")
UNSEEN = set(
    "script style button form input textarea select label template noscript devsite-feedback "
    "devsite-hats-survey devsite-dynamic-content "
    "devsite-select".split()
)
EMPTY = set("area base br col embed hr img input link meta source track wbr".split())
# Words in Google's Markdown but not on its web page, or the other way round, per page.
KNOWN = Path(__file__).with_name("known_differences.json")


class Article(HTMLParser):
    """The article as a flat list: words, code, table cells, and where links and images stand."""

    def __init__(self, page, addresses):
        super().__init__(convert_charrefs=True)
        self.page, self.addresses = page, addresses
        self.tokens, self.ids, self.depth = [], set(), 0
        self.unseen = self.found = 0
        self.code, self.code_links, self.open = None, [], []
        self.form_text, self.tables, self.table_count = [], [], 0

    def handle_starttag(self, tag, attributes):
        given = dict(attributes)
        if not self.depth:
            if "devsite-article-body" in (given.get("class") or "").split():
                self.depth, self.found = 1, self.found + 1
            return
        if tag == "div":
            self.depth += 1
        self.ids.update((given.get("id") or "").split())
        if tag == "a":
            self.ids.update((given.get("name") or "").split())
        if tag == "input":
            self.form_text += words(given.get("value"))
        if tag in EMPTY:
            if self.unseen:
                return
        else:
            hides = tag in UNSEEN or given.get("aria-hidden") == "true"
            self.unseen += hides
            self.open.append((tag, tag == "a" and "href" in given and not self.unseen, hides))
            if self.unseen:
                return
        for name in (given.get("class") or "").split():
            self.tokens += words(SIGNS.get(name))
        if tag == "table":
            self.table_count += 1
            self.tables.append(Table(str(self.table_count)))
        elif tag == "tr" and self.tables:
            self.tables[-1].end_row(self.tokens)
        elif tag in ("td", "th") and self.tables:
            self.tables[-1].cells.append((len(self.tokens), tag, given))
        if tag in ("br", "img") or (tag == "code" and not self.in_code(1)):
            self.tokens.append(("inline", ""))
        if tag == "pre":
            self.code, self.code_links = [], []
        elif tag == "br" and self.code is not None:
            self.code.append("\n")
        elif tag == "img" and self.code is None:
            self.tokens += [("image", self.lead(given.get("src") or "")), *words(given.get("alt"))]
        elif tag == "devsite-video" and given.get("video-id"):
            address = "https://www.youtube.com/watch?v=" + given["video-id"]
            self.tokens += [("link", address), ("word", "video"), ("end", "")]
        elif tag == "a" and "href" in given:
            target = self.lead(given["href"])
            (self.tokens if self.code is None else self.code_links).append(("link", target))

    def in_code(self, ignored=0):
        return any(name == "code" for name, *_ in self.open[: len(self.open) - ignored])

    def lead(self, address):
        return self.addresses.lead(self.page, address)

    def handle_endtag(self, tag):
        if not self.depth:
            return
        if tag == "div":
            self.depth -= 1
        if tag in [name for name, *_ in self.open]:
            self.close_element(tag)

    def close_element(self, tag):
        """Closes the element and everything still open in it, as a browser does."""
        name = None
        while name != tag:
            name, is_link, hides = self.open.pop()
            self.unseen -= hides
            if name in ("tr", "table") and self.tables and not self.unseen:
                self.tables[-1].end_row(self.tokens)
                if name == "table":
                    self.tables.pop()
            if name == "pre" and self.code is not None:
                self.tokens += [
                    ("code", code_lines("".join(self.code).split("\n"))),
                    *self.code_links,
                ]
                self.code = None
            elif is_link and self.code is None:
                self.tokens.append(("end", ""))

    def handle_data(self, data):
        if self.open and self.open[-1][0] == "textarea":
            self.form_text += words(data)
        if self.depth and not self.unseen:
            if self.code is not None:
                self.code.append(data)
            elif self.in_code() and self.tokens[-1][0] == "inline":
                self.tokens[-1] = ("inline", self.tokens[-1][1] + data)
            elif self.in_code():
                self.tokens.append(("inline", data))
            else:
                self.tokens += words(data)


class Table:
    """Puts a token with the column's name before each cell, and one for each cell from above."""

    def __init__(self, number):
        self.number = number
        self.cells, self.names, self.filled = [], {}, {}

    def end_row(self, tokens):
        if not self.cells:
            return
        shared = sorted(column for column in self.filled if self.names.get(column))
        free = (n for n in range(1000) if n not in self.filled)
        taken, columns = {}, []
        for _, _, given in self.cells:
            across, down = (int(given.get(way) or 1) for way in ("colspan", "rowspan"))
            mine = [next(free) for _ in range(across)]
            columns.append(mine[0])
            taken |= dict.fromkeys(mine, down)
        starts = [start for start, _, _ in self.cells]
        parts = [
            [token for token in tokens[a:b] if token != ("inline", "")]
            for a, b in zip(starts, [*starts[1:], len(tokens)])
        ]
        if all(tag == "th" for _, tag, _ in self.cells):
            if sum(map(bool, parts)) > 1:
                self.names = {c: name_of(part) for c, part in zip(columns, parts)}
        else:
            for start, column, part in reversed(list(zip(starts, columns, parts))):
                name = self.names.get(column)
                if not name:
                    tokens.insert(start, ("unnamed", self.number))
                elif part:
                    tokens.insert(start, ("cell", name))
            if any(parts):
                tokens[starts[0] : starts[0]] = [("shared", self.names[c]) for c in shared]
        self.filled = {c: left - 1 for c, left in (self.filled | taken).items() if left > 1}
        self.cells = []


def name_of(tokens):
    return " ".join(w for k, v in tokens if k in ("word", "inline") for w in WORD.findall(v))


def words(text):
    return [("word", w) for w in WORD.findall(text or "")]


def code_lines(lines):
    return "\n".join(line.rstrip() for line in lines).strip("\n")


def same_form(address):
    """One spelling for each address. Escapes that change the meaning, such as %2F, stay."""
    address = quote(address, safe="%/:?#[]@!$&'*+,;=~")
    plain = lambda m: chr(int(m[1], 16)) if re.match(r"[\w.~-]", chr(int(m[1], 16)), re.A) else m[0]
    return re.sub(
        "%([0-9A-Fa-f]{2})", lambda m: plain(m).upper() if plain(m) == m[0] else plain(m), address
    )


def exact(tokens):
    tokens = [(k, " ".join(v.split()) if k == "inline" else v) for k, v in tokens]
    return [token for token in tokens if token != ("inline", "")]


def with_cells_as_in(found, expected):
    """Cells without a column name are marked in the copy only where the table has "|" signs."""
    out, marked = [], {}
    for kind, value in expected:
        if kind == "unnamed":
            at = len(out)
            if not marked.setdefault(value, found[at : at + 1] == [("unnamed", "")]):
                continue
            value = ""
        out.append((kind, value))
    return out


class Addresses:
    """Follows a link the way a browser does, with the redirects saved in the capture."""

    def __init__(self, record):
        self.redirects = {}
        for path, answer in (record["old"] | record["answers"]).items():
            if answer["status"] == 200:
                self.redirects[path] = answer["final"]
        self.pages = {p for p in record["answers"] if self.redirects.get(p) == SITE + p}

    def lead(self, page, address):
        address = urljoin(SITE + page, address.strip())
        if not re.match(r"https?://developers\.google\.com(?![\w.-])", address):
            return same_form(address)
        address = re.sub(r"^http:", "https:", address)
        rest, _, section = address.partition("#")
        if "hl=" in rest:
            return same_form(address)
        path = rest.partition("?")[0][len(SITE) :].rstrip("/")
        final, _, landed = self.redirects.get(path, "").partition("#")
        if final[len(SITE) :] in self.pages:
            rest, section = final, landed or section
        return same_form(rest + ("#" + section if section else ""))


class Copy:
    """One file of the copy, read back into the same flat list."""

    def __init__(self, folder, name):
        self.folder, self.name = folder, name
        text = (folder / name).read_text()
        head = re.match(r"---\nsource: (\S+)\nupdated: ([^\n]+)\nchanged: [^\n]+ see NOTICE\n---\n", text)
        if not head:
            raise ValueError("no front matter")
        self.source, self.updated = head.groups()
        self.lines = text.split("\n")
        self.body = text[head.end() :]
        self.contents = []
        listed = re.match(
            r"\n<!-- contents: .*?\n(.*?)\n<!-- end of contents -->\n", self.body, re.S
        )
        if listed:
            self.contents, self.body = listed[1].split("\n"), self.body[listed.end() :]
        self.ids, self.tokens, self.links = set(), [], []
        self.read()

    def read(self):
        prose, rows, fence, code, indent = [], [], "", [], 0

        def flush():
            self.prose("\n".join(prose))
            self.table(rows)
            prose.clear()
            rows.clear()

        for line in self.body.split("\n"):
            bare = re.sub(r"^[\s>]*(?:(?:[-*]|\d+\.) )*(?:\{#\S+\} ?)*", "", line)
            opened = re.match(TICK + "{3,}", bare)
            note = COLUMN.fullmatch(bare) or SHARED.fullmatch(bare)
            if fence:
                if line[indent:].strip() == fence:
                    self.tokens.append(("code", code_lines(code)))
                    fence = ""
                else:
                    code.append(line[indent:])
                continue
            if bool(rows) != bare.startswith("|"):
                flush()
            if opened:
                flush()
                code, fence, indent = [], opened[0], line.index(opened[0])
            elif bare.startswith("<!-- links in this code: "):
                flush()
                before = len(self.tokens)
                self.prose(bare[25:-4])
                self.tokens[before:] = [t for t in self.tokens[before:] if t[0] == "link"]
            elif note:
                flush()
                self.ids.update(m[2:-1] for m in MARK.findall(line))
                kind = "cell" if note.re is COLUMN else "shared"
                self.tokens.append((kind, name_of(words(note[1]))))
            else:
                self.ids.update(m[2:-1] for m in MARK.findall(line[: line.index(bare)]))
                rows.append(bare) if bare.startswith("|") else prose.append(line)
        flush()
        if fence:
            raise ValueError("a code block is not closed")

    def table(self, rows):
        names, width = [], 0
        for number, row in enumerate(rows):
            first, *cells, last = re.split(r"(?<!\\)\|", row.strip())
            cells = [cell.replace("\\|", "|") for cell in cells]
            width = width or len(cells)
            if (
                first
                or last
                or len(cells) != width
                or (number == 1) != all(c == " --- " for c in cells)
            ):
                raise ValueError(f"a damaged table row: {row[:80]}")
            if number == 1:
                continue
            starts = []
            for column, cell in enumerate(cells):
                starts.append(len(self.tokens))
                self.prose(cell)
                name = names[column] if names else ""
                if number and not name:
                    self.tokens.insert(starts[-1], ("unnamed", ""))
                elif number and len(self.tokens) > starts[-1]:
                    self.tokens.insert(starts[-1], ("cell", name))
            if number == 0:
                ends = [*starts[1:], len(self.tokens)]
                names = [name_of(self.tokens[a:b]) for a, b in zip(starts, ends)]
                names = names if sum(map(bool, names)) > 1 else []

    def prose(self, text):
        text, opened, at = LIST_NUMBER.sub(r"\1", text), [], 0
        for part in INLINE.finditer(text):
            self.tokens += words(text[at : part.start()])
            at = part.end()
            if part["ticks"]:
                self.tokens.append(("inline", part["code"]))
            elif part[0].startswith("{#"):
                self.ids.add(part[0][2:-1])
            elif part["open"]:
                opened.append((part[0], len(self.tokens)))
            elif part["close"] and opened:
                kind, place = opened.pop()
                if part["to"] is not None:
                    target = self.lead(part["to"])
                    self.tokens.insert(place, ("link" if kind == "[" else "image", target))
                    if kind == "[":
                        self.tokens.append(("end", ""))
        self.tokens += words(text[at:])

    def lead(self, address):
        if re.match(r"[a-z][a-z0-9+.-]*:", address):
            return same_form(address)
        self.links.append(address)
        name, _, section = address.partition("#")
        path = (
            (self.folder / self.name).parent.joinpath(name).resolve()
            if name
            else self.folder / self.name
        )
        try:
            local = path.relative_to(self.folder.resolve() if name else self.folder)
        except ValueError:
            return address
        return same_form(f"{SITE}/{local.with_suffix('')}" + (f"#{section}" if section else ""))


def explain(expected, found):
    """The first place where two lists differ, with a little context."""
    for at, (a, b) in enumerate(zip(expected, found)):
        if a != b:
            break
    else:
        at = min(len(expected), len(found))
    show = lambda tokens: " ".join(v if k == "word" else f"<{k} {v[:80]}>" for k, v in tokens)
    return (
        f"after '{show(expected[max(0, at - 6) : at])}' Google has "
        f"'{show(expected[at : at + 6])}', the copy has '{show(found[at : at + 6])}'"
    )


def check_files(folder):
    """What can be checked without Google's answers. Returns the pages and the problems."""
    copies, problems = {}, []
    names = sorted(str(f.relative_to(folder)) for f in folder.rglob("*") if f.is_file())
    for name in names:
        if name == "INDEX.md":
            continue
        try:
            copies[name] = Copy(folder, name)
        except (ValueError, UnicodeDecodeError) as error:
            problems.append(f"{name}: {error}")
            continue
        copy = copies[name]
        if copy.source != f"{SITE}/{name.removesuffix('.md')}":
            problems.append(f"{name}: its source address is {copy.source}")
        if not copy.tokens:
            problems.append(f"{name}: no text")
        for entry in copy.contents:
            number, title = re.match(r"\s*- (\d+) (.*)", entry).groups()
            line = copy.lines[int(number) - 1] if int(number) <= len(copy.lines) else ""
            heading = re.sub(r"\]\([^)]*\)", "]", MARK.sub("", line))
            if not line.startswith("#") or words(title) != words(heading):
                problems.append(f"{name}: the contents list is wrong at '{entry.strip()}'")
    for name, copy in copies.items():
        for address in copy.links:
            path, _, section = address.partition("#")
            target = name
            if path:
                target = str((folder / name).parent.joinpath(path).resolve())
                target = target.removeprefix(str(folder.resolve()) + "/")
            if target not in copies:
                problems.append(f"{name}: the link {address} opens no file")
            elif section and section not in copies[target].ids:
                problems.append(f"{name}: the link {address} opens no section")
    index = folder / "INDEX.md"
    listed = re.findall(
        r"^- .*?\]\((\S+?\.md)\)", index.read_text() if index.exists() else "", re.M
    )
    if sorted(listed) != sorted(copies):
        wrong = sorted(set(listed) ^ set(copies)) or "a page twice"
        problems.append(f"INDEX.md does not list each file once: {wrong}")
    return copies, problems


def listed_pages(capture):
    """The rule of the page list, written a second time."""
    menus = re.findall(r'href="\s*([^"<]+)', (capture / "menus.html").read_text())
    found = {"/search/updates"}
    for address in [*map(html.unescape, menus), *(capture / "sitemap.txt").read_text().split("\n")]:
        address = address.strip()
        path = re.sub(r"[?#].*", "", address.removeprefix(SITE)).rstrip("/")
        if "hl=" in address or re.search(r"\.\w+$", path):
            continue
        if re.match(r"/search/docs(/|$)|/crawling/docs/", path):
            found.add(path)
    return found


def compare_versions(expected, form_text, markdown, known):
    """Google's web page against Google's Markdown: a cut or damaged answer shows up here."""
    markdown = re.sub(r"\A---\n.*?\n---\n", "", markdown, flags=re.S)
    markdown = re.sub(r"\A\s*# .* \| Google .*\n", "", markdown)
    markdown = re.sub(rf"^([\s>*\d.-]*{TICK}{{3,}})[^{TICK}\n]*$", r"\1", markdown, flags=re.M)
    markdown = re.sub(rf"({TICK}{{3,}})(?:html|json(?:-ld)?|xml)(?!\S)", r"\1 ", markdown)
    markdown = re.sub(r"<button\b.*?</button>", " ", markdown, flags=re.S)
    markdown = LIST_NUMBER.sub(r"\1", CALLOUT.sub("", markdown))
    markdown = re.sub(
        r"\]\(\s*<?[^()\s]*(?:\([^()\s]*\)[^()\s]*)*>?(?:\s+\"[^\"]*\")?\s*\)", "] ", markdown
    )
    markdown = re.sub(r"\\(?=[^\w\s])", " ", re.sub(r"<br\s*/?>", " ", html.unescape(markdown)))
    ours = []
    for kind, value in expected:
        if value in SIGNS.values():
            continue
        if kind in ("word", "inline", "code"):
            ours += WORD.findall(value.lower())
    theirs = [w.lower() for w in WORD.findall(markdown)]
    form = [value.lower() for _, value in form_text]
    runs = {tuple(text[i : i + 4]) for text in (ours, form) for i in range(len(text))}

    def repeated(text):
        """Google's Markdown repeats code samples, also from forms. A long repeat is no loss."""
        parts = [tuple(text[i : i + 4]) for i in range(len(text) - 3)]
        return len(text) > 8 and sum(p in runs for p in parts) >= 0.9 * len(parts)

    odd = []
    matcher = difflib.SequenceMatcher(None, ours, theirs, autojunk=False)
    for action, a, b, c, d in matcher.get_opcodes():
        if action == "equal":
            continue
        web, other = " ".join(ours[a:b]), " ".join(theirs[c:d])
        listed = not web and re.fullmatch(r"\d\d?", other) and f"{other}. " in markdown
        signed = web and other in ("yes" + web, "no" + web)
        if not (listed or signed or (not web and repeated(theirs[c:d]))):
            odd.append([web, other])
    return [pair for pair in odd if pair not in known]


def check_against_google(folder, capture, copies):
    problems, notes = [], []
    record = json.loads((capture / "capture.json").read_text())
    known = json.loads(KNOWN.read_text()) if KNOWN.exists() else {}
    addresses = Addresses(record)
    listed = listed_pages(capture)
    counts = json.loads((capture / "sitemap-parts.json").read_text())
    if not counts or not all(counts.values()):
        problems.append("a part of the sitemap was not read")
    here = {"/" + name.removesuffix(".md") for name in copies}
    problems += [f"{p}: missing from the copy" for p in sorted((listed & addresses.pages) - here)]
    unknown = {p for p in listed if p not in addresses.redirects}
    problems += [f"{p}: listed, but no page was saved" for p in sorted(unknown)]
    problems += [
        f"{p}: in the copy, but Google has no such page" for p in sorted(here - addresses.pages)
    ]
    notes += [
        f"{p}: no longer listed, still served" for p in sorted((here & addresses.pages) - listed)
    ]
    articles = {}
    for page in sorted(here & addresses.pages):
        articles[page] = Article(page, addresses)
        articles[page].feed((capture / "html" / f"{page[1:]}.md").read_text())
        articles[page].close()
    ids = {SITE + page: article.ids for page, article in articles.items()}

    def without_dead_section(token):
        kind, value = token
        target, _, section = value.partition("#")
        dead = section and target in ids and unquote(section) not in ids[target]
        return (kind, target) if dead else token

    for page, article in articles.items():
        copy = copies[f"{page[1:]}.md"]
        if article.found != 1:
            problems.append(f"{page}: {article.found} articles on Google's page")
        found = exact(copy.tokens)
        expected = with_cells_as_in(found, exact(map(without_dead_section, article.tokens)))
        if expected != found:
            problems.append(f"{page}: {explain(expected, found)}")
        markdown = (capture / "md" / f"{page[1:]}.md").read_text()
        allowed = known.get("*", []) + known.get(page, [])
        for ours, theirs in compare_versions(article.tokens, article.form_text, markdown, allowed):
            problems.append(
                f"{page}: the web page has '{ours[:200]}' where the Markdown has '{theirs[:200]}'"
            )
    return problems, notes


def main(arguments):
    folder = Path(arguments[0])
    copies, problems = check_files(folder)
    notes = []
    if len(arguments) > 1:
        found, notes = check_against_google(folder, Path(arguments[1]), copies)
        problems += found
    for line in notes:
        print("note:", line)
    for line in problems:
        print("problem:", line)
    links = sum(t[0] == "link" for c in copies.values() for t in c.tokens)
    print(f"{len(copies)} pages, {links} links, {len(problems)} problems")
    return 1 if problems or not copies else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
