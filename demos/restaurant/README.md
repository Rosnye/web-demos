# Taqueria / Mexican kitchen demo template

Generic bilingual (English at `/`, Spanish at `/es/`) template for a family taqueria with catering. Astro + Tailwind, static output. All content is invented sample content for a fictional business ("Sample Taqueria"). Demo mode: noindex, visible demo banner, disconnected form, no schema, no hreflang, no sitemap.

**The dark theme is the default** for every visitor (system preference is ignored). A header button switches to light and the choice is saved in `localStorage` (applied by an inline script in `<head>` before first paint).

## Run
```
npm install
npm run dev
BASE=/web-demos/restaurant/ npm run build && npm run preview   # as published (Git Bash on Windows: prefix MSYS_NO_PATHCONV=1)
npm run build                      # served at /; also runs check:launch
npm run check:launch               # with demo:false, fails if [TO CONFIRM]/[SAMPLE]/[PENDIENTE]/[MUESTRA] remain in dist/
```

## New client
1. Copy this folder to a new project (without node_modules, dist, .astro).
2. Edit only `src/site.ts`: `common` (brand, phone, photos, menu prices, hours, reviews, form, seo, theme) and `en` / `es` (all text). Prices are listed once and shared by both languages.
3. For a real client set `demo: false` (removes banner, stock labels and noindex; adds hreflang and `Restaurant` JSON-LD). Also set `site` in `astro.config.mjs` (needed for absolute hreflang URLs), fill `common.seo.postal`, and add a sitemap. The build fails on relative hreflang or empty JSON-LD fields.
4. Resolve every marker. The build fails until none is left. The footer and banner texts that call it a demo need rewriting too.

Use `import.meta.env.BASE_URL` for any new link or asset; never absolute paths like `/foo`.

## Photos
Stock photos from Wikimedia Commons (CC0), see `CREDITS.md`. To use a client's own photo: add a webp (max ~1600 px wide) to `src/assets/`, import it in `site.ts`, set `stock: false`, clear the credit, rewrite the alt text in both languages and update `CREDITS.md`.

## Theme
Colors live in `common.theme` in `site.ts`. Keep 4.5:1 or better for text if you change them.

WCAG 2.x contrast, on page / surface / raised:

| Pair | Dark | Light |
|---|---|---|
| Main text | 16.9 / 15.3 / 13.6 | 15.9 / 16.9 / 14.4 |
| Secondary text | 10.3 / 9.4 / 8.3 | 7.3 / 7.8 / 6.6 |
| Accent headings | 6.4 / 5.8 / 5.2 | 6.2 / 6.6 / 5.6 |
| Prices and labels | 11.8 / 10.7 / 9.5 | 6.4 / 6.8 / 5.8 |
| Links and focus ring | 10.0 / 9.0 / 8.0 | 6.0 / 6.4 / 5.4 |
| Field border (needs 3:1) | 4.1 / 3.7 / 3.3 | 4.0 / 4.2 / 3.6 |

Primary button text (rest / hover): dark 6.4 / 8.2, light 6.6 / 9.1. `[SAMPLE]` highlight and demo banner: 11.8. The focus ring on the yellow banner is not an issue: it has no focusable items.
