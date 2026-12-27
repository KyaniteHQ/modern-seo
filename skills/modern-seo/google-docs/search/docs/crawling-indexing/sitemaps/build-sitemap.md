---
source: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
updated: 2026-12-07
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 77 Sitemap best practices
- 91 XML sitemap
  - 109 Additional notes about XML sitemaps
- 120 RSS, mRSS, and Atom 1.0
  - 124 Additional notes about RSS, mRSS, and Atom 1.0
- 130 Text sitemap
  - 139 Additional notes for text file sitemaps
- 144 How to create a sitemap
  - 156 Let your CMS generate a sitemap for you
  - 160 Manually create a sitemap
  - 166 Automatically generate a sitemap with tools
- 172 Submit your sitemap to Google
- 190 How to cross-submit sitemaps for multiple sites
  - 212 Sitemap cross-submission with Search Console
  - 218 Sitemap cross-submission with robots.txt
- 231 Troubleshooting sitemaps
<!-- end of contents -->

# Build and submit a sitemap {#build-and-submit-a-sitemap}

This page describes how to build a sitemap and make it available to Google. If you're new to sitemaps, [read our introduction first](overview.md).

{#sitemapformat} Google supports the sitemap formats defined by the [sitemaps protocol](https://www.sitemaps.org/protocol.html#otherformats). Each format has its own benefits and shortcomings; choose the one that is the most appropriate for your site and setup (Google doesn't have a preference). The following table compares the different sitemap formats:

Sitemaps comparison

- [XML sitemap](#xml)

  XML sitemaps are the most versatile of the sitemaps formats. It's extensible and can be used to supply additional data about [images](image-sitemaps.md), [video](video-sitemaps.md), and [news](news-sitemap.md) content, as well as the [localized versions](../../specialty/international/localized-versions.md) of your pages.

  - **Pros:**

    - Extensible and versatile.
    - It can provide the most information about your URLs.
    - Most content management systems (CMS) automatically generate sitemaps or CMS users can find plenty of sitemap plugins.

    **Cons:**

    - Can be cumbersome to work with.
    - Can be complex to maintain the mapping on larger sites, or sites where the URLs change often.

- [RSS, mRSS, and Atom 1.0](#rss)

  RSS, mRSS, and Atom 1.0 sitemaps are similar in structure to XML sitemaps, however they are often the easiest to provide because CMSes automatically create them.

  - **Pros:**

    - Most CMSes automatically generate RSS and Atom feeds.
    - Can be used to provide Google information about your videos.

    **Cons:**

    - Besides [HTML and other indexable textual content](../indexable-file-types.md), it can only provide information about videos, not images or news.
    - Can be cumbersome to work with.

- [Text sitemap](#text)

  The simplest of sitemap formats, it can only list URLs to HTML and other indexable pages.

  - **Pros:**

    - Simple to do and maintain, especially on large sites.

    **Cons:**

    - Limited to HTML and other indexable textual content.

While an HTML sitemap (a regular page that links to your important pages) can help visitors and search engines navigate your site, it isn't a sitemap format you can submit in Search Console.

## Sitemap best practices {#general-guidelines}

The best practices for sitemaps are defined by the [sitemaps protocol](https://www.sitemaps.org/protocol.html). The most overlooked best practices are related to the size limits, sitemap location, and the URLs included in the sitemaps.

**Sitemap size limits:** All supported formats limit a single sitemap to 50MB (uncompressed) or 50,000 URLs. You can optionally compress your sitemap files using gzip (for example, `sitemap.xml.gz`) to reduce bandwidth usage; the 50MB limit applies to the uncompressed file. If you have a larger file or more URLs, you must break your sitemap into multiple sitemaps. You can optionally create a [sitemap index](large-sitemaps.md) file and submit that single index file to Google. You can submit multiple sitemaps and sitemap index files to Google. This may be useful if you want to track the search performance of each individual sitemap in Search Console.

**Sitemap file encoding and location:** The sitemap file must be UTF-8 encoded. You can host your sitemaps anywhere on your site, but unless you submit your sitemap through [Search Console](#addsitemap), a sitemap affects only descendants of the parent directory. Therefore, a sitemap posted at the site root can affect all files on the site, which is where we recommend posting your sitemaps.

**Referenced URLs' properties:** Use fully-qualified, absolute URLs in your sitemaps. Google will attempt to crawl your URLs exactly as listed. For example, if your site is at `https://www.example.com/`, don't specify a URL such as `/mypage.html` (a relative URL), use the complete, absolute URL: `https://www.example.com/mypage.html`.

Include the URLs in your sitemap that you want to see in Google's search results. Google generally shows the [canonical URLs](../consolidate-duplicate-urls.md) in its search results, which you can influence with sitemaps. If you have different URLs for mobile and desktop versions of a page, we recommend pointing to only one version in a sitemap. However, if you want to point to both URLs, [annotate](../mobile/mobile-sites-mobile-first-indexing.md#additional-best-practices) your URLs to indicate the desktop and mobile versions.

For a complete list of best practices, check out the [sitemaps protocol](https://www.sitemaps.org/protocol.html).

## XML sitemap {#xml}

The XML sitemap format is the most versatile of the supported formats. Using the Google supported sitemap extensions, you can also provide additional information about your [images](image-sitemaps.md), [video](video-sitemaps.md), and [news](news-sitemap.md) content, as well as the [localized versions](../../specialty/international/localized-versions.md) of your pages.

Here is a very basic XML sitemap that includes the location of a single URL:

```
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.example.com/foo.html</loc>
    <lastmod>2022-06-04</lastmod>
  </url>
</urlset>
```

You can find more complex examples and full documentation at [sitemaps.org](https://www.sitemaps.org/protocol.html).

### Additional notes about XML sitemaps {#additional-notes-about-xml-sitemaps}

- As with all XML files, all tag values must be [entity escaped](https://www.sitemaps.org/protocol.html#escaping).

- Google ignores `<priority>` and `<changefreq>` values.

- Google uses the `<lastmod>` value if it's consistently and verifiably (for example by comparing to the last modification of the page) accurate. The value must use [W3C Datetime format](https://www.w3.org/TR/NOTE-datetime), as specified by the [Sitemaps protocol](https://www.sitemaps.org/protocol.html#lastmoddef). You can omit the time portion (for example, `2026-02-21`, which defaults to midnight UTC), but if you include a time, you must also specify a time zone offset (for example, `2026-02-21T18:00:15+00:00`) or the date is treated as invalid.

  > [!NOTE]
  > The `<lastmod>` value should reflect the date and time of the last significant update to the page. For example, an update to the main content, the structured data, or links on the page is generally considered significant, however an update to the copyright date is not.

## RSS, mRSS, and Atom 1.0 {#rss}

If your CMS generates an RSS or Atom feed, you can submit the feed's URL as a sitemap. Most CMSes create a feed for you, however keep in mind that this feed only provides information on recent URLs.

### Additional notes about RSS, mRSS, and Atom 1.0 {#additional-notes-about-rss,-mrss,-and-atom-1.0}

- Google accepts RSS 2.0 and Atom 1.0 feeds.
- You can use an [mRSS (media RSS) feed](video-sitemaps.md) to provide Google details about video content on your site.
- As with all XML files, all tag values must be [entity escaped](https://www.sitemaps.org/protocol.html#escaping).

## Text sitemap {#text}

If you only want to provide web page URLs, you can create a common text file that contains one URL per line and submit that to Google. For example, if you have two pages on your site, you could add them to your text sitemap located at `https://www.example.com/sitemap.txt` as follows:

```
https://www.example.com/file1.html
https://www.example.com/file2.html
```

### Additional notes for text file sitemaps {#additional-notes-for-text-file-sitemaps}

- Don't put anything other than URLs in the sitemap file.
- You can name the text file anything you want, provided it has a `.txt` extension (for instance, sitemap.txt).

## How to create a sitemap {#createsitemap}

[video](https://www.youtube.com/watch?v=zLKuG0C7dUw)

When creating a sitemap, you're telling search engines about which URLs you prefer to show in search results. These are the [canonical URLs](../consolidate-duplicate-urls.md). If you have the same content accessible under different URLs, choose the URL you prefer and include that in the sitemap instead of all URLs that lead to the same content.

Once you've decided which URLs to include in the sitemap, pick one of the following ways to create a sitemap, depending on your site architecture and size:

- [Let your CMS generate a sitemap for you](#cmssitemap).
- For sitemaps with less than a few dozen URLs, you can [manually create a sitemap](#manualsitemap).
- For sitemaps with more than a few dozen URLs, [automatically generate a sitemap](#autositemap).

### Let your CMS generate a sitemap for you {#cmssitemap}

If you're using a CMS such as WordPress, Wix, or Blogger, it's likely that your CMS has already made a sitemap available to search engines. Try searching for information about how your CMS generates sitemaps, or how to create a sitemap if your CMS doesn't generate a sitemap automatically. For example, in case of Wix, search for "wix sitemap", or in case of Blogger, search for "Blogger RSS".

### Manually create a sitemap {#manualsitemap}

For sitemaps with less than a few dozen URLs, you may be able to manually create a sitemap. For this, open a text editor such as [Windows Notepad](https://www.microsoft.com/en-us/search?q=windows+notepad) or [Nano (Linux, MacOS)](https://www.nano-editor.org/), and follow a syntax described in the [Sitemap Formats](#sitemapformat) section. You can name the file anything you like as long as [the characters are allowed in a URL](https://developers.google.com/maps/url-encoding). Avoid word processors that can convert straight quotes (`'` or `"`) into curly quotes and cause XML parsing errors; alternatively, check your word processor's documentation for turning off curly quotes.

You can manually create larger sitemaps, but it's a tedious process and hard to maintain long term.

### Automatically generate a sitemap with tools {#autositemap}

For sitemaps with more than a few dozen URLs, you will need to generate the sitemap. There are various tools that can [generate a sitemap](https://www.google.com/search?q=generate+sitemap). However, the best way is to have your website software generate it for you. For example, you can extract your site's URLs from your website's database and then export the URLs to either the screen or actual file on your web server. Talk to your developers or server manager about this solution. If you need inspiration for the code, check out our old, unmaintained collection of [third-party sitemap generators](http://code.google.com/p/sitemap-generators/wiki/SitemapGenerators).

You don't have to worry about the order of the URLs in your sitemap, it doesn't matter to Google. Note the [size requirements for sitemaps](#general-guidelines); if the sitemap becomes too large, you must split it into smaller sitemaps. Learn more about [managing large sitemaps](large-sitemaps.md).

## Submit your sitemap to Google {#addsitemap}

Keep in mind that submitting a sitemap is merely a hint: it doesn't guarantee that Google will download the sitemap or use the sitemap for crawling URLs on the site. There are a few different ways to make your sitemap available to Google.

- **Submit a sitemap in Search Console** using the [Sitemaps report](https://support.google.com/webmasters/answer/7451001). This will allow you to see when Googlebot accessed the sitemap and also potential processing errors.

- **Use the Search Console API** to programmatically [submit a sitemap](https://developers.google.com/webmaster-tools/v1/sitemaps/submit).

- **Insert the following line anywhere in your robots.txt file**, specifying the path to your sitemap. We will find it the next time we crawl your robots.txt file:

  ```
  Sitemap: https://example.com/my_sitemap.xml
  ```

  You can specify multiple sitemap lines, and there's no limit to the number of sitemaps you can include in your robots.txt file.

- If you use Atom or RSS, you can use [WebSub](https://www.w3.org/TR/websub/) to broadcast your changes to search engines, including Google.

## How to cross-submit sitemaps for multiple sites {#cross-submit}

If you have multiple websites, you can simplify the submission process by creating one or more sitemaps that include URLs for all your verified sites, and saving the sitemaps to a single location. You can choose to use:

- A single sitemap that includes URLs for multiple websites, including sites from different domains. For example, the sitemap located at `https://host1.example.com/sitemap.xml` can include the following URLs.

  - `https://host1.example.com`
  - `https://host2.example.com`
  - `https://host3.example.com`
  - `https://host1.example1.com`
  - `https://host1.example.ch`

- Individual sitemaps (one for each site) that all reside in a single location. For example, `https://host1.example.com` may host all of these sitemaps:

  - `https://host1.example.com/host1-example-sitemap.xml`
  - `https://host1.example.com/host2-example-sitemap.xml`
  - `https://host1.example.com/host3-example-sitemap.xml`
  - `https://host1.example.com/host1-example1-sitemap.xml`
  - `https://host1.example.com/host1-example-ch-sitemap.xml`

To submit cross-site sitemaps that are hosted in a single location, you can either use Search Console or robots.txt.

### Sitemap cross-submission with Search Console {#sitemap-cross-submission-with-search-console}

1. Make sure that you have [verified ownership](https://support.google.com/webmasters/answer/35181) of all the sites that you will add in the sitemap.
2. [Create a sitemap](#createsitemap) (or more if you prefer) that includes URLs from all the sites that you want to cover. You can include the sitemaps in a [sitemap index](large-sitemaps.md) file if you prefer and work with that sitemap index from here on.
3. Using Google Search Console, [submit your sitemaps or sitemap index file](https://support.google.com/webmasters/answer/7451001).

### Sitemap cross-submission with robots.txt {#sitemap-cross-submission-with-robots.txt}

1. [Create one or more sitemaps](#createsitemap) for each individual site. For each individual sitemap file, make sure you include only URLs from that particular site.

2. Upload all sitemaps to a single site you have control over, for example `https://sitemaps.example.com`.

3. For each individual site, make sure that the robots.txt file references the sitemap for that individual site. For example, if you created a sitemap for `https://example.com/` and you're hosting the sitemap at `https://sitemaps.example.com/sitemap-example-com.xml`, reference the sitemap in the robots.txt file at `https://example.com/robots.txt`.

   ```
   # robots.txt file of https://example.com/
   sitemap: https://sitemaps.example.com/sitemap-example-com.xml
   ```

## Troubleshooting sitemaps {#troubleshooting}

If you're having trouble with your sitemap, you can investigate the errors with Google Search Console. See Search Console's [sitemaps troubleshooting guide](https://support.google.com/webmasters/answer/7451001#errors) for help.
