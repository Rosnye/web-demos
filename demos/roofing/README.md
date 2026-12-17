# Roofing company demo template

Generic bilingual (English at `/`, Spanish at `/es/`) template for a roofing contractor. Astro + Tailwind, static output. All content is invented sample content for a fictional company ("Sample Roofing Co."). Demo mode: noindex, visible demo banner, disconnected form.

**The dark theme is the default** for every visitor (system preference is ignored). A header button switches to light and the choice is saved in `localStorage` (applied by an inline script in `<head>` before first paint).

## Run
```
npm install
npm run dev
BASE=/web-demos/roofing/ npm run build && npm run preview   # as published (Git Bash on Windows: prefix MSYS_NO_PATHCONV=1)
npm run build                      # served at /; also runs check:launch
npm run check:launch               # with demo:false, fails if [TO CONFIRM]/[SAMPLE]/[POR CONFIRMAR]/[MUESTRA] remain in dist/
```

## New client
1. Copy this folder to a new project (without node_modules, dist, .astro).
2. Edit only `src/site.ts`: brand, phone, `copy.en` and `copy.es` (all text, services with `enabled`, areas, hours, FAQ), photos, reviews (real ones only), `form.connected` + `endpoint`, `seo.postal`, theme colors and fonts.
3. For a real client set `demo: false` (removes banner, sample notes and noindex; enables RoofingContractor JSON-LD). Fill the CSLB license number (`footer.licensePending` in both languages).
4. Resolve every marker. The build fails until none is left.

Use `import.meta.env.BASE_URL` for any new link or asset; never absolute paths like `/foo`.

## Photos
`site.photos` in `src/site.ts` holds the hero and the 4 gallery tiles. They are Unsplash stock photos (credits in `CREDITS.md`, shown on the page with a "stock photo, not our work" notice while `demo:true`). To use a client's own photo: add a webp (max ~1600 px wide) to `src/assets/` and import it in `site.ts` (or put it under `public/` and use a string path), set `stock: false`, clear `credit`, rewrite the alt text in `copy.en` and `copy.es`, and update `CREDITS.md`. `src: null` falls back to a marked SVG illustration.

## Theme
Colors live in `site.ts` under `theme.colors.dark` and `theme.colors.light`. Contrast was calculated (WCAG): text 7.8:1 or better in dark, 5.7:1 or better in light; button text on accent 8.7:1 (dark) and 5.8:1 (light). Keep 4.5:1 or better if you change colors.
