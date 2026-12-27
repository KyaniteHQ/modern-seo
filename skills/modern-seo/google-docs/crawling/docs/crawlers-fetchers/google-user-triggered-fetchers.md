---
source: https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers
updated: 2026-11-27
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 38 APIs-Google
- 50 Chrome Web Store
- 62 Feedfetcher
- 74 Gemini Notebook
- 98 Google-Agent
- 121 Google App Engine
- 135 Google Apps Script
- 147 Google Cloud Tasks
- 159 Google Image Proxy
- 171 Google Lens
- 183 Google Messages
- 195 Google Pinpoint
- 207 Google Publisher Center
- 219 Google Read Aloud
- 243 Google Site Verifier
- 255 Google Web Preview
- 268 PageSpeed Insights
<!-- end of contents -->

# List of Google user-triggered fetchers {#list-of-google-user-triggered-fetchers}

User-triggered fetchers are initiated by users to perform a fetching function within a Google product. For example, [Google Site Verifier](https://support.google.com/webmasters/answer/9008080) acts on a user's request, or a site hosted on Google Cloud (GCP) has a feature that allows the site's users to retrieve an external RSS feed. Because the fetch was requested by a user, these fetchers generally ignore robots.txt rules. The general [technical properties](overview-google-crawlers.md#crawl-technical-props) of Google's crawlers also apply to the user-triggered fetchers.

The IP ranges the user-triggered fetchers use are published in the [user-triggered-fetchers.json](https://developers.google.com/static/crawling/ipranges/user-triggered-fetchers.json), [user-triggered-fetchers-google.json](https://developers.google.com/static/crawling/ipranges/user-triggered-fetchers-google.json), and [user-triggered-agents.json](https://developers.google.com/static/crawling/ipranges/user-triggered-agents.json) objects. The user-triggered fetchers' reverse DNS mask, depending on whether the fetcher is Google or user owned, matches `***-***-***-***.gae.googleusercontent.com` or `google-proxy-***-***-***-***.google.com` respectively.

The following list shows the user-triggered fetchers, their user agent strings as they appear in the HTTP requests, and the products they are associated with. The list is not exhaustive, it only covers the requestors that are more likely to show up in log files and that we've received questions about.

> [!CAUTION]
> **Caution**: The user agent string can be spoofed. [Learn how to verify if a request is from Google](verify-google-requests.md).

## [APIs-Google](apis-user-agent.md) {#apis-google}

- **User-Agent in HTTP requests**

  ```
  APIs-Google; (+https://developers.google.com/webmasters/APIs-Google.html)
  ```

- **Associated products**

  `APIs-Google` delivers webhook push notifications configured by developers in Google Cloud and Google Workspace APIs, such as [Pub/Sub push subscriptions](https://cloud.google.com/pubsub/docs/push) and [Google Drive resource change notifications](https://developers.google.com/workspace/drive/api/guides/push).

## Chrome Web Store {#google-cws}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (compatible; Google-CWS)
  ```

- **Associated products**

  The Chrome Web Store fetcher requests URLs that developers provide in the metadata of their Chrome extensions and themes.

## [Feedfetcher](feedfetcher.md) {#feedfetcher}

- **User-Agent in HTTP requests**

  ```
  FeedFetcher-Google; (+http://www.google.com/feedfetcher.html)
  ```

- **Associated products**

  Feedfetcher is used for crawling RSS or Atom feeds for Google News and WebSub.

## Gemini Notebook {#gemini-notebook}

- **User-Agent in HTTP requests**

  - Mobile agent

    ```
    Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Mobile Safari/537.36 (compatible; Google-GeminiNotebook; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-gemininotebook)
    ```

  - Desktop agent

    ```
    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36 (compatible; Google-GeminiNotebook; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-gemininotebook)
    ```

  - Former agent (supported until August 2026)

    `Google-NotebookLM`

- **Associated products**

  The Gemini Notebook fetcher requests individual URLs that [Gemini Notebook](https://notebook.google/) users have provided as sources for their projects.

## Google-Agent {#google-agent}

- **User-Agent in HTTP requests**

  - Mobile agent

    ```
    Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/W.X.Y.Z Mobile Safari/537.36 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)
    ```

  - Desktop agent

    ```
    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko; compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent) Chrome/W.X.Y.Z Safari/537.36
    ```

- **Associated products**

  Google-Agent is used by agents hosted on Google infrastructure to navigate the web and perform actions upon user request. It uses IP ranges from [user-triggered-agents.json](https://developers.google.com/static/crawling/ipranges/user-triggered-agents.json).

> [!NOTE]
> **Note**: Google is also experimenting with the [Web Bot Auth protocol](https://datatracker.ietf.org/doc/draft-meunier-web-bot-auth-architecture/), using the `https://agent.bot.goog` identity. Learn more about how to [authenticate requests with Web Bot Auth](web-bot-auth.md).

## Google App Engine {#appengine-google}

- **User-Agent in HTTP requests**

  ```
  AppEngine-Google; (+http://code.google.com/appengine; appid: APPID)
  ```

  Appended to any custom `User-Agent` set by the app.

- **Associated products**

  Requests initiated by applications hosted on Google App Engine Standard Environment using the [URL Fetch service](https://cloud.google.com/appengine/docs/standard/services/urlfetch/outbound-requests), where `APPID` identifies the App Engine project. To report abusive requests from an App Engine app, use the [Report suspected abuse on Google Cloud](https://support.google.com/code/contact/cloud_platform_report) form and include the `appid` value (`https://APPID.appspot.com`, omitting any `s~` prefix), source IP address, and timestamp.

## Google Apps Script {#google-apps-script}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (compatible; Google-Apps-Script; beanserver; +https://script.google.com; id: SCRIPT_ID)
  ```

- **Associated products**

  Google Apps Script fetches external URLs and APIs on behalf of user-created scripts calling the [`UrlFetchApp`](https://developers.google.com/apps-script/reference/url-fetch) service across Google Workspace. To report abusive requests, use the [Report suspected abuse on Google Cloud](https://support.google.com/code/contact/cloud_platform_report) form and include the full `User-Agent` string (with `id: SCRIPT_ID`), source IP address, and timestamp.

## Google Cloud Tasks {#google-cloud-tasks}

- **User-Agent in HTTP requests**

  ```
  Google-Cloud-Tasks
  ```

- **Associated products**

  Google Cloud Tasks dispatches asynchronous HTTP requests and scheduled webhooks to target endpoints configured by developers in [Cloud Tasks HTTP target queues](https://cloud.google.com/tasks/docs/creating-http-target-tasks).

## Google Image Proxy {#google-image-proxy}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (Windows NT 5.1; rv:11.0) Gecko Firefox/11.0 (via ggpht.com GoogleImageProxy)
  ```

- **Associated products**

  Google Image Proxy fetches external images embedded in emails and documents when a user opens them (for example, [images in emails on Gmail](https://support.google.com/a/answer/3299041) to protect users from image-based security and privacy risks).

## Google Lens {#google-lens}

- **User-Agent in HTTP requests**

  ```
  Google-Lens
  ```

- **Associated products**

  The `Google-Lens` fetcher requests URLs that users provide when searching with Google Lens and Google Search (for example, submitting an image URL as input).

## Google Messages {#google-messages}

- **User-Agent in HTTP requests**

  ```
  GoogleMessages
  ```

- **Associated products**

  Google Messages fetcher is used to generate link previews for URLs sent in chat messages.

## Google Pinpoint {#google-pinpoint}

- **User-Agent in HTTP requests**

  ```
  Google-Pinpoint
  ```

- **Associated products**

  The `Google-Pinpoint` fetcher requests individual URLs that [Pinpoint](https://support.google.com/pinpoint/answer/11948320) users specified as sources for their personal collections of documents.

## Google Publisher Center {#googleproducer}

- **User-Agent in HTTP requests**

  ```
  GoogleProducer; (+https://developers.google.com/search/docs/crawling-indexing/google-producer)
  ```

- **Associated products**

  Google Publisher Center fetches and processes [feeds that publishers explicitly supplied](https://support.google.com/news/publisher-center/answer/9545414) for use in Google News landing pages.

## [Google Read Aloud](read-aloud-user-agent.md) {#google-read-aloud}

- **User-Agent in HTTP requests**

  - Mobile agent

    ```
    Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Mobile Safari/537.36 (compatible; Google-Read-Aloud; +https://support.google.com/webmasters/answer/1061943)
    ```

  - Desktop agent

    ```
    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36 (compatible; Google-Read-Aloud; +https://support.google.com/webmasters/answer/1061943)
    ```

  - Former agent (deprecated)

    `google-speakr`

- **Associated products**

  Upon user request, Google Read Aloud [fetches and reads out web pages using text-to-speech (TTS)](read-aloud-user-agent.md).

## [Google Site Verifier](https://support.google.com/webmasters/answer/9008080) {#google_site_verifier}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (compatible; Google-Site-Verification/1.0)
  ```

- **Associated products**

  Google Site Verifier fetches Search Console verification tokens.

## Google Web Preview {#google-web-preview}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko; Google Web Preview) Chrome/W.X.Y.Z Safari/537.36
  ```
  <!-- links in this code: [Chrome/W.X.Y.Z](google-common-crawlers.md#user_agent_version) -->

- **Associated products**

  Google Web Preview fetches web pages on demand to generate link preview thumbnails when users attach or share URLs in Google products such as [Google Classroom](https://support.google.com/edu/classroom/answer/6020279).

## PageSpeed Insights {#chrome-lighthouse}

- **User-Agent in HTTP requests**

  - Mobile agent

    ```
    Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/W.X.Y.Z Mobile Safari/537.36 Chrome-Lighthouse
    ```
    <!-- links in this code: [Chrome/W.X.Y.Z](google-common-crawlers.md#user_agent_version) -->

  - Desktop agent

    ```
    Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/W.X.Y.Z Safari/537.36 Chrome-Lighthouse
    ```
    <!-- links in this code: [Chrome/W.X.Y.Z](google-common-crawlers.md#user_agent_version) -->

- **Associated products**

  The PageSpeed Insights user agent fetches web pages and their subresources when a user runs a performance and quality audit in [PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about) ([pagespeed.web.dev](https://pagespeed.web.dev/)).
