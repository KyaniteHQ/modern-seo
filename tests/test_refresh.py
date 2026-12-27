"""Runs the refresh against a small made-up copy of Google's site."""

import contextlib
import io
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import check_copy  # noqa: E402
import refresh  # noqa: E402
from capture import CaptureError  # noqa: E402
from convert import ConversionError  # noqa: E402

SITE = "https://developers.google.com"
ROBOTS = "/crawling/docs/robots"
MOVING = "/search/docs/moving"
SIDE_MENU = '<devsite-book-nav><a href="/search/docs/page-1">Page 1</a></devsite-book-nav>'
STOPS = (refresh.RefreshError, CaptureError, ConversionError)


class Google:
    """Answers like Google's site. Tests change a page, or how an address answers."""

    def __init__(self):
        self.html, self.markdown, self.redirects, self.unlisted = {}, {}, {}, set()
        for number in range(40):
            self.page(
                f"/search/docs/page-{number}", f"Page {number}", f"<p>Text of page {number}.</p>"
            )
        self.page("/search/docs", "Search docs", "<p>Start here.</p>")
        self.page(MOVING, "Moving", "<p>How to move a site.</p>")
        self.page(
            ROBOTS,
            "Robots",
            '<p>Google does not index <a href="/search/docs/page-1#limits">blocked pages</a>.</p>'
            '<h2 id="rules">Rules</h2><p>Use <code>Disallow: /</code> with care.</p>'
            '<table><tr><th>Field</th><th>Meaning</th></tr><tr id="allow-row"><td><code>allow</code></td>'
            '<td>See <code><a href="https://schema.org/Thing">Thing</a></code>.</td></tr></table>'
            "<pre>User-agent: *\nDisallow: /private</pre>",
        )
        self.page(
            "/search/docs/page-1", "Page 1", '<h2 id="limits">Limits</h2><p>At most 500 items.</p>'
        )
        self.page(
            "/search/docs/page-2",
            "Page 2",
            f'<p>See <a href="{ROBOTS}#allow-row">the allow field</a>, <a href="/search/docs/old-name#rules">'
            'an old address</a> and <a href="#gone">a dead section</a>.</p>',
        )
        self.redirects["/search/docs/old-name"] = ROBOTS
        self.page(
            "/search/updates", "What's new", '<h2 id="june">June</h2><p>Removed the FAQ result.</p>'
        )

    def page(self, path, title, body):
        body = f"<h1>{title}</h1>{body}"
        self.html[path] = (
            f'<html><head><title>{title} | Google Search Central</title><meta name="description" '
            f'content="About {title}."></head><body>{SIDE_MENU}<div class="devsite-article-body">{body}</div>'
            "<p>Last updated 2026-01-02 UTC.</p></body></html>"
        )
        self.markdown[path] = f"# {title} | Google Search Central\n\n" + self.as_markdown(body)

    @staticmethod
    def as_markdown(body):
        from html.parser import HTMLParser

        text = []
        parser = HTMLParser()
        parser.handle_data = text.append
        parser.handle_starttag = lambda tag, attributes: text.append(" ")
        parser.feed(body)
        return "".join(text)

    def remove(self, path, leads_to=None):
        del self.html[path], self.markdown[path]
        if leads_to:
            self.redirects[path] = leads_to

    def get(self, url):
        path, _, _ = url.removeprefix(SITE).partition("#")
        if path == "/sitemap.xml":
            return (
                200,
                url,
                f"<sitemapindex><loc>{SITE}/sitemap_0.xml</loc></sitemapindex>".encode(),
            )
        listed = [p for p in self.html if p not in self.unlisted]
        if path == "/sitemap_0.xml":
            pages = "".join(f"<loc>{SITE}{p}</loc><loc>{SITE}{p}?hl=tr</loc>" for p in listed)
            pages += (
                f"<loc>{SITE}/maps/docs/x</loc><loc>{SITE}/search/docs/only-turkish?hl=tr</loc>"
            )
            return 200, url, f"<urlset>{pages}</urlset>".encode()
        if path == "/crawling/docs/about-crawling":
            return (
                200,
                url,
                (
                    f'<html><a href="{ROBOTS}">Robots</a><devsite-book-nav><a href="{ROBOTS}">Robots</a>'
                    "</devsite-book-nav></html>"
                ).encode(),
            )
        if path in self.redirects:
            url = SITE + self.redirects[path]
            path = self.redirects[path].partition("#")[0]
        if path.endswith(".md.txt") and path[:-7] in self.markdown:
            return 200, url, self.markdown[path[:-7]].encode()
        if path in self.html:
            return 200, url, self.html[path].encode()
        return 404, url, b""


