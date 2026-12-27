"""Turns one of Google's documentation web pages into Markdown."""

import re
from html.parser import HTMLParser
from os.path import relpath
from posixpath import dirname
from urllib.parse import urljoin

from capture import ORIGIN, file_of

VOID = set("area base br col embed hr img input link meta source track wbr".split())
SKIPPED = set(
    "script style button form input textarea select option label template noscript "
    "devsite-feedback devsite-hats-survey "
    "devsite-dynamic-content devsite-select".split()
)
HEADINGS = {"h1", "h2", "h3", "h4", "h5", "h6"}
BLOCKS = HEADINGS | set(
    "address article aside blockquote center dd details devsite-code devsite-expandable "
    "devsite-multiple-choice devsite-selector devsite-video div dl dt figcaption figure footer "
    "header hr li main nav ol p pre section summary svg table tbody td tfoot th thead tr ul "
    "foreignobject".split()
)
CLOSED_BY = {
    "li": {"li"},
    "dt": {"dt", "dd"},
    "dd": {"dt", "dd"},
    "tr": {"tr", "td", "th"},
    "td": {"td", "th"},
    "th": {"td", "th"},
    "tbody": {"tbody", "thead", "tr", "td", "th"},
    "tfoot": {"tbody", "thead", "tr", "td", "th"},
}
SCOPES = {"ul", "ol", "dl", "table", "div", "aside", "section"}
CALLOUTS = {"note", "tip", "important", "warning", "caution"}
# Google draws these as icons that say whether an example is right or wrong.
SIGNS = {"compare-yes": "✓", "compare-no": "✗"}
CONTENTS_FROM = 100
LONGEST_CONTENTS = 80


class ConversionError(Exception):
    pass


class Node:
    def __init__(self, tag, attributes=(), parent=None):
        self.tag = tag
        self.attributes = {k: v or "" for k, v in attributes}
        self.parent = parent
        self.children = []

    def walk(self):
        yield self
        for child in self.children:
            if isinstance(child, Node):
                yield from child.walk()

    def text(self):
        return "".join(c if isinstance(c, str) else c.text() for c in self.children)


class TreeBuilder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = self.here = Node("#root")

    def handle_starttag(self, tag, attributes):
        if tag in BLOCKS:
            self.close_open({"p"}, HEADINGS | SCOPES | {"li", "dd", "td", "th", "blockquote"})
        if tag in CLOSED_BY:
            while self.close_open(CLOSED_BY[tag], SCOPES):
                pass
        if tag in ("td", "th") and self.here.tag in ("table", "thead", "tbody", "tfoot"):
            self.handle_starttag("tr", ())
        node = Node(tag, attributes, self.here)
        self.here.children.append(node)
        if tag not in VOID:
            self.here = node

    def handle_startendtag(self, tag, attributes):
        self.handle_starttag(tag, attributes)
        if tag not in VOID:
            self.here = self.here.parent

    def close_open(self, tags, limits):
        node = self.here
        while node.parent and node.tag not in limits | tags:
            node = node.parent
        if node.tag in tags and node.parent:
            self.here = node.parent
            return True
        return False

    def handle_endtag(self, tag):
        node = self.here
        while node.parent and node.tag != tag:
            node = node.parent
        if node.parent:
            self.here = node.parent

    def handle_data(self, data):
        self.here.children.append(data)


class Page:
    """What the converter needs to know about one downloaded page."""

    def __init__(self, path, source):
        self.path = path
        builder = TreeBuilder()
        builder.feed(source)
        builder.close()
        nodes = list(builder.root.walk())
        bodies = [
            n for n in nodes if "devsite-article-body" in n.attributes.get("class", "").split()
        ]
        if len(bodies) != 1:
            raise ConversionError(f"{path}: found {len(bodies)} articles, expected 1")
        if not bodies[0].text().strip():
            raise ConversionError(f"{path}: the article is empty")
        self.body = bodies[0]
        titles = [n.text() for n in nodes if n.tag == "title"]
        self.title = squash(titles[0]).split(" | ")[0].strip()
        described = [
            n.attributes.get("content", "")
            for n in nodes
            if n.tag == "meta" and n.attributes.get("name") == "description"
        ]
        self.description = squash(described[0]) if described else ""
        updated = re.search(r"Last updated (\d{4}-\d\d-\d\d)", source)
        self.updated = updated[1] if updated else "not stated"
        self.ids = {i for n in self.body.walk() for i in ids_of(n)}

    def links(self):
        for node in self.body.walk():
            if is_link(node) and not is_skipped(node):
                yield node.attributes["href"]


