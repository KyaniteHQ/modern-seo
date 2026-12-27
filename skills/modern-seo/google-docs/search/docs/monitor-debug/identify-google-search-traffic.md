---
source: https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic
updated: 2026-12-01
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

# Identify Google Search traffic in your web analytics or server logs {#identify-google-search-traffic-in-your-web-analytics-or-server-logs}

In addition to using [Search Console](search-console-start.md), you can identify traffic from Google Search in your own web analytics system or server logs by inspecting the HTTP `Referer` header that's sent when a user clicks a link from Google Search to your site. This page explains which `Referer` values to look for, how to match them in your analytics and logs, how to identify visits from AI features in Google Search by users in the UK, and why the numbers might not match Search Console.

> The `Referer` header doesn't include the search query that the user entered. To see which queries bring users to your site, use the [Performance report](https://support.google.com/webmasters/answer/7576553) in Search Console.

## How Google Search sets the `Referer` header {#referer}

When a user clicks a link in Google Search, the browser or app includes an HTTP [`Referer` request header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referer) that indicates where the request came from. Google Search uses the `origin` [referrer policy](https://developer.mozilla.org/docs/Web/HTTP/Reference/Headers/Referrer-Policy), which means that the `Referer` header contains only the scheme and host of the referring page, without the URL path or query parameters.

The following table lists the `Referer` values that Google Search sends, depending on where the user clicked the link. Traffic from Discover uses the same values as the surface where the user viewed Discover, such as the Google app or Google Search on the web.

{#referer-values} `Referer` values by source

- Google Search on the web

  `https://www.google.com/` or a local Google domain, such as `https://www.google.co.uk/` or `https://www.google.co.jp/`

- Google app on Android

  `android-app://com.google.android.googlequicksearchbox/https/www.google.com` (when the app opens the link in a browser tab) or `https://www.google.com/` (or a local Google domain)

- Google app on iOS

  `https://www.google.com/` (or a local Google domain)

Other Google services that are served from the same origins (for example, Google Images) send the same `Referer` values, so this traffic is also included when you match these patterns.

### Why the `Referer` is sometimes blank {#blank-referer}

Even though Google Search sets its referrer policy to `origin`, the user's browser or operating system might still omit the `Referer` header (or block JavaScript access to `document.referrer`) for privacy and security reasons. This happens by default in several common scenarios, including:

- Private browsing modes and anti-fingerprinting protections in the browser
- Opening search results in a new tab, in some browsers
- Moving from a native mobile search widget to an external browser
- Visits from users who have privacy extensions or strict browser settings turned on

Additionally, JavaScript-based visitor tracking might not log all visits because of browser privacy settings, consent management, and ad blockers.

## Match the `Referer` header in your analytics or logs {#match-referer}

Most web analytics systems automatically recognize these `Referer` values and categorize the visits as organic search traffic from Google. If Google Search traffic is missing or shows up as referral or direct traffic, check whether custom channel rules, referral exclusions, or filters in your analytics configuration are reclassifying it.

If you use custom analytics or analyze server logs directly, match the `Referer` field against the [`Referer` values for Google Search](#referer-values). The browser also sends a `Referer` header when it fetches resources such as images, CSS, and JavaScript files, but for those requests, the value is your own page's URL. To count visits from Google Search, only look at requests for the landing pages themselves.

## Identify UK traffic coming from generative AI features in Google Search {#ai-features}

When users in the United Kingdom click a link in Search generative AI features (such as AI Overviews, AI Mode, and generative AI features in Discover), Google adds this parameter to the URL: `googsrc=ai-uk`. For example:

```
https://example.com/ramen?googsrc=ai-uk
```

If the URL already contains query parameters, `googsrc=ai-uk` is added to the existing query string parameters (for example, `https://example.com/ramen?type=tsukemen&googsrc=ai-uk`).

The parameter is only added to organic links in Search generative AI features; it isn't added to links from Google Ads. The parameter doesn't affect how Google crawls, indexes, or ranks your pages.

To track this traffic in your web analytics system, configure a filter, segment, or custom dimension that checks the landing page URL for the query parameter key `googsrc` with the value `ai-uk`. If you analyze server logs directly, match the same parameter in the request URL. Make sure that your analytics configuration and any [redirects on your site](#data-differences) don't strip the `googsrc` parameter before your analytics tag records the page view.

> [!NOTE]
> This represents only part of your traffic from generative AI features in Google Search, as the `googsrc=ai-uk` parameter is only added for users in the United Kingdom. To see your site's full traffic from Search generative AI features, use the [generative AI performance report in Search Console](https://support.google.com/webmasters/answer/16984139).

## Why your data might not match Search Console {#data-differences}

Identifying Search traffic on your site using the `Referer` header isn't exact, and the data recorded in your web analytics system or server logs often doesn't match 1:1 with the clicks reported in Search Console. Common technical reasons for discrepancies include:

- **Privacy settings and client configurations**: Browser privacy settings, extensions, ad blockers, or user consent choices can block analytics scripts, strip URL query parameters, or suppress the HTTP `Referer` header.
- **Redirects on your site**: Client-side redirects (for example, JavaScript or `meta refresh` redirects) may replace the `Referer` with your own page's URL, and redirects that don't preserve the query string drop URL parameters such as `gclid` (which is commonly used for ad-tagging) and [`googsrc`](#ai-features). A redirect that sends a stricter `Referrer-Policy` header can also remove the `Referer`.
- **Different measurement methodologies**: Search Console records a click when a user selects a link in Google Search, whereas web analytics tools record a visit or session only after the destination page loads and executes the tracking code.
- **Paid and organic traffic**: Search Console reports only organic clicks from Google Search and doesn't include clicks on Google Ads, whereas your web analytics system might include paid traffic in its totals, depending on how you configure it.

For more information about why analytics numbers differ from Search Console metrics, see [Understanding data discrepancies between Google Analytics and Search Console](google-analytics-search-console.md#discrepancies).
