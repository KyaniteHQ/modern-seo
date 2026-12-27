---
source: https://developers.google.com/search/docs/appearance/search-profiles
updated: 2026-12-01
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

# Add a Search profile badge to your website {#add-a-search-profile-badge-to-your-website}

If you're a website owner, publisher, or creator with a Search profile, you can add a badge to your website to help your audience find your Search profile.

![Example of a Search profile badge on a website and a Search profile on Google](https://developers.google.com/static/search/docs/images/search-profile-badge.png)

## How Search profiles work on Google {#how-search-profiles-work}

A [Search profile](https://support.google.com/websearch/answer/16904498) brings together your content from across the web and social platforms into a single destination on Google. When readers add your Search profile to their [favorites](favorites.md), it makes your content that's linked on your Search profile (such as your content on Instagram, TikTok, YouTube, X, Facebook, and your website) more likely to appear for your audience on [Google Discover](google-discover.md) and across Google Search.

## Add a Search profile badge to your website {#how-to}

After you've [claimed your Search profile](https://support.google.com/websearch/answer/16904498), you can encourage your audience to find your content from across the web by adding a Search profile badge to your website:

1. **Find your Search profile URL**. Use the following URL pattern, replacing `handle` with your profile handle:

   ```
   https://profile.google.com/@handle
   ```

2. [**Download the Search profile badge assets**](https://developers.google.com/static/search/shared/search-profile-website-badges.zip) and follow [brand guidelines](#follow-brand-guidelines-and-best-practices) when deciding where to place the badge on your site.

3. **Add the following HTML snippet to your site:**

   ```
   <a href="https://profile.google.com/@example"
      aria-label="Find us on Google Search">
     <img src="/path/to/google-search-badge.svg" alt="Google Search">
   </a>
   ```

   **Alternative option:** If you prefer a text link in article bylines, newsletters, or bio links, use the following snippet:

   ```
   <a href="https://profile.google.com/@example">Find us on Google Search</a>
   ```

## Follow brand guidelines and best practices {#follow-brand-guidelines-and-best-practices}

When adding a Search profile badge to your site, follow these brand guidelines and best practices:

- **Ensure accessible touch targets:** Keep the clickable target at least 48 × 48 dp on Android and 44 × 44 px on iOS and web.
- **Preserve logo integrity:** If you're using the official assets from Google, don't stretch, distort, rotate, or alter the colors of the "Super G" icon and Search profile button.
- **Avoid mixing and matching monochrome badges with colorful badges:** For example, if you're using monochrome for all icons, use the monochrome "G" icon.
- **Maintain badge clarity:** If you want to use both the Search profile badge and [Favorites badge](favorites.md) together, use the higher emphasis Search profile button with the label for clarity and distinction from the Favorites badge. Don't use the "Super G" icon for the Search profile paired with the Favorites badge.

## Troubleshooting {#troubleshooting}

If you're having trouble adding the badge to your website, post a question in the [Google Search Central Help Community](https://support.google.com/webmasters/community).