class Case(unittest.TestCase):
    def setUp(self):
        place = tempfile.TemporaryDirectory()
        self.addCleanup(place.cleanup)
        self.place = Path(place.name)
        self.docs = self.place / "skills/modern-seo/google-docs"
        self.manifest = self.place / "plugin.json"
        self.manifest.write_text('{\n  "version": "3.0.0"\n}\n')
        self.google = Google()
        self.runs = 0
        self.refresh()

    def refresh(self, **options):
        self.runs += 1
        with contextlib.redirect_stderr(io.StringIO()):
            return refresh.refresh(
                self.docs,
                self.manifest,
                self.place / f"answers-{self.runs}",
                get=self.google.get,
                **options,
            )

    def files(self):
        return {str(f.relative_to(self.docs)): f.read_text() for f in self.docs.rglob("*.md")}

    def version(self):
        return json.loads(self.manifest.read_text())["version"]

    def assert_stops(self, reason=""):
        before = self.files()
        with self.assertRaisesRegex(STOPS, reason):
            self.refresh()
        self.assertEqual(self.files(), before)
        self.assertEqual(self.version(), "3.0.0")
        leftovers = [f.name for f in self.docs.parent.iterdir() if f != self.docs]
        self.assertEqual(leftovers, [])


class TheCopy(Case):
    def test_holds_every_listed_page_and_an_index(self):
        names = {f"{path[1:]}.md" for path in self.google.html} | {"INDEX.md"}
        self.assertEqual(set(self.files()), names)
        self.assertIn(
            "- [Robots](crawling/docs/robots.md) 2026-01-02. About Robots.",
            self.files()["INDEX.md"],
        )

    def test_keeps_text_links_tables_and_code(self):
        text = self.files()["crawling/docs/robots.md"]
        self.assertIn(
            "source: https://developers.google.com/crawling/docs/robots\nupdated: 2026-01-02", text
        )
        self.assertIn("does not index [blocked pages](../../search/docs/page-1.md#limits).", text)
        self.assertIn("## Rules {#rules}", text)
        self.assertIn("| {#allow-row} `allow` | See [`Thing`](https://schema.org/Thing). |", text)
        self.assertIn("```\nUser-agent: *\nDisallow: /private\n```", text)

    def test_old_addresses_lead_to_the_local_page_and_dead_sections_are_dropped(self):
        text = self.files()["search/docs/page-2.md"]
        self.assertIn("[an old address](../../crawling/docs/robots.md#rules)", text)
        self.assertIn("[a dead section](page-2.md)", text)

    def test_nothing_happens_when_google_changed_nothing(self):
        before = self.files()
        self.assertIsNone(self.refresh())
        self.assertEqual(self.files(), before)
        self.assertEqual(self.version(), "3.0.0")


