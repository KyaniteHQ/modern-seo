# Changelog

Changes to the skills themselves. The weekly update of Google's docs raises the last part of the version and is not listed here; `skills/modern-seo/google-docs/INDEX.md` says when the copy last changed.

This is a record, not guidance. An entry says what was believed at the time, and several facts below have changed since.

## 3.1.1 (2026-12-27)

### `seo-live-checks`

- **Crawl, sitemaps:** the pause, `robots.txt` and `Crawl-delay` count for sitemap files too. A sitemap on another host is read only when the `robots.txt` there allows it. The crawl asks for at most 20 sitemap files and names what it left out.
- **Crawl, start address:** `http` to `https`, and adding or dropping `www.`, are followed, and the report names the redirect. When the address leads to another site, the crawl stops before it opens that site and names it.
- **`robots.txt`:** a line of any length is read at once.
- **Agent walk-through:** the list of buttons that it never presses is longer in all eight languages, for example "Add to cart", "Reset password", "Ödeme yap" and "Siparişi tamamla".

### Maintenance

- The weekly refresh stops before the skill `modern-seo` passes 200 files, and its pull request gives the number.

## 3.1.0 (2026-12-27)

### New

- **A second skill, `seo-live-checks`,** tests a live page with scripts: a page check, a browser check, Lighthouse with a reading aid, a walk through the page as an AI agent would do it, and a crawl of up to 100 pages. Every report ends with what it did not check.
- **More about what Google's Search docs leave out:** limits of Search Console's AI reports and faults in its data, the Search generative AI control, dates of ranking updates, Merchant Center requirements, who may have a Business Profile, Search profiles, moving to a CDN, the Indexing API, and traps in Next.js.
- **More about other engines:** Bing's part in ChatGPT, what Bing asks of content, its report on AI answers, Amazon's crawlers, and the shared "no AI training" rule that Anthropic reads and that Microsoft and Google plan to follow.
- **More about AI agents:** how to let real ones through a firewall, the state of WebMCP, what shops need for buying in Google and ChatGPT, and ARD.
- The task table also leads to Google's pages on wrong AI answers and on claims of agencies and tools.

### Updated guidance

The sources were read on 2026-12-25.

- **Shipping cost in Merchant Center:** match what the customer pays, or go slightly higher when an exact cost isn't possible.
- **WebMCP:** HTML forms left the draft in October 2026, and its API is being replaced. The section gives the state on 2026-12-25 and says who supports it.
- **Copilot:** `ai-grounding:disallowextended` still allows Copilot, and `nocache` doesn't remove a page from it.
- **Buying on Google through UCP** is open to certain merchants in three countries.
- **Agentic Commerce Protocol:** OpenAI's guide for businesses doesn't mention it, so the advice is to ask OpenAI first.
- **Site reputation policy:** the skill uses Google's current name.
- **Which source decides:** Google's docs for Google Search, and the other company's own page for its product.
- **Sources:** our two reference files mark our own advice as such. For `llms.txt` they name the proposal as the source for its use by coding agents, and call a benefit for other sites unproven.
- **Licence:** `NOTICE` holds the full Apache 2.0 text, and each copied page of Google's carries a note that it was converted.

### Tests

- 14 questions outside Google's docs, written by an agent that hadn't seen the skill.
- The start test covers both skills and loads only the version under test.
- The Codex option of the question test uses settings that Codex 0.178 accepts.

## 3.0.0 (2026-12-23)

- The skill answers from a local copy of Google's Search documentation, about 190 pages, and names the file behind each answer.
- A weekly job proposes changes that Google makes to those pages.
- The skill moved to `skills/modern-seo/`. The hand-written summaries of 2.2.0 are gone.
- Tests with agents: questions, start requests and an audit of a made-up shop.

## Versions that were never published

2.3.0 and 2.4.0 were made alongside 3.0.0. What still holds and Google's docs leave out went into 3.1.0. The entries are kept as they were.

### 2.4.0

Hands-on testing:

- **Five live checks in `scripts/`**, plain Node with nothing to install: page setup, raw against rendered HTML, Lighthouse with triage, an agent walk-through with `browser-harness`, and a crawl of up to 100 pages. `doctor.mjs` lists which ones can run.
- **Each check reports what it could not test.** A missing tool never counts as a pass. The guidance still works without any of them.
- **Safety:** page requests only, no form submissions, `robots.txt` obeyed when crawling, separate browser profiles, and no download without permission.
- **New `references/hands-on-testing.md`**, a hands-on step in the audit order, tests against a local site with planted faults, and a sixth sample prompt.

### 2.3.0

Reviewed 2026-12-23 against official sources:

