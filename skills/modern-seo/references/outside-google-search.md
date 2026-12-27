# What Google's Search docs leave out

This is our own summary, not Google Search documentation. It covers other search engines, and the parts of Google that `google-docs/` doesn't hold: Search Console's help pages, the ranking dashboard, Merchant Center and Business Profile. Each section names its official sources. Sources last checked: 2026-12-25. Open the source before you recommend a change that depends on it, because names, dates and rules change.

A sentence marked "our advice" is our judgement. Don't present it as something that Google or another company says.

Sections, to search for by name:

- Other engines: [What carries over from Google](#what-carries-over-from-google), [Which crawler to allow](#which-crawler-to-allow), [Where ChatGPT, Claude and Perplexity get results](#where-chatgpt-claude-and-perplexity-get-results), [Bing and Copilot](#bing-and-copilot)
- Reports: [Numbers about AI answers](#numbers-about-ai-answers), [Search generative AI control](#search-generative-ai-control), [Faults in the reports](#faults-in-the-reports), [Ranking updates](#ranking-updates)
- Business: [Google Merchant Center](#google-merchant-center), [Google Business Profile](#google-business-profile), [Search profiles](#search-profiles)
- Technical: [Moving to a CDN, and pushing pages to Google](#moving-to-a-cdn-and-pushing-pages-to-google), [Next.js](#nextjs)

## What carries over from Google

Our advice: do the work in Google's docs first. A page that is crawlable, indexable, readable without JavaScript and useful by itself is a good base for every engine. What differs is mostly which crawler needs access and which report shows the result. Bing asks for a little more, see [Bing and Copilot](#bing-and-copilot).

We found no engine that asks for a separate version of a page for AI. Two peer-reviewed papers tested rewriting pages to please AI answers. One found most methods "largely ineffective", often with "a negative impact on document ranking". The other found that existing approaches "remain largely impractical under realistic conditions and often degrade performance in retrieval and reranking", although structural information (title, description, headings and schema markup, tested together) made this less bad. Both are laboratory tests, not tests of ChatGPT or Google.

Sources: [C-SEO Bench, NeurIPS 2025](https://arxiv.org/abs/2506.11097), [SAGEO Arena, KDD 2026](https://arxiv.org/abs/2602.12187)

## Which crawler to allow

Most AI companies run separate crawlers for search, for training and for pages that a user asks for. Each has its own robots.txt name, so a site can allow search and refuse training.

| Service | Appears in its search | Model training | Fetches a page for a user |
| --- | --- | --- | --- |
| ChatGPT | `OAI-SearchBot` | `GPTBot` | `ChatGPT-User` |
| Claude | `Claude-SearchBot` | `ClaudeBot` | `Claude-User` |
| Perplexity | `PerplexityBot` | says that neither of its crawlers collects for training | `Perplexity-User` |
| Bing, Copilot | `Bingbot` | no separate crawler, see [Bing](#bing-and-copilot) | |
| Siri, Spotlight, Safari | `Applebot` | `Applebot-Extended` | |
| Alexa and other Amazon search | `Amzn-SearchBot` | `Amazonbot` | `Amzn-User` |

- To appear in ChatGPT search, allow `OAI-SearchBot`. OpenAI says that a site that blocks it is not shown in search answers, but can still appear as a navigational link. Blocking `GPTBot` does not affect this. A change in robots.txt can take about 24 hours.
- OpenAI, Perplexity and Amazon say that robots.txt may not apply to a page that a user asked for. To keep those out, use a login or a firewall rule (our advice). Anthropic says that its robots, `Claude-User` included, follow robots.txt.
- Browsers that an AI company runs to act for a user are a separate case, see [ai-agents.md](ai-agents.md#let-real-agents-through-the-firewall).
- `Applebot-Extended` only controls training. Siri and Apple's search can still use what `Applebot` crawled to answer general questions; `nosnippet` keeps a page out of that. A robots.txt that names `Googlebot` but not `Applebot` makes Applebot follow the `Googlebot` rules.
- `Amzn-SearchBot` follows the rules for other search bots when robots.txt doesn't name it. `Amazonbot` improves Amazon's products and "may be used to train Amazon AI models".
- `CCBot` collects Common Crawl, an open copy of the web that anyone can use.
- `Crawl-delay` works for Anthropic's crawlers. Apple and Amazon ignore it, and so does [Google](../google-docs/crawling/docs/robots-txt/robots-txt-spec.md).
- A firewall or a CDN's bot protection can block these crawlers although robots.txt allows them. Check the server's answers to the real crawler, and verify its IP address against the published list, because anyone can copy a user agent.
- Google's control for training, and for grounding outside Search, is `Google-Extended`. It does not control AI Overviews or AI Mode, which have their own setting in Search Console. See [the local page](../google-docs/crawling/docs/google-extended.md).

**One "no AI training" rule for several companies** is on its way: a robots.txt group with `user-agent: __usage_ai-training`. It rests on a draft and can change.

- Anthropic has begun to read it since 30 October 2026. A rule that names `ClaudeBot` wins over it.
- Microsoft honours it from 1 February 2027.
- Google plans to support it in 2027. Unless robots.txt names `Google-Extended`, Google will then read a "no training" rule as a block of `Google-Extended`. That also stops grounding outside Search, such as in the Gemini app. To keep that, name `Google-Extended` with a rule of its own.

Until all three support it, also keep the rules that name each crawler (our advice).

**RSL** (Really Simple Licensing) is an open standard for stating licence terms for AI use, named from robots.txt. The licence file states terms and does not block anyone by itself; optional parts of the standard let a server refuse crawlers without a licence. We found no statement that Google Search uses it.

Sources: [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers), [Bing](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0), [Apple](https://support.apple.com/en-us/119829), [Amazon](https://developer.amazon.com/docs/amazonbot/amazonbot), [Common Crawl](https://commoncrawl.org/ccbot), [Google on the shared training rule](https://developers.google.com/search/blog/2026/10/ai-training-control), [RSL](https://rslstandard.org/rsl)

## Where ChatGPT, Claude and Perplexity get results

- **ChatGPT** uses its own crawler and "sometimes partners with other search providers". OpenAI links the privacy policies of Microsoft and Shopify there. Microsoft says that its web search service for AI, Web IQ, powers ChatGPT as well as Copilot. Our advice: allow `OAI-SearchBot` first, and also keep `Bingbot` allowed and the site indexed in Bing. Neither company says how much each source counts, so don't promise that a good place in Bing carries over. OpenAI: "Placement is not guaranteed."
- **Claude:** Anthropic says that blocking `Claude-SearchBot` may reduce a site's visibility and accuracy in search results for its users.
- **Perplexity** recommends allowing `PerplexityBot` so that a site appears in its results.

Sources: [ChatGPT search](https://help.openai.com/en/articles/9237897), [Microsoft Web IQ](https://devblogs.microsoft.com/webiq/what-is-microsoft-web-iq/), [Anthropic](https://support.claude.com/en/articles/8896518), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

## Bing and Copilot

Bing says that its search and Copilot rest on the same core crawling, indexing and ranking. Points where it differs from Google or goes further:

- **Content:** Bing asks for one topic for each address, key information early, facts stated outright, a logical order of headings and semantic HTML. Structured data "may support clearer grounding but does not guarantee visibility". Bing uses the term GEO, and says that it "does not guarantee grounding or citations".
- **IndexNow:** Bing asks sites to report added, changed and removed addresses through IndexNow. Many content systems and CDNs have it built in. Yandex, Seznam, Naver, Yep, the Internet Archive and Amazon's crawler take part too. Google's docs don't mention it.
- **`nosnippet`** and **`data-nosnippet`** can make Copilot's citation worse.
- **Sitemaps:** list only canonical addresses, with a true `lastmod`.

### Keep content out of Copilot or out of training

The old tags stop working for this on 1 March 2027:

- **`noarchive`** keeps a page out of Copilot answers and out of model training. **`nocache`** limits both to the address, title and snippet. A page with both counts as `nocache`. [Google ignores both](../google-docs/search/docs/crawling-indexing/robots-meta-tag.md#noarchive).

Two new preferences replace them. Bing honours them from 1 February 2027, and without a preference both uses are allowed:

| Preference | Where | Example |
| --- | --- | --- |
| AI Training | robots.txt group `__usage_ai-training`, or on the page | `<meta name="Bingbot" content="ai-training:disallow">` |
| AI Grounding | only on the page | `<meta name="Bingbot" content="ai-grounding:disallow">` |

- Both also work as an `X-Robots-Tag` header.
- `ai-grounding:disallowextended` still allows Microsoft's own products, Copilot included. It shuts out services that Microsoft provides to others, such as Web IQ. Because Web IQ powers ChatGPT, this may affect ChatGPT too; neither company says so.
- **Set both together** if the site wants to limit both (our advice). Bing's announcement says that one new preference on a site makes Bing disregard that site's `noarchive` and `nocache`. Its FAQ says that this holds only for the use that the new preference covers. If the announcement is right, a site that publishes only the training preference opens itself to grounding.
- **A site that used the old tags on 15 December 2026** must do two things before 1 March 2027 to stay out of grounding: put the new tag on each page, and record a temporary preference in Bing Webmaster Tools. The temporary one holds for each page until Bing crawls it again, at the latest until 30 September 2027.
- None of this changes whether a page can appear in Bing's normal results.

When a site is missing from Copilot, look for `noarchive`, `ai-grounding:disallow` and `noindex`, and check that robots.txt and the firewall let `Bingbot` in. `nocache` doesn't remove a page, but Copilot then uses only its address, title and snippet. `disallowextended` is not a reason, because it allows Copilot.

Sources: [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a), [Bing's robots tags](https://www.bing.com/webmasters/help/which-robots-metatags-does-bing-support-5198d240), [IndexNow](https://www.indexnow.org/faq), [its participants](https://www.indexnow.org/searchengines.json), [AI Training and AI Grounding](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/), [their FAQ](https://www.bing.com/webmasters/help/new-ai-pref-2t1cc16d)

## Numbers about AI answers

Google's docs explain how to use the reports: [the AI guide](../google-docs/search/docs/fundamentals/ai-optimization-guide.md) and [social and video accounts](../google-docs/search/docs/monitor-debug/analyze-social-video-content.md). These are the limits that only the help pages state.

| Report | Shows | Doesn't show |
| --- | --- | --- |
| [Generative AI, Search](https://support.google.com/webmasters/answer/16984139) | Clicks, impressions and CTR in AI Overviews and AI Mode, by page, country, date and device; filter for text or for images and Lens | Queries, position, the two features apart, Search Labs, the Gemini app |
| [Generative AI, Discover](https://support.google.com/webmasters/answer/16983858) | The same three numbers by page, country and date | Search Labs |
| [Insights report](https://support.google.com/webmasters/answer/16308503) (not yet for everyone) | Groups of queries where AI answers linked to the site, and the impression share in five bands | Impression share for groups under 100 impressions |
| Search Console API, `"scope": "generativeAi"` | The same data for `web`, `webMultimodal` and `discover` | Anything before 18 May 2026 |
| [Bing Webmaster Tools, AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) (preview) | How often Copilot, Bing's AI answers and some partners cite a page, sample queries, topics and citation share | Rank or place in the answer |
| [Merchant Center, AI performance](https://support.google.com/merchants/answer/17200695) | A brand's share of voice for shopping questions in AI Mode and AI Overviews, without ads; only English questions, for accounts in Australia, Canada, India, New Zealand and the US | Competitors of your own choice |

- A missing generative AI report can mean too few impressions in AI features, a site that is [excluded](#search-generative-ai-control), or, for Discover, that the property doesn't have the report yet.
- The generative AI report is a part of the normal Performance report for web search. Don't add the two.
- [How Google counts](https://support.google.com/webmasters/answer/7042828): an AI Overview has one position, and every link in it gets that position. A follow-up question in AI Mode counts as a new query.
- Our advice: being cited is not the same as being recommended. Also look at whether the answer names the brand. Third-party trackers use their own methods and samples, and [Google says](../google-docs/search/docs/fundamentals/third-party-seo.md) that no such tool has its internal ranking data, so don't set targets from their scores.

Sources: the pages in the table, [Search Console API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query), [new parts of Bing's report](https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare)

## Search generative AI control

[Google's overview](../google-docs/search/docs/fundamentals/gen-ai-controls.md) says what this setting in Search Console is for. The help page adds:

- "Include" is the default. A property inherits the choice of its closest parent that has one set by hand, otherwise that of the domain property. So check the property that covers the affected address.
- Excluding generally takes a few days, for some content longer.
- It covers AI Overviews, AI Mode and AI features in Discover. It doesn't cancel taking part in other services, such as Merchant Center or Google Ads. It doesn't affect AI training.
- An excluded site gets no clicks or impressions from these features. Look at the generative AI report before you change it (our advice).

Source: [Search generative AI control](https://support.google.com/webmasters/answer/16908024)

## Faults in the reports

Look at Google's list of data anomalies before you explain a drop. It has more entries than these:

- Impressions from 13 May 2025 to 27 April 2026 were not reported correctly. CTR and average position are affected too, clicks are not. The correction can look like a drop.
- The generative AI report for Search shows too few impressions for 9 to 11 November 2026.
- Discover reports lost data on some days in May, June and August 2026.
- From 5 December 2026 a more precise sorting of brand queries can lower the numbers for them.

Source: [Data anomalies](https://support.google.com/webmasters/answer/6211453)

## Ranking updates

The Search Status Dashboard has the dates. On 2026-12-25 it listed:

| Update | Released | Complete |
| --- | --- | --- |
| Core, January 2027 | announced on 16 December for January; "focuses on improving how our systems evaluate content, including freshness, especially when people ask longer, more complex questions" | |
| Spam, December 2026 | 8 December | 9 December |
| Core, December 2026 | 2 December | 18 December |
| Core, November 2026 | 10 November | 24 November |
| Spam, September 2026 | 24 September | 8 October |

Google announced the last two core updates ahead of time, so the dashboard can start an entry before the release. Read the entry's text for the release date. A drop on the date of an update is a clue, not proof. How to compare is in [the local page on core updates](../google-docs/search/docs/ranking/core-updates.md).

Source: [Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)

## Google Merchant Center

For a shop that sells products. Google's Search docs cover product markup and how it works with Merchant Center: [sharing product data](../google-docs/search/docs/specialty/ecommerce/share-your-product-data-with-google.md) and [merchant listings](../google-docs/search/docs/appearance/structured-data/merchant-listing.md). The rest is in the Merchant Center help:

- Free listings can show products in Search, Images, Lens, YouTube, Maps, Gemini and the Shopping tab without ads. They are for product pages, not for home or category pages.
- An approved listing is allowed to appear. Google does not promise that it will.
- **Price and availability** must match the product page and the checkout. **Shipping** must match what the customer pays, or be slightly higher when an exact cost isn't possible.
- **Every product needs** `id`, `link`, `image_link`, `availability` and `price`, a title and a description. Brand, GTIN, condition and shipping depend on the product and the country.
- **Images:** at least 500 × 500 pixels for all products from 31 January 2027. Google recommends 1500 × 1500 or more.
- **Text written by AI** goes into `structured_title` and `structured_description` instead of `title` and `description`, with `digital_source_type` set to `trained_algorithmic_media`. Without that value it counts as not written by AI. **Images made by AI** must keep the metadata that says so, such as IPTC `TrainedAlgorithmicMedia`.
- **Content API for Shopping is retired** since 18 August 2026. Requests without an extension fail more and more often, and all will fail from early 2027; Google may still move that date. Google's Search docs still link to it. Use the [Merchant API](https://developers.google.com/merchant/api/overview). A shop that reaches Merchant Center through a shop system doesn't have to act: the system's maker handles the change.
- **For questions in AI Mode** there are optional attributes, such as `question_and_answer`: "primarily intended for use in conversational experiences such as AI mode in Google Search". Product videos sent with `video_link` can appear there too.
- **Business Agent** lets shoppers chat with a brand in Google Search. A basic version runs in the US, Canada, Australia and India. Changing its look and voice is starting in the US, and needs an online shop based in the US, a verified Merchant Center account, at least 50 approved free listings and a claimed brand profile.
- Buying inside AI Mode and Gemini: see [Shops](ai-agents.md#shops).

Sources: [Free listings](https://support.google.com/merchants/answer/13889434), [Product data specification](https://support.google.com/merchants/answer/7052112), [Price](https://support.google.com/merchants/answer/6324371), [Shipping](https://support.google.com/merchants/answer/6324484), [Images](https://support.google.com/merchants/answer/6324350), [Titles](https://support.google.com/merchants/answer/6324415), [Descriptions](https://support.google.com/merchants/answer/6324468), [Content API](https://developers.google.com/shopping-content/guides/deprecation-and-sunset), [Question and answer](https://support.google.com/merchants/answer/17085211), [Product videos](https://support.google.com/merchants/answer/18545837), [Business Agent](https://support.google.com/brandprofile/answer/16410382)

## Google Business Profile

For a business that customers visit, or that travels to its customers. [Establish your business details](../google-docs/search/docs/appearance/establish-business-details.md) covers the Search side. From the Business Profile help:

- **Check first whether the business may have one.** It "must make in-person contact with customers during its stated hours". Online-only businesses are not eligible; a shop among them can use Merchant Center. Google lists a few exceptions, such as ATMs.
- Local results depend mainly on relevance, distance and popularity, which Google's page also calls prominence. Nobody can request or buy a better local position.
- Verify the business, then fill in address or service area, hours, category and photos, and keep them true.
- **Service area:** up to 20 cities, postal codes or other areas, together no more than about two hours' drive from the base; Google says that a larger area can be right for some businesses. If customers don't come to the address, remove it from the profile.
- Use the real business name, without extra keywords, cities or offers. Extra words can get the profile suspended. Choose as few categories as describe the core business. One profile per business, or one for each location with its own staff. Departments and people such as doctors or lawyers can have their own. A business with 10 or more locations can manage them together.
- More reviews and good ratings can help the local position. Never offer anything in exchange for a review, a changed review or a removed one. Don't ask only happy customers, and don't tell people what to write. A link or QR code that asks for an honest review is allowed. Reply to reviews.

Our advice for a new local business, in this order: a verified profile, a crawlable website with the same name, address and hours, then `LocalBusiness` markup, then honest reviews.

Sources: [Eligibility](https://support.google.com/business/answer/13763036), [Local ranking](https://support.google.com/business/answer/7091), [Service areas](https://support.google.com/business/answer/9157481), [Profile guidelines](https://support.google.com/business/answer/3038177), [Many locations](https://support.google.com/business/answer/3217744), [Reviews](https://support.google.com/business/answer/3474122), [Review policy](https://support.google.com/contributionpolicy/answer/7400114)

## Search profiles

A page at profile.google.com that gathers a creator's or publisher's content. Its owner must be at least 18 and have at least 10,000 followers or subscribers on YouTube, Instagram, X or TikTok. Creating one "doesn't directly affect your content's ranking on Google Search". People who add it to their favourites may see more of that content. For a badge on your site see [the local page](../google-docs/search/docs/appearance/search-profiles.md).

**Knowledge panels:** Google takes the facts from "a variety of sources", public sources, licensed data and content owners among them. The subject of a panel or its official representative can claim it and suggest changes. A business uses its Business Profile for that.

Sources: [Create a Search profile](https://support.google.com/websearch/answer/16904498), [Knowledge panels](https://support.google.com/knowledgepanel/answer/9787176)

## Moving to a CDN, and pushing pages to Google

- **After a move to a CDN Google can crawl faster while the CDN's cache is still empty,** so most of those requests reach the site's own server. Blanket bot protection can stop Googlebot, which can't solve CAPTCHAs. Google advises filling the cache first and letting verified crawlers through.
- **The Indexing API is not a way to get any page indexed faster.** It "can only be used to crawl pages with either `JobPosting` or `BroadcastEvent` embedded in a `VideoObject`". For other pages use [a sitemap or URL Inspection](../google-docs/search/docs/crawling-indexing/ask-google-to-recrawl.md).

Sources: [Moving to a CDN, Google's blog, November 2026](https://developers.google.com/search/blog/2026/11/crawling-cdn), [Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart)

## Next.js

Traps in the App Router that touch what Google's docs ask for:

- **Don't set `alternates.canonical` in the root layout.** Metadata of nested routes is merged, and a page that sets none inherits it. Then every such page names the same canonical address. Set it on each page.
- **Nested fields are replaced, not merged.** A page that sets `openGraph` or `robots` loses what the layout set in the same object.
- **`notFound()` answers 404 only before the response starts streaming.** After that the status stays 200, and Next.js adds a `noindex` tag.
- **JSON-LD:** render it as a `<script>` in the page or layout, and replace `<` with `\u003c` in the JSON, so that text from users can't close the script.
- Set `metadataBase`. Without it relative image addresses for social previews get a fallback origin.

Sources: [generateMetadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), [notFound](https://nextjs.org/docs/app/api-reference/functions/not-found), [JSON-LD](https://nextjs.org/docs/app/guides/json-ld)