class Changes(Case):
    def test_a_changed_page(self):
        (self.docs.parent / "SKILL.md").write_text("Read google-docs/search/docs/page-1.md.")
        self.google.page(
            "/search/docs/page-1", "Page 1", "<h2>New limits of @type</h2><p>Now 900.</p>"
        )
        text = self.refresh()
        self.assertIn("Now 900.", self.files()["search/docs/page-1.md"])
        self.assertEqual(self.version(), "3.0.1")
        self.assertIn("## Pages changed (2)", text)
        self.assertIn("- `search/docs/page-1.md`: `Limits`", text)
        self.assertIn("- `SKILL.md`: `search/docs/page-1.md`", text)

    def test_new_change_log_entries_are_quoted(self):
        body = (
            '<h2>July</h2><p>New.</p><h3>Support for @type</h3><p>More.</p><h2 id="june">June</h2>'
        )
        self.google.page("/search/updates", "What's new", body + "<p>Removed the FAQ result.</p>")
        text = self.refresh()
        self.assertIn("## New in Google's change log (2)\n\n- `July`\n- `Support for @type`", text)

    def test_a_new_page(self):
        self.google.page("/search/docs/fresh", "Fresh", "<p>Hello.</p>")
        self.assertIn("## Pages added (1)\n\n- `search/docs/fresh.md`", self.refresh())
        self.assertIn("search/docs/fresh.md", self.files())

    def test_the_file_limit_of_the_skill(self):
        (self.docs.parent / "SKILL.md").write_text("Our own file.")
        (self.docs.parent / ".DS_Store").write_text("Not part of the skill.")
        now = len(self.files()) + 1
        self.google.page("/search/docs/fresh", "Fresh", "<p>Hello.</p>")
        with mock.patch.object(refresh, "MOST_FILES", now + 1):
            self.assertIn(f"{now + 1} of at most {now + 1} files", self.refresh())
        before, version = self.files(), self.version()
        self.google.page("/search/docs/fresher", "Fresher", "<p>Hello.</p>")
        with mock.patch.object(refresh, "MOST_FILES", now + 1):
            with self.assertRaisesRegex(refresh.RefreshError, r"search/docs/fresher\.md"):
                self.refresh()
        self.assertEqual((self.files(), self.version()), (before, version))

    def test_a_moved_page(self):
        self.google.page("/search/docs/new-place", "Moving", "<p>How to move a site.</p>")
        self.google.remove(MOVING, leads_to="/search/docs/new-place")
        self.assertIn(
            "moved to https://developers.google.com/search/docs/new-place", self.refresh()
        )
        self.assertNotIn("search/docs/moving.md", self.files())

    def test_a_page_merged_into_a_section(self):
        self.google.remove(MOVING, leads_to="/search/docs/page-1#limits")
        self.assertIn(
            "moved to https://developers.google.com/search/docs/page-1#limits", self.refresh()
        )

    def test_a_retired_feature(self):
        self.google.remove(MOVING, leads_to="/search/updates#june")
        self.assertIn(
            "retired, see https://developers.google.com/search/updates#june", self.refresh()
        )
        self.assertNotIn("search/docs/moving.md", self.files())

    def test_a_deleted_page(self):
        self.google.remove(MOVING)
        self.assertIn("deleted by Google (HTTP 404)", self.refresh())

    def test_a_page_that_is_no_longer_listed_but_still_served_stays(self):
        self.google.unlisted.add(MOVING)
        self.assertIsNone(self.refresh())
        self.assertIn("search/docs/moving.md", self.files())

    def test_many_deletions_need_a_person(self):
        for number in range(10, 14):
            self.google.remove(f"/search/docs/page-{number}")
        self.assert_stops("4 of 44 pages would be deleted")
        self.assertIn("## Pages removed (4)", self.refresh(accept_large_change=True))