def ids_of(node):
    found = node.attributes.get("id", "").split()
    if node.tag == "a":
        found += node.attributes.get("name", "").split()
    return list(dict.fromkeys(found))


def hidden(node):
    return node.tag in SKIPPED or node.attributes.get("aria-hidden") == "true"


def is_link(node):
    return node.tag == "a" and "href" in node.attributes


def is_skipped(node):
    while node:
        if hidden(node):
            return True
        node = node.parent
    return False


def squash(text):
    return re.sub(r"\s+", " ", text).strip()


class Links:
    """Decides where each link of the copy leads."""

    def __init__(self, pages, moved):
        self.pages = pages
        self.moved = moved

    def split(self, page_path, href):
        address = urljoin(ORIGIN + page_path, href.strip())
        match = re.fullmatch(
            r"https?://developers\.google\.com(/[^?#]*)?(\?[^#]*)?(?:#(.*))?", address
        )
        if not match:
            return None, address, None
        path, query, section = match[1] or "/", match[2] or "", match[3]
        full = ORIGIN + path + query + (f"#{section}" if section else "")
        if "hl=" in query:
            return None, full, section
        path = path.rstrip("/")
        if path in self.moved:
            path, landed = self.moved[path]
            section = landed or section
        if path not in self.pages:
            return None, full, section
        return path, full, section if section in self.pages[path].ids else None

    def target(self, page_path, href):
        path, full, section = self.split(page_path, href)
        if not path:
            return full
        tail = f"#{section}" if section else ""
        if path == page_path:
            return tail or file_of(path).rsplit("/", 1)[-1]
        return relpath(file_of(path), dirname(file_of(page_path))) + tail


