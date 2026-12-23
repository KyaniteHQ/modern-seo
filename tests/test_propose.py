"""Runs scripts/propose.sh against a local repository and a stand-in for the gh command."""

import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent.parent / "scripts/propose.sh"
DOCS = "skills/modern-seo/google-docs"
BRANCH = "refresh/google-docs"
GH = f"""#!{sys.executable}
import json, os, sys
from pathlib import Path
store = Path(os.environ["GH_STORE"])
pulls = json.loads(store.read_text())
words = sys.argv[1:]
value = lambda name: words[words.index(name) + 1]
if words[:2] == ["pr", "list"]:
    print("".join(str(i) for i, p in enumerate(pulls, 1) if p["state"] == "open"))
elif words[:2] == ["pr", "create"]:
    pulls.append({{"state": "open", "head": value("--head"), "body": Path(value("--body-file")).read_text()}})
elif words[:2] == ["pr", "edit"]:
    pulls[int(words[2]) - 1]["body"] = Path(value("--body-file")).read_text()
elif words[:2] == ["pr", "close"]:
    pulls[int(words[2]) - 1].update(state="closed", comment=value("--comment"))
else:
    sys.exit(f"unexpected: {{words}}")
store.write_text(json.dumps(pulls))
"""


class Propose(unittest.TestCase):
    def setUp(self):
        place = tempfile.TemporaryDirectory()
        self.addCleanup(place.cleanup)
        self.place = Path(place.name)
        self.store = self.place / "pulls.json"
        self.store.write_text("[]")
        gh = self.place / "bin/gh"
        gh.parent.mkdir()
        gh.write_text(GH)
        gh.chmod(0o755)
        self.git(self.place, "init", "--quiet", "--bare", "--initial-branch=main", "origin")
        self.person = self.clone("person")
        self.write(self.person, "Old text.", "3.0.0", "2026-01-05")
        self.commit(self.person, "start", "HEAD:main")

    def git(self, folder, *words):
        return subprocess.run(
            ["git", *words], cwd=folder, check=True, capture_output=True, text=True
        ).stdout.strip()

    def clone(self, name):
        self.git(self.place, "clone", "--quiet", "origin", name)
        folder = self.place / name
        self.git(folder, "config", "user.name", "A Person")
        self.git(folder, "config", "user.email", "person@example.com")
        return folder

    def write(self, folder, text, version, date):
        docs = folder / DOCS
        docs.mkdir(parents=True, exist_ok=True)
        (docs / "page.md").write_text(text + "\n")
        (docs / "INDEX.md").write_text(f"1 pages. Last change: {date}. Each line: title\n")
        manifest = folder / ".claude-plugin/plugin.json"
        manifest.parent.mkdir(exist_ok=True)
        manifest.write_text(json.dumps({"version": version}) + "\n")

    def commit(self, folder, message, target):
        self.git(folder, "add", "--all")
        self.git(folder, "commit", "--quiet", "--message", message)
        self.git(folder, "push", "--quiet", "origin", target)

    def week(self, date, text=None, version="3.0.1"):
        """One weekly run. Without text, Google's pages are as they are on main."""
        folder = self.clone(f"run-{date}")
        summary = self.place / f"summary-{date}.md"
        if text:
            self.write(folder, text, version, date)
            summary.write_text(f"Summary of {date}")
        return subprocess.run(
            [SCRIPT],
            cwd=folder,
            capture_output=True,
            text=True,
            env=os.environ
            | {
                "PATH": f"{self.place / 'bin'}:{os.environ['PATH']}",
                "GH_STORE": str(self.store),
                "BASE": "main",
                "BRANCH": BRANCH,
                "SUMMARY": str(summary),
            },
        )

    def pulls(self):
        return json.loads(self.store.read_text())

    def tip(self, branch=BRANCH):
        return self.git(
            self.place / "origin", "for-each-ref", "--format=%(objectname)", f"refs/heads/{branch}"
        )

    def proposed(self, name=f"{DOCS}/page.md"):
        return self.git(self.place / "origin", "show", f"{BRANCH}:{name}")

    def good(self, run):
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_no_change_and_no_pull_request(self):
        self.good(self.week("2026-01-12"))
        self.assertEqual(self.pulls(), [])
        self.assertEqual(self.tip(), "")

    def test_first_change_opens_a_pull_request(self):
        self.good(self.week("2026-01-12", "New text."))
        self.assertEqual([p["body"] for p in self.pulls()], ["Summary of 2026-01-12"])
        self.assertEqual(self.proposed(), "New text.")
        self.assertEqual(
            self.git(self.place / "origin", "show", f"main:{DOCS}/page.md"), "Old text."
        )

    def test_new_changes_update_it_as_one_commit_on_main(self):
        self.good(self.week("2026-01-12", "New text."))
        (self.person / "README.md").write_text("Changed on main.\n")
        self.commit(self.person, "readme", "HEAD:main")
        self.good(self.week("2026-01-19", "Newer text."))
        self.assertEqual([p["body"] for p in self.pulls()], ["Summary of 2026-01-19"])
        self.assertEqual(self.proposed(), "Newer text.")
        self.assertEqual(
            self.git(self.place / "origin", "rev-parse", f"{BRANCH}^"), self.tip("main")
        )
        self.assertIn("3.0.1", self.proposed(".claude-plugin/plugin.json"))

    def test_the_same_changes_leave_it_alone(self):
        self.good(self.week("2026-01-12", "New text."))
        before = self.tip(), self.pulls()
        self.good(self.week("2026-01-19", "New text."))
        self.assertEqual((self.tip(), self.pulls()), before)

    def test_the_same_changes_after_a_release_get_a_higher_version(self):
        self.good(self.week("2026-01-12", "New text."))
        self.write(self.person, "Old text.", "3.1.0", "2026-01-05")
        self.commit(self.person, "release", "HEAD:main")
        self.good(self.week("2026-01-19", "New text.", "3.1.1"))
        self.assertIn("3.1.1", self.proposed(".claude-plugin/plugin.json"))

    def test_changes_that_google_took_back_close_it(self):
        self.good(self.week("2026-01-12", "New text."))
        self.good(self.week("2026-01-19"))
        (pull,) = self.pulls()
        self.assertEqual(pull["state"], "closed")
        self.assertIn("took these changes back", pull["comment"])
        self.assertEqual(self.tip(), "")

    def test_a_persons_commit_is_left_alone(self):
        self.good(self.week("2026-01-12", "New text."))
        self.git(self.person, "fetch", "--quiet", "origin")
        self.git(self.person, "checkout", "--quiet", "-b", "mine", f"origin/{BRANCH}")
        (self.person / "note.md").write_text("Mine.\n")
        self.commit(self.person, "note", f"HEAD:{BRANCH}")
        before = self.tip(), self.pulls()
        for date, text in (("2026-01-19", "Newer text."), ("2026-01-26", None)):
            run = self.week(date, text)
            self.assertEqual(run.returncode, 1)
            self.assertIn("A person added commits", run.stdout)
            self.assertEqual((self.tip(), self.pulls()), before)

    def test_a_persons_change_to_the_bots_commit_is_left_alone(self):
        self.good(self.week("2026-01-12", "New text."))
        self.git(self.person, "fetch", "--quiet", "origin")
        self.git(self.person, "checkout", "--quiet", "-b", "mine", f"origin/{BRANCH}")
        (self.person / DOCS / "page.md").write_text("Corrected by hand.\n")
        self.git(self.person, "commit", "--quiet", "--all", "--amend", "--no-edit")
        self.git(self.person, "push", "--quiet", "--force", "origin", f"HEAD:{BRANCH}")
        for date, text in (("2026-01-19", "Newer text."), ("2026-01-26", None)):
            self.assertEqual(self.week(date, text).returncode, 1)
            self.assertEqual(self.proposed(), "Corrected by hand.")
            self.assertEqual(self.pulls()[0]["state"], "open")

    def test_a_branch_left_over_from_a_merge_is_reused(self):
        self.good(self.week("2026-01-12", "New text."))
        self.write(self.person, "New text.", "3.0.1", "2026-01-12")
        self.commit(self.person, "squashed", "HEAD:main")
        self.store.write_text("[]")
        self.good(self.week("2026-01-19", "Newer text.", "3.0.2"))
        self.assertEqual(len(self.pulls()), 1)
        self.assertEqual(self.proposed(), "Newer text.")


if __name__ == "__main__":
    unittest.main()
