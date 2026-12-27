---
source: https://developers.google.com/search/docs/appearance/favorites
updated: 2026-12-04
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 29 Feature availability
- 37 How to help users find your site as a favorite
  - 51 Standard JavaScript implementation (recommended)
    - 76 Set the button theme
    - 84 Override the button language
    - 94 Customize the button label
  - 106 Advanced JavaScript implementation with custom design assets
    - 112 ES Module imports
    - 134 Standard script callback queues
  - 169 Deeplink implementation
    - 179 Example text link
    - 188 Example clickable image link
    - 197 Button image assets
<!-- end of contents -->

# Help your readers find your site through favorites in Google Search {#help-your-readers-find-your-site-through-favorites-in-google-search}

If you're a website owner, you can help your audience find your publication as a favorite in Google Search. When a user adds your site to their favorites, your content is more likely to appear in "[Top Stories](https://support.google.com/websearch/answer/16379181)", highlighted with a "Favorite" badge. In AI Mode and AI Overviews, your content is more likely to appear as a supporting link, highlighted with a "Favorite" badge for users who have selected your site as a favorite.

![Favorites in AI Mode](https://developers.google.com/static/search/docs/images/favorites-ai-mode.png) ![Favorites in Top Stories](https://developers.google.com/static/search/docs/images/favorites-top-stories.png)

## Feature availability {#availability}

The favorites feature is available globally for the "Top Stories" feature in all languages where Google Search is available.

Favorites can also appear in AI Mode and AI Overviews in all languages and locales where those features are available. To make your site eligible for display as a favorite in these features, you must make sure your site is [included in Search generative AI features in Search Console](https://support.google.com/webmasters/answer/16908024).

Only domain-level and subdomain-level sites are eligible to appear in the [favorites tool](https://www.google.com/preferences/favorites). For example, `https://www.example.com/` and `https://code.example.com/` are eligible for favorites, but the subdirectory `https://www.example.com/blog` isn't eligible.

## How to help users find your site as a favorite {#how-to}

If your site appears in the [favorites tool](https://www.google.com/preferences/favorites) (to check, enter your site in the tool's search box), you can use the following methods to guide your readers to select your site as a favorite:

> [!IMPORTANT]
> **Important**: If you have a custom design asset or deeplink implementation with "Preferred Sources" branding, update your implementation to use the "Add to favorites" text.

- [**Standard JavaScript implementation**](#standard-javascript) **(recommended)**: Embed an interactive button to your web pages, which lets readers seamlessly add your site to their favorites and returns them to your page. By adding only two lines to your HTML, this option renders an automatically localized, Google-styled button that supports device and language customization.
- [**Advanced JavaScript implementation with custom design assets**](#advanced-javascript): If you want to use your own design assets and customize the standard JavaScript button, follow the advanced JavaScript implementation instructions. The end-user UI flow remains the same as the standard JavaScript implementation.
- [**Deeplink implementation**](#deeplink): If you can't implement the interactive button (for example, your CMS doesn't support it), you can use a deeplink to direct people to adding your site to their favorites. You can do this by adding a text link or a clickable image on your web pages. You can also use the deeplink in your social posts, email newsletters, or promotions.

> [!NOTE]
> These methods are examples of how you can build your audience and help people find your site as a favorite. It's not required to do them to appear as a favorite.

### Standard JavaScript implementation (recommended) {#standard-javascript}

By adding only two lines to your HTML, you can add an automatically translated, interactive button, which lets readers seamlessly add your site to their favorites and return to where they left off on your page. You can also set the theme of the button (dark or light), override the button language, and customize the button label. We recommend this implementation because it provides the best user experience for readers.

Here's how it looks:

![Add to favorites button with JavaScript](https://developers.google.com/static/search/docs/images/favorites-javascript-button.png)

To embed the JavaScript button on your web page, do the following:

1. Add the following `<script>` tag to your web page (preferably in the `<head>` element), which loads the favorites library.

   ```
   <script async src="https://news.google.com/swg/js/v1/publisher.js"></script>
   ```

2. Add the following `<div>` tag anywhere you'd like the button to appear in the body of your web page.

   ```
   <div google-favorites-btn></div>
   ```

> [!NOTE]
> **Note**: If you already added the button with the `google-add-preferred-source-btn` attribute, your existing implementation continues to work and automatically displays the updated "Add to favorites" branding. You don't need to change your code.

#### Set the button theme {#button-theme}

By default, the "Add to favorites" button appears in a light theme. To adjust the theme, add the `data-theme` data attribute to your `<div>` element and set it to either `light` or `dark`:

```
<div google-favorites-btn data-theme="dark"></div>
```

#### Override the button language {#button-language}

By default, the "Add to favorites" button appears in the user's language based on their browser settings. To override this behavior, add the `data-lang` data attribute to your `<div>` element and set it to the language code you'd prefer (download the [list of supported language codes](https://developers.google.com/static/search/docs/appearance/favorites-languages.csv)):

```
<div google-favorites-btn data-lang="en"></div>
```

[Download supported language codes](https://developers.google.com/static/search/docs/appearance/favorites-languages.csv)

#### Customize the button label {#button-label}

By default, the button displays "Add to favorites". To clarify whether readers are adding a publication, author, or creator, add the `data-label` attribute to your `<div>` element and set it to `default`, `source`, or `creator`. Choose the button label that makes sense for your site:

- `default`: "Add to favorites"
- `source`: "Add source to favorites"
- `creator`: "Add creator to favorites"

```
<div google-favorites-btn data-label="creator"></div>
```

### Advanced JavaScript implementation with custom design assets {#advanced-javascript}

By default, the standard JavaScript button automatically scans the DOM for elements with the `google-favorites-btn` attribute and renders the standard badge. However, for custom integrations where you want to trigger the flow from your own UI elements or application milestones, you can initialize the client programmatically and bind the flow to custom triggers.

When integrating the favorites library into custom user interfaces, application milestones, or modern framework applications, you can take full programmatic control over runtime settings and flow initiation using our JavaScript SDK. We provide two distinct integration approaches depending on your tooling and architecture: ES Module imports (ESM) and standard script callback queues (IIFE). Both distribution models expose identical capabilities and methods.

#### ES Module imports {#esm}

For modern build setups and module-based environments, import the library directly into your code.

```
import { preferredSource } from
  "https://news.google.com/swg/js/v1/publisher.mjs";

// 1. Initialize directly using the imported module instance
preferredSource.init({
  theme: 'light',   // Theme choice: "light" or "dark" (default "light")
  lang: 'en',       // Optional: override language (defaults to page language)
  label: 'default'  // Optional: "default", "source", or "creator" (defaults to "default")
});

// 2. Programmatically bind flow invocation using a click handler
const button = document.querySelector('#myButton');
button.onclick = () => {
  preferredSource.addPreferredSource();
};
```

#### Standard script callback queues {#standard-script}

For standard script tag integrations, load the following script in the `<head>` of your document with the `preferred-sources-control="manual"` attribute to prevent automatic button rendering:

```
<script async preferred-sources-control="manual" src="https://news.google.com/swg/js/v1/publisher.js"></script>
```

> [!NOTE]
> **Note**: If the `preferred-sources-control="manual"` attribute is omitted, the library searches for and immediately initializes any elements with the `google-favorites-btn` attribute.

Then use the global `PREFERRED_SOURCE` callback queue to initialize options and bind custom triggers:

```
<script>
  (self.PREFERRED_SOURCE = self.PREFERRED_SOURCE || []).push(
    function(preferredSource) {
      // 1. Initialize with options
      preferredSource.init({
        theme: 'light',
        lang: 'en',
        label: 'default'
      });

      // 2. Programmatically bind trigger button
      const button = document.querySelector('#myButton');
      button.addEventListener('click', () => {
        preferredSource.addPreferredSource();
      });
  });
</script>
```

For interactive frontend and backend implementations showcasing live usage across buttons, declarative containers, IIFE scripts, and ES Module bundles, explore the [favorites demo](https://reader-revenue-demo.ue.r.appspot.com/preferred-sources/esm).

### Deeplink implementation {#deeplink}

If you can't use JavaScript on your website, you can alternatively use a deeplink to direct your users to the [favorites tool](https://www.google.com/preferences/favorites), where they can add your site to their favorites and confirm their selection.

Use the following URL format and replace `example.com` with your publication's domain name, which takes users directly to your site in the [favorites tool](https://www.google.com/preferences/favorites):

```
https://www.google.com/preferences/favorites?q=Your_Website's_URL
```

#### Example text link {#example-text-link}

```
<a
  href="https://www.google.com/preferences/favorites?q=example.com">
  Add to favorites
</a>
```

#### Example clickable image link {#example-clickable-image-link}

```
<a
  href="https://www.google.com/preferences/favorites?q=example.com">
  <img src="path/to/your/button.png" alt="Add to favorites">
</a>
```

#### Button image assets {#button-image-assets}

You can design your own custom promotion badge or download official translated graphic assets provided by Google:

[Download button assets](https://developers.google.com/static/search/docs/appearance/favorites-button-assets.zip)
