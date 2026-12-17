# Landscaping company demo template

Generic bilingual (English at `/`, Spanish at `/es/`) template for a landscaping / gardening company. Astro + Tailwind, static output. All content is invented sample content for a fictional company ("Sample Landscaping Co."). Demo mode: noindex, visible demo banner, disconnected form.

**The dark theme is the default** for every visitor (system preference is ignored). A header button switches to light and the choice is saved in `localStorage` (applied by an inline script in `<head>` before first paint).

## Run
```
npm install
npm run dev
BASE=/web-demos/landscaping/ npm run build && npm run preview   # as published (Git Bash on Windows: prefix MSYS_NO_PATHCONV=1)
npm run build                      # served at /; also runs check:launch
npm run check:launch               # with demo:false, fails if [TO CONFIRM]/[SAMPLE]/[POR CONFIRMAR]/[MUESTRA]/[PENDIENTE] remain in dist/
```

## New client
1. Copy this folder to a new project (without node_modules, dist, .astro).
2. Edit only `src/site.ts`: brand, phone, `copy.en` and `copy.es` (all text, services with `enabled`, areas, hours, FAQ), photos, reviews (real ones only), `form.connected` + `endpoint`, `seo.postal`, theme colors and fonts.
3. For a real client set `demo: false` (removes banner, stock labels and noindex; enables HomeAndConstructionBusiness JSON-LD). Fill the CSLB license number only if verified at cslb.ca.gov (`footer.license` in both languages).
4. Resolve every marker. The build fails until none is left.

Use `import.meta.env.BASE_URL` for any new link or asset; never absolute paths like `/foo`.

## Photos
`site.photos` holds the hero and the 4 gallery photos (Unsplash stock, credits in `CREDITS.md`, shown on the page with a "stock photo, not our work" notice while `demo:true`). To use a client's own photo: add a webp (max ~1600 px wide) to `src/assets/`, import it in `site.ts`, set `stock: false`, clear `credit`, rewrite the alt text and label in `copy.en` and `copy.es`, and update `CREDITS.md`.

## Theme
Colors live in `site.ts` under `theme.colors.dark` and `theme.colors.light`. Measured WCAG contrast of key pairs is listed below; keep 4.5:1 or better for text if you change colors.

Measured with the WCAG 2.x relative-luminance formula (dark / light):
- Main text on page / surface / raised: 15.4 / 13.4 / 11.5 and 14.3 / 15.9 / 13.4.
- Secondary text on page / surface / raised: 9.5 / 8.3 / 7.1 and 6.9 / 7.7 / 6.5.
- Green links and labels on page / surface / raised: 9.0 / 7.8 / 6.7 and 7.2 / 8.0 / 6.7.
- Primary button text on its fill (rest / hover): 9.6 / 11.5 and 8.0 / 10.2. Secondary button outline and text on page: 9.3 and 7.2.
- Form field border vs. its surroundings: 3.4 to 3.9 and 3.3 to 3.6 (needs 3:1). `[SAMPLE]` highlight and demo banner: 9.6 in both themes.
- Not measured: text over photos (none is used) and decorative borders (`line`).
