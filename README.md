# Bangees Hub

One page listing the projects Bangees has built — across AI & Smart
Tools, Bots & Mini Apps, Games, Everyday Tools, and Platforms &
Business — plus socials and contact links.

**Live:** https://iambangees.github.io/bangees-hub/

## Structure

- `site/index.html` — page shell + styles (dark navy / electric blue)
- `site/data.js` — projects, categories and socials data; stats and
  filter chips are derived from it automatically.
- `site/helpers.js` — pure filter/search/group/stats logic (UMD, tested)
- `site/app.js` — rendering
- `site/sw.js` — PWA service worker (`bangees-hub-v1`)
- `site/manifest.webmanifest`, icons, `banner.png` (OG image)

## Tests

- `node test-unit.js` — data integrity, filter/search, grouping, stats
- `node test-browser.js` — headless render, filter, search and mobile checks

Run locally: serve the `site/` folder with any static file server.
