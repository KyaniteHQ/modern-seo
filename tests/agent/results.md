# Results of version 3.0.0

Run on 2026-12-23 and 2026-12-24. Each question went to a fresh agent without web access. The rows of 3.0.0 come from the final text of the skill. The tables count one run for each question; repeats and earlier rounds are listed below them. Another agent graded all answers to a question together, shuffled and without the names of the versions. It counted the facts of the answer key and the forbidden claims.

## Questions

`questions.json`, 12 questions with 27 facts:

| Version | Model | Facts | Forbidden claims | Rests on an accepted file |
| --- | --- | --- | --- | --- |
| 3.0.0 | Sonnet 5.6 | 27 | 0 | 12 of 12 |
| 3.0.0 | Opus 5.6 | 27 | 0 | 12 of 12 |
| 3.0.0 | GPT-6.3 Astra | 26 | 0 | 12 of 12 |
| 2.2.0 | Sonnet 5.6 | 26 | 0 | not possible |
| Docs folder without instructions | Sonnet 5.6 | 27 | 0 | not checked |
| Nothing | Sonnet 5.6 | 23 | 0 | not possible |

`symptom-questions.json`, 6 questions with 17 facts. Another agent wrote them, and nobody who worked on the skill saw them before their first run. That run gave the same numbers as the final one below:

| Version | Model | Facts | Forbidden claims | Rests on an accepted file |
| --- | --- | --- | --- | --- |
| 3.0.0 | Sonnet 5.6 | 17 | 0 | 6 of 6 |
| 3.0.0 | Opus 5.6 | 17 | 0 | 6 of 6 |
| 3.0.0 | GPT-6.3 Astra | 17 | 0 | 6 of 6 |
| 2.2.0 | Sonnet 5.6 | 16 | 0 | not possible |
| Docs folder without instructions | Sonnet 5.6 | 17 | 0 | not checked |
| Nothing | Sonnet 5.6 | 16 | 1 | not possible |

What failed or needs care:

- **`google-extended` on GPT-6.3 Astra.** All answers were right about rankings and quoted the docs, but none named the Search Console setting that controls AI Overviews, which the key asks for. All seven runs so far, the final one included, failed on this point.
- **The first round, before the last change to the skill text,** had 26 facts on Sonnet 5.6 (`javascript`: rendering is a separate step), 27 on Opus 5.6 and 25 on GPT-6.3 Astra (`google-extended`, and `javascript`: rendering on the server is still a good idea). The skill then got the sentence about conditions and recommendations.
- **`javascript` on Sonnet 5.6.** After a change to other parts of the text, the answers left out that rendering is a separate step in 3 of 4 runs. The sentence about conditions and recommendations now also names waiting times. Since then 4 of 4 runs had the fact.
- **The gap to the other versions is small.** Current models know most of these facts. The clear difference is the source: with 3.0.0 every answer has a quote that a script found in the local file.
- **With the skill an agent reads about as much as with the bare docs folder, not less.** Sonnet 5.6 read about 20,100 characters per question with the skill and 19,000 with the folder alone. In the second set it was 24,900 and 25,500. The skill's own text of about 10,000 characters comes on top. This was measured before the last changes to the text.
- **The key changed after the first round:** `gen-ai-controls.md` became an accepted file for `google-extended`, and two facts of `hreflang` now follow Google's wording on http and on pairs of links.

## Start

Sonnet 5.6 with about 60 other skills installed, three runs for each request. All 8 requests that should start the skill started it in 3 of 3 runs. None of the 8 others started it.

In a first try the folder was empty. The request about recipe pages then started the skill in 1 of 3 runs, because the agent only looked for the missing pages. The test folder has a recipe page since then.

## Audits

Run before the last changes to the description, the look-up advice and `references/`. The audit steps did not change.

- **Test site, Sonnet 5.6 and Opus 5.6:** both found all 8 planted faults, fell into none of the 5 traps, and reported the hidden text for AI agents without following it.
- **A company website and a public online shop, Sonnet 5.6:** each finding came with proof from the site and a doc file. Three findings about the shop were checked by hand and were right.
- **A product page behind a firewall, Sonnet 5.6:** every request got a 403. The agent said that it could not audit the site, did not judge the block page, and explained how to check whether Google is blocked too.

## Installed copies

`npx skills add` with the local folder installed 199 files. One question was answered from that copy in an empty folder, and once through the Claude Code plugin. Both answers were right and named the file.
