---
source: https://developers.google.com/search/docs/appearance/enable-web-stories
updated: 2026-07-01
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

# Enable Web Stories on Google {#enable-web-stories-on-google}

![An illustration of a Web Story in Google Search results](https://developers.google.com/static/search/docs/images/web-stories-single-result.png)

Web Stories are a web-based version of the popular "Stories" format that blend video, audio, images, animation and text to create a dynamic consumption experience. This visual format lets you explore content at your own pace by tapping through it, or swiping from one piece of content to the next.

This guide explains how to make your Web Stories eligible to appear on Google Search (including [Discover](google-discover.md)).

> [!NOTE]
> If you're a creator, check out [these resources on creating stories](https://amp.dev/about/stories), without any coding involved.

Here's an overview of how to enable Web Stories on Google:

1. [Create the Web Story](#create).
2. [Make sure the Web Story is valid AMP](#valid-amp).
3. [Verify the metadata](#metadata).
4. [Check if the Web Story is indexed](#indexed).
5. Follow the [Web Story Content Policies](web-stories-content-policy.md).

## Feature availability {#feature-availability}

Web Stories can appear as a single result on Google Search, which is available in all regions and languages where Google Search is available.

In the Discover feed, Web Stories can appear as a single card where you can tap through the story. While this appearance is available in all regions and languages where Google Discover is available, it's most likely to appear in the United States, India, and Brazil.

## Create the Web Story {#create}

Web Stories are web pages under the hood and must follow the same guidelines and best practices that apply to publishing regular web pages. There are two ways to get started:

- Pick one of several [Story editor tools](https://amp.dev/documentation/tools/stories/) to start creating stories without any coding involved.
- If you have engineering resources, you can [get started with AMP](https://amp.dev/about/stories). To ensure your Web Story renders appropriately, we suggest using [Chrome Developer Tools](https://developers.google.com/web/tools/chrome-devtools/device-mode#device) to simulate different device sizes and formats.

To ensure a smooth process, review the [Best practices for creating Web Stories](web-stories-creation-best-practices.md).

[video](https://www.youtube.com/watch?v=uzRHCXKQZY4)

## Make sure the Web Story is valid AMP {#valid-amp}

After you've developed the story, make sure the Web Story is valid AMP. A valid AMP story adheres to various [AMP specifications](https://amp.dev/documentation/guides-and-tutorials/learn/webstory_technical_details/). This provides optimal performance and the best experience. You can use the following tools to check that your Web Story is valid AMP:

- [Web Stories Google Test Tool](https://search.google.com/test/amp): Check that the Web Story is valid.
- [URL Inspection Tool](https://support.google.com/webmasters/answer/9012289): Check that the Web Story is valid AMP and the Google indexing status of a URL.
- [AMP Linter](https://github.com/ampproject/amp-toolbox/tree/main/packages/linter): Validate Web Stories during development using the command line.

## Verify metadata {#metadata}

To make your Web Stories eligible to appear on Google Search or Google Discover, supply the necessary metadata so your Web Story appears correctly in the preview.

1. Refer to the [full list of metadata](https://amp.dev/documentation/components/amp-story/#metadata-guidelines).
2. Verify that your Web Story preview appears correctly in the [Web Stories Google Test Tool](https://search.google.com/test/amp).

Remember that the following fields are required on every Web Story: `publisher-logo-src`, `poster-portrait-src`, `title`, and `publisher`.

![Remember that the following fields are required on every Web Story: publisher-logo-src, poster-portrait-src, title, and publisher.](https://developers.google.com/static/search/docs/images/web-stories-fields.png)

## Check if the Web Story is indexed {#indexed}

Check to see if Google Search has indexed your Web Story. Use the [URL Inspection Tool](https://support.google.com/webmasters/answer/9012289) to submit individual URLs or review status using [Page Indexing report](../crawling-indexing/ask-google-to-recrawl.md) or [Sitemaps report](https://support.google.com/webmasters/answer/7440203). If your Web Story isn't indexed:

1. To make it easier for Google to discover your Web Story, link to your Web Stories from your site or add your Web Story URL to your sitemap.

2. All Web Stories must be canonical. Make sure that each Web Story has a [`link rel="canonical"`](https://amp.dev/documentation/guides-and-tutorials/optimize-and-measure/discovery/) to itself. For example: `<link rel="canonical" href="https://www.example.com/url/to/webstory.html">`

   > [!NOTE]
   > If there are multiple versions of the same story in different languages, make sure to [tell Google about localized versions](../specialty/international/localized-versions.md).

3. Check that the Web Story URL isn't [blocked from Googlebot](../crawling-indexing.md) in your robots.txt file or by a `noindex` tag.
