---
source: https://developers.google.com/search/docs/crawling-indexing/amp/validate-amp
updated: 2026-07-01
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

# Validate your AMP content {#validate-your-amp-content}

After you've [created AMP content](enhance-amp.md), here are some ways to validate your AMP content:

- Use the [AMP Test Tool](https://search.google.com/test/amp) to ensure that your AMP content is valid.
- For [applicable AMP content types](../amp.md), use the [Rich Results Test](https://search.google.com/test/rich-results) to verify that your structured data parses properly.
- Use the [AMP status report](https://search.google.com/search-console/amp) to monitor the performance of all AMP pages on your site.

[video](https://www.youtube.com/watch?v=n2mrpZLTtug)

## Fix common AMP errors {#fix-common-amp-errors}

If your AMP page doesn't appear in Google Search, try the following steps:

> [!NOTE]
> **Note**: It can take time for Google to index your AMP content.

1. [Make your page discoverable](https://www.ampproject.org/docs/guides/discovery) by linking your pages.

   - Did you add `rel="amphtml"` to the canonical page?
   - Did you add `rel="amphtml"` to other non-AMP pages (for example, mobile)?
   - Did you add `rel="canonical"` to the AMP page?

2. Follow the [Google Search guidelines for AMP pages](../amp.md).

3. Make your AMP content accessible to Googlebot:

   - Edit your site's robots.txt to allow Googlebot to crawl the canonical page, AMP page, and links in the structured data (if applicable).
   - Remove all robots `meta` tags and `X-Robots-Tag` HTTP headers from your canonical and AMP content. For more information, see [Robots `meta` tag and `X-Robots-Tag` HTTP header specifications](../robots-meta-tag.md).

4. Ensure that your structured data follows the structured data guidelines for [your page and feature type](../../appearance/structured-data/search-gallery.md). For more information about structured data requirements for AMP, see [About AMP on Google Search](../amp.md).

If your AMP page still isn't appearing in Google Search after completing the steps, here are some additional reasons:

- Certain Google Search features might not be available in your country.
- Your site might not be indexed yet. For more information about crawling and indexing, see the [Crawling and indexing FAQ](https://developers.google.com/search/help/crawling-index-faq).

## Resources {#resources}

To debug validation errors, see the following [ampproject.org](https://www.ampproject.org/) resources:

- [AMP validation errors](https://www.ampproject.org/docs/reference/validation_errors)
- [How do I fix validation errors?](https://www.ampproject.org/docs/guides/validate#how-do-i-fix-validation-errors?)
