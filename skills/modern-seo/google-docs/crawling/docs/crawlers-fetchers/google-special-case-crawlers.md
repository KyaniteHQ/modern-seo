---
source: https://developers.google.com/crawling/docs/crawlers-fetchers/google-special-case-crawlers
updated: 2026-12-04
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 38 AdsBot
- 66 AdsBot Mobile Web
- 95 Google-analytics-postbacks
- 111 Google-Calendar-Importer
- 127 GoogleDocs
- 143 Google-Edu
- 159 Google-Safety
- 175 Google StoreBot
- 213 `Mediapartners-Google`
- 249 Pageburst
- 274 PlayStore-Google
- 295 Retired special-case crawlers
  - 299 AdsBot Mobile Web
  - 319 Duplex on the web
  - 339 Google Favicon
  - 355 Mobile Apps Android
  - 375 Web Light
<!-- end of contents -->

# List of Google's special-case crawlers {#list-of-googles-special-case-crawlers}

The special-case crawlers are used by specific Google products where there's an agreement between the crawled site and the product about the crawl process. For example, `AdsBot` ignores the global robots.txt user agent (`*`) with the ad publisher's permission. The general [technical properties](overview-google-crawlers.md#crawl-technical-props) of Google's crawlers also apply to the special-case crawlers.

The special-case crawlers may ignore robots.txt rules and so they operate from a different IP range than the common crawlers. The IP ranges are published in the [special-crawlers.json](https://developers.google.com/static/crawling/ipranges/special-crawlers.json) object. The special-case crawlers' reverse DNS mask matches `rate-limited-proxy-***-***-***-***.google.com`.

The following list shows the special-case crawlers, their user agent strings as they appear in the HTTP requests, their user agent tokens for the `User-agent:` line in robots.txt, and the products that are affected by crawl preferences for the crawler. The list is not exhaustive, it only covers the requestors that are more likely to show up in log files and that we've received questions about.

> [!CAUTION]
> **Caution**: The user agent string can be spoofed. [Learn how to verify if a requestor is from Google](verify-google-requests.md).

## AdsBot {#adsbot}

- **User-Agent in HTTP requests**

  ```
  AdsBot-Google (+http://www.google.com/adsbot.html)
  ```

- **robots.txt**

  - User-agent token in robots.txt

    `AdsBot-Google`

    The global user agent (`*`) is ignored.

  - Example robots.txt group

    ```
    user-agent: AdsBot-Google
    allow: /archive/1Q84
    disallow: /archive/
    ```

- **Affected products**

  Crawling preferences addressed to the `AdsBot-Google` user agent affect Google Ads' ability to check [web page ad quality](https://support.google.com/google-ads/answer/2404197).

## AdsBot Mobile Web {#adsbot-mobile-web}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/W.X.Y.Z Mobile Safari/537.36 (compatible; AdsBot-Google-Mobile; +http://www.google.com/mobile/adsbot.html)
  ```
  <!-- links in this code: [Chrome/W.X.Y.Z](google-common-crawlers.md#user_agent_version) -->

- **robots.txt**

  - User-agent token in robots.txt

    `AdsBot-Google-Mobile`

    The global user agent (`*`) is ignored.

  - Example robots.txt group

    ```
    user-agent: AdsBot-Google-Mobile
    allow: /archive/1Q84
    disallow: /archive/
    ```

- **Affected products**

  Crawling preferences addressed to the `AdsBot-Google-Mobile` user agent affect Google Ads' ability to check [web page ad quality](https://support.google.com/google-ads/answer/2404197).

## Google-analytics-postbacks {#google-analytics-postbacks}

- **User-Agent in HTTP requests**

  ```
  Google-analytics-postbacks
  ```

- **robots.txt**

  The `Google-analytics-postbacks` user agent ignores robots.txt rules.

- **Affected products**

  The `Google-analytics-postbacks` user agent delivers [attribution postback requests](https://support.google.com/analytics/answer/12949019) from Google Analytics to configured ad network endpoints when conversion events occur.

## Google-Calendar-Importer {#google-calendar-importer}

- **User-Agent in HTTP requests**

  ```
  Google-Calendar-Importer
  ```

- **robots.txt**

  The `Google-Calendar-Importer` user agent ignores robots.txt rules.

- **Affected products**

  The `Google-Calendar-Importer` user agent periodically fetches and refreshes external calendar feeds (`.ics`) subscribed to by Google Calendar users.

## GoogleDocs {#googledocs}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (compatible; GoogleDocs; apps-spreadsheets; +http://docs.google.com)
  ```

- **robots.txt**

  The `GoogleDocs` user agent ignores robots.txt rules.

- **Affected products**

  The `GoogleDocs` user agent powers Google Sheets functions that fetch data from user-specified web URLs, such as [`IMPORTHTML`](https://support.google.com/docs/answer/3093339).

## Google-Edu {#google-edu}

- **User-Agent in HTTP requests**

  ```
  Google-Edu
  ```

- **robots.txt**

  The `Google-Edu` user agent ignores robots.txt rules.

- **Affected products**

  The `Google-Edu` user agent verifies institutional domains submitted by administrators [applying for Google Workspace for Education](https://support.google.com/a/answer/134628).

## Google-Safety {#google-safety}

- **User-Agent in HTTP requests**

  ```
  Google-Safety
  ```

- **robots.txt**

  The Google-Safety user agent ignores robots.txt rules.

- **Affected products**

  The Google-Safety user agent handles abuse-specific crawling, such as malware discovery for publicly posted links on Google properties. As such it's unaffected by crawling preferences.

## [Google StoreBot](https://support.google.com/merchants/answer/13294660) {#google-storebot}

- **User-Agent in HTTP requests**

  - Desktop agent

    ```
    Mozilla/5.0 (X11; Linux x86_64; Storebot-Google/1.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/W.X.Y.Z Safari/537.36
    ```
    <!-- links in this code: [Chrome/W.X.Y.Z](google-common-crawlers.md#user_agent_version) -->

  - Mobile agent

    ```
    Mozilla/5.0 (Linux; Android 10.0; Pixel 2 Build/OPD3.170816.012; Storebot-Google/1.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/W.X.Y.Z Mobile Safari/537.36
    ```
    <!-- links in this code: [Chrome/W.X.Y.Z](google-common-crawlers.md#user_agent_version) -->

- **robots.txt**

  - User-agent token in robots.txt

    `Storebot-Google`

    `Storebot-Google` may ignore robots.txt rules (including the global `*` user agent) when crawling merchant sites under [Google Merchant Center](https://support.google.com/merchants/answer/13294660) agreements.

  - Example robots.txt group

    ```
    user-agent: Storebot-Google
    allow: /archive/1Q84
    disallow: /archive/konbini
    ```

- **Affected products**

  Crawling preferences addressed to the `Storebot-Google` user agent affect all surfaces of Google Shopping (for example, the Shopping tab in Google Search and [Google Shopping](https://shopping.google.com/)).

## `Mediapartners-Google` {#mediapartners-google}

- **User-Agent in HTTP requests**

  - Desktop agent

    ```
    Mediapartners-Google
    ```

  - Mobile agent

    ```
    (Various mobile device types) (compatible; Mediapartners-Google/2.1; +http://www.google.com/bot.html)
    ```

- **robots.txt**

  - User-agent token in robots.txt

    `Mediapartners-Google`

    The global user agent (`*`) is ignored.

  - Example robots.txt group

    ```
    user-agent: Mediapartners-Google
    allow: /archive/1Q84
    disallow: /archive/
    ```

- **Affected products**

  The `Mediapartners-Google` crawler visits participating sites in order to provide them with relevant ads. Crawling preferences addressed to the `Mediapartners-Google` user agent affect various ad-related Google products (for example, [Google AdSense](https://support.google.com/adsense/answer/99376) and [Google Ad Manager](https://support.google.com/admanager/answer/6023726)).

## Pageburst {#pageburst}

- **User-Agent in HTTP requests**

  - Desktop agent

    ```
    Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko; compatible; pageburst) Chrome/W.X.Y.Z Safari/537.36
    ```
    <!-- links in this code: [Chrome/W.X.Y.Z](google-common-crawlers.md#user_agent_version) -->

  - Mobile agent

    ```
    Mozilla/5.0 (iPad; CPU OS 9_1 like Mac OS X) AppleWebKit/601.1 (KHTML, like Gecko; compatible; pageburst) CriOS/79.0.3945.117 Mobile/13B143 Safari/601.1.46
    ```

- **robots.txt**

  The `pageburst` user agent ignores robots.txt rules.

- **Affected products**

  The `pageburst` user agent renders web pages for Google Ads quality, landing-page safety, and page understanding. It's unaffected by crawling preferences.

## PlayStore-Google {#playstore-google}

- **User-Agent in HTTP requests**

  ```
  PlayStore-Google
  ```

  ```
  Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/W.X.Y.Z Safari/537.36 PlayStore-Google
  ```
  <!-- links in this code: [Chrome/W.X.Y.Z](google-common-crawlers.md#user_agent_version) -->

- **robots.txt**

  The `PlayStore-Google` user agent ignores robots.txt rules.

- **Affected products**

  The `PlayStore-Google` user agent fetches and validates various developer-submitted URLs in [Google Play Store app listings](https://support.google.com/googleplay/android-developer/answer/9859455).

## Retired special-case crawlers {#retired-special-case-crawlers}

The following special-case crawlers are no longer in use, and are only noted here for historical reference.

### AdsBot Mobile Web {#adsbot-mobile-web_1}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.2 Mobile/15E148 Safari/604.1 (compatible; AdsBot-Google-Mobile; +http://www.google.com/mobile/adsbot.html)
  ```

- **robots.txt**

  - User-agent token in robots.txt

    `AdsBot-Google-Mobile`

    The global user agent (`*`) is ignored.

- **Affected products**

  Crawling preferences addressed to the `AdsBot-Google-Mobile` user agent affected Google Ads' ability to check iPhone [web page ad quality](https://support.google.com/google-ads/answer/2404197).

### Duplex on the web {#duplex}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (Linux; Android 11; Pixel 2; DuplexWeb-Google/1.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/86.0.4240.193 Mobile Safari/537.36
  ```

- **robots.txt**

  - User-agent token in robots.txt

    `DuplexWeb-Google`

    Duplex on the web may ignore the `*` wildcard.

- **Affected products**

  Supported the Duplex on the web service.

### [Google Favicon](../../../search/docs/appearance/favicon-in-search.md) {#google-favicon}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/49.0.2623.75 Safari/537.36 Google Favicon
  ```

- **robots.txt**

  - User-agent token in robots.txt

    `Googlebot-Image`

    `Googlebot`

### Mobile Apps Android {#mobile-apps-android}

- **User-Agent in HTTP requests**

  ```
  AdsBot-Google-Mobile-Apps
  ```

- **robots.txt**

  - User-agent token in robots.txt

    `AdsBot-Google-Mobile-Apps`

    The `AdsBot-Google-Mobile-Apps` user agent obeyed [`AdsBot-Google`](#adsbot) robots rules, but ignored the global user agent (`*`).

- **Affected products**

  Crawling preferences addressed to the `AdsBot-Google-Mobile-Apps` user agent affect Google Ads' ability to check Android app page [ad quality](https://support.google.com/google-ads/answer/2404197).

### Web Light {#weblight}

- **User-Agent in HTTP requests**

  ```
  Mozilla/5.0 (Linux; Android 4.2.1; en-us; Nexus 5 Build/JOP40D) AppleWebKit/535.19 (KHTML, like Gecko; googleweblight) Chrome/38.0.1025.166 Mobile Safari/535.19
  ```

- **robots.txt**

  - User-agent token in robots.txt

    `googleweblight`

    The `googleweblight` user agent was used only for explicit browse requests of a human visitor, and so it ignored robots.txt rules, which are used to block automated crawling requests.

- **Affected products**

  The Web Light user agent checked for the presence of the `no-transform` header whenever a user clicked your page in Search under appropriate conditions.
