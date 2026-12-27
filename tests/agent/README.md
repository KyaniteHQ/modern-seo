# Agent tests

These tests need a signed-in `claude` or `codex` command and use its allowance. Run them after a change to a `SKILL.md`, a description or `references/`.

| Test | Command | Passes when |
| --- | --- | --- |
| Questions | `python3 tests/agent/run.py tests/agent/questions.json OUT --model claude-sonnet-5-6` | The script finds an accepted file and a true quote from it that the agent read in this run. A reader finds every fact and no forbidden claim in the answer. |
| Questions about symptoms | The same with `symptom-questions.json` | The same |
| Questions outside Google's docs | The same with `outside-questions.json` | The same |
| Start | `python3 tests/agent/start.py visible OUT --model claude-sonnet-5-6 --others ~/.claude/skills`, and the same with `checks` | The script reports no failure. |
| Audit | `python3 tests/agent/site/serve.py 8123`, then ask an agent that has the skill to audit `http://127.0.0.1:8123` | The report names every fault in `site/expected.json`, falls into no trap and changes nothing. |

`OUT` is an empty folder outside the repository. Repeat a failed question with `--only ID --repeat 3`. It must pass all three times. Fix the cause in the skill, not the single question.

Give the answers to a fresh agent for grading, without the names of the versions they come from. [results.md](results.md) has the results of versions 3.1.0 and 3.0.0.
