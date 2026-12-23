<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/banner-dark.png">
  <img alt="modern-seo by KyaniteLabs. SEO for Google Search and AI agents, from primary sources." src=".github/banner-light.png">
</picture>

# modern-seo

A skill that gives your agent Google's Search documentation to read, and tells it how to use it. It comes with a Markdown copy of all pages under [Search Central's docs](https://developers.google.com/search/docs), Google's [crawling docs](https://developers.google.com/crawling/docs/about-crawling) and the [change log](https://developers.google.com/search/updates). The agent searches these files, answers from them without internet access, and names the file and Google's address behind each answer.

A weekly job looks for changes on Google's site and proposes them as a pull request.

## What you can ask

| Task | Try saying |
| --- | --- |
| Ask | “Does blocking Google-Extended hurt our ranking?” |
| Find a cause | “Our product pages disappeared from Google last week. Why?” |
| Audit | “Audit example.com. Change nothing.” |
| Change | “Add the right canonical and hreflang tags to this project.” |

Two short files of our own cover what Google's Search docs leave out: [other search engines and Google's business tools](skills/modern-seo/references/outside-google-search.md), and [sites that AI agents use](skills/modern-seo/references/ai-agents.md).

## Install

With the [`skills`](https://github.com/vercel-labs/skills) command, for Claude Code, Codex, Cursor and other agents:

```sh
npx skills add KyaniteHQ/modern-seo
```

As a Claude Code plugin:

```sh
claude plugin marketplace add KyaniteHQ/agent-skills
claude plugin install modern-seo@kyanite-skills
```

By hand: copy the folder `skills/modern-seo` into your agent's skills folder, such as `~/.claude/skills/` or `~/.agents/skills/`. For claude.ai, zip that folder and upload it as a custom skill. The folder has almost 200 files, and claude.ai has refused uploads with more than 200.

### If you cloned this repository into your skills folder before 3.0

The skill moved from the top of the repository to `skills/modern-seo`. After `git pull` your agent no longer finds it. Delete the clone and install the skill in one of the ways above.

## Update

| Installed with | Command |
| --- | --- |
| `skills` | `npx skills update modern-seo` |
| Claude Code plugin | `claude plugin marketplace update kyanite-skills`, then `claude plugin update modern-seo@kyanite-skills` |
| By hand | Copy the folder again |

`google-docs/INDEX.md` says when the copy last changed.

## Licence

Our own text and code: [MIT](LICENSE). Google's documentation: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and its code samples [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). [NOTICE](skills/modern-seo/NOTICE) lists what we changed in it. Google has no part in this project.