class Damage(Case):
    def test_an_empty_page(self):
        self.google.html[MOVING] = ""
        self.assert_stops("found 0 articles")

    def test_an_error_page_with_status_200(self):
        self.google.html[MOVING] = "<html><body><h1>Something went wrong</h1></body></html>"
        self.assert_stops("found 0 articles")

    def test_an_empty_article(self):
        self.google.html[MOVING] = '<div class="devsite-article-body"> </div>'
        self.assert_stops("the article is empty")

    def test_a_listed_page_that_is_missing(self):
        get = self.google.get
        self.google.get = lambda url: (404, url, b"") if url == SITE + MOVING else get(url)
        self.assert_stops("is listed, but answers 404")

    def test_a_page_that_leaves_the_docs(self):
        self.google.remove(MOVING, leads_to="/maps")
        self.google.html["/maps"] = "Maps"
        self.google.unlisted.add("/maps")
        self.assert_stops("not in the docs")

    def test_no_markdown_version(self):
        del self.google.markdown[MOVING]
        self.assert_stops("no Markdown version")

    def test_a_part_of_the_sitemap_that_is_missing_or_cut_off(self):
        get = self.google.get
        part = f"{SITE}/sitemap_1.xml"
        for answer in (
            (404, part, b""),
            (200, part, b"<urlset><loc>/x</loc>"),
            (200, part, b"<urlset><loc>/x</loc><loc><![CDATA[/y]]></loc></urlset>"),
        ):

            def with_second_part(url, answer=answer):
                status, final, body = get(url)
                if url == part:
                    return answer
                more = f"<loc>{part}</loc></sitemapindex>".encode()
                return status, final, body.replace(b"</sitemapindex>", more)

            self.google.get = with_second_part
            self.assert_stops("sitemap_1.xml: (HTTP 404|not a whole urlset file)")

    def test_a_side_menu_that_is_cut_off(self):
        get = self.google.get
        menu = f"{SITE}/crawling/docs/about-crawling"
        for body in (
            b"<html><body>",
            f'<html><a href="{ROBOTS}">Robots</a></html>'.encode(),
            f'<html><devsite-book-nav><a href="{ROBOTS}">Robots</a>'.encode(),
            f"<html>{SIDE_MENU}</html>".encode(),
        ):
            self.google.get = lambda url, body=body: (200, url, body) if url == menu else get(url)
            self.assert_stops("about-crawling: no whole side menu")

    def test_an_address_on_a_line_of_its_own_in_the_sitemap(self):
        self.google.page("/search/docs/fresh", "Fresh", "<p>Hello.</p>")
        get = self.google.get
        address = f"{SITE}/search/docs/fresh"

        def with_line_breaks(url):
            status, final, body = get(url)
            return (
                status,
                final,
                body.replace(f">{address}<".encode(), f">\n {address}\n<".encode()),
            )

        self.google.get = with_line_breaks
        self.refresh()
        self.assertIn("search/docs/fresh.md", self.files())

    def test_saved_answers_that_are_older_than_the_copy(self):
        self.google.page("/search/docs/fresh", "Fresh", "<p>Hello.</p>")
        self.refresh()
        before = self.files()
        self.runs = 0
        with self.assertRaisesRegex(refresh.RefreshError, "older than the copy, .*docs/fresh"):
            self.refresh(reuse=True)
        self.assertEqual(self.files(), before)
        self.assertEqual(self.version(), "3.0.1")

    def test_an_empty_page_list(self):
        self.google.unlisted = set(self.google.html)
        self.assert_stops("lists no documentation page")

    def test_a_section_cut_out_of_the_web_page(self):
        page = self.google.html[ROBOTS]
        start, end = page.index("<h2"), page.index("<table")
        self.google.html[ROBOTS] = page[:start] + page[end:]
        self.assert_stops("does not match")

    def test_a_not_removed_from_the_web_page(self):
        self.google.html[ROBOTS] = self.google.html[ROBOTS].replace("does not index", "does index")
        self.assert_stops("does not match")


