---
source: https://developers.google.com/crawling/docs/changelog
updated: 2026-12-04
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 59 December 2026
  - 63 Moved `Storebot-Google` to the special-case crawlers documentation
  - 71 Corrected error handling details in Google's interpretation of the robots.txt specification
- 77 November 2026
  - 81 Added `Google-Lens` to the list of user-triggered fetchers
  - 89 Added a page about the `Google-Extended` product token
  - 97 Documented additional existing crawlers and user-triggered fetchers
  - 109 Added guidance on allowing `Google-Agent`
- 115 October 2026
  - 119 Updated common crawlers page to mention future AI training control support
  - 127 Updated guidance on robots.txt specifications
  - 135 Added `Retry-After` HTTP header details to the reduce crawl rate documentation
- 141 September 2026
  - 145 Generalized the `Mediapartners-Google` crawler documentation
- 151 July 2026
  - 155 Polished and clarified the crawl budget guide
  - 163 Updating the NotebookLM user agent
  - 171 Corrected the user agent string for `Google-InspectionTool` user agent
- 177 May 2026
  - 181 Adding Web Bot Auth documentation
- 187 March 2026
  - 191 Added the Google-Agent user agent
  - 199 Added an overview page about Google's web crawling
- 205 February 2026
  - 209 Updated the location of Google's IP ranges for common crawlers, special crawlers, and user-triggered fetchers
  - 217 Added information about the default file size limits for Google's crawlers and fetchers
- 223 January 2026
  - 227 Added Google Messages to the list of user-triggered fetchers
- 233 December 2025
  - 237 Migrated more documentation to the Google crawling documentation site
  - 250 Updated Google Read Aloud user agent page
- 256 November 2025
  - 260 Migrated documentation to the new Google crawling documentation site
  - 274 Added the `Google-Pinpoint` fetcher
  - 282 Added a new user-triggered fetcher
- 286 October 2025
  - 290 Updated the list of Google products that use the Read Aloud service
  - 298 Added `Google-NotebookLM` to the list of user-triggered fetchers
- 302 July 2025
  - 306 Updated the Google Read Aloud user agent
- 312 April 2025
  - 316 Updated the description of the Google-Extended product token
  - 320 Corrected the description of the crawler preferences addressed to the `Googlebot-News` user agent
<!-- end of contents -->

# Changelog {#changelog}

This page details the latest major updates made to Google's crawling documentation.

