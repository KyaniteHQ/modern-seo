# modern-seo

Two skills for any website. `skills/modern-seo/` answers and audits from a local copy of Google's Search documentation. `skills/seo-live-checks/` tests a live page with scripts. Agents get only these two folders. Everything else maintains them.

## Google's docs

- `skills/modern-seo/google-docs/` is generated. Change it only through `python3 scripts/refresh.py`, which downloads, converts, checks and then replaces the copy. If the result is wrong, correct `scripts/convert.py`.
- `scripts/check_copy.py` compares the copy with Google's answers and shares no code with the other scripts, so that one mistake can't hide in both. Keep it that way.
- When the check reports words that Google's Markdown has and its web page lacks, or the other way round, read both. If the difference is Google's, add it to `scripts/known_differences.json`.
- `scripts/propose.sh` turns a refresh into one pull request on the branch `refresh/google-docs`. The weekly workflow runs it.

## Skill text

- Keep what an agent would not do by itself, and leave facts to Google's files. A line under "Look these up even if you feel sure" names a topic and a file, never the answer, because the answer goes out of date.
- `references/` holds only what Google's Search docs don't cover. Each section links its official source. Check the source online when you change a section, and update the file's "last checked" date.
- No text for one particular website.
- Text that rests on no official source is either left out or marked as our advice. A vendor's statistic is not a source.
- `skills/modern-seo/` has at most 200 files, because users report that claude.ai refuses more. `scripts/refresh.py` stops when an update would pass that. Put new text into the files that are there.

## Live checks

- A script never reports a pass that it didn't measure. What it can't check goes under "NOT CHECKED".
- Each rule in the scripts follows Google's docs. Use Google's own example as the test when there is one, and name the page in the code or the test.
- The scripts have no dependencies. Their own requests are GET only; a page that runs in a browser can send others. The crawl obeys robots.txt.

## README pictures

`docs/flyers/README.md` says how to change the pictures in the README.

## Checks

```sh
python3 -m unittest discover tests
python3 scripts/refresh.py --check
node --test tests/live-checks/
```

The last command skips tests whose tool is missing. `TEST_BROWSER_HARNESS=1` adds the agent walk-through, which drives the browser that `browser-harness` is connected to.

After a change to a `SKILL.md`, a description or `references/` run the questions in `tests/agent/` with a fresh agent, as `tests/agent/README.md` says.

## Release

A merged docs update raises the patch version by itself and gets no tag. For a change to a skill, raise the version in `.claude-plugin/plugin.json`, add an entry to `CHANGELOG.md`, merge, and make a GitHub release with the tag `v<version>`. The marketplace `KyaniteHQ/agent-skills` follows `main`.
