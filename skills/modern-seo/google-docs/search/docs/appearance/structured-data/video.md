---
source: https://developers.google.com/search/docs/appearance/structured-data/video
updated: 2026-09-24
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 66 How to add structured data
- 88 Examples
  - 90 Standard video result
  - 168 LIVE badge
  - 258 `Clip`
  - 342 `SeekToAction`
- 398 Guidelines
  - 411 LIVE badge guidelines
  - 426 Best practices for marking timestamps on YouTube
  - 445 `Clip` and `SeekToAction` guidelines
- 456 Structured data type definitions
  - 464 `VideoObject`
  - 665 `BroadcastEvent`
  - 701 `Clip`
  - 743 `SeekToAction`
- 811 Monitor rich results with Search Console
  - 821 After deploying structured data for the first time
  - 829 After releasing new templates or updating your code
  - 836 Analyzing traffic periodically
- 840 Troubleshooting
<!-- end of contents -->

# Video (`VideoObject`, `Clip`, `BroadcastEvent`) structured data {#video-videoobject,-clip,-broadcastevent-structured-data}

While Google tries to automatically understand details about your video, you can influence the information that's shown in video results, such as the description, thumbnail URL, upload date, and duration, by marking up your video with [`VideoObject`](#video-object). Adding video structured data to your [watch pages](../video.md#watch-page) can also make it easier for Google to find your video. Videos can appear in several different places on Google, including the main search results page, Video mode, Google Images, and [Google Discover](../google-discover.md).