- **Search Console:** generative AI reports show clicks and CTR as well as impressions (2026-12-01); AI query groups, impression share, property groups, API access, and the UK-only `googsrc=ai-uk` parameter added.
- **Favorites** replaced Preferred Sources (2026-12-01): new button attribute, deeplink, and wording. Search profiles are worldwide.
- **Crawlers:** `SKILL.md` called `Google-Extended` training-only, while the reference already said it also controls Gemini app grounding; both now agree. `GoogleOther`, `Google-InspectionTool`, and `Storebot-Google` are no longer described as affecting Search indexing. Added `Claude-SearchBot`, `Claude-User`, plain `Applebot`, Amazon's crawlers, and the planned shared AI-training signal. Removed `anthropic-ai` and `Bytespider` (no current owner documentation found).
- **WebMCP:** origin trial to Chrome 166; the spec draft moved registration to `window.toolManager`; ChatGPT accepts form-based tools; Opera support; Gemini in Chrome confirmed as not yet supporting it.
- **ARD v1.0** (2026-12-17) reversed v0.91: new publishers use `/.well-known/ai-catalog.json`.
- **Lighthouse 13.9.1:** still seven audits; new llms.txt failure cases (a missing file is still not a failure); both ARD names accepted.
- **Commerce:** the ACP / Instant Checkout merchant steps were removed, because OpenAI's commerce docs now describe feeds, browser checkout, and plugins. UCP platform rollouts added. Content API for Shopping replaced by the Merchant API.
- **Corrections to older claims:** breadcrumbs should follow the user path, not mirror the URL; QAPage is not an FAQ replacement; HowTo and FAQ dates; ranking in the top 10 is not required to be cited; C-SEO Bench and SAGEO Arena described as lab benchmarks, with exact quotes.
- **Removed or labelled unproven:** Cursor/Windsurf reading `llms.txt`; Perplexity favoring fresh content; internal links boosting fan-out retrieval; unlinked root files being "rarely fetched"; Business Profile posting and review-pacing effects; "a site without a feed loses to one that has it."
- Version history moved from `SKILL.md` to this file.

**Added and corrected after an outside review, before release** (three AI reviewers raised points; each one kept here was checked against the official source):

- **New `references/classic-seo.md`:** traffic-drop diagnosis, site moves, hreflang, titles, snippets and site names, link attributes, pagination, video, Discover, and an audit order.
- **Bing and ChatGPT:** older versions said not to connect the two. Microsoft says its Bing-based Web IQ service powers ChatGPT as well as Copilot. OpenAI says it sometimes uses search partners and links the privacy policies of Microsoft and Shopify.
- **Microsoft AI preferences:** new AI Training and AI Grounding settings, with a 2027-03-01 deadline for sites that use `NoArchive` or `NoCache`. Bing's own content guidance added.
- **WebMCP:** the sample tool is now a read-only search instead of a purchase. `outputSchema` added to the draft sample (required there). WebKit opposes the proposal; Mozilla is positive.
- **Commerce and local:** Business Profile generally requires in-person contact with customers. Merchant Center images must be at least 500 × 500 px from 2027-01-31. Product files are `.txt`, `.tsv`, or `.xml`, and need `id` and `link`. AI-written titles and descriptions use `structured_title` and `structured_description`.
- **Crawlers:** added Applebot's AI opt-out, Claude-Agent, and ChatGPT's cloud browser as a separate entry; `Google-Extended` limits stated; blocking effects described per owner.
- **Softened:** "scaled content abuse" is described as a risk, not automatic; planted mentions as a policy risk.
- **Other skills:** the hand-off table to five separately published skills was removed. They were never bundled, and one of them teaches tactics this skill rejects.
- **README and evals:** install and update steps corrected; two eval prompts added (agent-ready booking site, traffic drop) and two corrected.

## 2.2.0 and earlier

### 2.2.0

Full refresh against Google, Chrome, and spec-owner sources published 2026-06-18 → 2026-10-17; every edit is backed by a verification row with a verbatim quote and page date, and Tier-3 sources — social posts, SEO news, event recaps — were never used to confirm a fact:

