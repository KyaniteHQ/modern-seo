---
source: https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
updated: 2026-11-27
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

# Learn about sitemaps {#learn-about-sitemaps}

[video](https://www.youtube.com/watch?v=JlamLfyFjTA)

A sitemap is a file where you provide information about the pages, videos, and other files on your site, and the relationships between them. Search engines like Google read this file to crawl your site more efficiently. A sitemap tells search engines which pages and files you think are important in your site, and also provides valuable information about these files. For example, when the page was last updated and any alternate language versions of the page.

You can use a sitemap to provide information about specific types of content on your pages, including [video](video-sitemaps.md), [image](image-sitemaps.md), and [news](news-sitemap.md) content. For example:

- A sitemap video entry can specify the video running time, rating, and age-appropriateness rating.
- A sitemap image entry can include the location of the images included in a page.
- A sitemap news entry can include the article title and publication date.

> [!NOTE]
> If you're using a CMS such as WordPress, Wix, or Blogger, it's likely that your CMS has already [made a sitemap available to search engines](build-sitemap.md#cmssitemap) and you don't have to do anything.

## Do I need a sitemap? {#do-i-need-a-sitemap}

If your site's pages are properly linked, Google can usually discover most of your site. Proper linking means that all pages that you deem important can be reached through some form of navigation, be that your site's menu or links that you placed on pages. Even so, a sitemap can improve the crawling of larger or more complex sites, or more specialized files.

> [!NOTE]
> A sitemap helps search engines discover URLs on your site, but it doesn't guarantee that all the items in your sitemap will be crawled and indexed. However, in most cases, your site will benefit from having a sitemap. Also, omitting or removing a URL from your sitemap doesn't prevent Google from crawling or indexing it if Google discovers the URL through links from other web pages. To keep a page out of Google Search, [block indexing with `noindex`](../block-indexing.md).

**You might need a sitemap if:**

- **Your site is large.** Generally, on large sites it's more difficult to make sure that every page is linked by at least one other page on the site. As a result, it's more likely [Googlebot](../googlebot.md) might not discover some of your new pages.
- **Your site is new and has few external links to it.** Googlebot and other web crawlers crawl the web by accessing URLs found in previously crawled pages. As a result, Googlebot might not discover your pages if no other sites link to them.
- **Your site has a lot of rich media content (video, images) or is shown in Google News.** Google can take additional information from sitemaps into account for Search.

**You might not need a sitemap if:**

- **Your site is "small".** By small, we mean about 500 pages or fewer on your site. Only pages that you think need to be in search results count toward this total.
- **Your site is comprehensively linked internally.** This means that Googlebot can find all the important pages on your site by following links starting from the home page.
- **You don't have many media files (video, image) or news pages** that you want to show in search results. Sitemaps can help Google find and understand video and image files, or news articles, on your site. If you don't need these results to appear in Search you might not need a sitemap.

## Build a sitemap {#build-a-sitemap}

If you decided that you need a sitemap, [learn more about how to create one](build-sitemap.md).