class IndependentCheck(Case):
    """Damages the finished copy, as a fault in the converter would."""

    def problems(self, *answers):
        with contextlib.redirect_stdout(io.StringIO()) as out:
            code = check_copy.main([str(self.docs), *map(str, answers)])
        return code, out.getvalue()

    def damage(self, name, old, new):
        file = self.docs / name
        text = file.read_text()
        self.assertIn(old, text)
        file.write_text(text.replace(old, new, 1))

    def assert_found(self, reason, offline=False):
        code, out = self.problems(*([] if offline else [self.place / "answers-1"]))
        self.assertEqual(code, 1)
        self.assertRegex(out, reason)

    def test_accepts_the_real_copy(self):
        self.assertEqual(self.problems(self.place / "answers-1")[0], 0)
        self.assertEqual(self.problems()[0], 0)

    def test_a_missing_page(self):
        (self.docs / "search/docs/moving.md").unlink()
        self.assert_found("/search/docs/moving: missing from the copy")
        self.assert_found("INDEX.md does not list each file once", offline=True)

    def test_an_extra_page(self):
        (self.docs / "search/docs/extra.md").write_text(
            f"---\nsource: {SITE}/search/docs/extra\nupdated: 2026-01-02\nchanged: x, see NOTICE\n---\n\n# Extra\n"
        )
        self.assert_found("Google has no such page")

    def test_a_removed_not(self):
        self.damage("crawling/docs/robots.md", "does not index", "does index")
        self.assert_found("Google has 'not index")

    def test_a_dropped_link(self):
        self.damage("crawling/docs/robots.md", "[`Thing`](https://schema.org/Thing)", "`Thing`")
        self.assert_found("Google has '<link https://schema.org/Thing>")

    def test_a_link_in_the_wrong_place(self):
        self.damage("crawling/docs/robots.md", "[`Thing`](https://schema.org/Thing)", "`Thing`")
        self.damage("crawling/docs/robots.md", "with care", "with [care](https://schema.org/Thing)")
        self.assert_found("the copy has '<link https://schema.org/Thing> care")

    def test_a_changed_sign_in_code(self):
        self.damage("crawling/docs/robots.md", "User-agent: *", "User-agent: ")
        self.assert_found(r"User-agent: \*\nDisallow")

    def test_joined_lines_in_code(self):
        self.damage("crawling/docs/robots.md", "User-agent: *\n", "User-agent: * ")
        self.assert_found(r"User-agent: \*\nDisallow")

    def test_another_letter_case_or_sign_in_code_within_a_line(self):
        self.damage("crawling/docs/robots.md", "`Disallow: /`", "`disallow: /`")
        self.assert_found("Google has '<inline Disallow: />")
        for damaged in ("`Disallow:`", "`Disallow:/`"):
            self.damage("crawling/docs/robots.md", "`disallow: /`", damaged)
            self.assert_found("Google has '<inline Disallow: />")
            self.damage("crawling/docs/robots.md", damaged, "`disallow: /`")

    def test_an_address_that_only_looks_the_same(self):
        file = self.docs / "search/docs/moving.md"
        for address in ("a%2Fb", "a?b%26c", "a%3Fb"):
            self.google.page(MOVING, "Moving", f'<a href="https://example.org/{address}">x</a>')
            self.refresh()
            answers = self.place / f"answers-{self.runs}"
            self.assertEqual(self.problems(answers)[0], 0)
            text = file.read_text()
            self.assertIn(address, text)
            for escaped, sign in (("%2F", "/"), ("%26", "&"), ("%3F", "?")):
                text = text.replace(escaped, sign)
            file.write_text(text)
            self.assertIn(f"<link https://example.org/{address}>", self.problems(answers)[1])

    def test_a_part_of_the_sitemap_that_was_not_read(self):
        (self.place / "answers-1/sitemap-parts.json").write_text('{"a": 9, "b": 0}')
        self.assert_found("a part of the sitemap was not read")

    def test_a_format_name_is_not_excused_in_a_sentence(self):
        web = [("word", "Allow"), ("word", "crawling")]
        for page, known in json.loads(check_copy.KNOWN.read_text()).items():
            for name in ("html", "json", "xml"):
                odd = check_copy.compare_versions(web, [], f"Allow {name} crawling", known)
                self.assertEqual(odd, [["", name]], page)
        for code, odd in (
            ("```noindex```", [["", "noindex"]]),
            ("\n```noindex```\n", [["", "noindex"]]),
            ("```json-ld```", [["", "json ld"]]),
            ("\n```xml:lang```\n", [["", "xml lang"]]),
            ("```json-ld", []),
            ("\n```html\n", []),
        ):
            with self.subTest(code):
                found = check_copy.compare_versions(web, [], f"Allow {code} crawling", [])
                self.assertEqual(found, odd)

    def test_a_link_to_a_missing_file_or_section(self):
        self.damage("crawling/docs/robots.md", "page-1.md#limits", "page-1.md#limit")
        self.assert_found("opens no section", offline=True)
        self.damage("crawling/docs/robots.md", "page-1.md#limit", "page-x.md")
        self.assert_found("opens no file", offline=True)

    def test_a_file_under_the_wrong_name(self):
        self.damage("search/docs/moving.md", "/search/docs/moving", "/search/docs/other")
        self.assert_found("its source address is", offline=True)


class LongPages(Case):
    def test_the_contents_list_names_the_right_lines(self):
        body = "".join(f'<h2 id="s{n}">Part {n}</h2><p>{"Word. " * 5}</p>' for n in range(40))
        self.google.page(MOVING, "Moving", body)
        self.refresh()
        lines = self.files()["search/docs/moving.md"].split("\n")
        self.assertIn("see NOTICE", lines[3])
        self.assertEqual(lines[5:7], ["", "<!-- contents: line and heading -->"])
        entries = [line for line in lines if line.startswith("- ")]
        self.assertEqual(len(entries), 40)
        for entry in entries:
            _, number, title = entry.split(" ", 2)
            self.assertEqual(lines[int(number) - 1].partition(" {")[0], f"## {title}")


