---
source: https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
updated: 2026-12-04
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 32 Googlebot
- 73 Googlebot Image
- 101 Googlebot Video
- 129 Googlebot News
- 155 Google-InspectionTool
- 192 GoogleOther
- 224 GoogleOther-Image
- 252 GoogleOther-Video
- 280 Google-CloudVertexBot
- 308 Google-Extended
- 335 A note about Chrome/W.X.Y.Z in user agents
<!-- end of contents -->

# List of Google's common crawlers and user agents {#list-of-googles-common-crawlers-and-user-agents}

Google's common crawlers and user agents are used to find information for building Google's search indexes, perform other product specific crawls, and for analysis. They always obey [robots.txt rules](../robots-txt/robots-txt-spec.md) when crawling automatically. The general [technical properties](overview-google-crawlers.md#crawl-technical-props) of Google's crawlers also apply to the common crawlers.

The common crawlers generally crawl from the IP ranges published in the [common-crawlers.json](https://developers.google.com/static/crawling/ipranges/common-crawlers.json) object, and the reverse DNS mask of their hostname matches `crawl-***-***-***-***.googlebot.com` or `geo-crawl-***-***-***-***.geo.googlebot.com`.

The following list shows the common crawlers and user agents, their user agent strings as they appear in the HTTP requests, their user agent tokens for the `User-agent:` line in robots.txt, and the products that are affected by crawl preferences for the crawler. Some crawlers have more than one user agent token; you need to match only one crawler token for a rule to apply. The list is not exhaustive, it only covers the requestors that are more likely to show up in log files and that we've received questions about.

> [!CAUTION]
> **Caution**: The HTTP user agent string can be spoofed. [Learn how to verify if a request is from Google](verify-google-requests.md).

## [Googlebot](../../../search/docs/crawling-indexing/googlebot.md) {#googlebot}

- **`User-Agent` in HTTP requests**

  - Googlebot Smartphone

    ```
    Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/W.X.Y.Z Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)
    ```
    <!-- links in this code: [Chrome/W.X.Y.Z](#user_agent_version) -->

  - Googlebot Desktop

    ```
    Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Googlebot/2.1; +http://www.google.com/bot.html) Chrome/W.X.Y.Z Safari/537.36
    ```
    <!-- links in this code: [Chrome/W.X.Y.Z](#user_agent_version) -->

    Rarely:

    - `Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)`
    - `Googlebot/2.1 (+http://www.google.com/bot.html)`

- **robots.txt**

  - User-agent token in robots.txt

    `Googlebot`

  - Example robots.txt group

    ```
    user-agent: Googlebot
    allow: /archive/1Q84
    disallow: /archive
    ```

- **Affected products**

  Crawling preferences addressed to the `Googlebot` user agent affect Google Search (including Discover and all Google Search features), as well as other products such as Google Images, Video mode, Google News, and Discover.

## Googlebot Image {#googlebot-image}

- **User-Agent in HTTP requests**

  ```
  Googlebot-Image/1.0
  ```

- **robots.txt**

  - User-agent token in robots.txt

    `Googlebot-Image`

    `Googlebot`

  - Example robots.txt group

    ```
    user-agent: Googlebot-Image
    allow: /archive/1Q84
    disallow: /archive/moons.jpg
    ```

- **Affected products**

  Crawling preferences addressed to the `Googlebot-Image` user agent affect Google Images, Discover, Video mode, and all features in Google Search where images, logos, and favicons are presented.

## Googlebot Video {#googlebot-video}

- **User-Agent in HTTP requests**

  ```
  Googlebot-Video/1.0
  ```

- **robots.txt**

  - User-agent token in robots.txt

    `Googlebot-Video`

    `Googlebot`

  - Example robots.txt group

    ```
    user-agent: Googlebot-Video
    allow: /archive/1Q84
    disallow: /archive/
    ```

- **Affected products**

  Crawling preferences addressed to the `Googlebot-Video` user agent affect video-related Google Search features and other products dependent on videos.

## Googlebot News {#googlebot-news}

- **User-Agent in HTTP requests**

  Googlebot-news doesn't have a separate HTTP request user agent string. Crawling is done with [various Googlebot user agent strings](#googlebot).

- **robots.txt**

  - User-agent token in robots.txt

    `Googlebot-News`

    `Googlebot`

  - Example robots.txt group

    ```
    user-agent: Googlebot-News
    allow: /archive/1Q84
    disallow: /archive/
    ```

- **Affected products**

  Crawling preferences addressed to the `Googlebot-News` user agent affect the Google News product, including [news.google.com](https://news.google.com/) and the Google News app.

## Google-InspectionTool {#google-inspection-tool}

- **User-Agent in HTTP requests**

  - Desktop agent

    ```
    Mozilla/5.0 (compatible; Google-InspectionTool/1.0)
    ```

  - Mobile agent

    ```
    Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/W.X.Y.Z Mobile Safari/537.36 (compatible; Google-InspectionTool/1.0)
    ```
    <!-- links in this code: [Chrome/W.X.Y.Z](#user_agent_version) -->

- **robots.txt**

  - User-agent token in robots.txt

    `Google-InspectionTool`

    `Googlebot`

  - Example robots.txt group

    ```
    user-agent: Google-InspectionTool
    allow: /archive/1Q84
    disallow: /archive/
    ```

- **Affected products**

  Crawling preferences addressed to the `Google-InspectionTool` user agent affect Search testing tools such as the [Rich Result Test](https://search.google.com/test/rich-results) and [URL inspection](https://support.google.com/webmasters/answer/9012289) in Search Console. It has no effect on Google Search or other products.

## GoogleOther {#googleother}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/W.X.Y.Z Mobile Safari/537.36 (compatible; GoogleOther)
  ```
  <!-- links in this code: [Chrome/W.X.Y.Z](#user_agent_version) -->

  ```
  Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GoogleOther) Chrome/W.X.Y.Z Safari/537.36
  ```
  <!-- links in this code: [Chrome/W.X.Y.Z](#user_agent_version) -->

- **robots.txt**

  - User-agent token in robots.txt

    `GoogleOther`

  - Example robots.txt group

    ```
    user-agent: GoogleOther
    allow: /archive/1Q84
    disallow: /archive/
    ```

- **Affected products**

  Crawling preferences addressed to the `GoogleOther` user agent don't affect any specific product. GoogleOther is the generic crawler that may be used by various product teams for fetching publicly accessible content from sites. For example, it may be used for one-off crawls for internal research and development.

## GoogleOther-Image {#googleother-image}

- **User-Agent in HTTP requests**

  ```
  GoogleOther-Image/1.0
  ```

- **robots.txt**

  - User-agent token in robots.txt

    `GoogleOther-Image`

    `GoogleOther`

  - Example robots.txt group

    ```
    user-agent: GoogleOther-Image
    allow: /archive/1Q84
    disallow: /archive/moon.jpg
    ```

- **Affected products**

  Crawling preferences addressed to the `GoogleOther-Image` user agent don't affect any specific product, similar to GoogleOther. GoogleOther-Image is the version of GoogleOther optimized for fetching publicly accessible image URLs.

## GoogleOther-Video {#googleother-video}

- **User-Agent in HTTP requests**

  ```
  GoogleOther-Video/1.0
  ```

- **robots.txt**

  - User-agent token in robots.txt

    `GoogleOther-Video`

    `GoogleOther`

  - Example robots.txt group

    ```
    user-agent: GoogleOther-Video
    allow: /archive/1Q84
    disallow: /archive
    ```

- **Affected products**

  Crawling preferences addressed to the `GoogleOther-Video` user agent don't affect any specific product, similar to GoogleOther. GoogleOther-Video is the version of GoogleOther optimized for fetching publicly accessible video URLs.

## Google-CloudVertexBot {#google-cloudvertexbot}

- **User-Agent substring in HTTP requests**

  ```
  Google-CloudVertexBot
  ```

- **robots.txt**

  - User-agent token in robots.txt

    `Google-CloudVertexBot`

    `Googlebot`

  - Example robots.txt group

    ```
    user-agent: Google-CloudVertexBot
    allow: /archive/1Q84
    disallow: /archive/
    ```

- **Affected products**

  Crawling preferences addressed to the `Google-CloudVertexBot` user agent affect crawls requested by the site owners' for building [Vertex AI Agents](https://cloud.google.com/generative-ai-app-builder/docs/prepare-data#website). It has no effect on Google Search or other products.

## [Google-Extended](../google-extended.md) {#google-extended}

- **User-Agent in HTTP requests**

  Google-Extended doesn't have a separate HTTP request user agent string. Crawling is done with existing Google user agent strings; the robots.txt user-agent token is used in a control capacity.

- **robots.txt**

  - User-agent token in robots.txt

    `Google-Extended`

  - Example robots.txt group

    ```
    user-agent: Google-Extended
    allow: /archive/1Q84
    disallow: /archive/
    ```

- **Affected products**

  Learn more [about Google-Extended](../google-extended.md) and its effect on crawled content.

> [!NOTE]
> **Note**: Google intends to support the [shared machine-readable training preference signal](https://developers.google.com/search/blog/2026/10/ai-training-control) (with "`user-agent: __usage_ai-training`") in early 2027.

## A note about Chrome/W.X.Y.Z in user agents {#user_agent_version}

The string **Chrome/W.X.Y.Z** in the user agent strings in the list is a placeholder that represents the version of the Chrome browser used by that user agent: for example, `41.0.2272.96`. This version number increases over time to [match the latest Chromium release version used by Googlebot](https://developers.google.com/search/blog/2019/05/the-new-evergreen-googlebot).

If you are searching your logs or filtering your server for a user agent with this pattern, use wildcards for the version number rather than specifying an exact version number.
