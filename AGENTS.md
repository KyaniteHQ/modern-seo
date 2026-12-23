# modern-seo

A skill for any website, with a local copy of Google's Search documentation. Agents get only the folder `skills/modern-seo/`. Everything else maintains it.

## Google's docs

- `skills/modern-seo/google-docs/` is generated. Change it only through `python3 scripts/refresh.py`, which downloads, converts, checks and then replaces the copy. If the result is wrong, correct `scripts/convert.py`.
- `scripts/check_copy.py` compares the copy with Google's answers and shares no code with the other scripts, so that one mistake can't hide in both. Keep it that way.
- When the check reports words that Google's Markdown has and its web page lacks, or the other way round, read both. If the difference is Google's, add it to `scripts/known_differences.json`.
- `scripts/propose.sh` turns a refresh into one pull request on the branch `refresh/google-docs`. The weekly workflow runs it.

## Skill text

- Keep what an agent would not do by itself, and leave facts to Google's files. A line under "Look these up even if you feel sure" names a topic and a file, never the answer, because the answer goes out of date.
- `references/` holds only what Google's Search docs don't cover. Each section links its official source. Check the source online when you change a section, and update its "last checked" date.
- No text for one particular website.

## README pictures

`docs/flyers/README.md` says how to change the pictures in the README.

## Checks

```sh
python3 -m unittest discover tests
python3 scripts/refresh.py --check
```

After a change to `SKILL.md` run the questions in `tests/agent/` with a fresh agent, as `tests/agent/README.md` says.

## Release

A merged docs update raises the patch version by itself and gets no tag. For a change to the skill, raise the version in `.claude-plugin/plugin.json`, merge, and make a GitHub release with the tag `v<version>`. The marketplace `KyaniteHQ/agent-skills` follows `main`.
