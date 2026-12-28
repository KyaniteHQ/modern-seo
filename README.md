<h1 align="center"><img src="docs/flyers/banner.webp" width="100%" alt="Black banner for modern-seo by KyaniteHQ. On the right, a green ring shows an example SEO score of 100, split into ten weighted arcs naming Lighthouse checks. Your agent audits your site against Google’s Search docs and fixes issues in your code."></h1>

<p align="center"><strong>Your agent answers SEO questions from Google's own documentation, and shows the page behind each answer.</strong></p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#what-you-can-ask">What you can ask</a> ·
  <a href="#what-an-answer-looks-like">See an answer</a> ·
  <a href="tests/agent/results.md">Test results</a>
</p>

<p align="center">
  <a href="docs/flyers/1-question.webp"><img src="docs/flyers/1-question.webp" width="24%" alt="Page gone? Ask why it dropped out of Google. In a wall of blue drawers one drawer is missing."></a>
  <a href="docs/flyers/2-search.webp"><img src="docs/flyers/2-search.webp" width="24%" alt="Look it up. Your agent searches a local copy of Google’s Search docs. One card stands out of a long open drawer."></a>
  <a href="docs/flyers/3-answer.webp"><img src="docs/flyers/3-answer.webp" width="24%" alt="Cite it. The answer names the file and Google’s own page. A card shows Google’s sentence about noindex."></a>
  <a href="docs/flyers/4-update.webp"><img src="docs/flyers/4-update.webp" width="24%" alt="Keep up. A weekly job looks for changes in Google’s docs. A new white card drops into the drawer."></a>
</p>

Google changes its Search documentation every month, and an agent that answers from memory can miss it. This skill brings the documentation along as about 190 Markdown files: all of [Search Central's docs](https://developers.google.com/search/docs), Google's [crawling docs](https://developers.google.com/crawling/docs/about-crawling) and the [change log](https://developers.google.com/search/updates). The agent searches them without internet access.

A weekly job looks for changes on Google's site and proposes them as a pull request.

## What you can ask

| Task | Try saying |
| --- | --- |
| Ask | “Does blocking Google-Extended hurt our ranking?” |
| Find a cause | “Our product pages disappeared from Google last week. Why?” |
| Audit | “Audit example.com. Change nothing.” |
| Change | “Add the right canonical and hreflang tags to this project.” |

Two files of our own cover what Google's Search docs leave out: [other search engines, the limits of Search Console's reports and Google's business tools](skills/modern-seo/references/outside-google-search.md), and [sites that AI agents use](skills/modern-seo/references/ai-agents.md). Sections name their sources, and each file says when we last checked them.

## Test a live page

A second skill, `seo-live-checks`, brings scripts that test a page instead of guessing: a page check, a browser check, Lighthouse with a reading aid, a walk through the page as an AI agent would do it, and a crawl of up to 100 pages. They need Node, and some need a browser. Every report ends with what it did not check.

> Run your page check on example.com and tell me what keeps it out of Google.

## What an answer looks like

> I want my questions and answers to expand directly in the Google results. Should I add FAQPage markup?

Claude Sonnet 5.6 with this skill and without internet access, shortened:

> **No, don't add `FAQPage` markup for this.** Google no longer shows FAQ rich results, so it won't make your questions and answers expand in the results. According to the change log, the feature stopped appearing from May 7, 2026, and its documentation was removed on June 15, 2026.
>
> **Sources**
>
> `google-docs/search/updates.md`, "Deprecating the FAQ rich result feature" (May 8, 2026):
>
> “This feature will no longer appear in Google Search starting May 7, 2026.”

We asked Sonnet 5.6 and Opus 5.6 18 questions about Google Search each. Every answer included a quote that a script then found in the skill's files. [The results](tests/agent/results.md) also cover questions outside Google's docs, and list what went wrong.

## Install

With the [`skills`](https://github.com/vercel-labs/skills) command, for Claude Code, Codex, Cursor and other agents:

```sh
npx skills add KyaniteHQ/modern-seo --skill modern-seo --skill seo-live-checks
```

Leave out `--skill seo-live-checks` if you only want the answers.

As a Claude Code plugin:

```sh
claude plugin marketplace add KyaniteHQ/agent-skills
claude plugin install modern-seo@kyanite-skills
```

The plugin holds both skills.

By hand: copy the folders `skills/modern-seo` and `skills/seo-live-checks` into your agent's skills folder, such as `~/.claude/skills/` or `~/.agents/skills/`. For claude.ai, zip `skills/modern-seo` and upload it as a custom skill. It has almost 200 files. Several users report that claude.ai refuses more than 200; we found no official page that states the limit.

### If you cloned this repository into your skills folder before 3.0

The skill moved from the top of the repository to `skills/modern-seo`. After `git pull` your agent no longer finds it. Delete the clone and install the skill in one of the ways above.

## Update

| Installed with | Command |
| --- | --- |
| `skills` | `npx skills update modern-seo seo-live-checks` |
| Claude Code plugin | `claude plugin marketplace update kyanite-skills`, then `claude plugin update modern-seo@kyanite-skills` |
| By hand | Copy the folders again |

`google-docs/INDEX.md` says when the copy last changed. [CHANGELOG.md](CHANGELOG.md) lists changes to the skills themselves.

## Licence

Our own text and code: [MIT](LICENSE). Google's documentation: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and its code samples [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). [NOTICE](skills/modern-seo/NOTICE) lists what we changed in it. Google has no part in this project. The flyer pictures were made with OpenAI image generation.
