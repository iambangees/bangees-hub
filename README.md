# Bangees Hub

One page listing everything Abubakar (Bangees) has built — 31 projects
across AI & Smart Tools, Bots & Mini Apps, Games, Everyday Tools, and
Platforms & Business — plus his socials and contact links.

This hub replaces the long "More from Bangees" footer list on each
project site: every project will link here with a single "More projects"
line instead.

## Structure

- `site/index.html` — page shell + styles (dark navy / electric blue)
- `site/data.js` — **single source of truth**: projects, categories, socials.
  Add a project = add one entry here; stats and chips update automatically.
- `site/helpers.js` — pure filter/search/group/stats logic (UMD, tested)
- `site/app.js` — rendering
- `site/sw.js` — PWA service worker (`bangees-hub-v1`)
- `site/manifest.webmanifest`, icons, `banner.png` (OG image)

## Tests

- `node test-unit.js` — 27/27 (data integrity, filter/search, grouping, stats)
- `node test-browser.js` — 17/17 headless (render, filter, search, mobile,
  zero console errors; external requests blocked)

## Publish

Abubakar creates empty public repo `bangees-hub`, then push `main` +
`git subtree push --prefix site origin gh-pages`.
Live URL will be https://iambangees.github.io/bangees-hub/

All 31 project URLs verified HTTP 200 on 2026-12-12, including
YouTube https://www.youtube.com/@iambangees.