To get the latest crawling documentation updates delivered to you, add the URL of this page to your [feed reader](https://en.wikipedia.org/wiki/Comparison_of_feed_aggregators), or add the feed URL directly: `https://developers.google.com/crawling/docs/changelog/crawling_docs_updates.rss`.

## December 2026 {#december-2026}

December 4

### Moved `Storebot-Google` to the special-case crawlers documentation {#moved-storebot-google-to-the-special-case-crawlers-documentation}

**What**: Moved [Google StoreBot (`Storebot-Google`)](crawlers-fetchers/google-special-case-crawlers.md#google-storebot) from the [common crawlers](crawlers-fetchers/google-common-crawlers.md) list to the [special-case crawlers](crawlers-fetchers/google-special-case-crawlers.md) list. If you verify `Storebot-Google` requests by IP address or reverse DNS, match them against [`special-crawlers.json`](https://developers.google.com/static/crawling/ipranges/special-crawlers.json) and `rate-limited-proxy-***-***-***-***.google.com`.

**Why**: `Storebot-Google` crawls merchant sites (including shopping carts and checkout flows) under [Google Merchant Center](https://support.google.com/merchants/answer/13294660) agreements, where it may ignore `robots.txt` rules and operates from the special-case crawler IP ranges rather than the common crawler ranges. It was mistakenly listed on the common crawlers page; moving it corrects our documentation to match how the crawler operates in production.

December 2

### Corrected error handling details in Google's interpretation of the robots.txt specification {#corrected-error-handling-details-in-googles-interpretation-of-the-robots.txt-specification}

**What**: Updated the [Handling of errors and HTTP status codes](robots-txt/robots-txt-spec.md#http-status-codes) section of Google's interpretation of the robots.txt specification. The update adds `429` alongside `5xx` errors, corrects how uncached `5xx` errors are handled, removes the note about `503` retry frequency, generalizes the period of time where a robots.txt is unreachable, and clarifies DNS and network error handling.

**Why**: Google's crawler behavior hasn't changed; we're correcting documentation inaccuracies so the page matches actual crawler behavior and [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309.html).

## November 2026 {#november-2026}

November 27

### Added `Google-Lens` to the list of user-triggered fetchers {#added-google-lens-to-the-list-of-user-triggered-fetchers}

**What**: Added the [Google Lens](crawlers-fetchers/google-user-triggered-fetchers.md#google-lens) fetcher (`Google-Lens`) to the list of user-triggered fetchers.

**Why**: This fetcher isn't new; we're documenting an existing user-triggered fetcher that can show up in server logs when users submit URLs in Google Lens and Google Search.

November 24

### Added a page about the `Google-Extended` product token {#added-a-page-about-the-google-extended-product-token}

**What**: Added a standalone page about the [`Google-Extended` product token](google-extended.md).

**Why**: To better explain what Google-Extended is, what it covers, and how it works.

November 23

### Documented additional existing crawlers and user-triggered fetchers {#documented-additional-existing-crawlers-and-user-triggered-fetchers}

**What**: Updated the crawler and fetcher documentation:

- Added the following user agents to the [special-case crawlers](crawlers-fetchers/google-special-case-crawlers.md) documentation: `Google-analytics-postbacks`, `Google-Calendar-Importer`, `GoogleDocs`, `Google-Edu`, `pageburst`, and `PlayStore-Google`.
- Added the following user agents to the [user-triggered fetchers](crawlers-fetchers/google-user-triggered-fetchers.md) documentation: `AppEngine-Google`, `Google-Apps-Script`, `Google-Cloud-Tasks`, `GoogleImageProxy`, `Google Web Preview`, and `Chrome-Lighthouse`.
- Moved [`APIs-Google`](crawlers-fetchers/apis-user-agent.md) from special-case crawlers to the [user-triggered fetchers](crawlers-fetchers/google-user-triggered-fetchers.md) documentation, and corrected a typo in its documented user agent string (added the missing semicolon after `APIs-Google`). If you hardcoded the old value in your code, update the string to avoid potential bugs.

**Why**: These crawlers and fetchers are not new; we're documenting existing high-volume clients that are more likely to show up in server logs and that we've received questions about. Moving `APIs-Google` reflects that its webhook push requests come from the user-triggered fetcher IP ranges and ignore `robots.txt` rules.

November 17

### Added guidance on allowing `Google-Agent` {#added-guidance-on-allowing-google-agent}

**What**: Published a [technical guide](crawlers-fetchers/allow-google-agent.md) on how to ensure that `Google-Agent` has access to your website.

**Why**: To help publishers that want to enable `Google-Agent` for their website.

## October 2026 {#october-2026}

October 30

### Updated [common crawlers page](crawlers-fetchers/google-common-crawlers.md#google-extended) to mention future AI training control support {#updated-common-crawlers-page-to-mention-future-ai-training-control-support}

**What**: Added a [note](crawlers-fetchers/google-common-crawlers.md#google-extended) about Google's intention to support the shared machine-readable training preference signal.

**Why**: Learn more in our [blog post](https://developers.google.com/search/blog/2026/10/ai-training-control).

October 23

### Updated guidance on robots.txt specifications {#updated-guidance-on-robots.txt-specifications}

**What**: Updated the [how Google interprets the robots.txt specification](robots-txt/robots-txt-spec.md) to add recommendation for percent-encoding in rule paths.

**Why**: To synchronize the documentation with the episodes of "The Non-Canonical Cabinet" video series.

October 6

### Added `Retry-After` HTTP header details to the reduce crawl rate documentation {#added-retry-after-http-header-details-to-the-reduce-crawl-rate-documentation}

**What**: Restructured the emergency crawl rate reduction section and added information and examples about the `Retry-After` HTTP header to the [Reduce the Google crawl rate](crawlers-fetchers/reduce-crawl-rate.md) documentation.

**Why**: Support for the `Retry-After` HTTP header is not new (it was already documented in [Temporarily pause or disable a website](../../search/docs/crawling-indexing/pause-online-business.md)), and adding it directly to the crawl rate reduction guide makes it easier to find and understand when urgently reducing crawler traffic.

## September 2026 {#september-2026}

September 17

### Generalized the `Mediapartners-Google` crawler documentation {#generalized-the-mediapartners-google-crawler-documentation}

**What**: Updated the [`Mediapartners-Google`](crawlers-fetchers/google-special-case-crawlers.md#mediapartners-google) documentation to clarify that it affects various ad-related Google products (not just AdSense), and renamed the section heading from AdSense to `Mediapartners-Google`.

**Why**: Crawling preferences addressed to the `Mediapartners-Google` user agent affect multiple ad-related Google products (for example, [Google AdSense](https://support.google.com/adsense/answer/99376) and [Google Ad Manager](https://support.google.com/admanager/answer/6023726)).

## July 2026 {#july-2026}

July 22

### Polished and clarified the crawl budget guide {#polished-and-clarified-the-crawl-budget-guide}

**What**: Polished and clarified the [Optimize your crawl budget](crawl-budget.md) page to improve clarity, terminology consistency, and flow.

**Why**: To make the documentation easier to understand and ensure technical terms (like crawl capacity limit) are used consistently throughout.

July 16

### Updating the NotebookLM user agent {#updating-the-notebooklm-user-agent}

**What**: Updated the NotebookLM user agent to be [`Google-GeminiNotebook`](crawlers-fetchers/google-user-triggered-fetchers.md#gemini-notebook). If you hardcoded the old value in your code, update the string to avoid potential bugs. We will continue to support the old value to allow for a smooth transition.

**Why**: [NotebookLM is now Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/).

July 14

### Corrected the user agent string for `Google-InspectionTool` user agent {#corrected-the-user-agent-string-for-google-inspectiontool-user-agent}

**What**: Updated the [`Google-InspectionTool`](crawlers-fetchers/google-common-crawlers.md#google-inspection-tool) user agent string.

**Why**: The user agent string for `Google-InspectionTool` mistakenly included a semicolon, which didn't match the actual user agent string in production. This is now corrected in our documentation.

## May 2026 {#may-2026}

May 4

### Adding Web Bot Auth documentation {#adding-web-bot-auth-documentation}

**What**: Added documentation on [how to authenticate requests with Web Bot Auth](crawlers-fetchers/web-bot-auth.md).

**Why**: To provide site owners with instructions on how to verify requests with Web Bot Auth during the experimental phase, as some Google user agents are now starting to use Web Bot Auth.

## March 2026 {#march-2026}

March 20

### Added the Google-Agent user agent {#added-the-google-agent-user-agent}

**What**: Added the [Google-Agent user agent](crawlers-fetchers/google-user-triggered-fetchers.md#google-agent) and added the IP ranges for user triggered agents to the documentation on [verifying requests from Google crawlers and fetchers](crawlers-fetchers/verify-google-requests.md).

**Why**: The Google-Agent user agent is rolling out over the next few weeks, and will be used by Google agents hosted on Google infrastructure to navigate the web and perform actions upon user request.

March 3

### Added an overview page about Google's web crawling {#added-an-overview-page-about-googles-web-crawling}

**What**: Added a new page [about how Google's crawling works](about-crawling.md).

**Why**: Based on questions we've received over the years, we've put together a resource page with basic educational information about crawling to better highlight various resources about crawling that are available to site owners.

## February 2026 {#february-2026}

February 11

### Updated the location of Google's IP ranges for common crawlers, special crawlers, and user-triggered fetchers {#updated-the-location-of-googles-ip-ranges-for-common-crawlers,-special-crawlers,-and-user-triggered-fetchers}

**What**: Updated the location of Google's [IP ranges for common crawlers, special crawlers, and user-triggered fetchers](crawlers-fetchers/verify-google-requests.md#automatic) to the `/crawling/ipranges` directory. The old location will continue to work for the time being, but we recommend updating your links to the new location.

**Why**: Their previous location in `/search/apis/ipranges` was not the most logical place, as these IP ranges are used by many Google products (not just Search).

February 3

### Added information about the default file size limits for Google's crawlers and fetchers {#added-information-about-the-default-file-size-limits-for-googles-crawlers-and-fetchers}

**What**: Moved the information about the default file size limits of Google's crawlers and fetchers from the [Googlebot documentation](../../search/docs/crawling-indexing/googlebot.md) to the [crawling documentation](crawlers-fetchers/overview-google-crawlers.md#file-size-limits).

**Why**: The original location of this information was not the most logical place as it applies to all of Google's crawlers and fetchers, and so we moved it to the crawler infrastructure documentation.

## January 2026 {#january-2026}

January 21

### Added Google Messages to the list of user-triggered fetchers {#added-google-messages-to-the-list-of-user-triggered-fetchers}

**What**: Added the [Google Messages](crawlers-fetchers/google-user-triggered-fetchers.md#google-messages) fetcher to the list of user-triggered fetchers.

**Why**: To help site owners identify traffic from Google Messages when it generates link previews for URLs sent in chat messages.

## December 2025 {#december-2025}

December 18

### Migrated more documentation to the Google crawling documentation site {#migrated-more-documentation-to-the-google-crawling-documentation-site}

**What**: Migrated the following documentation to [Google's crawling infrastructure site](https://developers.google.com/crawling). The functionality hasn't changed, only the location of the documentation and some minor wording changes to clarify that some guidance applies to both Google Search and other Google products.

- [Managing crawling of faceted navigation URLs](faceted-navigation.md)
- [Optimize your crawl budget](crawl-budget.md)
- [How HTTP status codes affect Google's crawlers](troubleshooting/http-status-codes.md)
- [Debug DNS and network errors](troubleshooting/dns-network-errors.md)

**Why**: This documentation is more relevant to many Google products that use Google's crawlers, not just Search.

December 2

### Updated Google Read Aloud user agent page {#updated-google-read-aloud-user-agent-page}

**What**: Updated the [Google Read Aloud user agent page](crawlers-fetchers/read-aloud-user-agent.md) to provide additional details on how it functions, in particular that it uses stateless rendering, and that it needs to access the page to see the meta tags used on the page.

**Why**: We received feedback through the help community that more information would be helpful.

## November 2025 {#november-2025}

November 20

### Migrated documentation to the new Google crawling documentation site {#migrated-documentation-to-the-new-google-crawling-documentation-site}

**What**: Migrated crawling documentation from the [Google Search Central](crawlers-fetchers/google-common-crawlers.md) to a new [Google crawling documentation site](https://developers.google.com/crawling). The content hasn't changed, only the location. Notable moves include:

- [Overview of Google crawlers and fetchers](crawlers-fetchers/overview-google-crawlers.md)
- [Verify requests from Google crawlers and fetchers](crawlers-fetchers/verify-google-requests.md)
- [Reduce the Google crawl rate](crawlers-fetchers/reduce-crawl-rate.md)
- [Google common crawlers](crawlers-fetchers/google-common-crawlers.md)
- [How Google interprets the robots.txt specification](robots-txt/robots-txt-spec.md)

**Why**: Google's crawling infrastructure is shared across a variety of Google products beyond Search, including Google Shopping, News, Gemini, AdSense, and more. The new site is a more logical home for this documentation and makes it easier to document new features and updates that are relevant to all of these products.

November 12

### Added the `Google-Pinpoint` fetcher {#added-the-google-pinpoint-fetcher}

**What**: We added the [`Google-Pinpoint`](crawlers-fetchers/google-user-triggered-fetchers.md#google-pinpoint) fetcher to the list of user-triggered fetchers.

**Why**: The `Google-Pinpoint` fetcher is used by the Pinpoint research tool.

November 3

### Added a new user-triggered fetcher {#added-a-new-user-triggered-fetcher}

**What**: Based on feedback, we added the [`Google-CWS`](crawlers-fetchers/google-user-triggered-fetchers.md#google-cws) fetcher to the list of user-triggered fetchers.

## October 2025 {#october-2025}

October 15

### Updated the list of Google products that use the Read Aloud service {#updated-the-list-of-google-products-that-use-the-read-aloud-service}

**What**: Update the documentation on [Google Read Aloud](crawlers-fetchers/read-aloud-user-agent.md) with an updated list of Google products that use the Read Aloud service.

**Why**: Other Google products can now use the Google Read Aloud service.

October 9

### Added `Google-NotebookLM` to the list of user-triggered fetchers {#added-google-notebooklm-to-the-list-of-user-triggered-fetchers}

**What**: Based on feedback, we added [`Google-NotebookLM`](crawlers-fetchers/google-user-triggered-fetchers.md) to the list of user-triggered fetchers.

## July 2025 {#july-2025}

July 1

### Updated the Google Read Aloud user agent {#updated-the-google-read-aloud-user-agent}

**What**: Updated [Google Read Aloud user agent](crawlers-fetchers/google-user-triggered-fetchers.md) in HTTP requests with newer browser versions.

**Why**: To accommodate sites which don't support old browser versions.

## April 2025 {#april-2025}

April 25

### Updated the description of the Google-Extended product token {#updated-the-description-of-the-google-extended-product-token}

**What**: Based on publisher feedback, we updated the [Google-Extended](crawlers-fetchers/google-common-crawlers.md#google-extended) product token description to provide additional specificity and clarity.

### Corrected the description of the crawler preferences addressed to the `Googlebot-News` user agent {#corrected-the-description-of-the-crawler-preferences-addressed-to-the-googlebot-news-user-agent}

**What**: Updated the [`Googlebot-News`](crawlers-fetchers/google-common-crawlers.md#googlebot-news) user agent description.

**Why**: The description for how crawling preferences addressed to `Googlebot-News` mistakenly stated that they'd affect the News tab on Google, which is not the case.
