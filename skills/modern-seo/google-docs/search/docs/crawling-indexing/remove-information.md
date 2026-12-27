---
source: https://developers.google.com/search/docs/crawling-indexing/remove-information
updated: 2025-12-10
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

# Remove a page hosted on your site from Google {#remove-a-page-hosted-on-your-site-from-google}

> [!WARNING]
> **If you don't own the page**, see [Remove your personal information from Google](https://support.google.com/websearch/troubleshooter/3111061) instead.

For quick removals, use the [Removals tool](https://support.google.com/webmasters/answer/9689846) to remove a page hosted on your site from Google's search results within a day.

Protect or remove all variations of the URL for the content that you want to remove. In many cases, different URLs can point to the same page. For example: `example.com/puppies`, `example.com/PUPPIES`, and `example.com/petchooser?pet=puppies`. [Learn how to find the right URL to block](https://support.google.com/webmasters/answer/9689846#zippy=%2Cweb-page-url).

## Make your removal permanent {#make-your-removal-permanent}

Requests made in the Removals tool last for about 6 months. To permanently block a page from Google Search results, take one of the following actions:

- **Remove or update the content on your page**. This is the most secure way to prevent your information from appearing in other search engines that might not respect the `noindex` tag. It also ensures that other people can't access your page.
- **Password-protect your page**. Limiting access to your page enables the right users to view your page, while preventing Googlebot and other web crawlers from accessing it.
- **Add a [`noindex` tag](block-indexing.md) to your page**. A `noindex` tag only blocks your page from showing up in Google search results. Users and other search engines that don't support `noindex` can still access your page.

> [!WARNING]
> Don't use robots.txt as a way to block your page. Learn more about the [limitations of robots.txt](robots/intro.md#understand-the-limitations-of-a-robots.txt-file).

## Remove an image from search results {#remove-an-image-from-search-results}

Learn how to [remove images that are hosted on your site from search results](prevent-images-on-your-page.md).

## Remove information from other Google properties {#remove-information-from-other-google-properties}

To remove content from other Google properties, search the help documentation for your product to learn how to remove it. For example:

- **Google Shopping and some other properties**: [Opt out of search results for specific Google properties](https://support.google.com/webmasters/answer/3035947).
- **Business information**: [Edit business information that you added to your Business Profile](https://support.google.com/business/answer/3039617).
- **Google knowledge panel**: [Update your Google knowledge panel](https://support.google.com/knowledgepanel/answer/7534842).

## How do I remove content from a site that I don't own? {#how-do-i-remove-content-from-a-site-that-i-dont-own}

See the help article on how to [Remove your personal information from Google](https://support.google.com/websearch/troubleshooter/3111061).
