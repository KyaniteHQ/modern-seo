---
source: https://developers.google.com/crawling/docs/crawlers-fetchers/feedfetcher
updated: 2026-02-11
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

# Feedfetcher {#feedfetcher}

Feedfetcher is how Google crawls RSS or Atom feeds for [Google News](https://play.google.com/store/apps/details?id=com.google.android.apps.magazines) and [WebSub](https://en.wikipedia.org/wiki/WebSub). Feedfetcher stores and periodically refreshes feeds that are requested by users of an app or service. Only podcast feeds get indexed in Google Search; however, if a feed doesn't follow the [Atom](https://www.rfc-editor.org/rfc/rfc4287.txt) or [RSS](https://cyber.harvard.edu/rss/rss.html) specification, it may still be indexed. Here are some answers to the most commonly asked questions about how this user-controlled feed grabber works.

## How do I request that Google not retrieve some or all of my site's feeds? {#how-do-i-request-that-google-not-retrieve-some-or-all-of-my-sites-feeds}

When users add a service or app that uses Feedfetcher data, Google's Feedfetcher attempts to obtain the content of the feed in order to display it. Since Feedfetcher requests come from explicit action by human users, and not from automated crawlers, Feedfetcher ignores robots.txt rules.

If your feed is publicly available, Google can't restrict users from accessing it. One solution is to configure your site to serve a `404`, `410`, or other error status message to `Feedfetcher-Google` user agent.

If your feed is provided by a blog or site hosting service, work directly with that service to restrict access to your feed.

## How often will Feedfetcher retrieve my feeds? {#how-often-will-feedfetcher-retrieve-my-feeds}

Feedfetcher shouldn't retrieve feeds from most sites more than once every hour on average. Some frequently updated sites may be refreshed more often. Note, however, that due to network delays, it's possible that Feedfetcher may briefly appear to retrieve your feeds more frequently.

## Why is Feedfetcher trying to download incorrect links from my server, or from a domain that doesn't exist? {#why-is-feedfetcher-trying-to-download-incorrect-links-from-my-server,-or-from-a-domain-that-doesnt-exist}

Feedfetcher retrieves feeds at the request of services or apps installed by users. It is possible that a user has requested a feed URL that does not exist.

## Why is Feedfetcher downloading information from my "secret" web server? {#why-is-feedfetcher-downloading-information-from-my-secret-web-server}

Feedfetcher retrieves feeds at the request of services or apps installed by users. It is possible that the request came from a user who knows about your "secret" server or typed it in by mistake.

## Why isn't Feedfetcher obeying my robots.txt file? {#robots}

Feedfetcher retrieves feeds only after users have explicitly started a service or app that requests data from the feed. Feedfetcher behaves as a direct agent of the human user, not as a robot, so it ignores robots.txt entries. Since Feedfetcher acts as an agent for multiple users, it conserves bandwidth by making requests for common feeds only once for all users who requested the feed through an app or service. The common feeds are [RSS](https://en.wikipedia.org/wiki/RSS) and [Atom](https://en.wikipedia.org/wiki/Atom_%28Web_standard%29).

You can prevent Feedfetcher from crawling your site by configuring your server to serve a `404`, `410`, or other error status message to the `Feedfetcher-Google` user agent.

## Why are there visits from multiple machines at Google.com, all with user-agent Feedfetcher? {#why-are-there-visits-from-multiple-machines-at-google.com,-all-with-user-agent-feedfetcher}

Feedfetcher was designed to be distributed on several machines to improve performance and scale as the web grows. To cut down on bandwidth usage, the machines used are often located near the sites that they're retrieving in the network.

## Can you tell me the IP addresses from which Feedfetcher makes requests so that I can filter my logs? {#can-you-tell-me-the-ip-addresses-from-which-feedfetcher-makes-requests-so-that-i-can-filter-my-logs}

The IP addresses used by Feedfetcher are included in the [user-triggered-fetchers-google.json](https://developers.google.com/static/crawling/ipranges/user-triggered-fetchers-google.json) object.

## Why is Feedfetcher downloading the same page on my site multiple times? {#why-is-feedfetcher-downloading-the-same-page-on-my-site-multiple-times}

In general, Feedfetcher only downloads one copy of each file from your site during a given feed retrieval. Very occasionally, the machines are stopped and restarted, which may cause it to again retrieve pages that it's recently visited.

## What kinds of links does Feedfetcher crawl? {#what-kinds-of-links-does-feedfetcher-crawl}

Unlike normal web crawlers, Feedfetcher isn't discovering links to crawl at all; instead, it crawls a single URL that's provided to it by users of a service or app that uses Feedfetcher.

## My Feedfetcher question isn't answered here. Where can I get more help? {#my-feedfetcher-question-isnt-answered-here.-where-can-i-get-more-help}

If you're still having trouble, try posting your question in the Search Central [forum](https://support.google.com/webmasters/community).