class Tables(Case):
    def test_long_cells_keep_the_name_of_their_column(self):
        rows = (
            "<tr><th>Advice</th><th>Recommended</th><th>Not recommended</th></tr>"
            '<tr><td rowspan="2">Separators</td><td><p>Use this:</p><pre>a=b</pre></td><td>Colon</td></tr>'
            "<tr><td>Comma</td><td>Double comma</td></tr>"
        )
        self.google.page(MOVING, "Moving", f"<table>{rows}</table>")
        self.refresh()
        text = self.files()["search/docs/moving.md"]
        self.assertIn("  <!-- column: Not recommended -->\n\n  Colon", text)
        self.assertIn(
            "- <!-- Advice: as in the row above -->\n\n  <!-- column: Recommended -->\n\n  Comma\n\n"
            "  <!-- column: Not recommended -->\n\n  Double comma",
            text,
        )
        file = self.docs / "search/docs/moving.md"
        for old, new in (
            ("column: Not recommended -->\n\n  Colon", "column: Recommended -->\n\n  Colon"),
            ("<!-- Advice: as in the row above -->\n\n  ", ""),
            ("Comma\n\n  <!-- column: Not recommended -->", "Comma"),
        ):
            self.assertIn(old, text)
            file.write_text(text.replace(old, new))
            self.assertIn("/search/docs/moving: after", self.problems())
        file.write_text(text)
        self.assertNotIn("problem:", self.problems())

    def test_swapped_columns_in_a_short_table(self):
        rows = "<tr><th>Do</th><th>Don't</th></tr><tr><td>Hyphens</td><td>Underscores</td></tr>"
        self.google.page(MOVING, "Moving", f"<table>{rows}</table>")
        self.refresh()
        file = self.docs / "search/docs/moving.md"
        text = file.read_text()
        self.assertNotIn("problem:", self.problems())
        file.write_text(text.replace("| Do | Don't |", "| Don't | Do |"))
        self.assertIn("/search/docs/moving: after", self.problems())
        file.write_text(text.replace("| Hyphens | Underscores |", "| Hyphens Underscores |  |"))
        self.assertIn("/search/docs/moving: after", self.problems())

    def test_a_table_in_a_note(self):
        table = "<table><tr><td>Yes</td><td></td></tr></table>"
        self.google.page(MOVING, "Moving", f'<aside class="note">{table}</aside>')
        self.refresh()
        file = self.docs / "search/docs/moving.md"
        text = file.read_text()
        self.assertIn("> | Yes |  |", text)
        self.assertNotIn("problem:", self.problems())
        file.write_text(text.replace("> | Yes |  |", "> | Yes |  | wrong"))
        self.assertIn("a damaged table row", self.problems())

    def test_damaged_rows_in_a_table_without_column_names(self):
        rows = "<tr><td>Hyphens</td><td>Recommended here</td></tr><tr><td>Dots</td><td>No</td></tr>"
        rows += "<tr><td>Yes</td><td></td></tr>"
        self.google.page(MOVING, "Moving", f"<table>{rows}</table>")
        self.refresh()
        file = self.docs / "search/docs/moving.md"
        text = file.read_text()
        self.assertNotIn("problem:", self.problems())
        for old, new, reason in (
            ("| --- | --- |", "| wrong | bad |", "a damaged table row"),
            (
                "| Hyphens | Recommended here |",
                "| Hyphens Recommended here |",
                "a damaged table row",
            ),
            ("| Hyphens | Recommended here |", "| Hyphens Recommended | here |", "moving: after"),
            ("| --- | --- |", "| --- | --- | wrong", "a damaged table row"),
            ("| Dots | No |", "| Dots | No | wrong", "a damaged table row"),
            ("| Yes |  |", "|  | Yes |", "moving: after"),
        ):
            with self.subTest(new):
                self.assertIn(old, text)
                file.write_text(text.replace(old, new))
                self.assertIn(reason, self.problems())

    def problems(self):
        with contextlib.redirect_stdout(io.StringIO()) as out:
            check_copy.main([str(self.docs), str(self.place / f"answers-{self.runs}")])
        return out.getvalue()


class SavedCopy(unittest.TestCase):
    def test_the_committed_docs_pass_the_offline_check(self):
        with contextlib.redirect_stdout(io.StringIO()) as out:
            code = check_copy.main([str(ROOT / "skills/modern-seo/google-docs")])
        self.assertEqual(code, 0, out.getvalue()[:2000])

    def test_the_committed_skill_is_within_the_file_limit(self):
        docs = ROOT / "skills/modern-seo/google-docs"
        self.assertLessEqual(refresh.count_files(docs.parent, docs, docs), refresh.MOST_FILES)


if __name__ == "__main__":
    unittest.main()
