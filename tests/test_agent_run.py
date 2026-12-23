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
    def result(self, answer, output):
        with tempfile.TemporaryDirectory() as place:
            target = Path(place) / "run.jsonl"
            tool = {"type": "tool_result", "content": output}
            events = [
                {"type": "user", "message": {"content": [tool]}},
                {"type": "result", "result": answer},
            ]
            target.write_text("\n".join(map(json.dumps, events)))
            return run.problems({"files": [ARTICLE]}, target)

    def test_a_quote_that_the_agent_read(self):
        self.assertEqual(self.result(f"None. {ARTICLE}:\n> {LINE}", f"155\tText. {LINE}"), [])

    def test_a_file_that_was_only_named(self):
        found = self.result(f"None. {ARTICLE}:\n> {LINE}", "article.md")
        self.assertEqual(found, ["the quoted words were not in what it read"])

    def test_a_made_up_quote(self):
        quote = "Google requires the headline and the image."
        found = self.result(f"Two. {ARTICLE}:\n> {quote}", LINE)
        self.assertEqual(found, ["no quote from the file it names"])

    def test_another_file(self):
        found = self.result(f"None. search/docs/x.md:\n> {LINE}", LINE)
        self.assertEqual(found, ["names no accepted file"])


if __name__ == "__main__":
    unittest.main()
