---
source: https://developers.google.com/search/docs/monitor-debug/analyze-social-video-content
updated: 2026-12-01
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 29 Get started with Search Console
- 44 What data and reports you'll get access to
- 64 Spot trending search queries for your content
- 74 Check for trending content with the 24-hour filter
- 82 Understand and compare different types of content
  - 86 Compare playlists
  - 92 Compare formats
- 101 Compare data across platforms
- 127 Optimize your content strategy
<!-- end of contents -->

# Analyze your social and video platform content performance in Search Console {#analyze-your-social-and-video-platform-content-performance-in-search-console}

When you create content on platforms like TikTok, Instagram, X, and YouTube, your audience can also find your content when they search with Google. Whether you're a content creator, social media manager, or SEO professional, this guide will show you what insights are available from Search Console and how to analyze your performance in Google Search.

Because you're likely using many different platforms to reach your audience (and not just through a website), it's important to understand how people discover your content across all of them. Here are some ways people may find your TikTok, Instagram, X, or YouTube content on Google Search:

|  |  |  |
| --- | --- | --- |
| ![Short video carousel in Google Search](https://developers.google.com/static/search/docs/images/short-videos.png) | ![Latest posts carousel in Google Search](https://developers.google.com/static/search/docs/images/latest-posts.png) | ![What people are saying carousel in Google Search](https://developers.google.com/static/search/docs/images/what-people-are-saying.png) |

## Get started with Search Console {#get-started}

[video](https://www.youtube.com/watch?v=YKfYI2hc2ks)

Search Console is a tool that lets you see how your content performs on Google Search. If you have a website, you can see how your pages perform on Search and which terms people are using to find them. This information is also available for your TikTok, Instagram, X, or YouTube content. With [platform properties](https://support.google.com/webmasters/answer/17148418), you can see the moment your TikTok video or Instagram post starts taking off on Google and make content strategy decisions, such as cross-promoting your content on other platforms, repackaging your top videos, and growing your audience across all platforms where you're creating content.

Keep in mind that platform properties only show how your content performs on Google; they don't track views inside the platform itself (such as someone scrolling inside the TikTok app). However, if someone clicks your post in Google Search or plays your video inside the Google video viewer, Search Console counts those impressions and clicks.

To start tracking your data, add and verify each of your accounts individually in Search Console. If you're adding a new property, give it a few days to collect data.

[Add your platform property in Search Console](https://search.google.com/search-console/welcome)

> [!TIP]
> **Tip:** If you already [claimed your Search profile](https://support.google.com/websearch/answer/16904498), all of your verified accounts are automatically added as properties in Search Console. To see the data, [open Search Console](https://search.google.com/search-console) and select one of your social accounts.

## What data and reports you'll get access to {#data-reports}

Once you add your accounts, Search Console provides a clear view of how people are finding your content across Google Search, Discover, and Google News. The Insights report gives you a simplified, visual overview of your content performance:

- **Traffic trends overview:** Get a sense of how many clicks you got over the last 28 days, and how they're distributed between different parts of Google Search.
- **Your top-performing content:** Find out which specific posts or videos are bringing the most people to your content from Google.
- **How people find you:** See the search queries (also known as "search terms") people use to discover your channel or profile page, including specific social posts, videos, and more.
- **How you show up in generative AI features:** See the query groups, impressions, and impression share for when your content appears in Search generative AI features, such as AI O verviews and AI Mode. For overall clicks, impressions, and CTR across generative AI features, use the dedicated [Generative AI performance reports](https://support.google.com/webmasters/answer/16984139).
- **Where is your audience:** Understand which countries your users are coming from.

If you want to dive deeper into your data, the Performance reports give you access to in-depth information on how and where your content is performing. Here are some sample questions you can get answers for with the data available in these reports:

- Are there posts that are more successful in specific countries?
- Which content is consumed on mobile as opposed to desktop?
- Are there any search terms that you would expect to get traffic from that you're not? What about search terms you never imagined you'd get traffic from?

In the Performance reports, you can also filter your data by country, specific dates, or search terms to see where your biggest growth opportunities are. Here are some useful examples of [advanced filtering and comparisons](https://support.google.com/webmasters/answer/17011165).

If your social and video content receives impressions in generative AI features, such as AI Overviews, AI Mode, or generative AI features in Discover, you'll also see dedicated [Generative AI performance reports](https://support.google.com/webmasters/answer/16984139) in Search Console. You can track your clicks, impressions, and click-through rate (CTR) over time, and see which of your posts or videos show up most often.

## Spot trending search queries for your content {#trending-queries}

By looking at the words people search for (also known as "search queries" or "search terms") before finding your TikTok or YouTube videos on Google Search, you can get insights into what your audience cares about. With Search Console, you can use these insights to brainstorm your next video, caption, or hashtag strategy.

To quickly understand the different groups (or themes) in the terms that are sending traffic to your content, go to the [Insights report](https://search.google.com/search-console/performance/insights). You'll find two cards containing [groups of queries](https://support.google.com/webmasters/answer/16308503#query-groups), which let you view the top, trending up, and trending down groups. This can give you an indication of where to invest your time when creating new content.

While the All search results card is based on clicks, the Generative AI features card is based on impressions and groups queries where generative AI responses include a link to your content. For each query group, you can see your total impressions and your impression share (the percentage of generative AI responses for that group that linked to your property, shown as a [5-segment range from 0–20% up to 80–100%](https://support.google.com/webmasters/answer/16308503)).

![Query groups card in the Search Console Insights report](https://developers.google.com/static/search/docs/images/query-group.png)

## Check for trending content with the 24-hour filter {#24-hour-filter}

Imagine you posted a [GRWM](https://www.tiktok.com/tag/grwm) TikTok video yesterday featuring a specific skincare brand or a unique styling tip. By looking at your 24-hour search data in Search Console, you might discover that a specific search term is suddenly bringing people to your new video. This can help you understand which words people use to find your content; you can use that when planning new content.

To start, open the Performance report for your platform property, click the [24 hours filter](https://developers.google.com/search/blog/2024/12/recent-data-search-console#the-24-hours-view) on top of your chart, check if your new video is trending up, and consider cross-promoting on another platform based on the available data. For example, you could post an Instagram story referencing the same trend, directing that surging search interest to your other profiles.

> **Key Point:** It's a good idea to also [monitor rising topics](trends-start.md#monitoring-rising-trends) using Google Trends.

## Understand and compare different types of content {#compare-types}

If you'd like to perform a more advanced analysis on how different types of content perform, use a [page filter](https://support.google.com/webmasters/answer/17011165). For example, if you have a YouTube channel with many playlists, you could create a filter including the word `playlist`, click the CTR and average position scorecards on top of the chart, and compare the performance of all your playlists. Note that this will show you the performance for the playlist page itself, not the videos included in it.

### Compare playlists {#compare-playlists}

In this example, you can see that while the top four playlists have a similar position, the top two are generating significantly more traffic. You can analyze the content of these lists, such as the playlist names and descriptions.

![Comparing playlist performance in Search Console](https://developers.google.com/static/search/docs/images/compare-playlists.png)

### Compare formats {#compare-formats}

Another interesting analysis is comparing different content formats. For example, you could compare how your YouTube shorts are performing against your full-length videos on YouTube, or you could compare how your Instagram reels are performing against your posts on Instagram. To do so, use [comparison mode](https://support.google.com/webmasters/answer/17011165#comparing-groups) to create a group containing URLs that have one word to another word:

- **YouTube:** Compare URLs containing the word `/watch` to URLs containing the word `/shorts/`.
- **Instagram:** Compare URLs containing the word `/p/` to URLs containing the word `/reels/`.

![Comparing different content formats using URL comparison mode in Search Console](https://developers.google.com/static/search/blog/images/social-video-analysis-guide.png)

## Compare data across platforms {#compare-platforms}

By comparing how your content is performing on different platforms in Search Console, you can use insights to rework your content, such as tweaking your TikTok caption, adjusting your hashtags to match the rising Google Search terms, or editing a new version of the video that focuses on the exact details people are searching for.

You can also understand the nuances between the audiences watching your content on each of the platforms. For example, if you see that a long-form cooking tutorial is performing well on YouTube but your shorter TikTok version isn't getting the same search traction, you may consider repackaging your content.

If your online presence includes a website and one or more social and video channels for the same brand, Search Console automatically organizes your verified properties into a [property group](https://support.google.com/webmasters/answer/18965102) in the property selector. Selecting a property group opens a unified report with two sections:

- **Total performance on Google Search:** View your combined total clicks and impressions across all properties in the group (combining Search results, Discover, and Google News), along with period-over-period trends.
- **Search generative AI features:** View your brand's combined clicks and impressions in Search generative AI features across all properties in the group, along with a property contribution breakdown showing clicks and impressions for each individual property.

![Property groups cross-property overview report in Search Console](https://developers.google.com/static/search/blog/images/property-groups-overview.png)

> [!NOTE]
> Property groups are rolling out gradually to an initial subset of users and may change as we develop the feature further.

To go deeper and compare individual posts across platforms (such as by country, device, or query), you can export your data from each property.

Follow these steps:

1. Go to your platform property.
2. Click the URL you'd like to analyze. This filters the report to include only data for this specific URL.
3. Click **Export** and choose your preferred file format.
4. Repeat for all other platform properties you have.
5. Find which posts or videos perform best for specific countries and devices, and which are the top queries driving their traffic, and update your content strategy based on the results. For example, perhaps you see that your YouTube audience is primarily watching on mobile, and you decide to experiment with more short-form, vertical videos.

## Optimize your content strategy {#optimize-strategy}

You can use your Search Console data to see which of your existing videos are gaining traction, and use that information to drive your next piece of content:

- **Check for sudden spikes:** Look for sudden spikes in impressions or clicks for your older tutorials, social posts, or videos.
- **Extend the lifecycle of your content:** If an old video starts trending again due to a seasonal shift or a pop-culture moment, you could consider actions like pinning it to the top of your feed, talking about it on your other channels, or filming a part two to keep the momentum going.
- **Revise your titles and captions:** If you decide to rewrite a title or caption of a piece of content, you can check if your change has any impact on how people are finding that content through Google Search. For example, you can add an annotation in Search Console (basically a bookmark for a particular date in the data) to remember when you updated the caption of your TikTok video or title of your YouTube video. Then, you can compare if performance changes over time and quickly see when you made the change.

> **Key Point:** If you want to go the extra mile, consider [using Google Trends](trends-start.md); it helps you monitor rising trends, perform keyword research, create a content calendar, and more.