class Renderer:
    def __init__(self, page, links, wanted_ids):
        self.page = page
        self.links = links
        self.wanted = wanted_ids

    def anchors(self, node):
        wanted = node.tag in HEADINGS
        return [f"{{#{i}}}" for i in ids_of(node) if wanted or i in self.wanted]

    # Text inside a line

    def inline(self, node, code=False):
        out = []
        for child in node.children:
            if isinstance(child, str):
                out.append(self.words(child, code))
            else:
                out.append(self.inline_node(child, code))
        return "".join(out)

    def words(self, text, code):
        text = re.sub(r"\s+", " ", text)
        if not code or not text.strip():
            return text
        inner = text.strip()
        inner = f"`` {inner} ``" if "`" in inner else f"`{inner}`"
        return " " * text.startswith(" ") + inner + " " * text.endswith(" ")

    def inline_node(self, node, code):
        if hidden(node):
            return ""
        marks = "".join(self.anchors(node))
        signs = [SIGNS[name] for name in node.attributes.get("class", "").split() if name in SIGNS]
        marks += "".join(sign + " " for sign in signs)
        if node.tag == "br":
            return "<br>"
        if node.tag == "img":
            source = self.links.target(self.page.path, node.attributes.get("src", ""))
            alt = squash(node.attributes.get("alt", "")).replace("[", "(").replace("]", ")")
            return f"{marks}![{alt}]({source})"
        if node.tag == "code" and not any(n.tag in ("a", "img", "br") for n in node.walk()):
            return marks + self.words(node.text(), True)
        inner = self.inline(node, code or node.tag == "code")
        if node.tag in BLOCKS:
            inner = f" {inner} "
        if is_link(node):
            target = self.links.target(self.page.path, node.attributes["href"])
            lead = " " if inner[:1].isspace() else ""
            tail = " " if inner[-1:].isspace() else ""
            return f"{marks}{lead}[{inner.strip()}]({escape_address(target)}){tail}"
        if node.tag in ("b", "strong") and inner.strip() and "**" not in inner:
            lead = " " if inner[:1].isspace() else ""
            tail = " " if inner[-1:].isspace() else ""
            return f"{marks}{lead}**{inner.strip()}**{tail}"
        return marks + inner

    # Blocks of lines

    def blocks(self, node):
        """The content of a node as a list of blocks, each a string of one or more lines."""
        out, run = [], []

        def flush():
            text = tidy("".join(run))
            run.clear()
            if text:
                out.append(text)

        for child in node.children:
            if isinstance(child, str):
                run.append(self.words(child, False))
            elif hidden(child):
                continue
            elif child.tag in BLOCKS or (
                has_block(child) and not is_link(child) and child.tag != "code"
            ):
                flush()
                out.extend(self.block(child))
            else:
                run.append(self.inline_node(child, False))
        flush()
        return out

    def block(self, node):
        tag = node.tag
        marks = self.anchors(node)
        if tag in HEADINGS:
            text = tidy(self.inline(node))
            line = " ".join([text, *marks]) if text else " ".join(marks)
            return [f"{'#' * int(tag[1])} {line}"] if line else []
        if tag == "hr":
            return []
        if tag == "pre":
            return with_marks(marks, [self.code_block(node)])
        if tag == "devsite-video":
            video = node.attributes.get("video-id")
            address = f"https://www.youtube.com/watch?v={video}"
            return with_marks(marks, [f"[video]({address})"] if video else [])
        if tag in ("ul", "ol"):
            return with_marks(marks, self.list_items(node))
        if tag == "dl":
            return with_marks(marks, self.definitions(node))
        if tag == "table":
            return with_marks(marks, self.table(node))
        if tag in ("aside", "blockquote"):
            quoted = "\n\n".join(self.blocks(node))
            kinds = CALLOUTS & set(node.attributes.get("class", "").split())
            if quoted and kinds:
                quoted = f"[!{min(kinds).upper()}]\n{quoted}"
            lines = [f"> {line}".rstrip() for line in quoted.split("\n")]
            return with_marks(marks, ["\n".join(lines)] if quoted else [])
        return with_marks(marks, self.blocks(node))

    def code_block(self, node):
        text = "".join(self.code_text(node)).strip("\n")
        lines = [line.rstrip() for line in text.split("\n")]
        holder = node
        while holder and holder.tag != "devsite-code":
            holder = holder.parent
        labels = [
            n.attributes for n in (node, holder) if n and "syntax-guessed" not in n.attributes
        ]
        language = next((a["syntax"].lower() for a in labels if a.get("syntax")), "")
        if language == "textonly":
            language = ""
        fence = "```"
        while any(fence in line for line in lines):
            fence += "`"
        block = "\n".join([fence + re.sub(r"[^a-z0-9+#-]", "", language), *lines, fence])
        linked = [
            f"[{squash(n.text())}]({escape_address(self.links.target(self.page.path, n.attributes['href']))})"
            for n in node.walk()
            if is_link(n)
        ]
        return f"{block}\n<!-- links in this code: {', '.join(linked)} -->" if linked else block

    def code_text(self, node):
        for child in node.children:
            if isinstance(child, str):
                yield child
            elif child.tag == "br":
                yield "\n"
            elif not hidden(child):
                yield from self.code_text(child)

    def list_items(self, node):
        items, number = [], int(node.attributes.get("start") or 1)
        for child in node.children:
            if isinstance(child, str):
                if child.strip():
                    items.append(tidy(child))
                continue
            if hidden(child):
                continue
            if child.tag != "li":
                items.extend(self.block(child))
                continue
            bullet = "- "
            if node.tag == "ol":
                bullet = f"{number}. "
                number += 1
            content = with_marks(self.anchors(child), self.blocks(child))
            if content:
                items.append(hang(bullet, content))
        return [join_items(items)] if items else []

    def definitions(self, node):
        out = []
        for child in node.walk():
            if child is node or child.tag not in ("dt", "dd") or nearest(child, "dl") is not node:
                continue
            content = with_marks(self.anchors(child), self.blocks(child))
            if not content:
                continue
            flat = any(n.tag in HEADINGS for n in child.walk()) or content[0].startswith("- ")
            if child.tag == "dt":
                out.extend(["\n\n".join(content)])
            elif flat:
                out.extend(content)
            else:
                out.append(hang("- ", content))
        return out

    def table(self, node):
        rows = []
        for row in node.walk():
            if row.tag == "tr" and nearest(row, "table") is node:
                cells = [c for c in row.children if isinstance(c, Node) and c.tag in ("td", "th")]
                if cells:
                    rows.append((row, cells))
        captions = [n for n in node.children if isinstance(n, Node) and n.tag == "caption"]
        out = [block for caption in captions for block in self.blocks(caption)]
        if not rows:
            return out
        width = max(len(cells) for _, cells in rows)
        rendered = [
            (
                "".join(self.anchors(row)),
                [with_marks(self.anchors(c), self.blocks(c)) for c in cells],
                all(c.tag == "th" for c in cells),
            )
            for row, cells in rows
        ]
        plain = width > 1 and all(
            len(cells) == width
            and all(len(c) <= 1 and "\n" not in "".join(c) for c in cells)
            and not any("".join(c).startswith("#") for c in cells)
            for _, cells, _ in rendered
        )
        if plain:
            return out + plain_table(rendered, width)
        return out + row_blocks(rendered, columns_of(cells for _, cells in rows))

    def render(self):
        text = "\n\n".join(b for b in self.blocks(self.page.body) if b.strip())
        return text.strip() + "\n"


