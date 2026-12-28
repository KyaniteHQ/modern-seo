<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/flyers/banner.webp">
    <img src="docs/flyers/banner-light.webp" width="100%" alt="Banner for modern-seo by KyaniteHQ. On the right, a green ring shows an example SEO score of 100, split into ten weighted arcs naming Lighthouse checks. Your agent audits your site against Google’s Search docs and fixes issues in your code.">
  </picture>
</h1>

Two skills that help AI agents check and fix how a website appears in search engines and AI answers, and whether browser AI agents can use it. A skill is a folder of instructions and files that an agent such as Claude Code, Codex or Cursor reads when your request fits.

- **[`modern-seo`](skills/modern-seo/SKILL.md)** answers SEO questions, runs read-only audits and fixes issues in your site's code. It reads a local copy of Google's Search documentation (about 190 pages), plus guides for Google's business tools, other search engines, AI assistants and sites that AI agents use.
- **[`seo-live-checks`](skills/seo-live-checks/SKILL.md)** tests a live URL with scripts and reports what it measured and what it could not check. `modern-seo` uses it during an audit when both skills are installed.

## Quick start

Open your AI coding agent in your website's project folder and paste the prompt below. The skills tell the agent to ask before it crawls a site or downloads Lighthouse. The agent edits files in your project, so review the changes before publishing.

```text
Install both skills from github.com/KyaniteHQ/modern-seo. Audit this site and fix what you find.
```

## Install

Pick one of these three ways. If your agent is already open, restart the session afterwards.

### With the `skills` CLI

For Claude Code, Codex, Cursor and other agents. The [`skills`](https://github.com/vercel-labs/skills) CLI needs Node 22.20 or newer. The command below installs only for the folder where you run it; add `-g` for all folders:

```sh
npx skills add KyaniteHQ/modern-seo --skill modern-seo --skill seo-live-checks
```

### Claude Code plugin (both skills)

```sh
claude plugin marketplace add KyaniteHQ/agent-skills
claude plugin install modern-seo@kyanite-skills
```

### By hand

Copy `skills/modern-seo` and `skills/seo-live-checks` from [KyaniteHQ/modern-seo](https://github.com/KyaniteHQ/modern-seo) into your agent's skills folder (`~/.claude/skills/` or `~/.agents/skills/`).

## Use

Open your agent in any folder where the skills are installed (only fixing code needs your website's project) and ask in plain words:

- **Ask a question:** "Should our staging site use robots.txt or noindex?"
- **Audit a site:** "Audit example.com and start with what keeps pages out of Google."
- **Test a live URL:** "Crawl example.com for broken links and duplicate titles."
- **Fix code:** "Fix the canonical tags, sitemap and product structured data here."

For Google Search questions, `modern-seo` names the local file and Google's page behind each answer. The commands for running checks are in [`skills/seo-live-checks/SKILL.md`](skills/seo-live-checks/SKILL.md); after install, your agent finds `SKILL.md` in the installed `seo-live-checks` folder.

## What it needs

`modern-seo` keeps its documentation in the skill's folder, so looking something up needs no web access. In `seo-live-checks`, a check whose tool is missing stops and says so. Your agent can run [`doctor.mjs`](skills/seo-live-checks/scripts/doctor.mjs) from the installed `seo-live-checks` folder (Node 20 or newer) to see which checks work here:

| Check | Needs |
| --- | --- |
| One page, `robots.txt` and sitemap | Node 20 or newer |
| Crawl of up to 100 pages | Node 20 or newer |
| Browser rendering (mobile and desktop) | Node 22 or newer; Chrome, Chromium, Brave or Edge |
| Lighthouse | Node 22.19 or newer, `npm`, a browser as above; if Lighthouse is missing, your agent asks permission to download it |
| Whether an AI agent can use the page | Node 20 or newer, [`browser-harness`](https://github.com/browser-use/browser-harness) with its browser running |

## Update

| Method | Update |
| --- | --- |
| `skills` CLI | `npx skills update modern-seo seo-live-checks` |
| Claude Code plugin | `claude plugin marketplace update kyanite-skills`, then `claude plugin update modern-seo@kyanite-skills` |
| By hand | Replace `modern-seo` and `seo-live-checks` in your skills folder with the latest copies |
| Clone from before 3.0 | Delete the cloned repository from your skills folder and install again (the skill moved to `skills/modern-seo`) |

See [`CHANGELOG.md`](CHANGELOG.md) for skill changes and [`INDEX.md`](skills/modern-seo/google-docs/INDEX.md) for when the bundled Google docs last changed.

## License

Our own text and code are licensed under [MIT](LICENSE). Google's documentation in `skills/modern-seo/google-docs/` is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and its code samples are licensed under [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). [`skills/modern-seo/NOTICE`](skills/modern-seo/NOTICE) lists what we changed in it. Google has no part in this project.
