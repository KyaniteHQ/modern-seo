"""Checks the source check of tests/agent/run.py with made-up runs."""

import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tests/agent"))

import run  # noqa: E402

ARTICLE = "search/docs/appearance/structured-data/article.md"
LINE = "There are no required properties; instead, add the properties that apply to your content."


class SourceCheck(unittest.TestCase):
    def result(self, answer, request, output):
        with tempfile.TemporaryDirectory() as place:
            target = Path(place) / "run.jsonl"
            asked = {"type": "tool_use", "id": "1", "input": {"command": request}}
            given = {"type": "tool_result", "tool_use_id": "1", "content": output}
            events = [
                {"type": "assistant", "message": {"content": [asked]}},
                {"type": "user", "message": {"content": [given]}},
                {"type": "result", "result": answer},
            ]
            target.write_text("\n".join(map(json.dumps, events)))
            return run.problems({"files": [ARTICLE]}, target)

    def test_a_quote_that_the_agent_read(self):
        answer = f"None. {ARTICLE}:\n> {LINE}"
        self.assertEqual(self.result(answer, f"cat {ARTICLE}", f"155\tText. {LINE}"), [])
        found = self.result(answer, "grep -rn required .", f"./{ARTICLE}:155:Text. {LINE}")
        self.assertEqual(found, [])

    def test_a_file_that_was_only_named_or_not_found(self):
        for request, output in (
            ("echo article.md", "article.md"),
            (f"cat {ARTICLE}", "No such file or directory"),
        ):
            found = self.result(f"None. {ARTICLE}:\n> {LINE}", request, output)
            self.assertEqual(found, ["did not read the quoted words in that file"])

    def test_the_same_words_in_another_file(self):
        found = self.result(f"None. {ARTICLE}:\n> {LINE}", "cat organization.md", LINE)
        self.assertEqual(found, ["did not read the quoted words in that file"])

    def test_a_search_in_several_files(self):
        shared = (
            "To help Google better understand your page, include as many recommended properties"
        )
        answer = f"None. {ARTICLE}:\n> {shared}"
        wrong = ["did not read the quoted words in that file"]
        for files in ("organization.md", "org*.md", "org*", "organi?ation.md", "organi[z]ation.md"):
            request = f"grep word {files} article.md"
            for output, expected in (
                (f"organization.md:199:{shared}", wrong),
                (f"organization.md:{shared}", wrong),
                (shared, wrong),
                (f"{ARTICLE}:155:{shared}", []),
                (f"article.md:155:{shared}", []),
                (f"./article.md:{shared}", []),
            ):
                with self.subTest(f"{request}: {output}"):
                    self.assertEqual(self.result(answer, request, output), expected)

    def test_a_made_up_quote(self):
        quote = "Google requires the headline and the image."
        found = self.result(f"Two. {ARTICLE}:\n> {quote}", f"cat {ARTICLE}", LINE)
        self.assertEqual(found, ["no quote from the file it names"])

    def test_an_answer_that_names_another_file(self):
        found = self.result(f"None. search/docs/x.md:\n> {LINE}", f"cat {ARTICLE}", LINE)
        self.assertEqual(found, ["names no accepted file"])


if __name__ == "__main__":
    unittest.main()
