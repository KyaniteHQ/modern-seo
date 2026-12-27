---
source: https://developers.google.com/search/updates
updated: 2026-12-11
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 34 December 2026
- 116 November 2026
- 185 October 2026
- 235 September 2026
- 269 August 2026
- 301 July 2026
- 357 June 2026
- 397 May 2026
- 437 April 2026
- 479 March 2026
- 511 February 2026
- 529 January 2026
- 555 2025 updates
- 948 2024 updates
- 1620 2023 updates
- 1820 2022 updates
- 2020 2021 updates
- 2195 2020 updates
<!-- end of contents -->

# Latest documentation updates {#latest-documentation-updates}

This page details the latest major updates made to the Google Search Central documentation.

To get the latest Search Central documentation updates delivered to you, add the URL of this page to your [feed reader](https://en.wikipedia.org/wiki/Comparison_of_feed_aggregators), or add the feed URL directly: `https://developers.google.com/search/updates/search_docs_updates.rss`.

## December 2026 {#december-2026}

December 11

### Updated UGC Fresh Data Program eligibility criteria for forum and Q&A platforms {#updated-ugc-fresh-data-program-eligibility-criteria-for-forum-and-qa-platforms}

**What**: Updated the [UGC Fresh Data Program](docs/appearance/ugc-fresh-data-program.md) documentation to clarify that dedicated public creator profile pages are optional for forum and Q&A platforms (while unique creator attribution remains required), add peer-to-peer Q&A discussions under content focus, and include `QAPage` with `upvoteCount` and `answerCount` under structured data examples.

**Why**: To ensure forum and Q&A platforms without public creator profile pages know they are eligible to apply and understand the supported structured data markup.

December 9

### Updated guidance on allowing Googlebot to fetch explicit video files {#updated-guidance-on-allowing-googlebot-to-fetch-explicit-video-files}

**What**: Updated the [allow Google to fetch your video content files](docs/specialty/explicit/guidelines.md#allow-google-to-fetch) section of our documentation for sites with explicit content to clarify that sites hosting a significant amount of explicit video content without crawlable video files may experience demotion across all explicit pages (including non-video pages) in both web and video search results.

**Why**: To accurately reflect that failing to allow Googlebot to fetch explicit video files can affect ranking across Google Search, not only in Video mode, so site owners hosting explicit videos know to make their video files crawlable.

December 7

### Ported still-relevant guidance from 2006 blog posts {#ported-still-relevant-guidance-from-2006-blog-posts}

**What**: Ported still-relevant guidance from our 2006 blog posts to our documentation, including how redirects to `robots.txt`-blocked URLs are reported in [crawling error troubleshooting](docs/crawling-indexing/troubleshoot-crawling-errors.md#not_crawled_should_be), W3C Datetime time zone requirements for `<lastmod>` and avoiding curly quotes in manual XML [sitemaps](docs/crawling-indexing/sitemaps/build-sitemap.md), and accented-character matching in [multilingual site guidance](docs/specialty/international/managing-multi-regional-sites.md#multilingual).

**Why**: To preserve still-accurate guidance from early Search Central blog posts in our documentation.

December 4

### Added button label options and a new button attribute to the favorites documentation {#added-button-label-options-and-a-new-button-attribute-to-the-favorites-documentation}

**What**: Added a section to the [favorites documentation](docs/appearance/favorites.md#button-label) about customizing the "Add to favorites" button label with the `data-label` attribute (`default`, `source`, or `creator`), and updated the JavaScript button examples to use the new `google-favorites-btn` attribute.

**Why**: You can now choose a button label that better describes whether readers are adding a publication or a creator to their favorites. If you already use the `google-add-preferred-source-btn` attribute, your button continues to work and you don't need to change your code.

### Bringing the aggregator and supplier features to AI Mode and AI Overviews {#bringing-the-aggregator-and-supplier-features-to-ai-mode-and-ai-overviews}

**What**: Updated the [aggregator feature](docs/appearance/aggregator-feature.md) and [supplier feature](docs/appearance/supplier-feature.md) documentation to reflect that these features can also appear in AI Mode and AI Overviews.

**Why**: The aggregator and supplier features are now available in AI Mode and AI Overviews.

December 3

### Bringing the ecosystem carousel to AI Mode {#bringing-the-ecosystem-carousel-to-ai-mode}

**What**: Updated the [ecosystem carousel](docs/appearance/ecosystem-carousel.md) documentation to reflect that this feature can also appear in AI Mode.

**Why**: The ecosystem carousel is now available in AI Mode.

December 2

### Consolidated the AI features documentation into the AI optimization guide {#consolidated-the-ai-features-documentation-into-the-ai-optimization-guide}

**What**: Removed the AI features and your website page, which now redirects to the [AI optimization guide](docs/fundamentals/ai-optimization-guide.md). We also updated the AI optimization guide with a [section about controlling how your content appears in generative AI features](docs/fundamentals/ai-optimization-guide.md#control), links to our guidance on [attribution and factuality in Search generative AI features](docs/fundamentals/gen-ai-attribution-factuality.md), and information about identifying Search traffic in your own web analytics.

**Why**: The AI features page was mostly outdated and duplicated the AI optimization guide.

### Expanded the aggregator and supplier units to include South Africa {#expanded-the-aggregator-and-supplier-units-to-include-south-africa}

**What**: Updated the [aggregator unit](docs/appearance/aggregator-feature.md) and [supplier unit](docs/appearance/supplier-feature.md) documentation to reflect that these features are now available to users in South Africa.

**Why**: These features are now available in South Africa.

December 1

### Added tips for using new generative AI reporting in Search Console {#added-tips-for-using-new-generative-ai-reporting-in-search-console}

**What**: Updated the [AI optimization guide](docs/fundamentals/ai-optimization-guide.md) and the [social and video platform content performance guide](docs/monitor-debug/analyze-social-video-content.md) with tips for analyzing your data and information about new Search Console reporting, including clicks and CTR in the generative AI performance reports, AI query groups and impression share in the Insights report, generative AI reporting for platform properties, and property groups.

**Why**: These Search Console features are now available. To learn more, check out our [blog post about the new Search Console reporting](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights).

### Updated preferred sources and Search profile documentation for favorites {#updated-preferred-sources-and-search-profile-documentation-for-favorites}

**What**: Updated the [favorites](docs/appearance/favorites.md) (formerly preferred sources) and [Search profile badge](docs/appearance/search-profiles.md) documentation to reflect the unified favorites branding across Google Search and Discover. Existing JavaScript button implementations that haven't been customized automatically display the updated branding with no code changes required.

**Why**: Google unified preferred sources in Search and follows on Search profiles and Discover under favorites.

### Added information about the `googsrc=ai-uk` URL parameter {#added-information-about-the-googsrc=ai-uk-url-parameter}

**What**: Added a section to the [identifying Google Search traffic guide](docs/monitor-debug/identify-google-search-traffic.md#ai-features) about the `googsrc=ai-uk` URL parameter.

**Why**: To explain how to identify traffic from users in the UK who clicked a link to your site from generative AI features in Google Search.

## November 2026 {#november-2026}

November 27

### Ported still-relevant guidance from 2005 blog posts {#ported-still-relevant-guidance-from-2005-blog-posts}

**What**: Ported information that's still relevant today from our oldest blog posts (from 2005!) to our [sitemaps](docs/crawling-indexing/sitemaps/overview.md) documentation, such as that nested sitemap index files aren't supported and HTML sitemaps can't be submitted in Search Console.

**Why**: To preserve still-accurate guidance from early Search Central blog posts in our documentation.

### Expanded guidance on handling `404` errors {#expanded-guidance-on-handling-404-errors}

**What**: Updated the [crawling errors troubleshooting guide](docs/crawling-indexing/troubleshoot-crawling-errors.md#pagegone) with a video and guidance on when to ignore `404` errors, how `404` URLs affect crawl budget, updating sitemaps for removed URLs, and avoiding common pitfalls such as blocking `404` pages in `robots.txt` or redirecting them to your home page.

**Why**: To consolidate our `404` troubleshooting guidance from the [Search Console Help Center](https://support.google.com/webmasters/answer/2445990) (now redirecting) into Search Central documentation.

November 24

### Added a ranking section to the Search Central documentation {#added-a-ranking-section-to-the-search-central-documentation}

**What**: Added a [ranking section](docs/ranking.md) to the Search Central documentation, which includes the following new pages:

- [Our principles for ranking results](docs/ranking/principles-for-ranking-results.md)
- [How to stay informed on Google Search ranking updates](docs/ranking/stay-informed.md)
- [Submit feedback about ranking changes in Google Search](docs/ranking/submit-feedback.md)

**Why**: To bring information about how Google Search ranks results, how we give notice of ranking and policy changes, and how to submit feedback, all in one place.

### Added documentation about generative AI controls and attribution {#added-documentation-about-generative-ai-controls-and-attribution}

**What**: Added the following new pages to the Search Central documentation:

- [Control how your content is used for generative AI at Google](docs/fundamentals/gen-ai-controls.md)
- [Attribution and factuality in Search generative AI features](docs/fundamentals/gen-ai-attribution-factuality.md)

**Why**: To better explain the available controls for managing how content is used for generative AI at Google and how Search generative AI features select and link to sources.

November 23

### Added an FAQ to the back button hijacking spam policy {#added-an-faq-to-the-back-button-hijacking-spam-policy}

**What**: Added a [back button hijacking FAQ section](docs/essentials/spam-policies.md#back-button-hijacking-faq) to the malicious practices section of our spam policies.

**Why**: To answer common questions we've received about the back button hijacking policy.

November 18

### Removed the Data Feed validation tool from the book actions documentation {#removed-the-data-feed-validation-tool-from-the-book-actions-documentation}

**What**: Replaced the "Test your feed with the Data Feed validation tool" section of the [book actions documentation](docs/appearance/structured-data/book.md) with a [Check your feed for common errors](docs/appearance/structured-data/book.md#check-your-feed-for-common-errors) section, and removed the link to the Data Feed validation tool.

**Why**: The Data Feed validation tool has been turned down and is no longer available.

November 12

### Added documentation on identifying traffic from Google Search {#added-documentation-on-identifying-traffic-from-google-search}

**What**: Added a new page about [identifying traffic from Google Search](docs/monitor-debug/identify-google-search-traffic.md) using HTTP `Referer` headers.

**Why**: To document how site owners can identify and track traffic from Google Search in their web analytics systems.

November 9

### Added "things to do" query support to the aggregator and supplier units {#added-things-to-do-query-support-to-the-aggregator-and-supplier-units}

**What**: Updated the [aggregator unit](docs/appearance/aggregator-feature.md) and [supplier unit](docs/appearance/supplier-feature.md) documentation to include support for "things to do" queries.

**Why**: The aggregator unit and supplier unit now support "things to do" queries.

## October 2026 {#october-2026}

October 26

### Updated guidance on preventing user-generated spam {#updated-guidance-on-preventing-user-generated-spam}

**What**: Updated the [user-generated spam prevention guide](docs/monitor-debug/prevent-abuse.md) with guidance on blocking indexing of link-shared content and monitoring abuse in Search Console.

**Why**: To help platforms keep user-created pages that aren't meant for Search out of the index and detect spam earlier.

October 23

### Updated guidance on crawlable URL structures {#updated-guidance-on-crawlable-url-structures}

**What**: Updated the [URL structure best practices](docs/crawling-indexing/url-structure.md) to clarify word separation guidelines using hyphens versus underscores.

**Why**: To synchronize the documentation with the episodes of "The Non-Canonical Cabinet" video series.

October 21

### Updated the control what you share with Google Search documentation {#updated-the-control-what-you-share-with-google-search-documentation}

**What**: Updated the [control what you share with Google Search documentation](docs/crawling-indexing/control-what-you-share.md) to include existing options such as the robots `meta` tag, `data-nosnippet`, `X-Robots-Tag`, and the Search generative AI control, along with minor clarifications that the page applies to Google Search.

**Why**: To keep the page fresh and reflect the current set of options available to site owners.

October 16

### Updating the Indexing API quota page {#updating-the-indexing-api-quota-page}

**What**: Updated the [Indexing API quota page](https://developers.google.com/search/apis/indexing-api/v3/quota-pricing) to reflect the current quota limits and process.

**Why**: To document the current quota limits for the Indexing API and remove an outdated form.

October 8

### Added documentation on the UGC Fresh Data Program {#added-documentation-on-the-ugc-fresh-data-program}

**What**: Added a new page about the [UGC Fresh Data Program](docs/appearance/ugc-fresh-data-program.md).

**Why**: To explain the purpose of the program and help prospective applicants understand the eligibility criteria and how to participate.

October 1

### Updated guidance on using generative AI content {#updated-guidance-on-using-generative-ai-content}

**What**: Updated the [using generative AI content guide](docs/fundamentals/using-gen-ai-content.md) with information from the Search Quality Raters guidelines.

**Why**: To get our documentation in sync with our presentations we use at our developer events.

## September 2026 {#september-2026}

September 24

### Added `creator` property and updated `interactionStatistic` in `VideoObject` structured data {#added-creator-property-and-updated-interactionstatistic-in-videoobject-structured-data}

**What**: Added the `creator` property (noting support for `author`) and updated `interactionStatistic` to document supported interaction types in the [VideoObject structured data documentation](docs/appearance/structured-data/video.md).

**Why**: To document support for the `creator` and `author` properties, and clarify supported interaction types for `interactionStatistic` in VideoObject structured data.

September 18

### Added local business query support to the aggregator and supplier units {#added-local-business-query-support-to-the-aggregator-and-supplier-units}

**What**: Updated the [aggregator unit](docs/appearance/aggregator-feature.md) and [supplier unit](docs/appearance/supplier-feature.md) documentation to include support for local business queries.

**Why**: The aggregator unit and supplier unit now support local business queries.

September 16

### Added documentation on adding a Search profile badge to your website {#added-documentation-on-adding-a-search-profile-badge-to-your-website}

**What**: Added a new guide on how to [add a Search profile badge to your website](docs/appearance/search-profiles.md).

**Why**: To help site owners point their audience to their Search profile.

September 8

### Added documentation about regional differences in Search experience {#added-documentation-about-regional-differences-in-search-experience}

**What**: Added documentation about [regional differences in Search experience](docs/appearance/overview-regional-differences.md), which includes information about search experiences available in certain countries, such as aggregator units, supplier units, and carousels.

**Why**: To help publishers, businesses, and aggregators learn about the different regional search features available and understand the eligibility criteria and how to participate.

## August 2026 {#august-2026}

August 31

### Updated the European Search Dataset Licensing Program page {#updated-the-european-search-dataset-licensing-program-page}

**What**: Updated the [Google European Search Dataset Licensing Program page](https://developers.google.com/search/help/about-search-data-program).

**Why**: Refreshed the program overview, eligibility criteria, and application details.

August 28

### Updated the favicon documentation {#updated-the-favicon-documentation}

**What**: Updated the [favicon documentation](docs/appearance/favicon-in-search.md) to specifically list out the supported favicon file formats.

**Why**: To be clearer about which favicon file formats are supported by Google Search. Previously, the documentation linked to an external reference that evolved over time and caused ambiguity about which favicon file formats are actually supported in Google Search. Google Search's supported file formats haven't changed; this update explicitly lists them in the documentation.

### Updated the site reputation policy {#updated-the-site-reputation-policy}

**What**: Updated the [site reputation policy](docs/essentials/spam-policies.md#site-reputation).

**Why**: We've adjusted our enforcement approach within the [European Economic Area](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary:European_Economic_Area_%28EEA%29) (EEA). For more information, see our [blog post](https://developers.google.com/search/blog/2026/08/update-site-reputation-policy).

August 20

### New custom button for preferred sources {#new-custom-button-for-preferred-sources}

**What**: Updated the [preferred sources documentation](docs/appearance/favorites.md) to include instructions on how to add the new custom, interactive button to your site.

**Why**: Site owners can now implement a custom, interactive button to guide their audience to set them as a preferred source, ensuring a seamless experience where users are brought right back to where they left off.

## July 2026 {#july-2026}

July 29

### Added guide on analyzing social and video platform content {#added-guide-on-analyzing-social-and-video-platform-content}

**What**: Added a new guide on how to [analyze your social and video platform content performance in Search Console](docs/monitor-debug/analyze-social-video-content.md).

**Why**: To help content creators, social media managers, and SEO professionals understand how their social and video platform content performs on Google Search.

July 24

### Added a new review snippet guideline {#added-a-new-review-snippet-guideline}

**What**: Added a new guideline to the [review snippet documentation](docs/appearance/structured-data/review-snippet.md#guidelines) about fake and undisclosed incentivized reviews.

**Why**: To improve user review transparency.

July 14

### Updated the package tracking documentation {#updated-the-package-tracking-documentation}

**What**: Updated the feature availability and eligibility requirements sections [package tracking early adopters program documentation](docs/appearance/package-tracking.md).

**Why**: The package tracking early adopters program is no longer accepting new partners.

July 10

### Updated the canonicalization troubleshooting guide {#updated-the-canonicalization-troubleshooting-guide}

**What**: Updated the [canonicalization troubleshooting guide](docs/crawling-indexing/canonicalization-troubleshooting.md) with clarifications on re-evaluation time.

**Why**: To provide better expectations about how long it takes for canonicalization changes to take effect.

July 7

### Added `category` to merchant listing structured data {#added-category-to-merchant-listing-structured-data}

**What**: Updated the [Merchant listing](docs/appearance/structured-data/merchant-listing.md) documentation to detail how the `Product.category` property can be used with both `Text` and `CategoryCode` types. This aligns with the Google Merchant Center feed specifications for the [product_type](https://support.google.com/merchants/answer/6324406) and [google_product_category](https://support.google.com/merchants/answer/6324436) attributes.

**Why**: To help merchants provide both merchant-defined and Google-defined category information within their schema.org markup, enhancing product information for Google Search and Shopping.

### Clarified how to specify sale price effective dates in Product structured data {#clarified-how-to-specify-sale-price-effective-dates-in-product-structured-data}

**What**: Added a new section on "Sale duration" to the [Merchant listing guide](docs/appearance/structured-data/merchant-listing.md#sale-duration). This explains how to use the `validFrom`, `validThrough`, and `priceValidUntil` schema.org properties to set the effective range for sale prices, including best practices and examples for placement on either `Offer` or `PriceSpecification` nodes.

**Why**: This aligns schema.org usage with the Merchant Center feed attribute [sale_price_effective_date](https://support.google.com/merchants/answer/6324460), providing clear instructions and best practices for merchants using structured data.

July 1

### Updating our AMP documentation {#updating-amp-documentation}

**What**: Simplified our [AMP documentation](docs/crawling-indexing/amp.md) by removing outdated references to the AMP viewer, AMP Cache, and signed exchange.

**Why**: Starting today, Google Search is updating how it connects users to AMP pages, and will now take users directly to the publisher's AMP host pages. This change simplifies and reduces maintenance efforts for publishers who are creating AMP content, as they no longer need to update the AMP cache or configure signed exchanges. AMP content will continue to rank just like any other web page.

## June 2026 {#june-2026}

June 17

### Site move guidance now includes information on domain variants {#site-move-guidance-now-includes-information-on-domain-variants}

**What**: The [site move guide](docs/crawling-indexing/site-move-with-url-changes.md) now includes information on using the Change of Address tool for all subdomain variants (including www and non-www) during domain migrations.

**Why**: The domain migrations work best when all variants of a site are migrated properly.

June 15

### Clarifying guidance on llms.txt files {#clarifying-guidance-on-llms.txt-files}

**What**: Added a note to the [AI optimization guide](docs/fundamentals/ai-optimization-guide.md#mythbusting) clarifying Google Search's usage of llms.txt files.

**Why**: To address questions from the community and clarify that while these files aren't needed for Google Search (and won't negatively or positively impact your visibility or rankings), it's fine if you want to maintain these files for other services or systems that use them.

### Removing documentation for the FAQ rich result feature {#removing-faq-rich-result}

**What**: Removed documentation for the [FAQ rich result feature](#removing-faq-rich-result).

**Why**: The FAQ rich result feature is no longer shown in Google Search results, as announced in the [changelog entry in May 2026](#faq-deprecation).

June 12

### New article for small business owners in Tennessee {#new-article-for-small-business-owners-in-tennessee}

**What**: Created a new article explaining [how small business owners in Tennessee can receive notifications from Google Search](https://developers.google.com/search/help/small-business-notifications).

**Why**: To help small businesses in Tennessee learn how they can get notified if their web content is removed or restricted on Google Search (for example, signing up for Search Console, Business Profile, or Merchant Center).

June 5

### Guidance on third-party SEO tools, services, and advice {#guidance-on-third-party-seo-tools,-services,-and-advice}

**What**: Added [Google Search's guidance on using third-party SEO tools, services, and advice](docs/fundamentals/third-party-seo.md). Also added guidance to the [Do you need an SEO?](docs/fundamentals/do-i-need-seo.md) page on evaluating your SEO's recommendations and tools, along with other minor updates to the page to simplify and modernize the content.

**Why**: To highlight important considerations when evaluating third-party SEO tools and advice, and to simplify some sections and remove outdated examples in existing documentation.

## May 2026 {#may-2026}

May 27

### Preferred sources is available in AI Mode and AI Overviews {#preferred-sources-is-available-in-ai-mode-and-ai-overviews}

**What**: Updated the feature availability section of the [preferred sources documentation](docs/appearance/favorites.md) to include AI Overviews and AI Mode.

**Why**: The preferred sources feature is starting to roll out to AI Overviews and AI Mode.

May 20

### Added `hasAdultConsideration` to product-related structured data types {#added-hasadultconsideration-to-product-related-structured-data-types}

**What**: Added the `hasAdultConsideration` property to the [Merchant listing](docs/appearance/structured-data/merchant-listing.md) and [Product variant](docs/appearance/structured-data/product-variants.md) documentation.

**Why**: This property brings parity with the Merchant Center feed specification for the [adult property](https://support.google.com/merchants/answer/6324508).

May 15

### Adding a new guide on optimizing for generative AI features {#adding-a-new-guide-on-optimizing-for-generative-ai-features}

**What**: Added a new guide on [optimizing for generative AI features](docs/fundamentals/ai-optimization-guide.md) on Search. Notable new sections include guidance on the importance of providing non-commodity content, tips about providing local, shopping, image, and video content, mythbusting common "AEO/GEO" misconceptions, initial guidance on AI agents, and more information on why SEO best practices continue to be relevant for success in our generative AI features on Search.

**Why**: To help site owners, SEOs, and developers better understand how to optimize their content for appearance in generative AI features on Search, and what they can ignore.

### Clarifying that spam policies apply to generative AI responses in Google Search {#clarifying-that-spam-policies-apply-to-generative-ai-responses-in-google-search}

**What**: Clarified that our [spam policies](docs/essentials/spam-policies.md) also apply to generative AI responses in Google Search.

**Why**: To make it clear that the spam policies apply to all of Google Search, including generative AI responses.

{#faq-deprecation} May 8

### Deprecating the FAQ rich result feature {#deprecating-the-faq-rich-result-feature}

**What**: Added a deprecation notice to the [FAQ rich result documentation](#removing-faq-rich-result).

**Why**: This feature will no longer appear in Google Search starting May 7, 2026.

## April 2026 {#april-2026}

April 30

### Expanding preferred sources to all languages where Google Search is available {#expanding-preferred-sources-to-all-languages-where-google-search-is-available}

**What**: Added that the [preferred sources feature](docs/appearance/favorites.md) is now available in all languages where Google Search is available, including new translated downloadable button assets.

**Why**: The preferred sources feature is now available in all languages supported by Google Search.

April 23

### Clarifying when and why we may take manual action based on spam reports {#clarifying-when-and-why-we-may-take-manual-action-based-on-spam-reports}

**What**: Further clarified [when and why we may take manual action based on spam reports](https://developers.google.com/search/help/report-quality-issues).

**Why**: To address feedback we received about the change on using spam reports to take manual action.

April 20

### Added a section about "read more" deep links {#added-a-section-about-read-more-deep-links}

**What**: Added a new section on ["read more" deep links](docs/appearance/snippet.md#read-more-deep-links) to the snippet documentation.

**Why**: To explain how to increase the likelihood of your content appearing with a "read more" deeplink in Google Search results.

April 14

### Clarifying the use of spam reports {#clarifying-the-use-of-spam-reports}

**What**: Clarified that [Google may use spam report submissions](https://developers.google.com/search/help/report-quality-issues) to take manual action against violations.

**Why**: Google may now use spam report submissions to take manual action.

April 13

### Introducing a new spam policy for "back button hijacking" {#introducing-a-new-spam-policy-for-back-button-hijacking}

**What**: Added a new section to the [malicious practices spam policy](docs/essentials/spam-policies.md#malicious-practices) to address a deceptive practice known as "back button hijacking".

**Why**: Learn more about this update in our [blog post on back button hijacking](https://developers.google.com/search/blog/2026/04/back-button-hijacking).

## March 2026 {#march-2026}

March 24

### Added new supported properties for Discussion Forum and QA Page markup {#added-new-supported-properties-for-discussion-forum-and-qa-page-markup}

**What**: Added more supported properties for [Discussion Forum](docs/appearance/structured-data/discussion-forum.md) and [QA Page](docs/appearance/structured-data/qapage.md) markup.

**Why**: For providing more clarity on comment thread structure to Google ingestion systems. This prevents misinterpretations in our handling of forum and Q&A content.

### Added a note on the robots meta tags documentation {#added-a-note-on-the-robots-meta-tags-documentation}

**What**: Added a note to the [robots meta tags documentation](docs/crawling-indexing/robots-meta-tag.md) on the way Google Search processes robots meta tags outside the HTML head.

**Why**: The behavior didn't change but was previously undocumented.

March 4

### Removed outdated information about JavaScript and accessibility {#removed-outdated-information-about-javascript-and-accessibility}

**What**: Removed a section on accessibility from [the JavaScript SEO basics documentation](docs/crawling-indexing/javascript/javascript-seo-basics.md).

**Why**: The information was out of date and not as helpful as it used to be. Google Search has been rendering JavaScript for multiple years now, so using JavaScript to load content is not "making it harder for Google Search". Most assistive technologies are able to work with JavaScript now as well.

March 2

### Added preferred image best practices {#added-preferred-image-best-practices}

**What**: Added a new section on [specifying a preferred image with metadata](docs/appearance/google-images.md#specify-preferred-image) to the image SEO best practices and [Discover documentation](docs/appearance/google-discover.md#images).

**Why**: Based on feedback, we're clarifying that Google uses both schema.org markup and the `og:image` `meta` tag as sources when determining image thumbnails in Google Search and Discover.

## February 2026 {#february-2026}

February 5

### Added information to the Get on Discover page for site owners {#added-information-to-the-get-on-discover-page-for-site-owners}

**What**: Added more information on how sites can increase the likelihood of their content [appearing in Discover](docs/appearance/google-discover.md).

**Why**: We're rolling out the [February 2026 Discover Core Update](https://developers.google.com/search/blog/2026/02/discover-core-update).

February 3

### Clarified information about the default file size limits for Googlebot {#clarified-information-about-the-default-file-size-limits-for-googlebot}

**What**: While moving over the information about the default file size limits of Google's crawlers and fetchers to the [crawler documentation](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md#file-size-limits), we also updated the [Googlebot documentation](docs/crawling-indexing/googlebot.md) about its own file size limits.

**Why**: The original location of the default file size limits was not the most logical place as it applies to all of Google's crawlers and fetchers, and the move enabled us to be more precise about Googlebot's limits.

## January 2026 {#january-2026}

January 30

### Adding preferred sources documentation {#adding-preferred-sources-documentation}

**What**: Added [preferred sources documentation](docs/appearance/favorites.md) for website owners.

**Why**: To help publishers understand how to help their audience find their site as a preferred source.

January 21

### Adding more supported query types to South African carousel documentation {#sa-carousels}

**What**: Updated the [structured data carousels (beta)](docs/appearance/structured-data/carousels-beta.md) documentation and the [South African badges and refinement chips blog post](https://developers.google.com/search/blog/2024/09/search-experiences-in-sa) to include additional query types.

**Why**: The South African carousel, badges, and refinement chips now support queries related to food delivery, car hire, and bus booking.

January 6

### Removing documentation for the practice problem structured data type {#removing-practice-problems}

**What**: Removed documentation for the [practice problem](#removing-practice-problems) structured data type.

**Why**: The practice problem structured data type is no longer shown in Google Search results. Learn more about this change in our [blog post](https://developers.google.com/search/blog/2025/06/simplifying-search-results) and [changelog entry](#simplification-nov) announced in November 2025.

## 2025 updates {#2025-updates}

### December 2025 {#december-2025}

December 18

### Clarifying JavaScript execution on non-200 HTTP status codes {#clarifying-javascript-execution-on-non-200-http-status-codes}

**What**: We added a note on [how Googlebot processes JavaScript](docs/crawling-indexing/javascript/javascript-seo-basics.md#how-googlebot-processes-javascript).

**Why**: While pages with a `200` HTTP status code are sent to rendering, this might not be the case for pages with a non-`200` HTTP status code.

### Migrating more crawling documentation to a new location {#migrating-more-crawling-documentation-to-a-new-location}

**What**: Migrated the following documentation to [Google's crawling infrastructure site](https://developers.google.com/crawling). The functionality hasn't changed, only the location of the documentation and some minor wording changes to clarify that some guidance applies to both Google Search and other Google products.

- [Managing crawling of faceted navigation URLs](../crawling/docs/faceted-navigation.md)
- [Optimize your crawl budget](../crawling/docs/crawl-budget.md)
- [How HTTP status codes affect Google's crawlers](../crawling/docs/troubleshooting/http-status-codes.md)
- [Debug DNS and network errors](../crawling/docs/troubleshooting/dns-network-errors.md)

**Why**: This documentation is more relevant to many Google products that use Google's crawlers, not just Search.

December 17

### Clarifying canonicalization best practices for JavaScript {#clarifying-canonicalization-best-practices-for-javascript}

**What**: We added a section on [canonicalization best practices for JavaScript](docs/crawling-indexing/javascript/javascript-seo-basics.md) to our [JavaScript documentation](docs/crawling-indexing/javascript/javascript-seo-basics.md) and the [best practices for consolidation of duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidation-of-duplicate-urls#best-practices).

**Why**: Canonicalization happens before and after rendering, so it's important to make the canonical URL as clear as possible. With JavaScript, this means setting the canonical URL to the same URL as in the original HTML or if that isn't possible, to leave the canonical URL out of the original HTML.

December 15

### Clarifying noindex and JavaScript {#clarifying-noindex-and-javascript}

**What**: Clarified in our [JavaScript documentation](docs/crawling-indexing/javascript/javascript-seo-basics.md) how Google's crawler handles `noindex` tags in pages that use JavaScript.

**Why**: While Google may be able to render a page that uses JavaScript, the behavior of this is not well defined and might change. If there's a possibility that you do want the page indexed, don't use a `noindex` tag in the original page code.

December 9

### Adding a section on smaller core updates {#adding-a-section-on-smaller-core-updates}

**What**: Added information to the [core updates documentation](docs/ranking/core-updates.md#how-long) about how Google continually makes updates to our search algorithms (including smaller core updates), and how that can affect your website.

**Why**: To clarify that site owners that make content improvements can see a rise in position in Google Search results without having to wait for the next major core update.

### November 2025 {#november-2025}

November 20

### Migrating Google's crawling documentation to a new location {#migrating-googles-crawling-documentation-to-a-new-location}

**What**: Migrated the following crawling documentation to a new location, [Google's crawling infrastructure documentation](https://developers.google.com/crawling) (the content hasn't changed, only the location). Notable moves include:

- [Overview of Google crawlers and fetchers](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md)
- [Verify requests from Google crawlers and fetchers](../crawling/docs/crawlers-fetchers/verify-google-requests.md)
- [Reduce the Google crawl rate](../crawling/docs/crawlers-fetchers/reduce-crawl-rate.md)
- [Google common crawlers](../crawling/docs/crawlers-fetchers/google-common-crawlers.md)
- [How Google interprets the robots.txt specification](../crawling/docs/robots-txt/robots-txt-spec.md)

To subscribe to updates about Google's crawling infrastructure, add the [URL of the new changelog page](../crawling/docs/changelog.md) to your [feed reader](https://en.wikipedia.org/wiki/Comparison_of_feed_aggregators), or add the feed URL directly: `https://developers.google.com/crawling/docs/changelog/crawling_docs_updates.rss`.

**Why**: Google's crawling infrastructure is shared across a variety of Google products beyond Search, including Google Shopping, News, Gemini, AdSense, and more. The new site is a more logical home for this documentation and makes it easier to document new features and updates that are relevant to all of these products.

November 19

### Removing guidance on the Follow feature in Discover {#removing-guidance-on-the-follow-feature-in-discover}

**What**: Removed guidance on the [Follow feature](https://blog.chromium.org/2021/05/an-experiment-in-helping-users-and-web.html) from [Google Discover documentation](docs/appearance/google-discover.md).

**Why**: The Follow feature is no longer shown in Google Discover.

November 12

### Clarifying nesting in reviews and aggregate ratings {#clarifying-nesting-in-reviews-and-aggregate-ratings}

**What**: Clarified the [review snippet documentation](docs/appearance/structured-data/review-snippet.md#technical-guidelines) to explain that site owners should avoid using multiple ways of indicating what's being reviewed.

**Why**: To prevent ambiguity and make sure Google can better interpret your review and aggregate rating structured data.

### Adding a new user-triggered fetcher {#adding-a-new-user-triggered-fetcher}

**What**: We added the [`Google-Pinpoint`](../crawling/docs/crawlers-fetchers/google-user-triggered-fetchers.md#google-pinpoint) fetcher to the list of user-triggered fetchers.

**Why**: The `Google-Pinpoint` fetcher is used by the Pinpoint research tool.

### Launching new merchant shipping policies documentation {#launching-new-merchant-shipping-policies-documentation}

**What**: Added documentation for [shipping policies](docs/appearance/structured-data/shipping-policy.md).

**Why**: We now support merchant-level shipping policy markup in Search.

November 5

### Removing and clarifying documentation for some structured data types {#simplification-nov}

**What**: Added a deprecation notice to the [practice problem](#removing-practice-problems) documentation. Starting in January 2026, we'll also be removing support for that feature in Search Console rich result reporting, the Rich Result Test, and the [list of Search appearance filters](https://support.google.com/webmasters/answer/7576553#by_search_appearance&zippy=%2Csearch-appearance). The [Search Console API](https://developers.google.com/webmaster-tools) will continue to support the practice problem type through January 2026.

Clarified that [Dataset structured data](docs/appearance/structured-data/dataset.md) is only used by [Dataset Search](https://toolbox.google.com/datasetsearch/), and not Google Search. Removed the deprecation banner from [Book actions documentation](docs/appearance/structured-data/book.md), as there's still a feature using the markup in Google Search.

**Why**: As part of our [ongoing efforts to simplify the search results page](https://developers.google.com/search/blog/2025/11/update-on-our-efforts), we are phasing out the practice problem and dataset structured data types from Google Search results.

November 3

### Adding a new user-triggered fetcher {#adding-a-new-user-triggered-fetcher_1}

**What**: Based on feedback, we added the [`Google-CWS`](../crawling/docs/crawlers-fetchers/google-user-triggered-fetchers.md#google-cws) fetcher to the list of user-triggered fetchers.

### October 2025 {#october-2025}

October 15

### Update the list of Google products that use the Read Aloud service {#update-the-list-of-google-products-that-use-the-read-aloud-service}

**What**: Update the documentation on [Google Read Aloud](../crawling/docs/crawlers-fetchers/read-aloud-user-agent.md) with an updated list of Google products that use the Read Aloud service.

**Why**: Other Google products can now use the Google Read Aloud service.

October 9

### Adding `Google-NotebookLM` to the list of user-triggered fetchers {#adding-google-notebooklm-to-the-list-of-user-triggered-fetchers}

**What**: Based on feedback, we added [`Google-NotebookLM`](../crawling/docs/crawlers-fetchers/google-user-triggered-fetchers.md) to the list of user-triggered fetchers.

### September 2025 {#september-2025}

September 9

### Removing documentation for some deprecated structured data types {#simplification}

**What**: Removed documentation for the following structured data types: [course info](#simplification), [estimated salary](#simplification), [learning video](#simplification), [special announcement](https://developers.google.com/search/docs/appearance/structured-data/special-announcement), and [vehicle listing](#simplification).

**Why**: These structured data types are no longer shown in Google Search results. Learn more about this change in our [blog post](https://developers.google.com/search/blog/2025/06/simplifying-search-results).

### August 2025 {#august-2025}

August 28

### Adding guidance for JavaScript-based paywalls {#adding-guidance-for-javascript-based-paywalls}

**What**: Added new guidance on [JavaScript-based paywall considerations](docs/crawling-indexing/javascript/fix-search-javascript.md#paywall).

**Why**: To help sites understand challenges with the JavaScript-based paywall design pattern, as it makes it difficult for Google to automatically determine which content is paywalled and which isn't.

### Expanding the structured data carousels (beta) feature to South Africa {#expanding-the-structured-data-carousels-beta-feature-to-south-africa}

**What**: Updated the [structured data carousels (beta) documentation](docs/appearance/structured-data/carousels-beta.md#availability) to include South Africa.

**Why**: The feature is available in South Africa.

### July 2025 {#july-2025}

July 11

### Updated documentation related to merchant return policies and loyalty programs {#updated-documentation-related-to-merchant-return-policies-and-loyalty-programs}

**What**: Updated [merchant return policy](docs/appearance/structured-data/return-policy.md) documentation and [merchant listing](docs/appearance/structured-data/merchant-listing.md#returns) documentation to clarify that (1) offer-level return policies only support a subset of organization-level return policies, and (2) merchant-level return policies must be defined under `Organization` markup. Updated [loyalty program](docs/appearance/structured-data/loyalty-program.md) documentation and [merchant listing](docs/appearance/structured-data/merchant-listing.md#unit-price-specification-properties) documentation to clarify that (1) loyalty program information needs to be defined separately from offer-level loyalty benefits (price and points) under `Organization` markup on a separate page or on Merchant Center, and (2) shipping and returns loyalty benefits are not supported by Google at the moment.

**Why**: Removing unclarities in the documentation and examples.

July 1

### Updating the Google Read Aloud user agent {#updating-the-google-read-aloud-user-agent}

**What**: Updated [Google Read Aloud user agent](../crawling/docs/crawlers-fetchers/google-user-triggered-fetchers.md) in HTTP requests with newer browser versions.

**Why**: To accommodate sites which don't support old browser versions.

### June 2025 {#june-2025}

June 18

### Revamped the URL structure documentation {#revamped-the-url-structure-documentation}

**What**: Reorganized the [URL structure documentation](docs/crawling-indexing/url-structure.md) so it has a clearer flow and is easier to navigate, with added examples based on real-world URLs we've encountered.

**Why**: Every now and then, we revisit our documentation and look for ways to make it better. This is a docs-only change, no change in behavior.

June 17

### Adding feature availability information for loyalty program structured data {#adding-feature-availability-information-for-loyalty-program-structured-data}

**What**: Added a section on feature availability to the [loyalty program documentation](docs/appearance/structured-data/loyalty-program.md#feature-availability).

**Why**: The feature is available in Australia, Brazil, Canada, France, Germany, Mexico, the UK, and the US, on both desktop and mobile.

June 16

### AI Mode is now counting towards totals in Search Console {#ai-mode-is-now-counting-towards-totals-in-search-console}

**What**: Updated the [AI feature documentation](docs/fundamentals/ai-optimization-guide.md) to point to the [section about how AI Mode is counted](https://support.google.com/webmasters/answer/7042828#ai-mode&zippy=%2Ct%2Cai-mode) towards the overall search traffic in Search Console.

**Why**: Data from AI Mode is now counting towards the totals in the Search Console Performance report.

June 12

### Retiring a few structured data features {#retiring-a-few-structured-data-features}

**What**: Added banners to a few structured data features to indicate upcoming changes: [book actions](docs/appearance/structured-data/book.md), [course info](#simplification), [estimated salary](#simplification), [`ClaimReview`](docs/appearance/structured-data/factcheck.md), [learning video](#simplification), [special announcement](https://developers.google.com/search/docs/appearance/structured-data/special-announcement), and [vehicle listing](#simplification).

**Why**: As part of our ongoing efforts to simplify the Google Search results page, we will be phasing out support for a few structured data features in Search. Learn more in our [blog post](https://developers.google.com/search/blog/2025/06/simplifying-search-results).

June 11

### Spring cleaning in our multilingual documentation {#spring-cleaning-in-our-multilingual-documentation}

**What**: Removed a section from our [multilingual documentation](docs/specialty/international/managing-multi-regional-sites.md) about using robots.txt to block all automatically translated pages.

**Why**: To align with our [spam policy update in March 2024](https://developers.google.com/search/blog/2024/03/core-update-spam-policies#scaled-content). This is a docs-only change, no change in behavior.

June 10

### Launching new merchant return policies and loyalty program documentation {#launching-new-merchant-return-policies-and-loyalty-program-documentation}

**What**: Added documentation for [loyalty programs](docs/appearance/structured-data/loyalty-program.md) and migrated the [merchant return policy documentation](docs/appearance/structured-data/return-policy.md) to a separate page.

**Why**: We now support loyalty program markup in Search. We migrated merchant return policies from the [`Organization`](docs/appearance/structured-data/organization.md) documentation to a [new dedicated document](docs/appearance/structured-data/return-policy.md) to make it easier to find return policy guidance.

June 5

### Updating our guidance for event structured data {#updating-our-guidance-for-event-structured-data}

**What**: Added more examples of eliglible and illegible events to the [events documentation](docs/appearance/structured-data/event.md#content-guidelines). Also removed the online event properties.

**Why**: To be eligible for the event experience on Google, events must be bookable by the general public and held at a physical location.

### Clarifying the use of the `image` property for recipes {#clarifying-the-use-of-the-image-property-for-recipes}

**What**: Clarified that the [`image` property in `Recipe` structured data](docs/appearance/structured-data/recipe.md#image) doesn't influence the image that's chosen as a [text result image](docs/appearance/visual-elements-gallery.md#text-result-image).

**Why**: The `image` property in `Recipe` markup is only used for recipe rich results, not for text result images.

June 4

### Revamping our SafeSearch documentation {#revamping-our-safesearch-documentation}

**What**: Revamped our [documentation for sites with explicit content](docs/specialty/explicit/guidelines.md) to make sure our guidance is up-to-date with Google Search policies and algorithmic protections. Among other updates, we introduced best practices for [moderating content and eliminating CSAM and non-consensual content](docs/specialty/explicit/guidelines.md#prevent-user-generated-harmful-content), expanded documentation for [sharing video bytes](docs/specialty/explicit/guidelines.md#allow-google-to-fetch), and added more guidance on [what to do if your site is incorrectly flagged as explicit](docs/specialty/explicit/troubleshooting.md).

**Why**: To better help site owners reach their target audience while respecting user preferences around explicit content and minimizing access to violative explicit content. Also, the troubleshooting section has been separated for more clarity. Finally, Google Search is updating the ranking algorithms to more strongly affect the sites that host explicit videos but don't [allow Googlebot to fetch those video files](docs/specialty/explicit/guidelines.md#allow-google-to-fetch) (these sites may experience a significant drop in ranking, especially in Video mode).

### May 2025 {#may-2025}

May 21

### Adding documentation on AI features and using generative AI on your site {#adding-documentation-on-ai-features-and-using-generative-ai-on-your-site}

**What**: Added new documentation on [AI features and your site](docs/fundamentals/ai-optimization-guide.md) and [Google Search's guidance on using generative AI content on your website](docs/fundamentals/using-gen-ai-content.md). Learn more in our [blog post on succeeding in Google's AI experiences on Search](https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search).

### Expanding the structured data carousels (beta) feature to Turkey {#expanding-the-structured-data-carousels-beta-feature-to-turkey}

**What**: Updated the [structured data carousels (beta) documentation](docs/appearance/structured-data/carousels-beta.md) to include Turkey.

**Why**: The feature is available in Turkey.

May 12

### Clarified best practices for shared images {#clarified-best-practices-for-shared-images}

**What**: We updated the [Google Image SEO best practices](docs/appearance/google-images.md) to clarify that URLs for images should be referenced consistently for easier crawling on larger websites.

### April 2025 {#april-2025}

April 25

### Updated the description of the Google-Extended product token {#updated-the-description-of-the-google-extended-product-token}

**What**: Based on publisher feedback, we updated the [Google-Extended](../crawling/docs/crawlers-fetchers/google-common-crawlers.md#google-extended) product token description to provide additional specificity and clarity.

### Correcting the description of the crawler preferences addressed to the `Googlebot-News` user agent {#correcting-the-description-of-the-crawler-preferences-addressed-to-the-googlebot-news-user-agent}

**What**: Updated the [`Googlebot-News`](../crawling/docs/crawlers-fetchers/google-common-crawlers.md#googlebot-news) user agent description.

**Why**: The description for how crawling preferences addressed to `Googlebot-News` mistakenly stated that they'd affect the News tab on Google, which is not the case.

April 24

### Updating the merchant listing documentation on energy efficiency {#updating-the-merchant-listing-documentation-on-energy-efficiency}

**What**: Updated the [merchant listing documentation](docs/appearance/structured-data/merchant-listing.md) on energy efficiency. Specifically, removed the `EnergyConsumptionDetails` properties, added a note on backwards compatibility for developers that implemented the original markup, and added an alternative solution to the `certificationIdentification` property for merchants that don't have EPREL codes.

**Why**: As [announced in October 2024](#certifications), the `EnergyConsumptionDetails` type has been replaced with the more robust `Certification` type.

April 23

### Deprecating the special announcement feature {#deprecating-the-special-announcement-feature}

**What**: Added a deprecation notice to the [special announcements documentation](#simplification).

**Why**: This feature will be deprecated starting July 31, 2025.

April 11

### Updating the interest forms for structured data carousels (beta) {#updating-the-interest-forms-for-structured-data-carousels-beta}

**What**: Updated the [structured data carousels (beta) documentation](docs/appearance/structured-data/carousels-beta.md) to include the current interest forms and supported query types.

**Why**: To reflect the current state of the feature and process for expressing interest.

April 1

### Expanding the education Q&A carousel to Portuguese {#expanding-the-education-qa-carousel-to-portuguese}

**What**: Updated the [education Q&A documentation](docs/appearance/structured-data/education-qa.md#feature-availability) to include Portuguese.

**Why**: The education Q&A carousel is available in Portuguese.

### March 2025 {#march-2025}

March 27

### Removing AI while browsing documentation {#removing-ai-while-browsing-documentation}

**What**: Removed the AI while browsing feature from the [paywall documentation](docs/appearance/structured-data/paywalled-content.md).

**Why**: The AI while browsing feature is no longer available.

March 17

### Expanding the education Q&A carousel to more languages {#expanding-the-education-qa-carousel-to-more-languages}

**What**: Updated the [education Q&A documentation](docs/appearance/structured-data/education-qa.md#feature-availability) to include Spanish and Vietnamese.

**Why**: The education Q&A carousel is available in more languages.

March 14

### Updating the return policy examples {#updating-the-return-policy-examples}

**What**: Added `returnPolicyCountry` to the return policy [examples](docs/appearance/structured-data/merchant-listing.md).

**Why**: `returnPolicyCountry` is required for `MerchantReturnPolicy`.

March 7

### Removing page annotations documentation {#removing-page-annotations-documentation}

**What**: Removed the Page Annotations feature from the [control what you share with Google documentation](docs/crawling-indexing/control-what-you-share.md).

**Why**: The Page Annotations feature is no longer available.

March 5

### Adding AI Mode to the robots `meta` tag documentation {#adding-ai-mode-to-the-robots-meta-tag-documentation}

**What**: Added information about AI Mode to the [robots `meta` tags, `data-nosnippet`, and X-Robots-Tag specifications page](docs/crawling-indexing/robots-meta-tag.md).

**Why**: AI Mode is now available in Search Labs.

### February 2025 {#february-2025}

February 13

### Explaining how to encode various types of prices in structured data {#explaining-how-to-encode-various-types-of-prices-in-structured-data}

**What**: Added examples and instructions for using the `priceType` property and new beta `validForMemberTier` property to encode active prices, sale prices, strikethrough prices, and member prices in JSON-LD to the [Merchant listing structured data](docs/appearance/structured-data/merchant-listing.md) guidelines.

**Why**: To make it easier for merchants to specify complex pricing through structured data and bring parity with [price features in Merchant Center](https://support.google.com/merchants/answer/12922446).

February 6

### Adding documentation for using Google Analytics and Search Console data together {#adding-documentation-for-using-google-analytics-and-search-console-data-together}

**What**: Added new documentation about [using Search Console and Google Analytics data for SEO](docs/monitor-debug/google-analytics-search-console.md).

**Why**: Using Google Analytics and Search Console together can help you understand how people discover and experience your website, which can you make more informed decisions as you work on your site's SEO.

### January 2025 {#january-2025}

January 22

### Updating feature availability of breadcrumb markup {#updating-feature-availability-of-breadcrumb-markup}

**What**: Added a [feature availability](docs/appearance/structured-data/breadcrumb.md#availability) section to the breadcrumb documentation to state that they only appear on desktop search results, not mobile.

**Why**: Because of how breadcrumbs get truncated on smaller screens, we've found this feature isn't as useful to people who are searching on mobile. Breadcrumbs will continue to appear on desktop search results. Learn more in our [blog post](https://developers.google.com/search/blog/2025/01/simplifying-breadcrumbs).

January 21

### Clarifying the site reputation abuse policy {#clarifying-the-site-reputation-abuse-policy}

**What**: Updated the [site reputation abuse policy](docs/essentials/spam-policies.md#site-reputation) to include guidance from our [blog post's FAQ on site reputation abuse](https://developers.google.com/search/blog/2024/11/site-reputation-abuse#faq).

**Why**: To make it easier to find this guidance. These are editiorial changes only, no change in behavior.

January 15

### Adding a recommendation about accepting ratings and reviews {#adding-a-recommendation-about-accepting-ratings-and-reviews}

**What**: Added a recommendation to our [review snippet documentation](docs/appearance/structured-data/review-snippet.md#technical-guidelines).

**Why**: We recommend implementing a setup that only accepts ratings and reviews that are accompanied by a review comment and author's name, as this approach can help your users understand the context for a given rating.

## 2024 updates {#2024-updates}

### December 2024 {#december-2024}

December 18

### Consolidating the robots.txt error handling documentation {#consolidating-the-robots.txt-error-handling-documentation}

**What**: Consolidated [robots.txt error handling documentation](../crawling/docs/robots-txt/robots-txt-spec.md#http-status-codes) into a single spot.

**Why**: We previously had information about robots.txt error handling in several places (specifically, [HTTP status codes](../crawling/docs/troubleshooting/http-status-codes.md#http-status-codes) and [Search Console documentation](https://support.google.com/webmasters/answer/6062598)), which lead to some confusion. This is a docs-only change, no change in behavior.

December 17

### Documentation for managing crawling of faceted navigation URLs {#documentation-for-managing-crawling-of-faceted-navigation-urls}

**What**: Added new documentation about [crawling faceted navigation URLs](../crawling/docs/faceted-navigation.md).

**Why**: While the information was already [public in form of a blog post](https://developers.google.com/search/blog/2014/02/faceted-navigation-best-and-5-of-worst), it was never officially made into documentation.

December 9

### Documentation for cache control support of Google's crawlers {#documentation-for-cache-control-support-of-googles-crawlers}

**What**: Added a section about how Google's crawlers handle cache control headers in the [overview of Google's crawlers](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md).

**Why**: While the information was already public in form of a blog post, it was never officially made into documentation.

### November 2024 {#november-2024}

November 29

### Removing sitelinks search box documentation {#bye-sitelinkbox}

**What**: Removed the sitelinks search box documentation and [archived the `nositelinkssearchbox` rule](docs/crawling-indexing/robots-meta-tag.md#nositelinkssearchbox).

**Why**: The sitelinks search box feature is [no longer available in Google Search results](https://developers.google.com/search/blog/2024/10/sitelinks-search-box).

November 20

### Added information about opting out of the Page Annotations feature. {#added-information-about-opting-out-of-the-page-annotations-feature.}

**What**: Added information about [opting out of the Page Annotations feature](docs/crawling-indexing/control-what-you-share.md) that's available on the iOS Google App.

**Why**: The new Page Annotations feature was launched recently.

November 19

### Updated our [site reputation abuse policy](docs/essentials/spam-policies.md#site-reputation) {#updated-our-site-reputation-abuse-policy}

**What**: Updated language to make it clear that using third-party content on a site in an attempt to exploit the site's ranking signals is a violation of this policy — regardless of whether there is first-party involvement or oversight of the content.

**Why**: See our [blog post](https://developers.google.com/search/blog/2024/11/site-reputation-abuse) for more details on what changed and why.

### Updated our Guide to [Google Search ranking systems](docs/ranking/ranking-systems-guide.md) {#updated-our-guide-to-google-search-ranking-systems}

**What**: Brought over and expanded language from [March 2024 blog post FAQ](https://developers.google.com/search/blog/2024/03/core-update-spam-policies#expandable-3) about site signals.

**Why**: To make it easier for those interested to understand through our documentation that we have both page-level and site-wide signals used in ranking.

November 13

### Added information on how [C2PA metadata can appear in Search](docs/appearance/structured-data/image-license-metadata.md#c2pa-metadata) {#added-information-on-how-c2pa-metadata-can-appear-in-search}

**What**: Added information on how Google extracts C2PA metadata for use in Search.

**Why**: Google Search now supports this metadata in the "About this image" feature.

November 1

### Added notice about links for large websites with differing mobile and desktop pages {#added-notice-about-links-for-large-websites-with-differing-mobile-and-desktop-pages}

**What**: Added a best practice about making sure all links are present on the mobile version to the [crawl budget documentation.](docs/crawling-indexing/troubleshoot-crawling-errors.md#updates)

**Why**: For large websites with separate HTML on mobile and desktop versions, the discovery of new pages can be slower if the mobile version does not include all the links that are present on the desktop version.

### October 2024 {#october-2024}

October 24

### New documentation for Google Trends {#new-documentation-for-google-trends}

**What**: Added a page explaining [how to get started with Google Trends](docs/monitor-debug/trends-start.md).

**Why**: Google Trends can help you better understand how people find information on Google Search, which can help you to develop your content strategy and refine how you talk to your audience.

### Updating favicon size and aspect ratio requirements {#updating-favicon-size-and-aspect-ratio-requirements}

**What**: Updated the [favicon guidelines](docs/appearance/favicon-in-search.md#guidelines) to state that favicons must have a 1:1 aspect ratio and be at least 8x8px in size, with a strong recommendation for using a higher resolution favicon of at least 48x48px.

**Why**: To reflect the actual requirements for favicons.

October 23

### Clarifying URL parameter best practices {#clarifying-url-parameter-best-practices}

**What**: Added a URL parameters best practice to the [URL structure documentation](docs/crawling-indexing/url-structure.md).

**Why**: To make it easier to find guidance about URL parameters, as it was previously only mentioned in the [faceted navigation blog post](https://developers.google.com/search/blog/2014/02/faceted-navigation-best-and-5-of-worst#worst-practices).

October 7

### Clarifying support for robots.txt fields {#clarifying-support-for-robots.txt-fields}

**What**: Clarified that fields that aren't listed in our [robots.txt documentation](../crawling/docs/robots-txt/robots-txt-spec.md#syntax) aren't supported.

**Why**: We sometimes get questions about fields that aren't explicitly listed as supported, and we want to make it clear that they aren't.

October 3

### Adding support for certifications {#certifications}

**What**: Added `Certification` markup support for merchant listings in the [product structured data documentation](docs/appearance/structured-data/merchant-listing.md#certification-example).

**Why**: Starting in April 2025, we're replacing the `EnergyConsumptionDetails` type with the more robust `Certification` type, as the new type supports more countries and a broader scope of certifications.

October 2

### Removing `noarchive` {#removing-noarchive}

**What**: Moved the `noarchive` rule to a [historical reference section](docs/crawling-indexing/robots-meta-tag.md#history-corner) in the robots `meta` tag documentation.

**Why**: The cached link feature is no longer available in Google Search results. You don't need to remove the `meta` tag, as other search engines and services may be using it.

October 1

### Clarifying dynamically-generated `Product` markup {#clarifying-dynamically-generated-product-markup}

**What**: Added two best practices for handling structured data when optimizing for shopping results in our documentation on [product markup](docs/appearance/structured-data/merchant-listing.md#technical-guidelines) and [generating structured data with JavaScript](docs/appearance/structured-data/generate-structured-data-with-javascript.md). We recommend putting `Product` markup in the initial HTML for best results, and making sure that your server can handle increased traffic if you're generating `Product` markup with JavaScript.

**Why**: To clarify that JavaScript-generated markup is supported for ecommerce sites, but there are some best practices to keep in mind.

### September 2024 {#september-2024}

September 25

### Spam policy clarifications {#spam-policy-clarifications}

**What**: Clarified some wording in our [spam policies for Google web search](docs/essentials/spam-policies.md) to focus more on what web spam is and the tactics involved. Also integrated an [explanation of close involvement](https://developers.google.com/search/blog/2024/03/core-update-spam-policies#coupons) from our blog post for easier reference, and clarified that trying to circumvent our policies can also result in ranking lower or not at all.

**Why**: We review and refresh our documentation periodically. This update is part of that process.

September 24

### Removing the `cache:` search operator documentation {#cache-docs}

**What**: Removed the `cache:` search operator documentation.

**Why**: The `cache:` search operator no longer works in Google Search.

September 23

### Adding support for sale pricing {#adding-support-for-sale-pricing}

**What**: Added the `priceType` property to the [merchant listing documentation](docs/appearance/structured-data/merchant-listing.md#pricetype). Also added new [sale pricing examples](docs/appearance/structured-data/merchant-listing.md#sale-pricing-example).

**Why**: To make it easier for merchants to specify sale pricing through structured data and bring parity with [price features in Merchant Center](https://support.google.com/merchants/answer/6324471).

September 17

### Migrated the JavaScript guidance for infinite scroll {#migrated-the-javascript-guidance-for-infinite-scroll}

**What**: Migrated guidance from the blog post on infinite scroll to our [documentation for infinite scroll](docs/crawling-indexing/javascript/lazy-loading.md#paginated-infinite-scroll). There is no change in the guidance.

**Why**: To make it easier to find our recommendations on infinite scroll and make sure it's still up to date.

September 16

### Updating the HTTP user agent string of `GoogleProducer` {#updating-the-http-user-agent-string-of-googleproducer}

**What**: Updated the URL in the `GoogleProducer` HTTP user agent string in the documentation for [Google's user-triggered fetchers](../crawling/docs/crawlers-fetchers/google-user-triggered-fetchers.md#googleproducer) to match the value used by the actual fetcher.

**Why**: The HTTP user agent string used by `GoogleProducer` was recently updated and future fetches will use the new value.

### Adding content encoding information to the crawler documentation {#adding-content-encoding-information-to-the-crawler-documentation}

**What**: Added information about the content encodings (compressions) supported by [Google's crawlers and user-triggered fetchers](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md). This is just documentation change, no change in behavior.

**Why**: We realized we never actually documented the content encodings Google's crawlers support, even though we [blogged about it in the past](https://developers.google.com/search/blog/2008/03/first-date-with-googlebot-headers-and).

### Reorganizing the crawler documentation {#reorganizing-the-crawler-documentation}

**What**: Reorganized the documentation for [Google's crawlers and user-triggered fetchers](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md). We also added explicit notes about what product each crawler affects, and added a robots.txt snippet for each crawler to demonstrate how to use the user agent tokens. There were no meaningful changes to the content otherwise.

**Why**: The documentation grew very long which limited our ability to extend the content about our crawlers and user-triggered fetchers.

September 11

### Clarifying Indexing API usage guidelines {#clarifying-indexing-api-usage-guidelines}

**What**: Clarified that [submissions to the Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart#get-started) are subject to spam detection.

**Why**: Usage of the Indexing API is subject to spam detection, and attempts to exceed quotas may result in revoked access.

September 10

### Video markup accepts `ineligibleRegion` {#video-markup-accepts-ineligibleregion}

**What**: Added the [`ineligibleRegion` property](docs/appearance/structured-data/video.md#ineligible-region) to the video structured data documentation.

**Why**: Google accepts the `ineligibleRegion` property as another way to [restrict a video](docs/appearance/video.md#restrict-structured-data).

September 4

### Clarifying quota and usage of the Indexing API {#clarifying-quota-and-usage-of-the-indexing-api}

**What**: Clarified that the [default quota](https://developers.google.com/search/apis/indexing-api/v3/quota-pricing#quota) is for setting up the Indexing API, and how to [request approval and quota](https://developers.google.com/search/apis/indexing-api/v3/quota-pricing#request-more-quota). Also corrected a documentation error for [DefaultRequestsPerMinutePerProject quota](https://developers.google.com/search/apis/indexing-api/v3/quota-pricing#quota) (it's always been a 380 quota).

**Why**: To better explain that the default quota is for initial setup and testing, and it requires additional approval for usage and resource provisioning.

### August 2024 {#august-2024}

August 30

### Adding support for AVIF {#adding-support-for-avif}

**What**: Added AVIF to the list of [supported image formats](docs/appearance/google-images.md#supported-image-formats).

**Why**: [Google Search now supports AVIF](https://developers.google.com/search/blog/2024/08/happy-avifriday).

August 26

### Clarifying how organization markup is used {#clarifying-how-organization-markup-is-used}

**What**: Updated the [introduction for organization markup](docs/appearance/structured-data/organization.md) to clarify how the markup is used in Google Search.

**Why**: To better explain that some properties can influence which logo is shown, while others are used behind the scenes.

### Adding `og:title` to the list of title link sources {#adding-og:title-to-the-list-of-title-link-sources}

**What**: Added `og:title` to the [list of title link sources](docs/appearance/title-link.md#sources).

**Why**: Google Search can use content within `og:title` `meta` tags to automatically generate title links.

August 23

### Improving the Video SEO documentation {#improving-the-video-seo-documentation}

**What**: Overhauled the [video SEO best practices](docs/appearance/video.md). Notably, we clarified the [video indexing criteria](docs/appearance/video.md#indexing-criteria) and [technical requirements](docs/appearance/video.md#help-google-find), added a new [watch page](docs/appearance/video.md#watch-page) section, and expanded our examples.

**Why**: Based on feedback submissions, we revisited our video SEO guidance to clarify what's eligible for a video result and how site owners can make it easier for Google to find their videos.

### Clarifying how profile page and discussion forum markup is used {#clarifying-how-profile-page-and-discussion-forum-markup-is-used}

**What**: Updated how [profile page](docs/appearance/structured-data/profile-page.md) and [discussion forum](docs/appearance/structured-data/discussion-forum.md) markup is used in Google Search.

**Why**: Perspectives was renamed to Forums in Google Search.

August 20

### Introducing the Google-CloudVertexBot crawler {#introducing-the-google-cloudvertexbot-crawler}

**What**: Added Google-CloudVertexBot to the [list of Google crawlers](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md), a new crawler that crawls sites on the site owners' request when building [Vertex AI Agents](https://cloud.google.com/generative-ai-app-builder/docs/prepare-data#website).

**Why**: The new crawler was introduced to help site owners identify the new crawler traffic.

August 15

### Improvements to the core updates documentation {#improvements-to-the-core-updates-documentation}

**What**: Restructured the [core updates documentation](https://developers.google.com/search/updates/core-updates) so it has clearer sections and includes information from other docs (such as [traffic drops](docs/monitor-debug/debugging-search-traffic-drops.md) and the [self-assessment](docs/fundamentals/creating-helpful-content.md) guidance). Reduced duplication with the [helpful content FAQ](https://developers.google.com/search/help/helpful-content-faq) and redirected that page. Moved the [helpful content system section](docs/ranking/ranking-systems-guide.md#helpful-content) to the archived section of the ranking systems guide.

**Why**: To better help site owners assess a traffic drop and make improvements to their site. Also, the [helpful content system became part of core ranking systems](https://developers.google.com/search/blog/2024/03/core-update-spam-policies) (as we previously shared in March 2024).

### Clarifying how AI Overviews are logged in Search Console {#clarifying-how-ai-overviews-are-logged-in-search-console}

**What**: Clarified that [AI Overviews are counted and logged in Search Console](docs/fundamentals/ai-optimization-guide.md) in the Performance report. This is a documentation clarification on methodology only, and not a change in Search Console reports.

**Why**: To confirm the methodology behind how clicks, impressions, and position are recorded for AI Overviews, just as we do for featured snippets, carousels, and other types of Search results.

August 9

### Removing Notes documentation {#notes-gone}

**What**: Removed the documentation about Notes.

**Why**: The Notes experiment is no longer available. If you [created a note](https://support.google.com/websearch/answer/13875847), your notes content is available to download using [Google Takeout](https://takeout.google.com/) through the end of August 2024.

### July 2024 {#july-2024}

July 31

### Geo Data Upload string and URL update {#geo-data-upload-string-and-url-update}

**What**: Replaced the Geo Data Upload tool references in the [Get on Google documentation](docs/fundamentals/get-on-google.md) with the Google Maps Content Partners resource.

**Why**: The Geo Data Upload name and support pages are deprecated.

July 31

### Non-consensual fake imagery update {#non-consensual-fake-imagery-update}

**What**: Clarified how Google handles sites with a high proportion of sexually explicit non-consensual, fake imagery in our [spam policies](docs/essentials/spam-policies.md) and [ranking systems guide](docs/ranking/ranking-systems-guide.md).

July 24

### Google Publisher Center user agent string update {#google-publisher-center-user-agent-string-update}

**What**: Changed the [Google Publisher Center user agent string](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md) from `GoogleProducer; (+http://goo.gl/7y4SX)` to `GoogleProducer; (+https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers#googleproducer)`. If you hardcoded the old value in your code, update the string to avoid potential bugs.

**Why**: [goo.gl is going away](https://developers.googleblog.com/en/google-url-shortener-links-will-no-longer-be-available/).

July 19

### A note about Notes {#a-note-about-notes}

**What**: Added a note about the status of Notes to the [Notes](https://developers.google.com/search/docs/appearance/notes-and-your-website) documentation.

**Why**: Notes is winding down at the end of July 2024.

July 11

### Adding more detail about shipping and return policy precedence {#adding-more-detail-about-shipping-and-return-policy-precedence}

**What**: Added Search Console shipping and return settings as an option and expanded on how precedence works in the [organization](docs/appearance/structured-data/organization.md) and [merchant listing](docs/appearance/structured-data/merchant-listing.md#precedence) documentation.

**Why**: [Search Console now supports shipping and return settings](https://developers.google.com/search/blog/2024/07/configure-shipping-and-returns-search-console), and we want to make it clearer how overriding works when combining various configurations.

July 10

### Expanding translated results to more languages {#expanding-translated-results-to-more-languages}

**What**: Updated the [translated results documentation](docs/appearance/translated-results.md) to include the following languages: Arabic, Gujarati, Korean, Persian, Thai, Turkish, Urdu, Vietnamese.

**Why**: Translated results now support more languages.

July 9

### Supporting a new IPTC digital source type {#supporting-a-new-iptc-digital-source-type}

**What**: Added [`compositeWithTrainedAlgorithmicMedia`](https://cv.iptc.org/newscodes/digitalsourcetype/compositeWithTrainedAlgorithmicMedia) to the [IPTC photo metadata documentation](docs/appearance/structured-data/image-license-metadata.md#iptc-photo-metadata).

**Why**: Google can now extract the `compositeWithTrainedAlgorithmicMedia` IPTC NewsCode.

July 5

### Clarifying fragment URL guidance {#clarifying-fragment-url-guidance}

**What**: Clarified our guidance about fragment URLs in the [URL structure documentation](docs/crawling-indexing/url-structure.md).

**Why**: To make it easier to find the guideline about fragment URLs, as it was previously only mentioned in the JavaScript and mobile sites documentation.

### June 2024 {#june-2024}

June 21

### Clarifying return policy precedence {#clarifying-return-policy-precedence}

**What**: Clarified in the [organization-level return policy documentation](docs/appearance/structured-data/organization.md) that product-level return policy markup takes precedence over organization-level return policy markup. If you choose to use both markup (whether it's at the product- or organization-level, or both) and settings in Merchant Center, the Merchant Center return policy information takes precedence for any products submitted in your Merchant Center product feeds.

**Why**: To address user feedback about which return policy method takes precedence.

June 20

### Marking up categories with many items for structured data carousels (beta) {#marking-up-categories-with-many-items-for-structured-data-carousels-beta}

**What**: Added guidance on how to mark up categories with many items to the [structured data carousels (beta)](docs/appearance/structured-data/carousels-beta.md#guidelines).

**Why**: We received a question through our feedback button about how to implement this markup for categories with many items, such as paginated content or infinite scroll.

June 12

### Clarifying `link` tag attributes {#clarifying-link-tag-attributes}

**What**: Clarified in our [`hreflang` documentation](docs/specialty/international/localized-versions.md) that `link` tags for denoting alternate versions of a page must not be combined in a single `link` tag.

**Why**: While debugging a report from a site owner we noticed we don't have this quirk documented.

June 11

### Adding support for `Organization`-level return policies {#adding-support-for-organization-level-return-policies}

**What**: Added documentation on how to specify a general [return policy for an `Organization`](docs/appearance/structured-data/organization.md) as a whole.

**Why**: This makes it easier to define and maintain general return policies for an entire site.

### Removing home activity documentation {#home-activities}

**What**: Removed documentation on [home activity structured data](#home-activities).

**Why**: The home activity feature no longer appears in Google Search results.

June 4

### Publishing a new video SEO case study {#publishing-a-new-video-seo-case-study}

**What**: Added a new case study about how [Vidio brought more locally relevant video-on-demand (VOD) content for Indonesian users through Google Search](https://developers.google.com/search/case-studies/vidio-case-study).

**Why**: To show how adding video structured data and following best practices can improve video discoverability.

### Updating Discussion Forum guidelines {#updating-discussion-forum-guidelines}

**What**: Confirm that [`SocialMediaPosting` markup is also supported](docs/appearance/structured-data/discussion-forum.md#content-guidelines) and allow [only image or video in comments without text](docs/appearance/structured-data/discussion-forum.md#comment-content).

**Why**: To more accurately reflect how the data ingestion for these features work and to remove noise in validation reports.

### Resolving the issue with site names and internal pages {#resolving-the-issue-with-site-names-and-internal-pages}

**What**: Removed the warning about the issue that was preventing new [site names](docs/appearance/site-names.md) from propagating to internal pages.

**Why**: The issue has been resolved. Keep in mind that it takes time for Google to recrawl and process the new information, including recrawling your internal pages.

### May 2024 {#may-2024}

May 23

### Adding `epub` to indexable file types {#adding-epub-to-indexable-file-types}

**What**: Added EPUB to [the list of indexable file types](docs/crawling-indexing/indexable-file-types.md).

**Why**: Google Search now supports epub.

May 16

### Introducing the `GoogleOther-Image` and `GoogleOther-Video` crawlers {#introducing-the-googleother-image-and-googleother-video-crawlers}

**What**: Added two new crawlers, [GoogleOther-Image](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md) and [GoogleOther-Video](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md), which are versions of GoogleOther optimized for fetching image and video bytes respectively. While at it, we also updated the list of user agent strings of GoogleOther to better reflect the most active user agent versions.

**Why**: The new crawlers were launched to better support crawling of binary data that may be used for research and development.

May 14

### Introduced AI Overviews in the documentation {#introduced-ai-overviews-in-the-documentation}

**What**: Added a separate page for [AI Overviews and your website](docs/fundamentals/ai-optimization-guide.md), and updated the existing pages for [robots meta tags](docs/crawling-indexing/robots-meta-tag.md) and [subscription and paywalled content](docs/appearance/structured-data/paywalled-content.md) accordingly.

**Why**: AI Overviews in Search are replacing Search Generative Experience.

May 1

### Restructuring the `Product` structured data documentation {#restructuring-the-product-structured-data-documentation}

**What**: Reorganized the `Product` structured data documentation into three pages: [intro to product markup](docs/appearance/structured-data/product.md), [product snippet](docs/appearance/structured-data/product-snippet.md), and [merchant listing](docs/appearance/structured-data/merchant-listing.md). Added a new section about [deciding which markup to use](docs/appearance/structured-data/product.md#decide).

**Why**: The previous tabbed structure was difficult to navigate and find the property you were looking for.

### April 2024 {#april-2024}

April 26

### Improvements to the debugging traffic drops documentation {#improvements-to-the-debugging-traffic-drops-documentation}

**What**: Expanded on the effects of [algorithmic updates](docs/monitor-debug/debugging-search-traffic-drops.md#algo) and how to identify them. Simplified the section on policy and manual actions to be about spam issues.

**Why**: To better help site owners identify reasons for a traffic drop.

April 25

### Exporting an additional range of Google fetcher IP addresses {#exporting-an-additional-range-of-google-fetcher-ip-addresses}

**What**: [Added an additional list of IP addresses](../crawling/docs/crawlers-fetchers/verify-google-requests.md) for fetchers that are controlled by Google products, as opposed to, for example, a user controlled [Apps Script](https://developers.google.com/apps-script). The new list, [`user-triggered-fetchers-google.json`](https://developers.google.com/static/search/apis/ipranges/user-triggered-fetchers-google.json), contains IP ranges that have been in use for a long time.

**Why**: It became technically possible to export the ranges.

### Removing the iOS variant of AdsBot Mobile Web {#removing-the-ios-variant-of-adsbot-mobile-web}

**What**: Removing the iOS variant of AdsBot Mobile Web from the [list of Google crawlers](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md).

**Why**: Simplify maintenance of AdsBot.

April 24

### Adding definitions for favicon `rel` attribute values {#adding-definitions-for-favicon-rel-attribute-values}

**What**: Added definitions for each supported `rel` attribute value in the [favicon documentation](docs/appearance/favicon-in-search.md#implementation).

**Why**: We got a question about which value to use for a favicon and if there's a difference.

April 17

### Removing video carousel (limited access) documentation {#removing-video-carousel-limited-access-documentation}

**What**: Removed video carousel guidance from the [video structured data documentation](docs/appearance/structured-data/video.md).

**Why**: We initially tested video carousel markup with a group of site owners, and ultimately found that it wasn't useful for the ecosystem at scale. You can leave the markup on your site so that search engines and other systems can better understand your web page.

April 16

### Clarifying image extraction source {#clarifying-image-extraction-source}

**What**: [Clarified](docs/appearance/google-images.md) that images are only extracted from the `src` attribute of `img` tags.

**Why**: While not a new change, we occasionally get questions about what HTML elements Google Search can extract images from.

April 11

### Clarifying the beta carousels feature {#clarifying-the-beta-carousels-feature}

**What**: Clarified that the [beta carousel feature](docs/appearance/structured-data/carousels-beta.md) is for sites that have a summary page that links out to other detail pages on their website. The markup must be on the summary page, and you don't need to add markup to the detail pages in order to be eligible for this feature.

**Why**: Based on feedback and questions you submitted, we added more precise guidance on what use cases are supported and what page you need to add markup. This is a documentation update only; there's no material change in feature requirements or eligibility.

### March 2024 {#march-2024}

March 28

### Clarified our changelog entry regarding availability of Web Stories {#clarified-our-changelog-entry-regarding-availability-of-web-stories}

**What**: Clarified our [February 8 changelog entry](#web-stories-availability) regarding the feature availability of Web Stories in Google Images.

**Why**: Web Stories continue to appear in Google Images, just as other web content may appear, but Web Stories no longer appear with the Web Stories icon in Google Images. Also, a bug that was blocking Search Console reporting for these URLs in Google Images [is now resolved](https://support.google.com/webmasters/answer/6211453#zippy=%2Cperformance-reports-search-results-discover-google-news).

March 25

### Added 3D models for products {#added-3d-models-for-products}

**What**: We added new `3DModel` markup support for merchant listings in the [product structured data documentation](docs/appearance/structured-data/merchant-listing.md#3d-model-example).

**Why**: Sometimes 3D models appear on pages with multiple products and are not clearly connected with any of them. This markup lets site owners link a 3D model to a specific product.

March 12

### Clarified references to page experience and Core Web Vitals {#clarified-references-to-page-experience-and-core-web-vitals}

**What**: Clarified how we talk about page experience and Core Web Vitals in our documentation on [page experience](docs/appearance/page-experience.md), [signed exchanges](#updating-amp-documentation) and [ecommerce pagination](docs/specialty/ecommerce/pagination-and-incremental-page-loading.md). Additionally updated to reflect that [INP](https://web.dev/articles/inp) is now a Core Web Vital.

**Why**: [INP replaces FID as a Core Web Vital](https://web.dev/blog/inp-cwv-launch).

March 6

### Cleaning up recipe documentation {#cleaning-up-recipe-documentation}

**What**: Removed guided recipes from the [recipe structured data documentation](docs/appearance/structured-data/carousels-beta.md).

**Why**: As this [Google Assistant feature was removed](https://blog.google/products/assistant/google-assistant-update-january-2024/), we're updating our recipe markup documentation to reflect that change. There's no change needed from site owners; all properties continue to be recommended for use in Google Search.

March 5

### New spam policies {#new-spam-policies}

We added 3 new spam policies: [expired domain abuse](docs/essentials/spam-policies.md#expired-domains), [scaled content abuse](docs/essentials/spam-policies.md#scaled-content), and [site reputation abuse](docs/essentials/spam-policies.md#site-reputation). Also added a new [FAQ on helpful content](https://developers.google.com/search/help/helpful-content-faq). Check out [our blog post](https://developers.google.com/search/blog/2024/03/core-update-spam-policies) for more details on what changed and why.

### Generic Chrome version for Google StoreBot {#generic-chrome-version-for-google-storebot}

**What**: Updated the Google StoreBot user agent (in [Overview of Google crawlers](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md)) to use a placeholder version of Chrome. If you hardcoded the old value in your code, update it to ignore the version.

**Why**: To make it easier for the Google Shopping team to maintain the StoreBot crawler.

### February 2024 {#february-2024}

February 29

### Adding new carousel documentation (beta) {#adding-new-carousel-documentation-beta}

**What**: Added documentation for [structured data carousels (beta)](docs/appearance/structured-data/carousels-beta.md).

**Why**: To make it easier for site owners to add carousel markup for new query types, such as for travel, local, and shopping queries.

### Added opt out information for place entities in Page Insights {#added-opt-out-information-for-place-entities-in-page-insights}

**What**: Added information about how site owners can [opt out of display in the Place Entity feature](docs/crawling-indexing/control-what-you-share.md) in Page Insights.

**Why**: To make it easier for site owners to control how their content appears on Google.

February 20

### Added support for product variants {#added-support-for-product-variants}

**What**: Added new [product variant structured data documentation](docs/appearance/structured-data/product-variants.md). Also added a new `isVariantOf` property to the [product structured data documentation](docs/appearance/structured-data/product.md) and clarified that Google [support product variants with distinct URLs](docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites.md#how-google-understands-urls-for-product-variants).

**Why**: To better support product variant scenarios for ecommerce sites. Since product variants can be a complex and important concept for ecommerce websites (especially for categories like apparel and electronics), we're providing more examples and guidance on how to add product variant structured data.

### Clarified return fees markup for products {#clarified-return-fees-markup-for-products}

**What**: Clarified when to use `FreeReturn` versus `ReturnShippingFees` as value for [`returnFees`](https://schema.org/returnfees) for product returns in the [product structured data documentation](docs/appearance/structured-data/product.md).

**Why**: To better support more granular shipping and return fee scenarios.

February 15

### Clarifying the extraction of `rel="canonical"` annotations {#clarifying-the-extraction-of-rel=canonical-annotations}

**What**: Clarified that [`rel="canonical"` annotations](docs/crawling-indexing/consolidate-duplicate-urls.md#use-rel=canonical-link-annotations) with certain attributes are not used for canonicalization.

**Why**: The `rel="canonical"` annotations help Google determine which URL of a set of duplicates is the canonical. Adding certain attributes to the `link` element changes the meaning of the annotation to denote a different device or language version. This is a documentation change only; Google has always ignored these `rel="canonical"` annotations for canonicalization purposes.

February 9

### Clarifying the use of spaces in product SKUs {#clarifying-the-use-of-spaces-in-product-skus}

**What**: Clarified what characters are allowed in product SKUs in the [Product structured data documentation](docs/appearance/structured-data/product.md).

**Why**: To better explain why a `sku` value might be invalid in the Rich Results Test.

### Image removals documentation refresh {#image-removals-documentation-refresh}

**What**: Part of our ongoing efforts to keep our documentation accurate, we updated the documentation for [image removals](docs/crawling-indexing/prevent-images-on-your-page.md) with more precise language, and addressed some documentation feedback.

**Why**: We review and, if necessary, refresh our documentation periodically. This update is part of that process.

February 8

### Updated the availability of Web Stories {#web-stories-availability}

**What**: Updated the [feature availability](docs/appearance/enable-web-stories.md#feature-availability) of Web Stories.

**Why**: To make sure our documentation aligns with how the feature appears in Google Search. Web Stories don't appear in Google Images with an icon anymore, and the grid view is now a carousel view in Search results.

### Updated the description of the Google-Extended product token {#updated-the-description-of-the-google-extended-product-token_1}

**What**: With the name change of Bard to Gemini Apps, we clarified that Gemini Apps is affected by [Google-Extended](../crawling/docs/crawlers-fetchers/google-common-crawlers.md#google-extended), and, based on publisher feedback, we specified that Google-Extended doesn't affect Google Search.

February 7

### Updated Dynamic Search Ad targets crawl frequency {#updated-dynamic-search-ad-targets-crawl-frequency}

**What**: Updated the crawl frequency for Dynamic Search Ad targets in the [managing crawl budget guide](../crawling/docs/crawl-budget.md).

**Why**: To reduce stress on sites, Dynamic Search Ads crawls now occur less frequently, 21 days instead of 14 days.

February 6

### Revisited JavaScript documentation {#revisited-javascript-documentation}

**What**: Reviewed our guidance on [JavaScript SEO basics](docs/crawling-indexing/javascript/javascript-seo-basics.md), [fixing Search-related JavaScript problems](docs/crawling-indexing/javascript/fix-search-javascript.md), [lazy-loading content](docs/crawling-indexing/javascript/lazy-loading.md) to remove outdated or unnecessary information. We updated our documentation on [dynamic rendering](docs/crawling-indexing/javascript/dynamic-rendering.md) to clarify it's a deprecated workaround.

**Why**: Feedback from you showed us there are opportunities to improve and clarify a few aspects. A few things, like dynamic rendering, have evolved in the past few years and our documentation now reflects these developments.

February 5

### A new case study {#a-new-case-study}

**What**: Added a new case study about how [How Wix generated value for their users by integrating Google APIs](https://developers.google.com/search/case-studies/wix-case-study).

**Why**: To explain how a CMS platform can integrate Google APIs directly into their UI, and what impact it had for their users.

February 2

### Revamping the SEO Starter Guide {#revamping-the-seo-starter-guide}

The [SEO Starter Guide](docs/fundamentals/seo-starter-guide.md) got a refresh: we removed outdated content, streamlined and simplified other parts, and added a few sections. Check out our [blog post](https://developers.google.com/search/blog/2024/02/ssg-gets-a-makeover) for more in-depth explanation on what we changed and why.

### January 2024 {#january-2024}

January 25

### Refreshing the Googlebot documentation {#refreshing-the-googlebot-documentation}

**What**: Part of our ongoing efforts to keep our documentation accurate, we updated the documentation for [Googlebot](http://googlebot.com/) with more precise language. There was no actionable change to the documentation otherwise.

**Why**: We review and, if necessary, refresh our documentation periodically. This update is part of that process.

January 10

### More accessible anchor texts {#more-accessible-anchor-texts}

**What**: Part of our ongoing efforts to make our documentation more accessible, we updated various anchor texts so they're more descriptive of the target page.

**Why**: Depending on the settings of a screen reader, the user may be jumping from link to link on a page, thus each [anchor text on a page should be descriptive](https://www.mtu.edu/accessibility/training/web/link-text/), even without the surrounding context.

January 9

### Switching `@id` references to use hashtags {#switching-id-references-to-use-hashtags}

**What**: Switch all structured data code examples that use in-page `@id` references to use hashtags instead. For example, the [clips example in our recipe documentation](docs/appearance/structured-data/recipe.md).

**Why**: It's a schema best practice to use hashtags as resolvable in-page node identifiers in RDF, and we want our examples follow best practices. However, you don't need to change your existing IDs if you're still using in-page identifiers.

### Adding support for `suggestedAge` to `Product` {#adding-support-for-suggestedage-to-product}

**What**: Added support for the `suggestedAge` property as an alternative to `suggestedMaxAge` and `suggestedMinAge`. Clarified the list of possible values for age ranges in our [Product structured data documentation](docs/appearance/structured-data/product.md).

**Why**: We want to make it easier and more flexible for people to specify age ranges for a product. Also, the previous wording was confusing and didn't map well to the Merchant Center documentation about product age ranges.

January 5

### Clarifying primary source of snippets {#clarifying-primary-source-of-snippets}

**What**: Clarified in our [documentation about snippets](docs/appearance/snippet.md) that the primary source of the snippet is the page content itself.

**Why**: The previous wording incorrectly implied that structured data and the meta description HTML element are the primary sources for snippets.

## 2023 updates {#2023-updates}

### December 2023 {#december-2023}

- **December 19**: Further clarified how Google handles sites with a high proportion of non-consensual explicit imagery in our [spam policies](docs/essentials/spam-policies.md) and [ranking systems guide](docs/ranking/ranking-systems-guide.md).
- **December 18**: Added transcript of [December 2023 Google SEO Office Hours](https://developers.google.com/search/help/office-hours/2023/december).
- **December 14**: Updated the [Discussion Forum](docs/appearance/structured-data/discussion-forum.md) and [Q&A page](docs/appearance/structured-data/qapage.md) documentation to explicitly clarify that author URLs are recommended.
- **December 13**: Updated the [Organization](docs/appearance/structured-data/organization.md) documentation to explain that `telephone` and `email` can be specified at the Organization level besides `contactPoint`.
- **December 12**: Added information about [course info](#simplification) availability.
- **December 4**: Added [vacation rental structured data](docs/appearance/structured-data/vacation-rental.md) documentation.
- **December 1**: Removed mentions of the Mobile Friendly Test and the Mobile Usability report throughout our documentation, [as they are going away](https://developers.google.com/search/blog/2023/04/page-experience-in-search#search-console-reports).

### November 2023 {#november-2023}

- **November 29**: Add new [Organization](docs/appearance/structured-data/organization.md) documentation, which merges the Logo documentation and includes more organizational information (such as contact info, legal name, and business identifiers).

- **November 27**: Added [profile page structured data documentation](docs/appearance/structured-data/profile-page.md), [discussion forum structured data documentation](docs/appearance/structured-data/discussion-forum.md), and expanded recommendations for [Q&A page structured data documentation](docs/appearance/structured-data/qapage.md).

- **November 15**:

  - Added documentation for [Notes and your website](https://developers.google.com/search/docs/appearance/notes-and-your-website).
  - Added [course info structured data documentation](#simplification).
  - Added a best practice about [avoiding flight prices in title links](docs/appearance/title-link.md#flight-pages), as Google is less likely to show this information when generating title links for flight pages.

- **November 14**: Since we received many questions about the Google Safety crawler over the past year, added it to the [list of Google crawlers](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md).

- **November 8**: Updated the [reviews system documentation](docs/ranking/reviews-system.md) to explain that this system is being improved at a regular and ongoing pace.

- **November 1**: Added a recommendation to include time and timezone information in [Video structured data](docs/appearance/structured-data/video.md).

### October 2023 {#october-2023}

- **October 18**:

  - Added a reference to the Rich Results Test in the [Subscription and paywalled structured data documentation](docs/appearance/structured-data/paywalled-content.md#example), as this data type is now supported in the testing tool. Also added a [Generative AI in Search considerations](docs/appearance/structured-data/paywalled-content.md#gen-ai) section. Added information about SGE (Search Generative Experience) to the [Robots meta tag, `data-nosnippet`, and X-Robots-Tag specifications page](docs/crawling-indexing/robots-meta-tag.md) for the [`nosnippet`](docs/crawling-indexing/robots-meta-tag.md#nosnippet) and [`max-snippet`](docs/crawling-indexing/robots-meta-tag.md#max-snippet) rules.
  - Clarified in the [favicon documentation](docs/appearance/favicon-in-search.md) that both the favicon file and the home page of the site must be allowed for crawling by Googlebot-Image and Googlebot respectively. Also removed information about the Google Favicon HTTP `user-agent` string throughout our documentation, as this is no longer used. The removal of the HTTP `user-agent` string means no changes for site owners. Google Favicon depended on the `Googlebot-Image` and `Googlebot` robots.txt user agent tokens, which remain supported.

- **October 17**:

  - Added a reminder to provide the timezone in [Article structured data](docs/appearance/structured-data/article.md) and clarified what happens if a timezone isn't provided.
  - Added mention about [Googlebot's timezone, which is PST](docs/crawling-indexing/googlebot.md).

- **October 16**: Added [vehicle listing structured data documentation](#simplification).

- **October 13**: Removed the host group visual element from the [Visual Elements gallery](docs/appearance/visual-elements-gallery.md), as it no longer appears in Google Search results.

### September 2023 {#september-2023}

- **September 29**: Added more explanation about [why Discover traffic may change over time](docs/appearance/google-discover.md#traffic-changes).

- **September 28**: Added a new user agent token, [`Google-Extended`](../crawling/docs/crawlers-fetchers/google-common-crawlers.md#google-extended), which acts as a new control that web publishers can use to manage whether their sites help improve Bard and Vertex AI generative APIs, including future generations of models that power those products.

- **September 27**: Clarified how Google handles sites with a high proportion of CSAM content in our [spam policies](docs/essentials/spam-policies.md) and [ranking systems guide](docs/ranking/ranking-systems-guide.md#removals).

- **September 26**:

  - Revamped two previously published blog posts into new documentation pages with tips to [debug drops in search traffic](docs/monitor-debug/debugging-search-traffic-drops.md) and [improve SEO with a Search Console bubble chart](docs/monitor-debug/bubble-chart-analysis.md).
  - Merged two introductory Search Console articles into [one starter guide](docs/monitor-debug/search-console-start.md).

- **September 22**: Clarified in the [developer's guide](docs/fundamentals/get-started-developers.md) that Google Search currently may not index content inside CSS content properties as that isn't part of the DOM.

- **September 14**:

  - Added new guidance about [hosting third-party content](https://developers.google.com/search/updates/helpful-content-update#hosting-third-party-content) and more explanation on [what to do after a helpful content system update](https://developers.google.com/search/updates/helpful-content-update#what-to-do) (perhaps you don't need to do anything, or perhaps self-assess your content).
  - Added new points about [removing content or changing dates](docs/fundamentals/creating-helpful-content.md#changing-dates) to the help page on how to create helpful, reliable people-first content.
  - Removed the [How-to rich result case study](https://developers.google.com/search/case-studies/stylecraze-case-study), as [this feature is deprecated](https://developers.google.com/search/blog/2023/08/howto-faq-changes).
  - {#how-to-deprecation} Removed the [How-to structured data documentation](#how-to-deprecation), as this rich result is no longer shown in search results, on both desktop and mobile devices. [Read more in the blog post](https://developers.google.com/search/blog/2023/08/howto-faq-changes).
  - Updated the [FAQ structured data documentation](#removing-faq-rich-result) to state that the feature is only shown for well-known, authoritative government and health websites.

- **September 11**: Fixed a typo in the user-agent string of the [Google-InspectionTool](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md) common crawler.

- **September 7**: Updated the [feature availability section](docs/appearance/site-names.md#availability) in the site names documentation, as [site names are now available](https://developers.google.com/search/blog/2023/09/site-names-global-rollout) in all languages where Google Search is available.

- **September 6**: Added transcript of [September 2023 Google SEO Office Hours](https://developers.google.com/search/help/office-hours/2023/september).

### August 2023 {#august-2023}

- **August 24**: Added CSV to [the list of indexable file types](docs/crawling-indexing/indexable-file-types.md).

- **August 15**: Clarified that we only support standard schema.org enumeration values for [local business opening hours](docs/appearance/structured-data/local-business.md#dayofweek), and these values must be in English per the schema.org specification.

- **August 9**: Added transcript of [August 2023 Google SEO Office Hours](https://developers.google.com/search/help/office-hours/2023/august).

- **August 2**:

  - Removed unneeded mention of `"@id"` in the [site names](docs/appearance/site-names.md) documentation.
  - Clarified in the [local business structured data documentation](docs/appearance/structured-data/local-business.md) that the `review` and `aggregateRating` properties are only recommended for sites that capture reviews about other local businesses. This is not new information; see the [guidelines about self-serving reviews](docs/appearance/structured-data/review-snippet.md#self-serving) and [the update on our blog post from 2019](https://developers.google.com/search/blog/2019/09/making-review-rich-results-more-helpful#updated).

### July 2023 {#july-2023}

- **July 28**: Added new sections to the site name documentation: [what to do if your preferred site name isn't selected](docs/appearance/site-names.md#troubleshooting), guidance around [choosing an alternative name](docs/appearance/site-names.md#choosing-site-name), and information about a [known issue](docs/appearance/site-names.md). Site names are now available on both desktop and mobile devices.
- **July 20**: Based on user feedback, we clarified [what characters Google Search supports in URLs](docs/crawling-indexing/url-structure.md).
- **July 19**: Added a new case study about [how video SEO features helped three global publishers reach their audiences](https://developers.google.com/search/case-studies/cross-regional-video-seo-case-study).
- **July 18**: Removed the `related:` operator from the [search operators documentation](docs/monitor-debug/search-operators.md), as it's no longer supported.
- **July 11**: Added transcript of [July 2023 Google SEO Office Hours](https://developers.google.com/search/help/office-hours/2023/july).

### June 2023 {#june-2023}

- **June 13**: Added examples of how to handle derivatives, integrals, and limits in the `potentialAction.mathExpression-input` field in the [`MathSolver` documentation](docs/appearance/structured-data/math-solvers.md#math-expression-input).
- **June 7**: Added transcript of [June 2023 Google SEO Office Hours](https://developers.google.com/search/help/office-hours/2023/june).

### May 2023 {#may-2023}

- **May 30**: Added `.ai` to the [list of TLDs that Google Search treats as a global TLD (gTLD)](docs/specialty/international/managing-multi-regional-sites.md#generic-domains).

- **May 26**: Added a [recommendation for adult sites with age gate interstitials](docs/specialty/explicit/guidelines.md).

- **May 24**:

  - Updated the [list of countries](docs/appearance/structured-data/event.md#region-availability) where the events search experience is launched to only include those where users can see that experience. The previous list also included regions where users could see events in Knowledge Panels.
  - In November 2020 we accidentally updated the [Google Read Aloud user agent string](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md) in our documentation, replacing the `+https://support.google.com/webmasters/answer/1061943` crawler documentation URL with `+https://developers.google.com/search/docs/advanced/crawling/overview-google-crawlers`. We reverted that change.

- **May 22**: Updated our documentation on [site names](docs/appearance/site-names.md) to mention subdomains.

- **May 17**:

  - Updated the [translated results documentation](docs/appearance/translated-results.md) to include the following languages: Bengali, English, French, German, Marathi, Portuguese, Spanish, Tamil, Telugu.
  - Added a new crawler, [Google-InspectionTool](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md) to the list of Google crawlers.

- **May 10**:

  - Added a new recommendation for [Digital Source Type](docs/appearance/structured-data/image-license-metadata.md#digital-source-type) to the Image Metadata documentation.
  - Added a banner to pages about Core Web Vitals for informing about [Interaction to Next Paint (INP)](https://developers.google.com/search/blog/2023/05/introducing-inp) as a replacement for FID in March 2024.

- **May 4**:

  - Moved the [video `description` property](docs/appearance/structured-data/video.md#description-property) to the recommended table, as [it's no longer required](https://support.google.com/webmasters/answer/6211453#rich_result_reports).
  - Added transcript of [May 2023 Google SEO Office Hours](https://developers.google.com/search/help/office-hours/2023/may).

- **May 2**: Updated our [documentation about canonicalization](docs/crawling-indexing/canonicalization-troubleshooting.md#syndicated-content) with explicit recommendations for syndicated content.

### April 2023 {#april-2023}

- **April 28**: Removed the opt out section from [Education Q&A](docs/appearance/structured-data/education-qa.md) structured data documentation.
- **April 26**: Increased the maximum number of return countries (`applicableCountry`) from 25 to 50 in the [return policy information](docs/appearance/structured-data/product.md) in the Product structured data documentation.
- **April 24**: Reorganized the page about [Google's crawlers](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md) so the user agents are now in logical clusters based on their capabilities and triggers.
- **April 21**: Added more information about the [different crawlers Google uses](../crawling/docs/crawlers-fetchers/verify-google-requests.md), along with the JSON formatted list of IP addresses the different crawlers use.
- **April 20**: Added a new generic crawler, `GoogleOther`, to the [list of Google crawlers](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md).
- **April 19**: Updated the [guidance on creating helpful content](docs/fundamentals/creating-helpful-content.md) to include page experience, revised the [page experience help page](docs/appearance/page-experience.md), partially moving content to a new [Core Web Vitals page](docs/appearance/core-web-vitals.md).
- **April 17**: Added [return policy information](docs/appearance/structured-data/product.md) to the Product structured data documentation.
- **April 12**: Added transcript of [April 2023 Google SEO Office Hours](https://developers.google.com/search/help/office-hours/2023/april).
- **April 3**: Updated the eligibility criteria for the [package tracking documentation](docs/appearance/package-tracking.md) Early Adoption Program to focus on India, Japan, and Brazil.

### March 2023 {#march-2023}

- **March 17**: We further clarified that the [15MB fetch size limit](docs/crawling-indexing/googlebot.md) applies to each fetch of the individual subresources referenced in the HTML as well (in particular, JavaScript and CSS files).

- **March 13**:

  - Updated the User Agent string for [AdsBot Mobile Web Android](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md). If you hardcoded the old value in your code, update the string to avoid potential bugs.
  - Added an overview page for the [Google SEO Office Hours](https://developers.google.com/search/help/office-hours).

- **March 9**: Added transcript of [March 2023 Google SEO Office Hours](https://developers.google.com/search/help/office-hours/2023/march).

- **March 2**: Removed South Korea from the [available regions](docs/appearance/structured-data/job-posting.md#region-availability) for the job search experience on Google.

### February 2023 {#february-2023}

- **February 23**: Removed the hosting location requirement from the [favicon documentation](docs/appearance/favicon-in-search.md); you don't need to host the favicon in the same domain in order to be eligible for a favicon in Google Search results.

- **February 22**: Clarified that Discover uses many of the same signals as Search, in both the [Discover documentation](docs/appearance/google-discover.md) and the [helpful content system page](https://developers.google.com/search/updates/helpful-content-update).

- **February 15**: Added new [best practices for links](docs/crawling-indexing/links-crawlable.md).

- **February 13**:

  - Simplified the wording in the [Policy circumvention section](docs/essentials/spam-policies.md) of our spam policies based on user feedback.
  - Based on user feedback, we revamped our [documentation about sitemaps](docs/crawling-indexing/sitemaps/build-sitemap.md). Notably, we reduced duplication between [the sitemaps protocol](https://sitemaps.org/) and our documentation, added more examples to our documentation about sitemap extensions, and added a new document about how to [combine sitemap extensions](docs/crawling-indexing/sitemaps/combine-sitemap-extensions.md).

- **February 10**: Added the [`GoogleProducer` user agent](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md) to the list of Google crawlers (this is not a new user agent; this is a documentation update only).

- **February 8**: Added new guidance about [thinking in terms of "Who, How, and Why"](docs/fundamentals/creating-helpful-content.md#ask-who-how-why) in relation to how content is produced.

- **February 3**: Clarified why [JSON-LD is recommended for structured data](docs/appearance/structured-data/intro-structured-data.md#supported-formats): it's because it's generally the easiest for website owners to implement and maintain. All 3 supported formats are equally fine for Google, as long as they are valid and implemented properly per the feature's documentation.

- **February 2**: Refreshed our documentation about canonicalization. To better help site owners, the original documentation is split in three distinct sections:

  1. [What is URL canonicalization](docs/crawling-indexing/canonicalization.md).
  2. [How to specify a canonical with `rel="canonical"` and other methods](docs/crawling-indexing/consolidate-duplicate-urls.md).
  3. [Fix canonicalization issues](docs/crawling-indexing/canonicalization-troubleshooting.md).

- **February 1**: Added a new section for [Authors on the Google Search Central Blog](https://developers.google.com/search/blog/authors).

### January 2023 {#january-2023}

- **January 31**: Added transcript of [January 2023 Google SEO Office Hours](https://developers.google.com/search/help/office-hours/2023/january).

- **January 25**: Added a new case study about [how Vimeo improved Video SEO at scale for their customers](https://developers.google.com/search/case-studies/vimeo-case-study) by using the `indexifembedded` rule combined with `noindex` and adding structured data.

- **January 23**:

  - Added guidance about what to include in the [RSS feed for the Follow feature in Google Discover](docs/appearance/google-discover.md): the `<title>` element and your per item `<link>` elements.
  - Updated the [Images best practices](docs/appearance/google-images.md) to clarify that [Google parses `<img>` elements](docs/appearance/google-images.md#semantic-html) (even when they're enclosed in other elements such as `<picture>` elements) when indexing images. Also updated the alt text and filenames in the examples to be more descriptive.

- **January 6**: Clarified that `www` and `m` prefixes for domain names are generally considered as root domain names for [Site Names in Google Search](docs/appearance/site-names.md).

- **January 5**: Added information about the `If-Modified-Since` request header to our [documentation about managing crawl budget](docs/crawling-indexing/troubleshoot-crawling-errors.md#if-modified-since).

- **January 3**: Removed the 110 character limit for the `headline` property in the [Article structured data documentation](docs/appearance/structured-data/article.md#article-types). There's no hard character limit; instead, we recommend that you write concise titles as long titles may be truncated on some devices.

## 2022 updates {#2022-updates}

### December 2022 {#december-2022}

- **December 29**: Added transcript of [December 2022 Google SEO Office Hours](https://developers.google.com/search/help/office-hours/2022/december).

- {#web-light} **December 19**: Removed the [Web Light documentation](#web-light) and retired the [Web Light user agent](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md). We introduced Web Light to enable us to serve faster, lighter pages to people searching on entry-level devices. While this feature has worked as intended and enabled broader access to the richness of the web, increased affordability of more powerful smartphones has diminished the need for such functionality. We remain committed to evolving and refining the Search experience to meet the changing needs of our users.

- **December 14**:

  - Added link spam specific information to the [spam updates](https://developers.google.com/search/updates/spam-updates) documentation.
  - Added a new page on [how to use the Google Search Status Dashboard](https://developers.google.com/search/help/status-dashboard).
  - Updated [Learning Video structured data](#simplification) to state that the `text` field is recommended instead of required for Problem walkthrough videos and clips.

- **December 13**:

  - Added a section for [transcripts from the Google SEO Office Hours](https://developers.google.com/search/help/office-hours/2022/november).
  - Added the new [Visual Elements Gallery of Google Search](docs/appearance/visual-elements-gallery.md).
  - Cleaned up and consolidated our [mobile site and mobile-first indexing](docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing.md) related documentation. Unsurprisingly, there's no additions.

- **December 6**: Updated the [Helpful content system page](https://developers.google.com/search/updates/helpful-content-update) to state that the classifier works globally across all languages.

- **December 2**: Added two new myths to the [crawl budget documentation](../crawling/docs/myths-about-crawling.md). `noindex` isn't a good way to control crawl budget (but can be a method to indirectly free up crawl budget in the long run), and pages that serve `4xx` status codes (except `429`) don't waste crawl budget.

- **December 1**: Retired the [Duplex on the web user agent](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md).

### November 2022 {#november-2022}

- **November 23**: Added descriptions to enumerated properties, such as availability, in [Product structured data](docs/appearance/structured-data/product.md) to support page translation to non-English languages.

- **November 22**:

  - Added a list of currently supported languages for [video key moments](docs/appearance/video.md#key-moments).
  - Clarified the eligibility criteria for rich result appearance in the [General structured data guidelines](docs/appearance/structured-data/sd-policies.md).

- **November 21**:

  - Added a new section on [Policy circumvention](docs/essentials/spam-policies.md) and clarified our phrasing in the [Legal](docs/essentials/spam-policies.md#copyright-removal-requests) and [personal information removals](docs/essentials/spam-policies.md#online-harassment-removals) sections to align with definitions of those systems in the new [Guide to Google Search ranking systems](docs/ranking/ranking-systems-guide.md).
  - Added a new [Guide to Google Search ranking systems](docs/ranking/ranking-systems-guide.md).

- {#mobile-recharge} **November 15**: Removed the [Mobile recharge Early Adoptors Program signup page](#mobile-recharge), as we received enough signups.

- **November 14**: Updated [Review Snippet structured data](docs/appearance/structured-data/review-snippet.md) to recommend using dot separators for decimal ratings. If you're currently using comma separators for decimal ratings in your markup, you'll still be eligible for review snippets. However, we recommend that you update your markup for a more accurate interpretation.

- **November 9**: Clarified that it's fine to use JavaScript to insert [crawlable links](docs/crawling-indexing/links-crawlable.md) into pages.

- **November 8**:

  - Clarified in the [sitemap documentation for localized versions](docs/specialty/international/localized-versions.md#sitemap) that child elements don't count towards the total number of URLs in a sitemap file.
  - Added notes to the [AdsBot](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md) user agents that they ignore the global (`*`) `user-agent` rules in robots.txt. This was documented already in our [robots.txt documentation](../crawling/docs/robots-txt/create-robots-txt.md); we added the notes for consistency.

### October 2022 {#october-2022}

- **October 24**: Clarified that [site names are supported](docs/appearance/site-names.md#technical-guidelines) at the domain level, and not at the subdomain or subdirectory level. [Favicons are supported](docs/appearance/favicon-in-search.md#guidelines) at the domain and subdomain level, and not at the subdirectory level.

- **October 14**: Added the [site name documentation](docs/appearance/site-names.md).

- **October 13**:

  - Added new pages for the following Google ranking updates. The information itself isn't new; the pages contain consolidated information from previous blog posts about each of these updates.

    - [Google Search's core updates and your website](https://developers.google.com/search/updates/core-updates)
    - [Google Search's helpful content update and your website](https://developers.google.com/search/updates/helpful-content-update)
    - [Google Search's product reviews update and your website](https://developers.google.com/search/updates/product-reviews-update)
    - [Google Search's spam updates and your website](https://developers.google.com/search/updates/spam-updates)

  - Refreshed and renamed the Webmaster Guidelines. Notable changes include:

    - [Google Search Essentials](docs/essentials.md): Replaces the Webmaster Guidelines overview page. It includes new sections: technical requirements, spam policies, and key best practices.

    - [Google Search technical requirements](docs/essentials/technical.md): Covers what Google needs from a web page to show it in Google Search.

    - [Spam policies for Google web search](docs/essentials/spam-policies.md): Replaces the Quality Guidelines section of the Webmaster Guidelines. It's been rewritten to cover more relevant examples and use more precise language. Notable updates include:

      - [Link spam](docs/essentials/spam-policies.md#link-spam): Consolidates previous pages on Paid links and Link schemes.
      - [Malware and malicious behaviors](docs/essentials/spam-policies.md): Consolidates information that was previously in the Security section on our site.
      - [Hacked content](docs/essentials/spam-policies.md#hacked-content): Consolidates information that was previously in the Security section on our site.
      - [Thin affliliate pages](docs/essentials/spam-policies.md#thin-affiliate-pages): Consolidates previous pages on Thin content and Affiliate programs.

      New sections include:

      - [Misleading functionality](docs/essentials/spam-policies.md#misleading-functionality)
      - [Copyright-removal requests](docs/essentials/spam-policies.md#copyright-removal-requests)
      - [Online harassment removals](docs/essentials/spam-policies.md#online-harassment-removals)
      - [Scam and fraud](docs/essentials/spam-policies.md#scam-and-fraud)

    - [Creating helpful, reliable, people-first content](docs/fundamentals/creating-helpful-content.md): This document consolidates advice from the [helpful content blog post](https://developers.google.com/search/blog/2022/08/helpful-content-update) and the [core updates post](https://developers.google.com/search/blog/2019/08/core-updates); none of the content is new.

- **October 12**: Added support for image credits to the [Image Metadata structured data](docs/appearance/structured-data/image-license-metadata.md) documentation. Previously, you could only provide image credit information with IPTC photo metadata.

- **October 7**: Added examples of product review pages to [Write high quality product reviews](docs/specialty/ecommerce/write-high-quality-reviews.md).

### September 2022 {#september-2022}

- **September 20**: Added the [Google Site Verifier](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md) user agent.

- **September 13**:

  - Major update to [Product structured data](docs/appearance/structured-data/product.md) documentation to document requirements for eligibility to Merchant Listings experiences based on structured data. See the blog [New Search Console Merchant Listings report: expanding eligibility with Product structured data](https://developers.google.com/search/blog/2022/09/merchant-listings) for details.
  - Re-added the `itemReviewed.datePublished` property. This was removed accidentally as part of the previous update to the [Fact Check structured data documentation](docs/appearance/structured-data/factcheck.md#structured-data-type-definitions).

- **September 9**: Removed the `datePublished` property from the [Fact Check structured data documentation](docs/appearance/structured-data/factcheck.md#structured-data-type-definitions). Currently, the `ClaimReview` publish date isn't used in the Fact Check rich result.

- **September 2**: Migrated the documentation about the [file types Google can index](docs/crawling-indexing/indexable-file-types.md) from the Search Console Help Center (the content hasn't changed).

- **September 1**: Added more examples to show [how meta descriptions could be improved](docs/appearance/snippet.md#use-quality-descriptions).

### August 2022 {#august-2022}

- **August 31**: Added a note on the use of JavaScript to add, change, or remove `meta` tags on a page to [the list of meta and inline tags Google Search understands](docs/crawling-indexing/special-tags.md).

- **August 29**:

  - Added the [full list of supported academic values for `educationalLevel`](#simplification) in the Learning video structured data documentation.
  - Clarified how to specify multiple types in [Local Business structured data](docs/appearance/structured-data/local-business.md#local-business-properties). If you have multiple types, specify them in an array (`additionalType` isn't supported).

- **August 24**:

  - Added [content guidelines](docs/appearance/structured-data/education-qa.md#content-guidelines) to the Education Q&A structured data documentation.
  - Removed references to the [deprecated International Targeting report](https://support.google.com/webmasters/answer/12474899) in Search Console. The recommendations described in our documentation about [managing multiregional sites](docs/specialty/international/managing-multi-regional-sites.md) and [localized versions of your pages](docs/specialty/international/localized-versions.md) remain relevant.

- **August 22**: Updated the [Article structured data documentation](docs/appearance/structured-data/article.md) to reflect that `Article` markup is open to all types of pages (as [announced in 2020 with the page experience update](https://developers.google.com/search/blog/2020/05/evaluating-page-experience#page-experience-and-the-mobile-top-stories-feature)).

- **August 11**: Removed our documentation about rich-media files, such as Silverlight and Flash. Turns out it's not 2005 anymore.

- **August 10**:

  - Added the `gtin12` property to the [Product structured data](docs/appearance/structured-data/product.md) documentation. This has been supported; it's a documentation change only. Clarified that you can use the generic `gtin` property for all GTINs, but we recommend that you use the most specific one if possible.
  - Updated the [dynamic rendering](docs/crawling-indexing/javascript/dynamic-rendering.md) documentation to explain that this isn't a recommended solution, and is a workaround if you have no other choice. Instead we recommend server-side rendering, static rendering, or client-side rendering with hydration.

- **August 9**: Added best practices for feeds to the [Follow feature documentation](docs/appearance/google-discover.md). We recommend that you:

  - Use a descriptive title for your RSS feed, just like you would for a web page.
  - For multiple feeds, we recommend that you use a single feed. Both methods are still supported, but we clarified that a single feed is easier for you to maintain and for users to subscribe to your feed.

- **August 8**: Clarified that we don't support the URL form for GTINs in [Product structured data](docs/appearance/structured-data/product.md). Make sure to use the numerical GTIN form.

- **August 5**: Added documentation about the [pros and cons](docs/appearance/structured-data/product.md) enhancement for editorial product review pages.

### July 2022 {#july-2022}

- **July 19**: Standardized how we refer to [headings and title text](docs/appearance/title-link.md) on the page. Previously we used the word headline, but that can be confusing in other languages.
- **July 13**: Updated the User Agent string for [AdsBot Mobile Web](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md). If you hardcoded the old value in your code, update the string to avoid potential bugs.
- **July 7**: Added a new page for [Google Search ranking updates](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history). This is not new information; it's a compiled list of things we've previously confirmed on [our blog](https://developers.google.com/search/blog) or on [Twitter](https://twitter.com/googlesearchc).
- **July 6**: Reorganized the navigational structure to be based on topic instead of level. Removed duplicate guides that were aimed at basic or beginner level, as these documents were duplicating guidance already explained in the [SEO Starter Guide](docs/fundamentals/seo-starter-guide.md).
- **July 4**: Clarified that you must add three courses to be eligible for the [`Course` rich result](docs/appearance/structured-data/course.md). This is not a new requirement; it was previously only documented in the [Carousel documentation](docs/appearance/structured-data/carousel.md).

### June 2022 {#june-2022}

- **June 30**: Added information about using JavaScript to [inject canonical link tags](docs/crawling-indexing/javascript/javascript-seo-basics.md#properly-inject-canonical-links).

- **June 23**: Added information about how many bytes of textual content, such as HTML, [Googlebot](docs/crawling-indexing/googlebot.md) will crawl. For [FAQs on the matter, check out our blog post](https://developers.google.com/search/blog/2022/06/googlebot-15mb).

- **June 22**: Updated the [Job Posting](docs/appearance/structured-data/job-posting.md) documentation to specify that when you use the `jobLocation` property, you must also include the `addressCountry` property.

- **June 17**: Clarified that [product rich results](docs/appearance/structured-data/product.md) support pages that focus on a single product, and that includes product variants where each product variant has a distinct URL.

- **June 10**: Documented new `Vary: Cookie` support for [signed exchanges](#updating-amp-documentation).

- **June 3**: Added a best practice for [script or language mismatches in titles](docs/appearance/title-link.md). For `<title>` elements, use the same script and language as the page's primary content.

- **June 1**:

  - Added new [author markup best practices](docs/appearance/structured-data/article.md#author-bp) to the Article structured data documentation.
  - Added new documentation about [Learning Video structured data](#simplification).

### May 2022 {#may-2022}

- {#job-training} **May 31**: Removed the [Job training structured data documentation](#job-training). We initially tested this markup with a group of site owners, and ultimately found that it wasn't useful for the ecosystem at scale. This change doesn't affect any other features that may use Job training markup. You can leave the markup on your site so that search engines can better understand your web page.
- **May 22**: Added [transparency guidelines for video thumbnails](docs/appearance/video.md). Ensure that at least 80% of your thumbnail pixels have little or no transparency to enable video indexing.

- **May 10**:

  - Added new [Education Q&A](docs/appearance/structured-data/education-qa.md) documentation.
  - Added new documentation about [using valid page metadata](docs/crawling-indexing/valid-page-metadata.md).
  - Added new [troubleshooting tip about headlines](docs/appearance/title-link.md) in the title link documentation.

- **May 6**: Removed the deprecated tags and attributes from the [Image](docs/crawling-indexing/sitemaps/image-sitemaps.md#deprecated-tags-and-attributes) and [Video](docs/crawling-indexing/sitemaps/video-sitemaps.md#deprecated-tags-and-attributes) sitemaps documentation. For more information, refer to our [announcement about the deprecation](https://developers.google.com/search/blog/2022/05/spring-cleaning-sitemap-extensions).

### April 2022 {#april-2022}

- **April 14**: Consolidated our [How Search Works documentation for site owners](docs/fundamentals/how-search-works.md) by merging the basic, beginner, and advanced versions into one central document. While we cleaned up the language slightly, we haven't added anything new to the How Search Works documentation.

### March 2022 {#march-2022}

- **March 23**: Added two more best practices when [writing high quality product reviews](docs/specialty/ecommerce/write-high-quality-reviews.md) for reviews comparing multiple products.
- **March 17**: Added a section to the SafeSearch documentation about [allowing Google to fetch your video content files](docs/specialty/explicit/guidelines.md).

### February 2022 {#february-2022}

- **February 25**: Removed a reference to the Crawl Stats report in the [signed exchange documentation](#updating-amp-documentation). This is no longer relevant as of the update from November 4.
- **February 11**: Added link to [SXG Validator Chrome extension](https://chrome.google.com/webstore/detail/sxg-validator/hiijcdgcphjeljafieaejfhodfbpmgoe) in the [signed exchange documentation](#updating-amp-documentation).

### January 2022 {#january-2022}

- **January 28**: Merged our SafeSearch documentation into [one new document](docs/specialty/explicit/guidelines.md). We expanded on how SafeSearch works and added a troubleshooting section. The guidance remains the same: [add the `rating` `meta` tag to explicit pages](docs/specialty/explicit/guidelines.md#add-metadata) and [group explicit content in a separate location on your site](docs/specialty/explicit/guidelines.md).
- **January 21**: Added a new robots `meta` tag, [`indexifembedded`](docs/crawling-indexing/robots-meta-tag.md#indexifembedded), to the robots `meta` tag documentation. [Learn more about the new tag in our blog post](https://developers.google.com/search/blog/2022/01/robots-meta-tag-indexifembedded).
- **January 20**: Added a note describing how to specify [`Car`](https://schema.org/Car) markup and still have [Product review snippet](docs/appearance/structured-data/product.md) feature eligibility.
- **January 18**: Removed guidance about specifying a range for the `cookTime`, `prepTime`, and `totalTime` properties in the [Recipe documentation](docs/appearance/structured-data/recipe.md). Currently, the only supported method is an exact time; time ranges aren't supported. If you're currently specifying a time range and you'd like Google to better understand your time values, we recommend updating that value in your structured data to a single value (for example, `"cookTime": "PT30M"`).

## 2021 updates {#2021-updates}

### December 2021 {#december-2021}

- **December 16**: Converted our old [blog post](https://developers.google.com/search/blog/2016/08/helping-users-easily-access-content-on) about intrusive interstitials into [guidelines](docs/appearance/avoid-intrusive-interstitials.md). There are no substantial changes compared to what we have in the blog post.
- **December 1**: Added [Write high quality product reviews](docs/specialty/ecommerce/write-high-quality-reviews.md) to bring together advice from several blog posts.

### November 2021 {#november-2021}

- **November 18**: Explained how to [opt out of Google Read Aloud](../crawling/docs/crawlers-fetchers/read-aloud-user-agent.md#prevent) and clarified the [crawling behavior of the user agent](../crawling/docs/crawlers-fetchers/read-aloud-user-agent.md#crawling).

- **November 17**:

  - Added an [interactive checklist](https://developers.google.com/search) that suggests readings based on the profile users select.
  - Added documentation about [translated results](docs/appearance/translated-results.md) and how to [enable your ad network to work with translation-related Google Search features](docs/appearance/ad-network-and-translation.md).

- **November 16**: Added a guideline about [logos and white backgrounds](docs/appearance/structured-data/organization.md).

- **November 10**:

  - Updated [Logo](docs/appearance/structured-data/organization.md) documentation to support new flexibility in using the [`ImageObject`](https://schema.org/ImageObject) type to specify an organization logo.
  - [Published the list of Googlebot IP addresses](../crawling/docs/crawlers-fetchers/verify-google-requests.md).

- **November 4**: Removed the recommendation to verify that SXGs are well-formed from the [signed exchange documentation](#updating-amp-documentation). Added a note that Google will automatically retry without an SXG `Accept` header in these cases.

- **November 4**: Updated the [page experience documentation](docs/appearance/page-experience.md) to include the [upcoming desktop rollout](https://developers.google.com/search/blog/2021/11/bringing-page-experience-to-desktop).

- **November 2**: Added a recommendation about creating a dedicated page for each video to the [Video best practices](docs/appearance/video.md#help-google-find).

### October 2021 {#october-2021}

- **October 28**: Removed the following structured data fields from documentation, since they are unused by Google Search and Rich Result Test doesn't flag warnings for them:

  - `HowTo`: `description`.
  - `QAPage`: `mainEntity.suggestedAnswer.author`, `mainEntity.dateCreated`, `mainEntity.suggestedAnswer.dateCreated`, `mainEntity.acceptedAnswer.author`, `mainEntity.acceptedAnswer.dateCreated`, and `mainEntity.author` .
  - `SpecialAnnouncement`: `provider`, `audience`, `serviceType`, `address`, and `category`.

- **October 15**: Added a requirement that the `author.name` field in [Review snippets](docs/appearance/structured-data/review-snippet.md) must be less than 100 characters to be eligible for use in Search features.

- **October 13**: Clarified that `VideoGame` is not a valid node type for [Software Apps](docs/appearance/structured-data/software-app.md#extended-properties-for-app-subtypes). To make sure that your Software App is still eligible for a rich result appearance, co-type the `VideoGame` type with another supported type.

- **October 8**: Updated our documentation about titles and snippets in Google Search results. There are now two separate documents that explain each of these search result features:

  - **[Control your title links in search results](docs/appearance/title-link.md)**: Created a new page to describe how to control title links in search results. Introduced a new term, title link, for the title of a search result on Google Search and other properties to help clarify when we mean the title link in search results versus a `<title>` element on a web page. Added examples of [how Google may adjust title links](docs/appearance/title-link.md). There aren't any changes to the [best practices for writing descriptive `<title>` elements](docs/appearance/title-link.md#page-titles).
  - **[Control your snippets in search results](docs/appearance/snippet.md)**: Created a new page to describe how to control snippets in search results. The updates were minimal structural updates; there aren't any changes to the [guidelines](docs/appearance/snippet.md#meta-descriptions) themselves.

### September 2021 {#september-2021}

- **September 27**: Added new documentation on [Best practices for ecommerce sites in Google Search](docs/specialty/ecommerce.md).
- **September 1**: Added documentation about the [beta Follow feature and your website](docs/appearance/google-discover.md).

### August 2021 {#august-2021}

- **August 11**: Added a new case study about how [large images in Discover improve CTR and increase visits to publisher sites](https://developers.google.com/search/case-studies/large-images-case-study).
- **August 9**: The [Schema Markup Validator](https://validator.schema.org/) has stabilized, and Google now redirects the Structured Data Testing Tool to a [landing page](docs/appearance/structured-data.md) to help you select the right tool.
- **August 6**: Added a new recommended `author.url` property to the [`Article` structured data documentation](docs/appearance/structured-data/article.md). The `url` property helps Google disambiguate the correct author of the article.

### July 2021 {#july-2021}

- **July 30**: Added technical, content, and quality guidelines to the [Math solver guidelines](docs/appearance/structured-data/math-solvers.md#guidelines) and removed solution page markup instructions to make it easier for site owners to get their math solver site on Search. It is fine to remove any existing solution page markup.

- **July 29**: Added a new case study about how [MX Player boosted organic traffic 3x by maximizing video discoverability on Google](https://developers.google.com/search/case-studies/mx-case-study).

- **July 28**:

  - Removed [guidance](docs/appearance/structured-data/factcheck.md#technical-guidelines) about hosting multiple factchecks per page. To be eligible for the single fact check rich result, a page must only have one `ClaimReview` element.
  - Added details about [signed exchange](#updating-amp-documentation) cache lifetime.

- **July 26**: Added a requirement that `priceRange` fields in [Local business](docs/appearance/structured-data/local-business.md) must be less than 100 characters to be eligible for use in Search features.

- **July 22**:

  - Added example use cases for the [FAQ guideline](#removing-faq-rich-result) about hidden content on the page. The user must be able to access the answer on the page, and clicking an expandable section to view the answer is a valid use case.
  - Removed the `@id` property from the [Local business documentation](docs/appearance/structured-data/local-business.md). The `url` property alone is a sufficient identifier to understand the local business.

- **July 21**: Added a set of new documentation about the [search operators](docs/monitor-debug/search-operators.md) available in Google Search.

- **July 13**: Added a new [editorial guideline](docs/appearance/structured-data/job-posting.md#editorial) to the `JobPosting` documentation. Added a new optional property for [`directApply`](docs/appearance/structured-data/job-posting.md#direct-apply).

### June 2021 {#june-2021}

- **June 29**: Significantly expanded our [redirects guide](docs/crawling-indexing/301-redirects.md) with the different kinds of redirects and their effects on Google Search.

- **June 25**: Added a page that details [how different HTTP status codes, and network and DNS errors affect crawling and indexing](../crawling/docs/troubleshooting/http-status-codes.md).

- **June 18**: Based on feedback we've received from Search Central Product Experts and through the feedback tool, we've made several updates to our documentation:

  - Simplified the [introduction page](docs/crawling-indexing/robots/intro.md) to make it clearer what is robots.txt and what is its intended use.
  - Expanded the instructions about [creating](../crawling/docs/robots-txt/create-robots-txt.md) and [updating](../crawling/docs/robots-txt/submit-updated-robots-txt.md) robots.txt files.
  - Removed redundant sections from our documentation about [how Google handles robots.txt](../crawling/docs/robots-txt/robots-txt-spec.md).
  - Simplified sentences across all robots.txt documentation in English. This helps with localization.
  - Removed redundant documentation about how to build, test, and release structured data. Each feature has guidance about this, embedded directly into each guide (for example, the [Video structured data guide](docs/appearance/structured-data/video.md#add-structured-data)).
  - Improved the troubleshooting sections across all structured data feature guides (for example, the [Product structured data guide](docs/appearance/structured-data/product.md)).
  - Added more beginner-friendly information about how to [get started with structured data](docs/appearance/structured-data/intro-structured-data.md#get-started).

- **June 15**: Updated the timeline in the [page experience documentation](docs/appearance/page-experience.md). The page experience update is now slowly rolling out to all users. It will be complete by the end of August 2021.

- **June 11**:

  - Clarified the [Sitelinks search box](#bye-sitelinkbox) documentation to explain the more standard and explicit form for specifying the search box `urlTemplate`. Google will still accept the shorthand form as noted.
  - Added a new optional property to the [Dataset documentation](docs/appearance/structured-data/dataset.md): `funder`.

- {#critic-review} **June 10**: Deprecated the [critic review documentation](#critic-review). We initially tested critic review markup with a group of site owners, and ultimately found that it wasn't useful for the ecosystem at scale. This deprecation doesn't affect any other features on Google Search that use review markup. You can leave the markup on your site so that search engines can better understand your web page.

- **June 8**: Added [`BackOrder`](https://schema.org/BackOrder) as an allowed value for the `availability` property in [Product structured data](docs/appearance/structured-data/product.md).

- **June 4**: Added [`gtin`](https://schema.org/gtin) as an allowed identifier and clarified how to correctly use [`isbn`](https://schema.org/isbn) for [Product structured data](docs/appearance/structured-data/product.md).

- **June 3**: Added support for the [`inLanguage`](https://schema.org/inLanguage) property to the [Math solvers documentation](docs/appearance/structured-data/math-solvers.md#math-solver).

- **June 1**:

  - Modified the [Math Solver developer documentation](docs/appearance/structured-data/math-solvers.md#problem-type-definitions) to add six new [problem types.](docs/appearance/structured-data/math-solvers.md#problem-type-definitions)
  - Updated the `DuplexWeb` user agent (in [Overview of Google crawlers](../crawling/docs/crawlers-fetchers/overview-google-crawlers.md)) to use a more recent system and Chrome version.

### May 2021 {#may-2021}

- **May 18**:

  - Added [documentation](docs/appearance/structured-data/video.md#key-moments) for [`SeekToAction` structured data](docs/appearance/structured-data/video.md#seek), which is an alternative way to participate in the key moments feature. [`Clip`](docs/appearance/structured-data/video.md#clip) structured data is now out of beta, and available to be used by any site.
  - Modified the [`JobPosting` region availability list](docs/appearance/structured-data/job-posting.md#region-availability) to include Austria and Denmark.

- **May 6**: Modified the [publisher logo requirements of AMP `Article`](docs/appearance/structured-data/article.md#article-types) structured data to more accurately reflect that we understand both raw URLs as well as `ImageObject` markup.

### April 2021 {#april-2021}

- **April 19**: Added new documentation for how to [Get started with signed exchanges on Google Search](#updating-amp-documentation). Learn more about the [signed exchange (SXG) announcement in our blog post](https://developers.google.com/search/blog/2021/04/more-details-page-experience#sxg).

- **April 8**: Added a new quality guideline to the [Discover documentation](docs/appearance/google-discover.md). Discover focuses on interest-based feeds (for example, articles and videos), and filters out content that might confuse readers (for example, Discover might not recommend job applications, petitions, forms, code repositories, or satirical content that's removed from its original context).

- **April 7**: Updated the [`Video` structured data documentation](docs/appearance/structured-data/video.md#thumbnail-url) to state that the `thumbnailUrl` property must use one of the [supported Google Images file formats](docs/appearance/google-images.md#supported-image-formats). Previously, the documentation didn't include WebP and SVG.

- **April 1**: Clarified the [key moments feature](docs/appearance/video.md#key-moments). Google Search tries to automatically detect the segments in your video and show key moments to users, without any effort on your part. Alternatively, there are two ways that you can manually tell Google which timestamp and label to use: [`Clip` structured data](docs/appearance/structured-data/video.md#clip) and [updating the description of a YouTube video](docs/appearance/structured-data/video.md#best-practices-youtube).

  > [!NOTE]
  > Currently, Google is working with a wide range of providers to ensure that the use of `Clip` structured data works well at scale (our interest form is closed, as we have reached capacity). You're welcome to [read the documentation](docs/appearance/structured-data/video.md#clip) and implement `Clip` structured data in advance. Keep in mind that Google doesn't guarantee that your structured data will show up in search results, even if your page is marked up correctly according to the Rich Results Test.

### March 2021 {#march-2021}

- **March 29**: Removed the interest form for the [Key moments feature](docs/appearance/structured-data/video.md#clips-example). The feature remains in development with a select group of providers, but the program is no longer accepting submissions.

- **March 25**: Added new structured data documentation for [practice problems](#removing-practice-problems) and [math solvers](docs/appearance/structured-data/math-solvers.md).

- **March 24**:

  - Based on user feedback, we added examples for the property `experienceRequirements.monthsOfExperience` in the [`JobPosting` structured data documentation](docs/appearance/structured-data/job-posting.md#education-and-experience-properties-beta).
  - Added a new optional property to the [Dataset documentation](docs/appearance/structured-data/dataset.md): `isAccessibleForFree`.

- **March 17**: Updated the [video best practices](docs/appearance/video.md) to more clearly emphasize the important guidelines. Removed duplicate content and updated the screenshots.

- **March 16**: Based on user feedback, we added more examples for the [`max-snippet` robots `meta` rule](docs/crawling-indexing/robots-meta-tag.md#all), and also specified for each tag what Google's default behavior is when the tags are omitted.

- **March 11**: Added new beta properties to the [`JobPosting` structured data documentation](docs/appearance/structured-data/job-posting.md#education-and-experience-properties-beta). You may not see any appearance or effect in Google Search right away, as we are still developing how we are using this information.

  - `educationRequirements.credentialCategory`
  - `experienceRequirements`
  - `experienceRequirements.monthsOfExperience`
  - `experienceInPlaceOfEducation`

- **March 8**: Added the `JP_E-CODE` value as an accepted value for the [`PropertyValue`](docs/appearance/structured-data/book.md#propertyvalue-identifier) property in the [`Book` documentation.](docs/appearance/structured-data/book.md)

- **March 1**: Removed instructions for submitting sitemaps on Google Sites from the [sitemap guide](docs/crawling-indexing/sitemaps/build-sitemap.md). Google Sites doesn't create a sitemap for sites anymore.

### February 2021 {#february-2021}

- **February 8**: Removed the page about joining the 3D and AR Early Adopters Program. The [feature](https://support.google.com/websearch/answer/9817187) remains in development with a select group of providers, but the program is no longer accepting submissions.
- **February 2**: Removed the documentation for cross-language search results. This page was specific to an experimental approach with a small group of providers, and we're removing the page because it's obsolete.

### January 2021 {#January-2021}

- **January 28**: Updated the [`Event` structured data documentation](docs/appearance/structured-data/event.md) to state that the [`offers.priceCurrency`](docs/appearance/structured-data/event.md#offers-priceCurrency) property requires an ISO 4217 currency code.
- **January 22**: Added documentation for the [price drop enhancement](docs/appearance/structured-data/product.md#price-drop) for product rich results.
- **January 20**: Updated the [Job Training documentation](#job-training) to clarify that the appearance isn't available on Google Search right now.
- **January 5**: Updated the [list of recommended hreflang checker tools](docs/specialty/international/localized-versions.md#debugging-hreflang-errors) and removed those that don't work anymore.

## 2020 updates {#2020-updates}

### December 2020 {#december-2020}

- **December 4**: Migrated the following guides from the Search Console Help Center (the content hasn't changed):

  - [Large site owner's guide to managing your crawl budget](../crawling/docs/crawl-budget.md)
  - [Web hosting services](docs/monitor-debug/prevent-abuse.md)
  - [Keep redacted information out of Google Search](docs/crawling-indexing/keep-redacted-information-out.md)
  - [Best practices for bloggers](docs/fundamentals/seo-starter-guide.md)
  - [`Soft 404` errors](docs/crawling-indexing/troubleshoot-crawling-errors.md#soft-404-errors)

### November 2020 {#november-2020}

- **November 19**: Migrated the Google Webmaster blogs to the new [Google Search Central Blog](https://developers.google.com/search/blog).

- **November 16**: Added a new guide about [how to join the Google Search Central office hours](https://developers.google.com/search/events/join-office-hours).

- **November 12**:

  - Added a new [guideline](docs/appearance/structured-data/qapage.md#guidelines) for STEM-education related Q&A pages.
  - Added information about Googlebot's ability to crawl through HTTP/2 to the [Googlebot help page](docs/crawling-indexing/googlebot.md).

- **November 11**: Published a redesign of the entire site. Reorganized the navigation to account for a migration of over 100 new pages from the [Search Console Help Center](https://support.google.com/webmasters). The notable additions include:

  - [Home page](https://developers.google.com/search): Expanded the focus to include our entire audience, not just web developers.

  - [Events landing page](https://developers.google.com/search/events): Get an overview of upcoming events, including events that we host and attend as speakers.

  - [What's new on Google Search Central](https://developers.google.com/search/news): Check out the latest updates on Google Search, including changes to our blog, documentation, new Search events, YouTube videos, and podcast episodes.

  - [Blog landing page](https://developers.google.com/search/blog): Added a new home page for our blog, previously known as the Google Webmaster Central blog. We plan to move archived posts soon.

  - [Help landing page](https://developers.google.com/search/help): Updated to include all of our help resources. Refreshed and simplified the Webmaster FAQ into 4 pages:

    - [Crawling and indexing FAQ](https://developers.google.com/search/help/crawling-index-faq)
    - [Site position FAQ](https://developers.google.com/search/help/site-position-in-search-faq)
    - [Site appearance FAQ](https://developers.google.com/search/help/site-appearance-faq)
    - [Removing content from Google FAQ](https://developers.google.com/search/help/removing-information-from-search)

  - [Documentation landing page](docs.md): Get an overview of the different learning paths in our documentation, including new Quickstart guides, beginner SEO guides, and advanced SEO guides.

  - [Quickstart guides](docs/fundamentals/seo-starter-guide.md): A new set of guides for those that don't have much time to manage their site.

  - [Beginner SEO guides](docs/fundamentals/seo-starter-guide.md): A new set of guides for beginners who want to learn about SEO. New pages include: [Beginners guide to Search Console](docs/monitor-debug/search-console-start.md).

  - [Advanced SEO guides](docs/fundamentals/get-started.md): A new set of guides for advanced SEO topics. Most of the pages previously existed in the [Search Console Help Center](https://support.google.com/webmasters). New pages include:

    - [Advanced guide to Search Console](docs/monitor-debug/search-console-start.md)
    - [Overview of Search Appearance topics](docs/appearance.md)
    - [Block access to your content](docs/crawling-indexing.md)
    - [Overview of international and multilingual site topics](docs/specialty/international.md)
    - [What is a site move](docs/crawling-indexing/site-move-with-url-changes.md)
    - [Move a site without URL changes](docs/crawling-indexing/site-move-no-url-changes.md)
    - [Move a site with URL changes](docs/crawling-indexing/site-move-with-url-changes.md)

  > [!NOTE]
  > To learn more about why we made these changes, read our [Goodbye Webmasters, Hello Google Search Central blog post](https://developers.google.com/search/blog/2020/11/goodbye-google-webmasters).

- **November 10**: Updated the timeline information for the [upcoming page experience ranking change](docs/appearance/page-experience.md). The changes are planned to go live in May 2021.

### October 2020 {#october-2020}

- **October 30**:

  - Updated the [`librarySystem`](docs/appearance/structured-data/book.md#librarysystem) `additionalProperty.value` property in the [`Book` documentation,](docs/appearance/structured-data/book.md) replacing the `national` value with the `government` value.
  - Updated the timeline for data-vocabulary.org support on [intro to structured data](docs/appearance/structured-data/intro-structured-data.md) and [breadcrumb page](docs/appearance/structured-data/breadcrumb.md). As of January 29, 2021, data-vocabulary.org markup will no longer be eligible for Google rich result features. To be eligible after January 29, 2021, you need to replace data-vocabulary.org markup with schema.org markup. Learn more about [sunsetting support for data-vocabulary](https://developers.google.com/search/blog/2020/01/data-vocabulary).

- **October 29**: Added image ratio specifications to the [`hiringOrganization.logo` property](docs/appearance/structured-data/job-posting.md#hiring) and the [Logo is incorrect troubleshooting section](docs/appearance/structured-data/job-posting.md#logo-is-incorrect).

- **October 22**: Changed the API requirement for [package tracking documentation](docs/appearance/package-tracking.md) to state that we only accept POST requests.

- **October 6**: Added new [examples of Web Stories](docs/appearance/enable-web-stories.md), [best practices for creating Web Stories](docs/appearance/web-stories-creation-best-practices.md), and [Web Story content policy](docs/appearance/web-stories-content-policy.md).

### September 2020 {#september-2020}

- **September 22**: Added support for `shippingDetails` to the [`Product` structured data documentation](docs/appearance/structured-data/product.md).

- **September 21**: Added new episodes about [Indexing (JavaScript) comments](https://search-off-the-record.libsyn.com/indexing-javascript-comments-and-much-more-0) and [Google's Honest Results Policy](https://search-off-the-record.libsyn.com/honestly-about-googles-honest-results-policy-and-more-0) to the [Search Off the Record podcast page](https://developers.google.com/search/podcasts/search-off-the-record).

- **September 18**: Updated the [fact check guidelines](docs/appearance/structured-data/factcheck.md#guidelines) to include all relevant eligibility guidelines in one place (some guidelines were previously mentioned only in the [Publisher Center article about fact-checked content](https://support.google.com/news/publisher-center/answer/9606542)). Added the following new guidelines:

  - You must have a corrections policy or have a mechanism for users to report errors.
  - Websites for political entities (such as campaigns, parties, or elected officials) aren't eligible for this feature.
  - You must clearly attribute the specific claim that you're assessing to a distinct origin (separate from your website), whether it's another website, public statement, social media, or other traceable source.

- **September 15**:

  - Added support for `regionsAllowed` in the [Video documentation](docs/appearance/structured-data/video.md). Added Microdata examples.
  - Updated the [`EmployerAggregateRating`](docs/appearance/structured-data/employer-rating.md) and [Review snippet documentation](docs/appearance/structured-data/employer-rating.md) to clarify that `bestRating` and `worstRating` are recommended if you want to specify a different scale than the default 5-point system.

### August 2020 {#august-2020}

- **August 31**: Updated the [Image License documentation](docs/appearance/structured-data/image-license-metadata.md) to state that the Licensable badge is now out of beta.

- **August 27**: Clarified merging of user-agent groups in the file [robots.txt](https://developers.google.com/search/reference/robots_txt) documentation.

- **August 26**: Added new documentation about the [Home activities](#home-activities) rich result.

- **August 21**: Added section to the [Fix Search-related JavaScript problems](docs/crawling-indexing/javascript/fix-search-javascript.md) guide to explain how to deal with non-HTTP network connections.

- **August 10**: Clarified that there are different [`Article` requirements](docs/appearance/structured-data/article.md) for AMP and non-AMP pages. Added an example of a non-AMP page with `Article` structured data.

- **August 5**: Clarified in all relevant documentation that images referenced in structured data must be in one of the image file formats that are [supported by Google Images](docs/appearance/google-images.md#supported-image-formats).

- **August 3**:

  - Added a new episode about [Indexing (JavaScript) comments](https://search-off-the-record.libsyn.com/indexing-javascript-comments-and-much-more-0) to the [Search Off the Record podcast page](https://developers.google.com/search/podcasts/search-off-the-record).
  - Added the optional `jobBenefits` and `industry` properties to the [Estimated salary documentation](#simplification), to match the existing requirements in the Rich Results Test.

### July 2020 {#july-2020}

- **July 24**: Added new episodes to the [Search Off the Record podcast page](https://developers.google.com/search/podcasts/search-off-the-record).

- **July 23**: Clarified that Google Search is still working on way to display [multiple fact checks](docs/appearance/structured-data/factcheck.md) for a single page, and that you may not see a rich result that features multiple fact checks in Google Search right away.

- **July 21**: Added a new optional property to the [Dataset documentation](docs/appearance/structured-data/dataset.md), `measurementTechnique`, and clarified that the `name` property should be unique for distinct datasets.

- **July 20**: Added the `reviewCount` property to the [`EmployerAggregateRating` documentation](docs/appearance/structured-data/employer-rating.md), to match the existing requirements in the Rich Results Test. Either `reviewCount` or `ratingCount` is required.

- **July 16**:

  - Updated the [`Book` documentation](docs/appearance/structured-data/book.md) to explain how select book providers can provide a feed of data to Google with the structured data schema.
  - Clarified that [product rich results](docs/appearance/structured-data/product.md) only support pages that are about a single product, not category pages or lists.
  - Based on [Lighthouse recommendations](https://developer.chrome.com/docs/lighthouse/seo/font-size), specified what small font size means on the [Common mistakes](docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing.md) page of the Mobile SEO guidelines.

- **July 8**: Clarified that Google Search understands when you specify [multiple items](docs/appearance/structured-data/sd-policies.md#multiple-items) on a page with structured data, whether you nest the items or specify each item individually.

- **July 1**: Clarified in the AMP logo guidelines in the [`Article` documentation](docs/appearance/structured-data/article.md) that the logo can be in any format supported by Google Images.

### June 2020 {#june-2020}

- **June 30**: Added more examples to the [Carousel documentation](docs/appearance/structured-data/carousel.md), and clarified the supported types and how to add them.
- **June 23**: Added a note to differentiate between guidelines applicable to [`Article` AMP logo](docs/appearance/structured-data/article.md) guidelines and generic [`Logo`](docs/appearance/structured-data/organization.md) guidelines.
- **June 19**: Added a `contentUrl` requirement to the [Image License documentation](docs/appearance/structured-data/image-license-metadata.md) to make it clear that the feature needs a specific image URL to apply the license to.
- **June 16**: Added browser-native lazy-loading to the [lazy-loading guide](docs/crawling-indexing/javascript/lazy-loading.md).
- **June 15**: Added [monitoring rich results video](https://www.youtube.com/watch?v=Vmfvf8nG09k) and more detailed information on using Search Console to monitor rich results to structured data reference pages (for example [Product](docs/appearance/structured-data/product.md), [`Recipe`](docs/appearance/structured-data/recipe.md#monitor), [FAQ](#removing-faq-rich-result)).
- **June 12**: Added `.webp`, too, to the list of supported image file formats for [`Logo` structured data](docs/appearance/structured-data/organization.md).
- **June 10**: Added `.svg` to the list of supported image file formats for [`Logo` structured data](docs/appearance/structured-data/organization.md).
- **June 8**: Clarified that the recognized values for an `applicationCategory` on a [Software App](docs/appearance/structured-data/software-app.md) are of type `Text`.
- **June 4**: Clarified in the [Sitelinks search box](#bye-sitelinkbox) documentation that the search query parameter key can be any string permitted by [RFC 3986](https://tools.ietf.org/html/rfc3986#section-3.4); it doesn't have to be `q`.

### May 2020 {#may-2020}

- **May 28**: Added new documentation that explains [page experience in Google Search results](docs/appearance/page-experience.md).

- **May 27**: Updated the [Job training developer documentation](#job-training) to require the `occupationalCategory` property, recommend the `description` property, and remove the requirement of the `url` property. Also updated the `educationalProgramMode` and `financialAidEligible` fields to have more precise value specifications.

- **May 19**: Added new guidance on how to [enable Web Stories on Google](docs/appearance/enable-web-stories.md).

- **May 15**: Added a note to the [`Product` structured data documentation](docs/appearance/structured-data/product.md) about how to be eligible for the Google Shopping tab. Learn more about the [data and eligibility requirements](https://support.google.com/merchants/answer/9199328).

- **May 12**: Extended the [JavaScript SEO basics guide](docs/crawling-indexing/javascript/javascript-seo-basics.md) to include [guidance on JavaScript-generated links](docs/crawling-indexing/javascript/javascript-seo-basics.md#how-googlebot-processes-javascript), [History API instead of fragment URLs](docs/crawling-indexing/javascript/javascript-seo-basics.md#use-history-api), and [avoiding `soft 404` errors](docs/crawling-indexing/javascript/javascript-seo-basics.md#avoid-soft-404s).

- **May 11**:

  - Added guidance on [how to reduce the Googlebot crawl rate](../crawling/docs/crawlers-fetchers/reduce-crawl-rate.md).

  - Removed the following documentation that has been deprecated since June 2019:

    - **Social Profile structured data**: We now automatically discover social profiles to include in Google knowledge panels. If you're verified as an official representative, you can suggest a change directly. Learn more at [Update your Google knowledge panel](https://support.google.com/knowledgepanel/answer/7534842).
    - **Corporate Contact structured data**: We now automatically discover corporate contact information to include in Google knowledge panels. If you're verified as an official representative of a Google knowledge panel, you can suggest a change directly. Learn more at [Update your Google knowledge panel](https://support.google.com/knowledgepanel/answer/7534842).
    - **Place Actions structured data**: Instead, scheduling providers can use the [Maps Booking API](https://developers.google.com/maps-booking/guides/starter-integration/overview). Google Search continues to support existing partners that added Place Action structured data prior to June 17, 2019.

- **May 7**:

  - The Rich Result Test now supports [`Article` structured data on AMP pages](docs/appearance/structured-data/article.md#examples). Removed the following recommended fields from the documentation because we no longer need these signals: `description`, `publisher.logo.height`, `publisher.logo.width`.
  - Added a [video](https://www.youtube.com/watch?v=JlamLfyFjTA) to the [Submit URLs guide](docs/crawling-indexing/ask-google-to-recrawl.md) that explains what a sitemap is, whether you need one or not, and how to submit a sitemap and track its status using Search Console.
  - Removed the page about joining the Mini-apps Early Adopters Program. The program is no longer accepting submissions.

- **May 6**: Added information about how to [test robots.txt markup](https://developers.google.com/search/reference/robots_txt#testing).

- **May 5**:

  - Updated the [Job posting content policies](docs/appearance/structured-data/job-posting.md#content-policies) to have a clear structure and language that describes what Google will enforce. Added the following new policies:

    - [Irrelevant content](docs/appearance/structured-data/job-posting.md#irrelevant-content)
    - [Incomplete content](docs/appearance/structured-data/job-posting.md#incomplete)
    - We don't allow job postings on behalf of an organization or company without authorization.
    - [Advertisements disguised as a job posting](docs/appearance/structured-data/job-posting.md#advertisements)

  - Updated `SpecialAnnouncement` structured data to include information on [how to use Search Console](#simplification) to troubleshoot markup and analyze the rich result performance.

  - Podcasts on Google information has migrated to the new [Podcasts Manager](https://support.google.com/podcast-publishers/answer/9476656) help center. Visit the help center to learn how to get your podcast on Google.

- **May 1**: Updated the [Indexing API documentation](https://developers.google.com/search/apis/indexing-api/v3/using-api#removing) to include the `<meta name="robots" content="noindex" />` tag as an option for removing a URL.

### April 2020 {#april-2020}

- **April 30**:

  - Added a note to explain that it isn't reliable to use [cached links](https://support.google.com/websearch/answer/1687222) for debugging purposes. Instead, use the [URL Inspection Tool](https://support.google.com/webmasters/answer/9012289) because it has the a most up-to-date version of your page. The note was added to the [general debugging guide](https://developers.google.com/search/help/debug), [JavaScript debugging guide](docs/crawling-indexing/javascript/fix-search-javascript.md), and the [structured data debugging guide](docs/appearance/structured-data/intro-structured-data.md).
  - Updated the [Breadcrumb structured data documentation](docs/appearance/structured-data/breadcrumb.md) to have some explanatory text on how breadcrumbs relate to URL paths.

- **April 27**: Updated the [Job training structured data documentation](#job-training) to require 2-letter country codes for provider addresses.

- **April 23**: Added [missing meta description issue](docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing.md#missing-meta-description) to the list of error messages in the [mobile-first indexing best practices](docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing.md).

- **April 22**: Updated the [Paywalled content structured data documentation](docs/appearance/structured-data/paywalled-content.md) to include a list of supported types.

- **April 20**: Added [COVID-19 resources for sites from Google Search](https://developers.google.com/search/docs/guides/covid-19-resources) and [Best practices for education sites](https://developers.google.com/search/docs/guides/education-tips)

- **April 16**:

  - Added a [new example](#simplification) and optional properties to support COVID-19 announcements about government benefits:

    - [`governmentBenefitsInfo`](#simplification)
    - [`governmentBenefitsInfo.audience`](#simplification)
    - [`governmentBenefitsInfo.audience.name`](#simplification)
    - [`governmentBenefitsInfo.name`](#simplification)
    - [`governmentBenefitsInfo.provider`](#simplification)
    - [`governmentBenefitsInfo.provider.name`](#simplification)
    - [`governmentBenefitsInfo.serviceType`](#simplification)
    - [`governmentBenefitsInfo.url`](#simplification)

  - Updated the [`JobPosting` structured data documentation](docs/appearance/structured-data/job-posting.md) to highlight markup for work from home jobs. Added a screenshot of the feature in Google Search, a code example, and a banner at the top of the documentation.

- **April 14**: Added optional properties to the [`Event` structured data documentation](docs/appearance/structured-data/event.md): [`organizer`](docs/appearance/structured-data/event.md#organizer), [`organizer.name`](docs/appearance/structured-data/event.md#organizer-name), [`organizer.url`](docs/appearance/structured-data/event.md#organizer-url).

- **April 10**: Updated the [COVID-19 announcements documentation](#simplification). The Rich Results Test now supports `SpecialAnnouncements`.

- **April 8**:

  - Added a note to [COVID-19 announcements documentation](#simplification) to clarify that businesses should use [`LocalBusiness` markup](docs/appearance/structured-data/local-business.md) or [Google My Business](https://support.google.com/business/answer/9773423) to update store hours and post updates.
  - Added a new case study that showcases how [Saramin increased organic Search traffic 2x by investing in SEO](https://developers.google.com/search/case-studies/saramin-case-study).

- **April 7**: Updated the [`Event` structured data documentation](docs/appearance/structured-data/event.md) to state that the timezone UTC/GMT offset is required for online events, since there is no location information that Google can use to understand when the event starts.

- **April 3**:

  - Removed the caution note about the Structured Data Testing Tool from the [COVID-19 announcements documentation](#simplification). The Structured Data Testing Tool now supports `announcementLocation`. Added a new screenshot of an announcement in Search results. Added a new example that shows a page with multiple announcements, and added Microdata examples.
  - Added new guidance on how to [add structured data with JavaScript](docs/appearance/structured-data/generate-structured-data-with-javascript.md).

- **April 2**: Added new guidance on how to [submit COVID-19 announcements in Search Console](#simplification). Added information on [how to sign up for the technical support group](#simplification). At first, we'll be accepting only national government domains and US state level agencies. For more information about the group, [read our announcement](https://developers.google.com/search/blog/2020/03/health-organizations-covid19).

### March 2020 {#march-2020}

- **March 31**: Added new guidance for how to [add structured data to COVID-19 announcements](#simplification). This feature is still under development, and you may see changes in requirements, guidelines, and how the feature appears in Google Search.

- **March 26**: Added new guidance for how to [pause your online business](docs/crawling-indexing/pause-online-business.md).

- **March 24**:

  - In the [Estimated Salary documentation](#simplification), replaced the `unitText` property with the `duration` property. Starting March 24, 2020, we updated the documentation to require `duration` instead of `unitText`. While we continue to support `unitText`, we require `duration` moving forward. We recommend that you switch over to using `duration`, if possible.
  - Updated the [Google Podcasts brand assets](https://developers.google.com/search/docs/guides/podcast-management#direct-link) to include localized Google Podcasts badges in 49 languages.

- **March 23**: Added a new recommended field to the [Package tracking developer documentation](docs/appearance/package-tracking.md): `CanReschedule`.

- **March 20**:

  - Added the Latest updates page (this page), which includes the major updates made to the Google Search developer documentation in March 2020.
  - Added a new recommendation to the [JavaScript best practices](docs/crawling-indexing/javascript/javascript-seo-basics.md#caching) about using long-lived caching to avoid caching issues with Googlebot. Added a new step about using content fingerprinting to the [JavaScript troubleshooting documentation](docs/crawling-indexing/javascript/fix-search-javascript.md).
  - Added a note to the [`Event` structured data documentation](docs/appearance/structured-data/event.md) about the new optional properties that were added on March 16-17, 2020. The Rich Results Test now supports the new properties.

- **March 17**:

  - Added optional properties to the [`Event` structured data documentation](docs/appearance/structured-data/event.md): [`eventAttendanceMode`](docs/appearance/structured-data/event.md), [`VirtualLocation`](docs/appearance/structured-data/event.md) type for `location`, [`location.url`](docs/appearance/structured-data/event.md) for online events. For more information about this change, check out our [blog post](https://developers.google.com/search/blog/2020/03/new-properties-virtual-or-canceled-events).
  - Added [general troubleshooting info](#bye-sitelinkbox) to the Sitelinks search box documentation. Clarified that while Google Search may automatically display a search box scoped to your website, it's still helpful to explicitly provide information by adding `WebSite` structured data, which can help Google better understand your site.
  - In the [Job training developer documentation](#job-training), removed the `hasCredential` property from the list of recommended properties for `EducationalOccupationalProgram`. This is because `hasCredential` is only recommended for the `Organization` type on schema.org, not `EducationalOccupationalProgram`.

- **March 16**: Added optional properties to the [`Event` structured data documentation](docs/appearance/structured-data/event.md): [`eventStatus`](docs/appearance/structured-data/event.md#eventstatus) and [`previousStartDate`](docs/appearance/structured-data/event.md#previous-start-date). For more information about this change, check out our [blog post](https://developers.google.com/search/blog/2020/03/new-properties-virtual-or-canceled-events).

- **March 5**:

  - In the [`Product` structured data](docs/appearance/structured-data/product.md) documentation, clarified that one of the following properties is required: `review`, `aggregateRating`, `offers`. Changed the expected type for `brand` to be `Brand` or `Organization` (`Thing` is still accepted).
  - Added new recommended fields to the [Package tracking developer documentation](docs/appearance/package-tracking.md): `TimestampEvent` and `LocationEvent`.

- **March 3**: Added [hostload issues](docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing.md#hostload-issues) to the list of error messages in the [mobile-first indexing best practices](docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing.md).
