# Being found outside Google Search

This is our own summary, not Google Search documentation. Each section names the official source. Sources last checked: 2026-12-23. Open the source before you recommend a change that depends on it, because crawler names and rules change.

## What carries over from Google

A page that is crawlable, indexable, readable without JavaScript and useful by itself is ready for the other engines too. Do that work first, with Google's docs. What differs between engines is mostly which crawler needs access and which report shows the result.

## Which crawler to allow

Most AI companies run separate crawlers for search, for training and for pages that a user asks for. Each has its own robots.txt name, so a site can allow search and refuse training.

| Service | Appears in its search | Model training | Fetches a page for a user |
| --- | --- | --- | --- |
| ChatGPT | `OAI-SearchBot` | `GPTBot` | `ChatGPT-User` |
| Claude | `Claude-SearchBot` | `ClaudeBot` | `Claude-User` |
| Perplexity | `PerplexityBot` | not used for training | `Perplexity-User` |
| Bing, Copilot | `Bingbot` | no separate crawler, see [Bing](#bing-and-copilot) | |
| Siri, Spotlight, Safari | `Applebot` | `Applebot-Extended` | |

- To appear in ChatGPT search, allow `OAI-SearchBot`. OpenAI says that a site that blocks it is not shown in search answers, but can still appear as a navigational link. Blocking `GPTBot` does not affect this.
- OpenAI and Perplexity say that robots.txt may not apply to a page that a user asked for. To keep those out, use a login or a firewall rule. Anthropic says that its robots, `Claude-User` included, follow robots.txt.
- `Applebot-Extended` only controls training. A robots.txt that names `Googlebot` but not `Applebot` makes Applebot follow the `Googlebot` rules.
- A firewall or a CDN's bot protection can block these crawlers although robots.txt allows them. Check the server's answers to the real crawler, and verify its IP address against the published list, because anyone can copy a user agent.
- Google's control for training, and for grounding outside Search, is `Google-Extended`. It does not control AI Overviews or AI Mode, which have their own setting in Search Console. See [the local page](../google-docs/crawling/docs/google-extended.md).

Sources: [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers), [Bing](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0), [Apple](https://support.apple.com/en-us/119829)

## Bing and Copilot

Bing says that its search and Copilot use the same crawling, indexing and ranking. Points where it differs from Google:

- **IndexNow:** Bing asks sites to report added, changed and removed addresses through IndexNow. Many content systems and CDNs have it built in. Google's docs don't mention it.
- **`noarchive`** keeps a page out of Copilot answers and out of model training. **`nocache`** limits both to the address, title and snippet. After 1 March 2027 Bing no longer reads either tag for this. [Google ignores both](../google-docs/search/docs/crawling-indexing/robots-meta-tag.md#noarchive).
- **AI Training and AI Grounding** replace them. Bing honours these preferences from 1 February 2027. Training can be set in robots.txt or on the page, grounding only on the page. Without a preference both are allowed. Once Bing finds one of them on a site, it disregards that site's `noarchive` and `nocache`. The announcement below has the syntax and the steps for sites that use the old tags.
- When a site is missing from Copilot, look for all four.
- **`nosnippet`** and **`data-nosnippet`** can make Copilot's citation worse.
- **Sitemaps:** list only canonical addresses, with a true `lastmod`.
- Bing Webmaster Tools shows impressions and index status.

Sources: [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a), [IndexNow](https://www.indexnow.org/faq), [AI Training and AI Grounding](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/)

## Google Merchant Center

For a shop that sells products. Google's Search docs cover product markup and how it works with Merchant Center: [sharing product data](../google-docs/search/docs/specialty/ecommerce/share-your-product-data-with-google.md) and [merchant listings](../google-docs/search/docs/appearance/structured-data/merchant-listing.md). The rest is in the Merchant Center help:

- Free listings can show products in Search, Images, Lens, YouTube, Maps, Gemini and the Shopping tab without ads. They are for product pages, not for home or category pages.
- An approved listing is allowed to appear. Google does not promise that it will.
- Price, availability and shipping must match the product page.
- Business Agent lets shoppers chat with a brand in Google Search. Check its page for countries and conditions before you recommend it.

Sources: [Free listings](https://support.google.com/merchants/answer/13889434), [Product data specification](https://support.google.com/merchants/answer/7052112), [Business Agent](https://support.google.com/brandprofile/answer/16410382)

## Google Business Profile

For a business that customers visit, or that travels to its customers. [Establish your business details](../google-docs/search/docs/appearance/establish-business-details.md) covers the Search side. From the Business Profile help:

- Local results depend mainly on relevance, distance and popularity, which Google's page also calls prominence. Nobody can request or buy a better local position.
- Verify the business, then fill in address or service area, hours, category and photos, and keep them true.
- Use the real business name, without extra keywords, cities or offers. Extra words can get the profile suspended. Choose as few categories as describe the core business. One profile per business.
- Never offer anything in exchange for a review, a changed review or a removed one. Don't ask only happy customers, and don't tell people what to write. A link or QR code that asks for an honest review is allowed. Reply to reviews.

For a new local business the usual order is: a verified profile, a crawlable website with the same name, address and hours, then `LocalBusiness` markup, then honest reviews. This order is our advice, not Google's.

Sources: [Local ranking](https://support.google.com/business/answer/7091), [Profile guidelines](https://support.google.com/business/answer/3038177), [Reviews](https://support.google.com/business/answer/3474122), [Review policy](https://support.google.com/contributionpolicy/answer/7400114)