![Video content in Google search results, the video tab, and Discover](https://developers.google.com/static/search/docs/images/video-on-google.png)

Based on how you mark up your watch page, your videos may also be eligible for the following specific video features:

**Video features**

- **LIVE badge**: Get a LIVE badge added to your video by marking your video with [`BroadcastEvent`](#broadcast-event). The LIVE badge can be applied to any public video that is live-streamed for any length of time. Here are a few examples:

  - Sporting events
  - Awards shows
  - Influencer videos
  - Live streaming video games

  Make sure you follow the [LIVE badge guidelines](#livestream-guidelines) and use the [Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart) to make sure Google crawls your page at the right time.

  ![Video with a LIVE badge in search results](https://developers.google.com/static/search/docs/images/video-livestream.png)

- {#key-moments} **Key moments**

  The key moments feature is a way for users to navigate video segments like chapters in a book, which can help users engage more deeply with your content. Google Search tries to automatically detect the segments in your video and show key moments to users, without any effort on your part. Alternatively, you can tell Google about the important points of your video. We will prioritize key moments set by you, either through structured data or the YouTube description.

  - **If your video is embedded on your web page or you're running a video platform**, there are two ways that you can enable key moments:

    - [`Clip` structured data](#clip): Specify the exact start and end time to each segment, and what label to display for each segment. This is supported in all languages where Google Search is available.
    - [`SeekToAction` structured data](#seek): Tell Google where timestamps typically go in your URL structure, so that Google can automatically identify key moments and link users to those points within the video. This is supported for the following languages: English, Spanish, Portuguese, Italian, Chinese, French, Japanese, German, Turkish, Korean, Dutch, and Russian.

  - **If your video is hosted on YouTube**, you can specify the exact timestamps and labels in the video description on YouTube. Check out the [best practices for marking timestamps in YouTube descriptions](#best-practices-youtube). This is supported in all languages where Google Search is available. If you want to enable Video Chapters on YouTube, follow these [additional guidelines](https://support.google.com/youtube/answer/9884579).

  To opt out of the key moments feature completely (including any efforts Google may make to show key moments automatically for your video), use the [`nosnippet`](../snippet.md#nosnippet) `meta` tag.

  ![Video with key moments in search results](https://developers.google.com/static/search/docs/images/video-key-moments.png)

## How to add structured data {#add-structured-data}

Structured data is a standardized format for providing information about a page and classifying the page content. If you're new to structured data, you can learn more about [how structured data works](intro-structured-data.md).

Here's an overview of how to build, test, and release structured data.

1. Add the [required properties](#structured-data-type-definitions). Based on the format you're using, learn where to [insert structured data on the page](intro-structured-data.md#format-placement).

   > [!NOTE]
   > **Using a CMS?** It may be easier to use a plugin that's integrated into your CMS.<br>**Using JavaScript?** Learn how to [generate structured data with JavaScript](generate-structured-data-with-javascript.md).

2. Follow the [guidelines](#guidelines).

3. Validate your code using the [Rich Results Test](https://search.google.com/test/rich-results) and fix any critical errors. Consider also fixing any non-critical issues that may be flagged in the tool, as they can help improve the quality of your structured data (however, this isn't necessary to be eligible for rich results).

4. Deploy a few pages that include your structured data and use the [URL Inspection tool](https://support.google.com/webmasters/answer/9012289) to test how Google sees the page. Be sure that your page is accessible to Google and not blocked by a robots.txt file, the `noindex` tag, or login requirements. If the page looks okay, you can [ask Google to recrawl your URLs](../../crawling-indexing/ask-google-to-recrawl.md).

   > [!NOTE]
   > **Note**: Allow time for re-crawling and re-indexing. Remember that it may take several days after publishing a page for Google to find and crawl it.

5. To keep Google informed of future changes, we recommend that you [submit a sitemap](../../crawling-indexing/sitemaps/build-sitemap.md). You can automate this with the [Search Console Sitemap API](https://developers.google.com/webmaster-tools/v1/sitemaps).

## Examples {#examples}

### Standard video result {#standard-example}

![Example of standard video search results](https://developers.google.com/static/search/docs/images/video-search-results.png)

Here's an example of a single [`VideoObject`](#video-object).

JSON-LD

<br>

```
<html>
  <head>
    <title>Introducing the self-driving bicycle in the Netherlands</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "name": "Introducing the self-driving bicycle in the Netherlands",
      "description": "This spring, Google is introducing the self-driving bicycle in Amsterdam, the world's premier cycling city. The Dutch cycle more than any other nation in the world, almost 900 kilometres per year per person, amounting to over 15 billion kilometres annually. The self-driving bicycle enables safe navigation through the city for Amsterdam residents, and furthers Google's ambition to improve urban mobility with technology. Google Netherlands takes enormous pride in the fact that a Dutch team worked on this innovation that will have great impact in their home country.",
      "thumbnailUrl": [
        "https://example.com/photos/1x1/photo.jpg",
        "https://example.com/photos/4x3/photo.jpg",
        "https://example.com/photos/16x9/photo.jpg"
       ],
      "uploadDate": "2024-03-31T08:00:00+08:00",
      "duration": "PT1M54S",
      "contentUrl": "https://www.example.com/video/123/file.mp4",
      "embedUrl": "https://www.example.com/embed/123",
      "interactionStatistic": {
        "@type": "InteractionCounter",
        "interactionType": { "@type": "WatchAction" },
        "userInteractionCount": 5647018
      },
      "creator": {
        "@type": "Organization",
        "name": "Google Netherlands",
        "url": "https://www.example.com"
      },
      "regionsAllowed": ["US", "NL"]
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

Microdata

<br>

```
<html itemscope itemprop="VideoObject" itemtype="https://schema.org/VideoObject">
<head>
  <title itemprop="name">Introducing the self-driving bicycle in the Netherlands</title>
</head>
<body>
  <meta itemprop="uploadDate" content="2024-03-31T08:00:00+08:00" />
  <meta itemprop="duration" content="PT1M54S" />
  <p itemprop="description">This spring, Google is introducing the self-driving bicycle in Amsterdam, the world's premier cycling city. The Dutch cycle more than any other nation in the world, almost 900 kilometres per year per person, amounting to over 15 billion kilometres annually. The self-driving bicycle enables safe navigation through the city for Amsterdam residents, and furthers Google's ambition to improve urban mobility with technology. Google Netherlands takes enormous pride in the fact that a Dutch team worked on this innovation that will have great impact in their home country.</p>
  <div itemprop="interactionStatistic" itemtype="https://schema.org/InteractionCounter" itemscope>
    <meta itemprop="userInteractionCount" content="5647018" />
    <meta itemprop="interactionType" itemtype="https://schema.org/WatchAction" />
  </div>
  <span itemprop="creator" itemscope itemtype="https://schema.org/Organization">
    <meta itemprop="name" content="Google Netherlands" />
    <link itemprop="url" href="https://www.example.com" />
  </span>
  <link itemprop="embedUrl" href="https://www.example.com/embed/123" />
  <meta itemprop="contentUrl" content="https://www.example.com/video/123/file.mp4" />
  <meta itemprop="regionsAllowed" content="US" />
  <meta itemprop="regionsAllowed" content="NL" />
  <meta itemprop="thumbnailUrl" content="https://example.com/photos/1x1/photo.jpg" />
</body>
</html>
```

### LIVE badge {#live-example}

![Example of a video in search results with a LIVE badge](https://developers.google.com/static/search/docs/images/video-livestream.png)

Here's an example of [`VideoObject`](#video-object) and [`BroadcastEvent`](#broadcast-event).

JSON-LD

<br>

```
<html>
  <head>
    <title>Bald Eagle at the Park - Livestream</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "contentURL": "https://example.com/bald-eagle-at-the-park.mp4",
      "description": "Bald eagle at the park livestream.",
      "duration": "PT37M14S",
      "embedUrl": "https://example.com/bald-eagle-at-the-park",
      "expires": "2024-10-30T14:37:14+00:00",
      "regionsAllowed": "US",
      "interactionStatistic": {
        "@type": "InteractionCounter",
        "interactionType": { "@type": "WatchAction" },
        "userInteractionCount": 4756
      },
      "name": "Bald eagle nest livestream!",
      "thumbnailUrl": "https://example.com/bald-eagle-at-the-park",
      "uploadDate": "2024-10-27T14:00:00+00:00",
      "publication": [
        {
          "@type": "BroadcastEvent",
          "isLiveBroadcast": true,
          "startDate": "2024-10-27T14:00:00+00:00",
          "endDate": "2024-10-27T14:37:14+00:00"
        },
        {
          "@type": "BroadcastEvent",
          "isLiveBroadcast": true,
          "startDate": "2024-10-27T18:00:00+00:00",
          "endDate": "2024-10-27T18:37:14+00:00"
        }
      ]
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

Microdata

<br>

```
<html itemscope itemprop="VideoObject" itemtype="https://schema.org/VideoObject">
<head>
  <title itemprop="name">Bald Eagle at the Park - Livestream</title>
</head>
<body>
  <meta itemprop="uploadDate" content="2024-10-27T14:00:00+00:00" />
  <meta itemprop="duration" content="PT37M14S" />
  <p itemprop="description">Bald eagle at the park livestream.</p>
  <div itemprop="interactionStatistic" itemtype="https://schema.org/InteractionCounter" itemscope>
    <meta itemprop="userInteractionCount" content="4756" />
    <meta itemprop="interactionType" itemtype="https://schema.org/WatchAction" />
  </div>
  <link itemprop="embedUrl" href="https://example.com/bald-eagle-at-the-park" />
  <meta itemprop="expires" content="2024-10-30T14:37:14+00:00" />
  <meta itemprop="contentUrl" content="https://example.com/bald-eagle-at-the-park.mp4" />
  <meta itemprop="regionsAllowed" content="US" />
  <meta itemprop="thumbnailUrl" content="https://example.com/bald-eagle-at-the-park" />
  <div itemprop="publication" itemtype="https://schema.org/BroadcastEvent" itemscope>
    <meta itemprop="isLiveBroadcast" content="true" />
    <meta itemprop="startDate" content="2024-10-27T14:00:00+00:00" />
    <meta itemprop="endDate" content="2024-10-27T14:37:14+00:00" />
  </div>
  <div itemprop="publication" itemtype="https://schema.org/BroadcastEvent" itemscope>
    <meta itemprop="isLiveBroadcast" content="true" />
    <meta itemprop="startDate" content="2024-10-27T18:00:00+00:00" />
    <meta itemprop="endDate" content="2024-10-27T18:37:14+00:00" />
  </div>
</body>
</html>
```

### `Clip` {#clips-example}

![Example of a video in search results with key moments](https://developers.google.com/static/search/docs/images/video-key-moments.png)

Here's an example of [`VideoObject`](#video-object) and [`Clip`](#clip).

JSON-LD

<br>

```
<html>
  <head>
    <title>Cat jumps over the fence</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "VideoObject",
      "name": "Cat video",
      "duration": "PT10M",
      "uploadDate": "2024-07-19T08:00:00+08:00",
      "thumbnailUrl": "https://www.example.com/cat.jpg",
      "description": "Watch this cat jump over a fence!",
      "contentUrl": "https://www.example.com/cat_video_full.mp4",
      "ineligibleRegion": "US",
      "hasPart": [{
        "@type": "Clip",
        "name": "Cat jumps",
        "startOffset": 30,
        "endOffset": 45,
        "url": "https://www.example.com/example?t=30"
      },
      {
        "@type": "Clip",
        "name": "Cat misses the fence",
        "startOffset": 111,
        "endOffset": 150,
        "url": "https://www.example.com/example?t=111"
      }]
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

Microdata

<br>

```
<html itemscope itemprop="VideoObject" itemtype="https://schema.org/VideoObject">
<head>
  <title itemprop="name">Cat jumps over the fence</title>
</head>
<body>
  <meta itemprop="uploadDate" content="2024-07-19" />
  <meta itemprop="duration" content="P10M" />
  <p itemprop="description">Watch this cat jump over a fence!</p>
  <div itemprop="interactionStatistic" itemtype="https://schema.org/InteractionCounter" itemscope>
    <meta itemprop="userInteractionCount" content="5647018" />
    <meta itemprop="interactionType" itemtype="https://schema.org/WatchAction" />
  </div>
  <div itemprop="hasPart" itemtype="https://schema.org/Clip" itemscope>
    <meta itemprop="name" content="Cat jumps" />
    <meta itemprop="startOffset" content="30" />
    <meta itemprop="endOffset" content="45" />
    <meta itemprop="url" content="https://www.example.com/example?t=30" />
  </div>
  <div itemprop="hasPart" itemtype="https://schema.org/Clip" itemscope>
    <meta itemprop="name" content="Cat misses the fence" />
    <meta itemprop="startOffset" content="111" />
    <meta itemprop="endOffset" content="150" />
    <meta itemprop="url" content="https://www.example.com/example?t=111" />
  </div>
  <link itemprop="embedUrl" href="https://www.example.com/embed/123" />
  <meta itemprop="contentUrl" content="https://www.example.com/cat_video_full.mp4" />
  <meta itemprop="ineligibleRegion" content="US" />
  <meta itemprop="thumbnailUrl" content="https://www.example.com/cat.jpg" />
</body>
</html>
```

### `SeekToAction` {#seektoaction}

Here's an example of a single [`VideoObject`](#video-object) that includes the [additional properties](#seek) needed for `SeekToAction` markup.

JSON-LD

<br>

```
<html>
  <head>
    <title>John Smith (@johnsmith123) on VideoApp: My daily workout! #stayingfit</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "potentialAction" : {
        "@type": "SeekToAction",
        "target": "https://video.example.com/watch/videoID?t={seek_to_second_number}",
        "startOffset-input": "required name=seek_to_second_number"
      },
      "name": "My daily workout!",
      "uploadDate": "2024-07-19T08:00:00+08:00",
      "thumbnailUrl": "https://www.example.com/daily-workout.jpg",
      "description": "My daily workout!",
      "embedUrl": "https://example.com/daily-workout"
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

Microdata

<br>

```
<html itemscope itemprop="VideoObject" itemtype="https://schema.org/VideoObject">
<head>
  <title itemprop="name">John Smith (@johnsmith123) on VideoApp: My daily workout! #stayingfit</title>
</head>
<body>
  <meta itemprop="uploadDate" content="2024-07-19" />
  <p itemprop="description">My daily workout!</p>
  <div itemprop="potentialAction" itemtype="https://schema.org/SeekToAction" itemscope>
    <meta itemprop="target" content="https://video.example.com/watch/videoID?t={seek_to_second_number}" />
    <meta itemprop="startOffset-input" content="required name=seek_to_second_number" />
  </div>
  <link itemprop="embedUrl" href="https://example.com/daily-workout" />
  <meta itemprop="thumbnailUrl" content="https://www.example.com/daily-workout.jpg" />
</body>
</html>
```

## Guidelines {#guidelines}

For your video structured data to be eligible for usage in Google Search, you must follow the [Search Essentials](../../essentials.md), [general structured data guidelines](sd-policies.md), and [video indexing requirements](../video.md#indexing-criteria).

> [!WARNING]
> **Warning:** If Google detects that some of the markup on your pages may be using techniques that are outside our structured data guidelines, your site may receive a [manual action](https://support.google.com/webmasters/answer/9044175).

In addition, we recommend that you check out these guidelines if they apply to your video content:

- [Livestream guidelines](#livestream-guidelines)
- [`Clip` and `SeekToAction` guidelines](#clip-guidelines)
- [Best practices for marking timestamps on YouTube](#best-practices-youtube)

### LIVE badge guidelines {#livestream-guidelines}

If you're adding [`BroadcastEvent`](#broadcast-event) to livestream videos, follow these guidelines:

- Don't use vulgar or potentially offensive language in the structured data.

- To make sure Google crawls your livestream video at the right time, use the [Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart). Call the API for the following events:

  - When the video goes live
  - When the video has stopped streaming, and the page's markup has been updated to indicate the `endDate`
  - Whenever a change has happened in the markup and Google needs to be notified

  > [!NOTE]
  > The Indexing API only supports livestream videos.

### Best practices for marking timestamps on YouTube {#best-practices-youtube}

If your video is hosted on YouTube, Google Search may automatically enable key moments for your video based on the video description on YouTube, and you may not have to mark specific timestamps in your YouTube description. However, you can tell us more explicitly about the important points in your video and we will prefer that information. The following diagram shows how timestamps and labels in a YouTube video description can appear in search results:

![A video in search results with timestamps and labels](https://developers.google.com/static/search/docs/images/video-timestamps-on-youtube.png)

**1. Label**: The name of the clip.<br>**2. Timestamp**: When a clip starts.

Keep in mind the following guidelines when formatting timestamps and labels for YouTube descriptions:

- Format the timestamp in the following format: `[hour]:[minute]:[second]`. If there's no hour, you don't need to include it.
- Specify the label of the timestamp on the same line as the timestamp.
- Place each timestamp on a new line in the video description.
- Link the timestamp to the specified point in the video.
- Make sure the label contains at least one word.
- List the timestamps in chronological order.

If you want to enable Video Chapters on YouTube, follow these [additional guidelines](https://support.google.com/youtube/answer/9884579).

### `Clip` and `SeekToAction` guidelines {#clip-guidelines}

If you're adding [`Clip`](#clip) or [`SeekToAction`](#seek) structured data to mark video segments, follow these guidelines:

- The video must have the ability to deep link into some point other than the start point in the video URL. For example, `https://www.example.com/example?t=30` starts 30 seconds into a video.
- `VideoObject` structured data must be added to a page where users can watch the video. It's a bad user experience to point users to a page where they can't watch the video.
- The total video duration must be a minimum of 30 seconds.
- The video must include the required properties that are listed in the [`VideoObject`](#video-object) structured data documentation.
- **For `Clip` structured data only**: Make sure that no two clips on the same video defined on the same page share a start time.
- **For `SeekToAction` structured data only**: Google must be able to [fetch your video content files](../video.md#allow-fetch).

## Structured data type definitions {#structured-data-type-definitions}

This section describes the structured data types related to video features in Google Search. You must include the required [`VideoObject`](#video-object) properties for your markup to be eligible for usage in Google Search. You can also include the recommended properties to add more information about your `VideoObject`, which could provide a better user experience. In addition to [`VideoObject`](#video-object), you can add the following data types to enable video enhancements in Google Search:

- **[`BroadcastEvent`](#broadcast-event)**: Mark up livestream videos to enable a LIVE badge on your video.
- **[`Clip`](#clip)**: Mark important segments in your video to help users quickly navigate to specific points in a video.
- **[`SeekToAction`](#seek)**: Enable key moments by indicating how your URL structure works, so that Google can automatically identify key moments and link users to those points within the video.

### `VideoObject` {#video-object}

The full definition of `VideoObject` is available at [schema.org/VideoObject](https://schema.org/VideoObject). If you don't include the required properties, Google may not be able to extract any information about the video. You can also include the recommended properties to add more information about your content, which could provide a better user experience.

Required properties

- `name`

  [`Text`](https://schema.org/Text)

  The title of the video. Make sure to use unique text in the `name` property for each video on your site.

- {#thumbnail-url} `thumbnailUrl`

  Repeated [`URL`](https://schema.org/URL)

  A URL pointing to the video's unique thumbnail image file. Follow the [thumbnail image guidelines](../video.md#valid-thumbnail).

- `uploadDate`

  [`DateTime`](https://schema.org/DateTime)

  The date and time the video was first published, in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601). We recommend that you provide timezone information; otherwise, we will default to [the timezone used by Googlebot](../../crawling-indexing/googlebot.md#timezone).

Recommended properties

- {#content-url} `contentUrl`

  [`URL`](https://schema.org/URL)

  > [!NOTE]
  > We recommend that your provide the `contentUrl` property, if possible. This is the most effective way for Google to fetch your video content files. If `contentUrl` isn't available, provide `embedUrl` as an alternative.

  A URL pointing to the video file's actual content bytes, in one of the [supported file types](../video.md#supported-video-files). Don't link to the page where the video lives; this must be the URL of the video file's actual content bytes itself.

  ```
  "contentUrl": "https://www.example.com/video/123/file.mp4"
  ```

  Make sure to follow our [video best practices](../video.md).

  > [!TIP]
  > **Tip**: You can ensure that only Googlebot accesses your content by using a [reverse DNS lookup](../../../../crawling/docs/crawlers-fetchers/verify-google-requests.md).

- `creator` (or `author`)

  [`Person`](https://schema.org/Person) or [`Organization`](https://schema.org/Organization)

  The person or organization that created or published the video.

  ```
  "creator": {
    "@type": "Person",
    "name": "Jane Doe",
    "url": "https://www.example.com/users/janedoe"
  }
  ```

- `creator.name` (or `author.name`)

  [`Text`](https://schema.org/Text)

  The name of the creator or organization. If a person or organization is specified, you must provide either `name` or `alternateName`.

- `creator.url` (or `author.url`)

  [`URL`](https://schema.org/URL)

  A link to a web page that uniquely identifies the creator or organization (such as a profile page or homepage).

- {#description-property} `description`

  [`Text`](https://schema.org/Text)

  The description of the video. Make sure to use unique text in the `description` property for each video on your site. HTML tags are ignored.

- `duration`

  [`Duration`](https://schema.org/Duration)

  The duration of the video in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). For example, `PT00H30M5S` represents a duration of "thirty minutes and five seconds".

- `embedUrl`

  [`URL`](https://schema.org/URL)

  > [!NOTE]
  > We recommend that your provide the `contentUrl` property, if possible. This is the most effective way for Google to fetch your video content files. If `contentUrl` isn't available, provide `embedUrl` as an alternative.

  A URL pointing to a player for the specific video. Don't link to the page where the video lives; this must be the URL of the video player itself. Usually this is the information in the `src` attribute of an `<embed>` element.

  ```
  "embedUrl": "https://www.example.com/embed/123"
  ```

  Make sure to follow our [Video best practices](../video.md).

  > [!TIP]
  > **Tip**: You can ensure that only Googlebot accesses your content by using a [reverse DNS lookup](../../../../crawling/docs/crawlers-fetchers/verify-google-requests.md).

- {#expires} `expires`

  [`DateTime`](https://schema.org/DateTime)

  If applicable, the date and time after which the video will no longer be available, in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601). Don't supply this information if your video does not expire. We recommend that you provide timezone information; otherwise, we will default to [the timezone used by Googlebot](../../crawling-indexing/googlebot.md#timezone).

- `hasPart`

  If your video has important segments, nest the [required `Clip` properties](#clip) in your `VideoObject`. For example:

  ```
  <script type="application/ld+json">
  {
    "@context": "https://schema.org/",
    "@type": "VideoObject",
    "name": "Cat video",
    "hasPart": {
      "@type": "Clip",
      "name": "Cat jumps",
      "startOffset": 30,
      "url": "https://www.example.com/example?t=30"
    }
  }
  </script>
  ```

- {#ineligible-region} `ineligibleRegion`

  [`Place`](https://schema.org/Place)

  The region where the video isn't allowed, if applicable. If not specified, then Google assumes the video is allowed everywhere. Specify the countries in [two- or three-letter ISO 3166-1 format](https://en.wikipedia.org/wiki/ISO_3166-1). For multiple values, use multiple country codes (for example, a JSON-LD array or multiple `meta` tags in Microdata).

  > [!NOTE]
  > We also support the [`regionsAllowed`](#regions-allowed) property. Add either `ineligibleRegion` or `regionsAllowed`, whichever makes sense for your site.

- `interactionStatistic`

  [`InteractionCounter`](https://schema.org/InteractionCounter)

  User statistics applied to the video, if applicable.

  ```
  "interactionStatistic": {
    "@type": "InteractionCounter",
    "interactionType": {
      "@type": "WatchAction"
    },
    "userInteractionCount": 12345
  }
  ```

  > [!NOTE]
  > Starting October 2019, we changed our documentation to recommend `interactionStatistic` instead of `interactionCount`. While we continue to support `interactionCount`, we recommend `interactionStatistic` moving forward.

- `interactionStatistic.interactionType`

  Subtype of [`Action`](https://schema.org/Action)

  The type of interaction. Google supports the following `interactionTypes`:

  - [https://schema.org/WatchAction](https://schema.org/WatchAction): The number of times the video has been watched.
  - [https://schema.org/LikeAction](https://schema.org/LikeAction): The number of likes or upvotes.
  - [https://schema.org/CommentAction](https://schema.org/CommentAction): The number of comments.
  - [https://schema.org/ShareAction](https://schema.org/ShareAction): The number of reshares.

- `interactionStatistic.userInteractionCount`

  [`Integer`](https://schema.org/Integer)

  The number of times this interaction was performed.

- `publication`

  If your video is happening live and you want to be eligible for the LIVE badge, nest the [`BroadcastEvent` properties](#broadcast-event) in your `VideoObject`. For example:

  ```
  <script type="application/ld+json">
  {
    "@context": "https://schema.org/",
    "@type": "VideoObject",
    "name": "Cat video",
    "publication": {
      "@type": "BroadcastEvent",
      "name": "First scheduled broadcast",
      "isLiveBroadcast": true,
      "startDate": "2018-10-27T14:00:00+00:00",
      "endDate": "2018-10-27T14:37:14+00:00"
    }
  }
  </script>
  ```

- {#regions-allowed} `regionsAllowed`

  [`Place`](https://schema.org/Place)

  The regions where the video is allowed, if applicable. If not specified, then Google assumes the video is allowed everywhere. Specify the countries in [two- or three-letter ISO 3166-1 format](https://en.wikipedia.org/wiki/ISO_3166-1). For multiple values, use multiple country codes (for example, a JSON-LD array or multiple `meta` tags in Microdata).

  > [!NOTE]
  > We also support the [`ineligibleRegion`](#ineligible-region) property. Add either `ineligibleRegion` or `regionsAllowed`, whichever makes sense for your site.

### `BroadcastEvent` {#broadcast-event}

To be eligible for display with a LIVE badge, nest the following properties in your [VideoObject](#video-object). While `BroadcastEvent` properties aren't required, you must add the following properties if you want your video to display with a LIVE badge.

The full definition of `BroadcastEvent` is available at [schema.org/BroadcastEvent](https://schema.org/BroadcastEvent).

Required properties

- `publication`

  [`BroadcastEvent`](https://schema.org/BroadcastEvent)

  Describes when the video is to be streamed live. Can be a list or a single instance.

- `publication.endDate`

  [`DateTime`](https://schema.org/DateTime)

  Time and date of when the livestream ends or is expected to end, in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601).

  It's required to provide the `endDate` once the video has finished and is no longer live. If the expected `endDate` is unknown prior to the livestream starting, we recommend providing an approximate `endDate`.

  If `endDate` is in the past or present, it indicates stream actually ended and is no longer live. If `endDate` is in the future, it indicates stream is scheduled to end at that time.

- `publication.isLiveBroadcast`

  Boolean

  Set to `true` if the video is, has been, or will be streamed live.

- `publication.startDate`

  [`DateTime`](https://schema.org/DateTime)

  Time and date of when the livestream starts or is expected to start, in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601). If `startDate` is in the past or present, it indicates that the stream actually started. If `startDate` is in the future, it indicates stream is scheduled to start at that time.

### `Clip` {#clip}

To tell Google what timestamp and label to use for the key moments feature, nest the following properties in your [`VideoObject`](#video-object). While `Clip` properties aren't required, you must add the following properties if you want Google to show the timestamps and labels that you specify for your video, instead of the video segments that Google may automatically show for your video.

The full definition of `Clip` is available at [schema.org/Clip](https://schema.org/Clip).

Required properties

- `name`

  [`Text`](https://schema.org/Text)

  A descriptive title for the content of the clip.

- `startOffset`

  [`Number`](https://schema.org/Number)

  The start time of the clip expressed as the number of seconds from the beginning of the work.

- `url`

  [`URL`](https://schema.org/URL)

  A URL that points to the start time of the clip.

  The clip URL must point to the same URL path as the video with additional query parameters that specify the time.

  For example, the following URL means the video starts at 2:00 minutes:

  ```
  "url": "https://www.example.com/example?t=120"
  ```

Recommended properties

- `endOffset`

  [`Number`](https://schema.org/Number)

  The end time of the clip expressed as the number of seconds from the beginning of the work.

### `SeekToAction` {#seek}

To tell Google how your URL structure works (so that Google can display key moments that are automatically identified for your video), nest the following properties in your [`VideoObject`](#video-object). While `SeekToAction` properties aren't required, you must add the following properties if you want Google to understand how your URL structure works, so Google can link users to a point within the video.

> [!IMPORTANT]
> If you prefer to identify key moments in a video yourself, instead of letting Google automatically identify key moments, use [`Clip` markup](#clip) instead of `SeekToAction`.

The full definition of `SeekToAction` is available at [schema.org/SeekToAction](https://schema.org/SeekToAction).

Required properties

- `potentialAction`

  [`SeekToAction`](https://schema.org/SeekToAction)

  Indicates a potential action. Include the following nested properties

  - [`potentialAction.startOffset-input`](#start-offset-input)
  - [`potentialAction.target`](#target)

  For example:

  ```
  {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "potentialAction" : {
      "@type": "SeekToAction",
      "target": "https://video.example.com/watch/videoID?t={seek_to_second_number}",
      "startOffset-input": "required name=seek_to_second_number"
    }
  }
  ```

- {#start-offset-input} `potentialAction.startOffset-input`

  [`Text`](https://schema.org/Text)

  The placeholder string that Google will identify as your timestamp structure and then replace with the number of seconds to skip to. Use the following value:

  ```
  "startOffset-input": "required name=seek_to_second_number"
  ```

  `startOffset-input` is an annotated property. See the [`Potential Actions`](https://schema.org/docs/actions.html#part-4) page for more information.

- {#target} `potentialAction.target`

  [`EntryPoint`](https://schema.org/EntryPoint)

  The URL of the page that contains this `VideoObject`, including a placeholder in the URL structure that indicates where Google can insert the number of seconds to skip to in the video. This is how Google understands your URL structure and how you format your timestamps. Replace the timestamp part of the URL with the following placeholder string:

  ```
  {seek_to_second_number}
  ```

  For example, replace the timestamp part of the URL:

  ```
  "target": "https://video.example.com/watch/videoID?t=30"
  ```

  So that the timestamp now looks like this:

  ```
  "target": "https://video.example.com/watch/videoID?t={seek_to_second_number}"
  ```

## Monitor rich results with Search Console {#monitor}

Search Console is a tool that helps you monitor how your pages perform in Google Search. You don't have to sign up for Search Console to be included in Google Search results, but it can help you understand and improve how Google sees your site. We recommend checking Search Console in the following cases:

1. [After deploying structured data for the first time](#after-deploying)
2. [After releasing new templates or updating your code](#after-releasing)
3. [Analyzing traffic periodically](#analyzing-periodically)

[video](https://www.youtube.com/watch?v=Vmfvf8nG09k)

### After deploying structured data for the first time {#after-deploying}

After Google has indexed your pages, look for issues using the relevant [Rich result status report](https://support.google.com/webmasters/answer/7552505). Ideally, there will be an increase of valid items, and no increase in invalid items. If you find issues in your structured data:

1. [Fix the invalid items](#troubleshooting).
2. [Inspect a live URL](https://support.google.com/webmasters/answer/9012289#test_live_page) to check if the issue persists.
3. [Request validation](https://support.google.com/webmasters/answer/13300208) using the status report.

### After releasing new templates or updating your code {#after-releasing}

When you make significant changes to your website, monitor for increases in structured data invalid items.

- If you see an **increase in invalid items**, perhaps you rolled out a new template that doesn't work, or your site interacts with the existing template in a new and bad way.
- If you see a **decrease in valid items** (not matched by an increase in invalid items), perhaps you are no longer embedding structured data in your pages. Use the [URL Inspection tool](https://support.google.com/webmasters/answer/9012289) to learn what is causing the issue.

### Analyzing traffic periodically {#analyzing-periodically}

Analyze your Google Search traffic using the [Performance Report](https://support.google.com/webmasters/answer/7576553). The data will show you how often your page appears as a rich result in Search, how often users click on it and what is the average position you appear on search results. You can also automatically pull these results with the [Search Console API](https://developers.google.com/webmaster-tools/search-console-api-original/v3/how-tos/search_analytics).

## Troubleshooting {#troubleshooting}

If you're having trouble implementing or debugging structured data, here are some resources that may help you.

- If you're using a content management system (CMS) or someone else is taking care of your site, ask them to help you. Make sure to forward any Search Console message that details the issue to them.
- Google does not guarantee that features that consume structured data will show up in search results. For a list of common reasons why Google may not show your content in a rich result, see the [General Structured Data Guidelines](sd-policies.md).
- You might have an error in your structured data. Check the [list of structured data errors](https://support.google.com/webmasters/answer/13300873) and the [Unparsable structured data report](https://support.google.com/webmasters/answer/9166415).
- If you received a structured data manual action against your page, the structured data on the page will be ignored (although the page can still appear in Google Search results). To fix [structured data issues](https://support.google.com/webmasters/answer/9044175#zippy=%2Cstructured-data-issue), use the [Manual Actions report](https://support.google.com/webmasters/answer/9044175).
- Review the [guidelines](#guidelines) again to identify if your content isn't compliant with the guidelines. The problem can be caused by either spammy content or spammy markup usage. However, the issue may not be a syntax issue, and so the Rich Results Test won't be able to identify these issues.
- Structured data issues can affect how your site's content appears in search results. Use this [Troubleshoot missing rich results / drop in total rich results](https://support.google.com/webmasters/answer/13300208) guide to review a step-by-step approach to identify, fix, and validate these issues in Search Console.
- Allow time for re-crawling and re-indexing. Remember that it may take several days after publishing a page for Google to find and crawl it. For general questions about crawling and indexing, check the [Google Search crawling and indexing FAQ](https://developers.google.com/search/help/crawling-index-faq).
- Post a question in the [Google Search Central forum](https://support.google.com/webmasters/community).
