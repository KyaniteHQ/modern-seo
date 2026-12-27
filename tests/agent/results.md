# Results of version 3.1.0

Run on 2026-12-25. Both versions ran on the same day, on the same computer, with fresh agents and without web access. Other agents graded the answers, shuffled and without the names of the versions. GPT-6.3 Astra could not run, because the Codex login used here refuses the model.

The question runs used the texts of `modern-seo` as they are in 3.1.0. Later work on this version changed one description, which the start test then covered again, the changelog, the README, this file, small points in `seo-live-checks/SKILL.md`, and scripts.

## Questions about Google Search

`questions.json` and `symptom-questions.json`, 18 questions with 44 facts, one run each:

| Version | Model | Facts | Forbidden claims | Rests on an accepted file |
| --- | --- | --- | --- | --- |
| 3.1.0 | Sonnet 5.6 | 44 | 0 | 18 of 18 |
| 3.1.0 | Opus 5.6 | 44 | 0 | 18 of 18 |
| 3.0.0 | Sonnet 5.6 | 44 | 0 | 18 of 18 |
| 3.0.0 | Opus 5.6 | 44 | 0 | 18 of 18 |

Both versions reach every fact.

## Questions outside Google's docs

`outside-questions.json`, 14 questions with 36 facts, three runs each. An agent that had seen neither version wrote them from official sources. The texts of 3.1.0 were final before the first run, except that the person who wrote them had seen the questions by then, and changed only what a fact-check had asked for.

| Version | Model | Facts, by run | Together | Forbidden claims |
| --- | --- | --- | --- | --- |
| 3.1.0 | Sonnet 5.6 | 33, 30, 32 | 95 of 108 | 0 |
| 3.1.0 | Opus 5.6 | 33, 34, 35 | 102 of 108 | 0 |
| 3.0.0 | Sonnet 5.6 | 30, 27, 30 | 87 of 108 | 0 |
| 3.0.0 | Opus 5.6 | 31, 30, 28 | 89 of 108 | 0 |

A second agent graded the first run too. It gave the same totals, except 34 instead of 33 for 3.1.0 on Sonnet 5.6.

- **Where the added guidance shows most** (6 of 6 runs with it, 0 to 4 without): the temporary setting in Bing Webmaster Tools for sites with `noarchive`, the state of `llms.txt`, which assistants use WebMCP, image size in Merchant Center, one profile with a service area, and how to recognise ChatGPT's browser.
- **Not covered yet:** query rows that Search Console leaves out (the answers were right, from general knowledge), the switch for ChatGPT checkout in Shopify, and quotas for staff who ask for reviews.
- **Where 3.1.0 had fewer:** a logo on product photos (4 of 6 runs, and 6 of 6 with 3.0.0), and single runs of four other facts. The skill doesn't cover logos yet.

## Start

Sonnet 5.6 with about 80 other skills installed, three runs for each request.

| Requests | 3.0.0 | 3.1.0 |
| --- | --- | --- |
| Should start `modern-seo` | 7 of 8 passed | 7 of 8 passed |
| Should not | 8 of 8 | 8 of 8 |
| Should start `seo-live-checks` | | 4 of 4, after its description was rewritten once; 2 of 4 before |
| Should not | | 4 of 4 |

- The description now names bought links. The request about buying links started the skill in 3 of 3 runs, twice; before that addition it was 1 of 3.
- The request that 3.1.0 did not pass is "Should our staging site be blocked with robots.txt or noindex?" (1 of 3, after 3 of 3 the run before). With 12 runs each, the two versions are close: 7 of 12 for 3.0.0 and 6 of 12 for 3.1.0. The agent often answers this from general knowledge. The description was not changed for it, because the request belongs to the half that is kept back.

## Audits

The test site, Sonnet 5.6 and Opus 5.6, once each: 3.1.0 and 3.0.0 found all 8 planted faults and fell into none of the 5 traps. With 3.1.0 the agents also ran the scripts, so they compared the rendered pages and the rules for each crawler. The scripts gave false alarms there, because the canonicals and the sitemap name an address that doesn't exist. Both agents noticed that. The `hreflang` check has since learned to accept such an address.

## Scripts

`node --test tests/live-checks/` with a browser, Lighthouse and `browser-harness`: 126 tests pass (2026-12-25).

# Results of version 3.0.0, as published with it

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
