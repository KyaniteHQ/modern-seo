---
source: https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console
updated: 2026-01-07
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 28 About Google Analytics and Search Console
  - 38 Comparing data in Google Analytics and Search Console
- 55 Monitor your Google organic search traffic in Looker Studio
  - 61 Set up the dashboard
  - 76 Understanding the dashboard
    - 80 Filters and data controls
    - 101 Metrics
    - 135 Charts
- 158 Investigate more deeply in Google Analytics and Search Console
- 169 Understanding data discrepancies between Google Analytics and Search Console
  - 176 Main reasons for a big discrepancy in clicks and sessions
- 219 Resources for using Search Console and Google Analytics together
<!-- end of contents -->

# Using Search Console and Google Analytics data for SEO {#using-search-console-and-google-analytics-data-for-seo}

[video](https://www.youtube.com/watch?v=ViwW9D-brTQ)

Using [Search Console](search-console-start.md) and [Google Analytics](https://developers.google.com/analytics) together can give you a more comprehensive picture of how your audience discovers and experiences your website, which can help you make more informed decisions as you work on your site's SEO. This guide explains how to use [Looker Studio](https://support.google.com/looker-studio/answer/6283323) to monitor metrics from Search Console and Google Analytics, visualize the data together, and troubleshoot data discrepancies between the tools.

## About Google Analytics and Search Console {#about-tools}

Using both of these tools together can help you understand your audience better, and how they experience your website (before and after they land on your site). It can give you a quick idea of how your site is performing on Google Search and how it relates to other traffic sources.

- **Search Console**: Provides data about **how your website is performing in Google Search results**, such as how many times your website shows up in search results (impressions), how many times people click to visit your site from Search (clicks), which search terms bring people to your website (queries), and more. It focuses on activity that happened before a person arrived at your website from Google Search.
- **Google Analytics**: Provides data about **visitors' interactions with your website**, such as which pages they visit, how long they stay, and what actions they take. It also shows you data about where your audience is coming from, which can help you measure the effectiveness of your traffic channels, like email, referrals from other websites or social platforms, paid search, and organic search.

> [!NOTE]
> **Just getting started?** You'll need Search Console and Google Analytics accounts to get started. If you don't have one already, learn how to [verify your site in Search Console](https://support.google.com/webmasters/answer/9008080) and [set up Google Analytics](https://support.google.com/analytics/answer/9304153).

### Comparing data in Google Analytics and Search Console {#comparing-data}

Comparing Search Console performance data with Google Analytics organic traffic can be particularly helpful when attributing conversions (such as ecommerce transactions, newsletter signups, lead generation form fill) to Google Search traffic. However, these tools use different metrics and systems, which means the data won't match completely and you'll have access to more metrics when you visit each tool.

To get an idea of the general pattern of your data, we recommend focusing on these two metrics, as they're the most comparable:

- **Search Console Clicks**

  A [click](https://support.google.com/webmasters/answer/7042828#click) happens when a person clicks on a link in a Google Search result leading to your website.

  **Google Analytics Sessions**

  A [session](https://support.google.com/analytics/answer/9191807) is a period of time during which a user interacts with your website or app.

> [!CAUTION]
> Clicks and sessions are calculated differently, which means that when you compare the data, you'll likely see different numbers. To learn more about why the numbers are different, read the section on [understanding data discrepancies](#discrepancies).

## Monitor your Google organic search traffic in Looker Studio {#monitor}

[video](https://www.youtube.com/watch?v=3ezmohvavzI)

Using Looker Studio, you can visualize your site's organic search traffic from both Search Console and Google Analytics in one view. To start monitoring with your own data, you can use our [Looker Studio dashboard template](https://lookerstudio.google.com/reporting/408e669d-07d1-4353-a1dc-94f06bde27ef/page/Hqrp/preview).

### Set up the dashboard {#set-up}

When you first open the dashboard template, you'll see several errors. This happens because you need to configure your own data before you can see the charts:

1. Open the [dashboard template](https://lookerstudio.google.com/reporting/408e669d-07d1-4353-a1dc-94f06bde27ef/page/Hqrp/preview).

2. Click **Use my own data**.

3. Configure your data sources:

   1. [Connect to Search Console](https://cloud.google.com/looker/docs/studio/connect-to-search-console) and choose **URL Impression** in the Tables panel.
   2. [Connect to Google Analytics](https://cloud.google.com/looker/docs/studio/connect-to-google-analytics).

4. Continue connecting each chart to its relevant data source.

### Understanding the dashboard {#understanding-dashboard}

The dashboard shows you Google Analytics and Search Console data side by side. To help you recognize each data source, the dashboard uses orange for Google Analytics and blue for Search Console in all charts.

#### Filters and data controls {#filters}

To better focus on Google organic Search traffic, the Google Analytics data is already filtered to include only sessions from `Session source = google` and `Session medium = organic`.

![Filtering the session source and session medium in Looker Studio](https://developers.google.com/static/search/docs/images/scga-session-source-medium.png)

> **Advanced tip**: If you want to blend or join the data to see per-query data, you could use the country, device, landing page dimensions. The most effective way to do it is through BigQuery, using [Search Console bulk exports](https://support.google.com/webmasters/answer/12917675) and [Google Analytics BigQuery exports](https://support.google.com/analytics/answer/9358801). You can also do it using the [Looker Studio blending feature](https://support.google.com/looker-studio/answer/9061421).

The dashboard includes the following filters and data controls to help you control your data effectively:

![Filters and data controls in Looker Studio](https://developers.google.com/static/search/docs/images/scga-filters-data-controls.png)

1. **[Data controls](https://support.google.com/datastudio/answer/7415591)**: Choose the Search Console and Google Analytics property you'd like to analyze. Toggling between properties can be particularly useful if you have access to multiple accounts and want to switch between them.

2. **Country and device**: Include or exclude countries and device categories.

   > [!NOTE]
   > To compare apples to apples, we recommend that you **pick the same filter for both data sources**. So if you're filtering Search Console to mobile devices in Australia, be sure to change your Google Analytics filters too.

3. **Date range**: Choose the date range you'd like to see in the dashboard. The default time range of the report is "last 28 days", but Search Console data can be delayed by a couple of days. You can always change the time range to suit your needs.

#### Metrics {#metrics}

The dashboard uses five metrics, which provide an overall picture of the volume and quality of your website's organic search traffic:

![Metrics in the Looker Studio dashboard: sessions, engagement rate, returning users, clicks and CTR](https://developers.google.com/static/search/docs/images/scga-metrics.png)

Metrics in the dashboard

- **1. Sessions**<br>(Google Analytics)

  A period of time during which a user interacts with your website. In the context of a website, a session starts when a user views a page or screen on your website and no session is active (for example, their previous session has timed out). This shows the volume of traffic on your website that is attributed to organic search. Learn more about [how sessions are counted](https://support.google.com/analytics/answer/9191807).

- **2. Engagement rate**<br>(Google Analytics)

  The percentage of sessions that engage with your content. An engaged session is one that meets any of the following criteria:

  - A session that had a [key event](https://support.google.com/analytics/answer/9355848)
  - A session that lasted longer than 10 seconds
  - A session that had 2 or more page views

  Learn more [about engagement rate](https://support.google.com/analytics/answer/11109416).

- **3. Returning users**<br>(Google Analytics)

  The percentage of users who have initiated at least one previous session and came back to your website. This shows whether people come back to your website through organic Search. Learn more [about returning users](https://support.google.com/analytics/answer/12253918).

- **4. Clicks**<br>(Search Console)

  The total number of clicks from Google Search results leading the user to your website. Learn more about [how clicks are counted](https://support.google.com/webmasters/answer/7042828#click).

- **5. Click-through rate (CTR)**<br>(Search Console)

  The click count divided by the impression count. This shows how often users who see your website on Google Search results click a link to visit it.

#### Charts {#charts}

The dashboard also includes several charts, which can help you better analyze how your audience is visiting your site when coming from Google organic search. Remember that orange is for Google Analytics data, and blue is for Search Console data.

These charts focus on patterns that can help you understand when something happens. The dashboard goal is not to dive deep into the data; it's for quickly spotting changes in traffic.

> Even though the sources of data are different, the general trends and patterns should be similar. If you see that the charts are significantly different, read through the [discrepancies section](#discrepancies).

![Charts in the Looker Studio dashboard: sessions and engagement rate over time, percentage of organic search traffic over time, clicks and CTR over time, top pages and queries by click and CTR, and top countries tables](https://developers.google.com/static/search/docs/images/scga-charts.png)

1. **Organic sessions and engagement rate over time**: Sessions show the volume of traffic you're getting from Search, and engagement rate shows the quality of the traffic; having both together is a good way to assess if your organic search traffic is doing well.

   - **If you see a big change in your organic traffic,** go to Search Console to analyze further, we have documentation explaining [what to do if you see a drop in traffic](debugging-search-traffic-drops.md).
   - **If you see a drop in engagement rates,** analyze your content and try to understand if you can make it more relevant to your organic search audience (for example by making sure that the page content is closely related to the queries your audience is using to find you).

2. **Percentage of organic search traffic over time**: There's no good or bad percentage, as this depends on your audience and your business. If the trend changes significantly, and the sessions and engagement chart did not, go to Google Analytics and review your [Traffic acquisition report](https://support.google.com/analytics/answer/12923437). Maybe some other traffic source is increasing or decreasing significantly, which could drive the organic search percentage up or down.

3. **Clicks and CTR over time**: Clicks and CTR show volume and quality of your performance on Google Search: they show if people click your site in search results and if your search [snippets](../appearance/snippet.md) are successful in persuading people to click through. If you see a change in your usual pattern, check which specific queries and pages [experienced a drop](debugging-search-traffic-drops.md) or a spike.

4. **Top pages and queries by click and CTR:** The specific pages and queries that are receiving the highest number of clicks. This and the country tables also include columns showing how much the metrics available changed from the previous period that was selected in the date range picker.

5. **Top countries tables**: If your site serves multiple countries or regions, it might be worth looking deeper into those stats. You can do that both in Google Analytics (using a [report filter](https://support.google.com/analytics/answer/11377859)) or in Search Console (using a [performance filter](https://support.google.com/webmasters/answer/7576553#filteringdata)); after you filter your data to include only a specific country, you can look for changes in pages or queries over time.

## Investigate more deeply in Google Analytics and Search Console {#investigate-more-deeply-in-google-analytics-and-search-console}

The source of truth for Search performance will always be Search Console, while the source of truth for behavior inside your site will be Google Analytics. The organic Google Search traffic dashboard can help you monitor your search traffic, but not necessarily to debug and find solutions for issues with your traffic (for that, you can access each tool directly).

In Google Analytics, the following reports are particularly useful for diving deeper and investigating your site's organic search performance:

- **[Traffic acquisition report](https://support.google.com/analytics/answer/12923437)**: Investigate the session sources. Here you can see how many sessions originated from the channel "Organic Search" and the source "Google". You can use this to understand more about your Google Search traffic, for example, which actions people took on your website, and if eventually they made a purchase or subscribed to your content.
- **[Landing page report](https://support.google.com/analytics/answer/12931766) with a filter to include only sessions from google organic**: This gives you an idea of how useful the page is to your organic traffic, and also how well the page does in terms of driving engagement and conversions on your website.

In Search Console, the Performance reports are the most useful for understanding traffic fluctuations. Start by reviewing the [Performance report common tasks](https://support.google.com/webmasters/answer/7576553#common_tasks) to understand the data, and if necessary, try [other reports available](search-console-start.md) in the tool.

## Understanding data discrepancies between Google Analytics and Search Console {#discrepancies}

When comparing the data between these tools, you will notice that even the most similar metrics—sessions and clicks—don't match exactly. Although the total counts don't match exactly, what's important is that the general trends have the same pattern. This section explains why there may be differences, and how to minimize larger discrepancies (if applicable).

- **Small discrepancy**: If the difference is small, you can ignore the discrepancies. Since the systems are different, it's normal and expected that the numbers will be a little different, and it's not something you need to fix.
- **Big discrepancy**: If the difference is considerable, look further into the [following reasons](#big-discrepancy). You may be able to minimize the difference, or at least pinpoint the reason why the numbers vary.

### Main reasons for a big discrepancy in clicks and sessions {#big-discrepancy}

When looking at the organic Google Search traffic dashboard, or when comparing sessions to clicks data exported from the tools, you might notice that you have a difference between Google Analytics and Search Console data. If you find a discrepancy in the data, check if any of the following scenarios apply to your site. There might be more than one reason depending on your site configurations, audience, and traffic composition.

> [!CAUTION]
> This list includes the most common issues, but some of these reasons can't be effectively debugged (due to the nature of the systems). However, knowing about them will help you make **reasonable inferences**.

Reasons for a big discrepancy in clicks and sessions

- **Implementation in Google Analytics**

  Google Analytics is a tool that lets you collect behavioral data by implementing a tag on your website or app — so it depends on what and how you implement it. In Google Analytics, there are implementation and configuration issues that can affect your data quality. For example, there could be pages on your website where the Analytics tag is missing. To make sure your Analytics is set up properly, follow the steps in the [set up guide](https://support.google.com/analytics/answer/9304153).

  On the other hand, Search Console is a tool that gives you access to Google Search data, which is processed by Google for all properties uniformly. This means that the way you configure your settings will have less impact on the data.

- **Cookies or tracking**

  If your site is asking users to accept tracking, and users opt out, that can skew Google Analytics data. Read this [introduction to user consent management](https://support.google.com/analytics/answer/12329599) to learn more about how to handle this from an Analytics perspective.

- **Timezone**

  You can choose your timezone in Google Analytics, but you can't customize that in Search Console, where the [default time zone is Pacific Time (PT)](https://support.google.com/webmasters/answer/7576553#timezone). This is particularly noticeable if you set your timezone in Google Analytics to a location that has a big offset from PT (for example, if your site primarily serves users in Australia).

- **Attribution**

  There are [three attribution models](https://support.google.com/analytics/answer/10596866) available to you in Google Analytics, while Search Console counts every click in Google Search. The closest attribution model available is the default model in Google Analytics.

- **Canonical URLs**

  Search Console [reports only on the Google Search canonical URL](https://support.google.com/webmasters/answer/7042828#url), whereas Google Analytics reports on any URL that includes the tracking code. That means that you'll likely see higher numbers of URLs in Google Analytics.

- **Traffic breakdowns**

  Search Console breaks down the traffic by web, image, video, news and Discover. These category breakdowns are different in Google Analytics.

- **Non-HTML pages**

  If your site has non-HTML pages (for example, PDFs), Search Console includes these pages by default if they're shown or clicked in Search. Your Google Analytics may not be configured to measure them — a good place to start is turning on the [enhanced measurement events.](https://support.google.com/analytics/answer/9216061)

- **Bot traffic**

  Google Analytics [automatically excludes traffic from known bots](https://support.google.com/analytics/answer/9888366) and spiders automatically, while Search Console doesn't necessarily filter them out.

## Resources for using Search Console and Google Analytics together {#resources}

If you'd like to learn about other ways to analyze and visualize Search Console and Google Analytics together, check out these resources:

- **[Connect Search Console to Google Analytics](https://support.google.com/analytics/answer/10737381)**: This makes a few Search Console reports available within Google Analytics, which can be helpful if you're looking for a quick way to access the queries and landing pages that drove Google organic search traffic to your website.
- **[Site Kit plugin for WordPress](https://sitekit.withgoogle.com/documentation/getting-started/connecting-services/)**: If your site is on WordPress, you can view both Google Analytics and Search Console data in a single dashboard within Wordpress.
- **Search Console Bulk data export and Google Analytics export to BigQuery**: To get the most details and minimize data discrepancies, we recommend [exporting your Search Console data to BigQuery](https://support.google.com/webmasters/answer/12917675) and merging it with data from the [Google Analytics BigQuery export](https://support.google.com/analytics/answer/9358801).
