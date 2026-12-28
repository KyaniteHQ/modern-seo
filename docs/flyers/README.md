# Flyers

The pictures in the main README. `flyers.html` holds the words and the layout, `art/` the photos without words, which were made with OpenAI image generation.

To change one, edit `flyers.html`, then draw it with the renderer of [flyer-carousel](https://github.com/KyaniteHQ/flyer-carousel). The fonts are Geist and Geist Mono from the npm packages `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`.

```sh
python3 docs/flyers/embed.py geist-latin-wght-normal.woff2 geist-mono-latin-wght-normal.woff2 /tmp/flyers.html
node <flyer-carousel>/scripts/render.mjs /tmp/flyers.html /tmp/flyers
```

Save the PNG files as WebP under the names used here. The sentence on the third flyer is a quote from `block-indexing.md`. Compare it with the file when you change the flyer.

## Banner

`banner.webp` is the picture at the top of the main README. `banner.html` holds its words and its drawing. To change it, put the two fonts next to it as `geist.woff2` and `geist-mono.woff2`, take a screenshot of the page at 2400 × 960 pixels, and save it as WebP.

The ring shows Lighthouse's SEO score. Each arc is one of the ten checks that count, and is as long as its weight in Lighthouse's `core/config/default-config.js`. Label only checks that count toward the score. The 100 is an example, and the picture's description says so.