def plain_table(rows, width):
    lines = []
    for number, (marks, cells, is_header) in enumerate(rows):
        texts = [("".join(c)).replace("|", "\\|") for c in cells]
        if number == 0 and not is_header:
            lines.append("|" + "  |" * width)
            lines.append("|" + " --- |" * width)
        texts[0] = f"{marks} {texts[0]}".strip()
        lines.append("| " + " | ".join(texts) + " |")
        if number == 0 and is_header:
            lines.append("|" + " --- |" * width)
    return ["\n".join(lines)]


def columns_of(rows):
    """For each row, the column of each cell, and the columns that a cell from above still fills."""
    filled = {}
    for cells in rows:
        above = sorted(column for column, left in filled.items() if left)
        columns, column = [], 0
        for cell in cells:
            while filled.get(column):
                column += 1
            columns.append(column)
            across, down = (int(cell.attributes.get(f"{way}span") or 1) for way in ("col", "row"))
            for n in range(column, column + across):
                filled[n] = down
            column += across
        filled = {n: left - 1 for n, left in filled.items() if left > 1}
        yield columns, above


def row_blocks(rows, places):
    """Rows with long cells become a list, or sections when they hold a heading.

    The name of the column stands before each cell, because a list has no columns.
    """
    out, names = [], {}
    for (marks, cells, is_header), (columns, above) in zip(rows, places):
        if not any(cells):
            continue
        marks = [marks] if marks else []
        if is_header:
            texts = [" ".join(cell) for cell in cells]
            if sum(map(bool, texts)) > 1:
                names = dict(zip(columns, map(plain, texts)))
            out.append(" ".join([*marks, " | ".join(filter(None, texts))]))
            continue
        content = [note(f"{names[n]}: as in the row above") for n in above if names.get(n)]
        for column, cell in zip(columns, cells):
            if cell and names.get(column):
                content.append(note(f"column: {names[column]}"))
            content += cell
        content = with_marks(marks, content)
        if any(block.startswith("#") for block in content):
            out.extend(content)
        else:
            out.append(hang("- ", content))
    return out


def note(text):
    return f"<!-- {text.replace('--', '-')} -->"


def with_marks(marks, blocks):
    if not marks:
        return blocks
    first = blocks[0] if blocks else ""
    if re.match(r"(#|>|\||<!--|```|[-\d])", first) or not first:
        return [" ".join(marks), *blocks]
    return [f"{' '.join(marks)} {first}", *blocks[1:]]


def nearest(node, tag):
    node = node.parent
    while node and node.tag != tag:
        node = node.parent
    return node


def has_block(node):
    return any(n.tag in BLOCKS for n in node.walk() if n is not node)


def tidy(text):
    return re.sub(r" *<br> *", "<br>", re.sub(r"[ \t\n]+", " ", text)).strip()


def hang(bullet, blocks):
    text = "\n\n".join(blocks)
    pad = " " * len(bullet)
    lines = text.split("\n")
    return "\n".join([bullet + lines[0], *(pad + line if line else "" for line in lines[1:])])


def join_items(items):
    loose = any("\n\n" in item for item in items)
    return ("\n\n" if loose else "\n").join(items)


def escape_address(address):
    return address.replace(" ", "%20").replace("(", "%28").replace(")", "%29")


def headings_with_lines(lines):
    fenced = False
    for number, line in enumerate(lines):
        if re.match(r"\s*(> )?`{3,}", line):
            fenced = not fenced
        elif not fenced and re.match(r"#{1,6} ", line):
            yield number, line


def finish(page, text):
    """Adds the source, the date and, on a long page, a contents list with line numbers."""
    # Apache 2.0, section 4(b), asks for a notice in each changed file.
    changed = "changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE"
    head = ["---", f"source: {ORIGIN}{page.path}", f"updated: {page.updated}", changed, "---", ""]
    lines = text.rstrip("\n").split("\n")
    entries = [(n, line) for n, line in headings_with_lines(lines) if not line.startswith("# ")]
    while len(entries) > LONGEST_CONTENTS and len({line.split()[0] for _, line in entries}) > 1:
        deepest = max(line.split()[0] for _, line in entries)
        entries = [(n, line) for n, line in entries if line.split()[0] != deepest]
    if len(lines) > CONTENTS_FROM and entries:
        offset = len(head) + len(entries) + 4
        contents = ["<!-- contents: line and heading -->"]
        for number, line in entries:
            marks, name = re.fullmatch(r"(#+) (.*)", line).groups()
            contents.append(f"{'  ' * (len(marks) - 2)}- {number + offset} {plain(name)}")
        head += [*contents, "<!-- end of contents -->", ""]
    return "\n".join([*head, *lines]) + "\n"


def plain(heading):
    heading = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", heading)
    heading = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", heading)
    return squash(re.sub(r"\{#[^}]*\}", "", heading))