- **Measurement and controls:** Search Console's Generative AI reports and the Search generative AI control are worldwide since 2026-08-31 (also cover Discover; impressions only; AI clicks sit in the standard report); "Web: multimodal" filter; platform properties (Instagram/TikTok/X/YouTube); Merchant Center AI performance insights (share of voice); documented counting rules (one position per AI Overview, follow-ups count as new queries); the AI optimization guide's new eligibility gate ("must be included in Search generative AI features") and its caution that "No third-party tool has access to our internal ranking or AI systems"; Preferred Sources now require that inclusion, plus the on-site button and Search profiles; how AI Mode links out (2026-10-15); Google's aggregate traffic claims quoted as claims.
- **Content and policy:** helpful-content guide rewrite (2026-10-05) — "Main content", rater attributes (Effort/Originality/Talent/Accuracy), fabricated AI author profiles named as deception; gen-AI guide's mandatory human fact-check including metadata and structured data (2026-10-01); new **site reputation policy** section (renamed 2026-08-28; EEA vs non-EEA enforcement; four-factor "fully integrated" test); spam-update timeline (June/August/September 2026; no core update since May); review-snippet rule on undisclosed incentivized reviews; Google-published staff quotes ("good SEO is good GEO", llms.txt "hope is bigger than the reality"); new Myths 11 (Markdown/"agent-friendly" copies) and 12 (AI author personas) plus Indexing API and AMP one-liners.
- **Surface B / WebMCP:** origin trial extended to **Chrome 162** with **no ship milestone** (the old "ships in Chrome 157" claim had no first-party source); `navigator.modelContext` removed in Chrome 152; declarative form attributes dropped from the spec draft (2026-10-08) but still in Chrome's trial; tool annotations (`consequentialHint`, `debugging`), AbortSignal execution, object input to `executeTool()`, 40-tool warning, character budgets; who calls these tools (Edge, ChatGPT desktop, Meta glasses; not Gemini in Chrome); Chrome's own two-stage framing ("agents searching the web and agents using the web"); the `chrome-devtools-mcp` local test loop; Gemini in Chrome auto browse on Android.
- **Lighthouse and ARD:** 13.5.0 has **seven** agentic audits with a new "Agent Discoverability" group (`llms.txt` + `ard-schema`); llms.txt can fail on content checks, not only 5xx; ARD moved to **`/.well-known/ard.json`** (v0.91 Proposal, 2026-08-26) with `ai-catalog.json` as the legacy path — and Lighthouse 13.5.0 still checks only the legacy names.
- **Agentic commerce:** UCP **v2026-08-25** (breaking changes; Google's merchant docs still target 2026-04-08); AP2 extension renamed `dev.ucp.common.payment.ap2_mandate`; MCP 2026-07-28 shipped stateless as predicted; Universal Cart and the **cart-transfer** path as the supported low-effort entry for custom stacks; Merchant Center UCP integration hub; UCP traffic identification (`UCP-Agent`, `Google/UCP`); Food/Lodging/Payments councils and the draft Lodging Booking capability; hotel booking and connected apps in AI Mode; Business Agent lives in Merchant Center, not Business Profile; conversational feed attributes.
- **Technical and structured data:** Google's own user-triggered fetchers (`Google-Agent`, `Google-GeminiNotebook`) and experimental Web Bot Auth added to the crawler taxonomy; crawl-budget correction (don't use `noindex` to save crawl; shared capacity; `Retry-After`); self-referential canonical and the two-week duplicate-cluster lag; favicon formats; VideoObject `creator`, merchant-listing `category`/sale dates, UGC Fresh Data Program; search gallery now 25 types without FAQ; updated verbatim quotes and page dates throughout.

### 2.1.5

Observed during a full Astro recipe-site audit: added audit-report triage so Surface-A blockers, Surface-B opportunities, and non-actions do not get mixed together; in particular, don't overstate missing `llms.txt`, retired `FAQPage`/`HowTo` rich results, or Search Console credential failures as live SEO defects.

### 2.1.4

Added a conversational-handling note for when a user brings a third-party "AI search / GEO playbook" or checklist — run it through the two-surface model + a failure-mode scan rather than absorbing it. (This came from grading one such vendor playbook against the skill: all 10 pillars graded "already-covered-and-sharper," so the only on-thesis improvement was sharpening how the skill *handles* that genre, not adding its tactics.)

### 2.1.3

Test-driven loop, primary-source verified: corrected ACP merchant-readiness for Stripe — eligibility is via Stripe's **Agentic Commerce Suite** (catalog feed → Dashboard config → Stripe-hosted ACP endpoint → Shared Payment Tokens), *not* "Payment Links / predefined Price objects" (a common misconception); plus apply-to-OpenAI for ChatGPT Instant Checkout (Shopify/Etsy pre-approved) and ACP being PSP-agnostic. (A candidate to deep-document `Offer`/`AggregateOffer` properties was dropped as out-of-altitude — that JSON-LD detail belongs to the `schema` skill.)

### 2.1.2

Surfaced by a test-driven audit loop, each verified against primary sources: added form-field affordances (`autocomplete` tokens = WCAG 2.1 SC 1.3.5 + autofill; `type`/`inputmode`/`required`) to the Surface-B agent-readiness patterns; sitemap note that Google ignores `<priority>`/`<changefreq>` and uses an honest `<lastmod>`; `BreadcrumbList` fragment-URL caveat; `LocalBusiness`-requires-`address`-for-rich-results correction; machine-readable files must be discoverable.

### 2.1.1

Packaging only, no content change: added `"skills": ["./"]` to `.claude-plugin/plugin.json` so the plugin's root `SKILL.md` is exposed to the Claude Code plugin loader on all client versions (root-`SKILL.md` auto-discovery otherwise requires Claude Code v2.1.142+).

### 2.1.0

All re-verified against official first-party docs: three-tier AI-crawler taxonomy (`OAI-SearchBot` vs `GPTBot`, `PerplexityBot`, `Bingbot`); non-Google engine prerequisites and AI-visibility measurement (GSC Generative AI reports, "ghost citations"); `FAQPage`/`HowTo` rich-result deprecation; WebMCP `document.modelContext` (Chrome 150) + origin-trial/ship versions; Lighthouse agentic-browsing now in default config; agentic-commerce landscape expanded (UCP + ACP, AP2→FIDO) plus ARD, RSL, and the MCP stateless RC; freshness as a quality signal; academic backing (C-SEO Bench, peer-reviewed; SAGEO Arena, preprint) for the anti-GEO-hype stance.
