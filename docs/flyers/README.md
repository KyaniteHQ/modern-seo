# Banners

The main README shows `banner.webp` to readers with a dark theme and `banner-light.webp` to everyone else. `banner.html` holds the words, the drawing and both sets of colors, so a change to the words or the drawing goes into both pictures.

To rebuild them:

1. Put the two fonts next to `banner.html` as `geist.woff2` and `geist-mono.woff2`. Don't commit them.
2. Open `banner.html` for the dark picture and `banner.html#light` for the light one. Take a screenshot of each at 2400 × 960 pixels.
3. Convert the screenshots to sRGB, or the green looks wrong. Macs often save them as Display P3.
4. Save them as lossless WebP: `banner.webp` and `banner-light.webp`.

The ring shows Lighthouse's SEO score. Each arc is one of the ten checks that count, and is as long as its weight in Lighthouse's `core/config/default-config.js`. Label only checks that count toward the score. The 100 is an example, and the picture's description says so.
