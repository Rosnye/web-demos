# Auto body shop demo template

Astro + Tailwind, static, English only. Demo with sample content (noindex, demo banner, disconnected form).

**The dark theme is the default** for every visitor (system preference is ignored). A header button switches to the light theme and the choice is saved in `localStorage`.

## Run
```
npm install
npm run dev                          # local dev
BASE=/web-demos/bodyshop/ npm run build && npm run preview   # as published
npm run build                        # served at /; also runs check:launch
npm run check:launch                 # fails if demo:false and [TO CONFIRM]/[SAMPLE] remain in dist/
```

## New client
1. Copy this folder to `demos/<client>/` (without node_modules, dist, .astro).
2. Edit only `src/site.ts`: brand, phone, address, areas, hours, BAR number, services (`enabled`), images (see below), reviews (real ones only), form (`connected` + `endpoint`), SEO, `theme` colors and fonts.
3. For a real client set `demo: false` (removes banner, [SAMPLE] notes, noindex; enables AutoBodyShop JSON-LD) and fill `seo.postal`.
4. Resolve every `[TO CONFIRM]` before publishing.

Use `import.meta.env.BASE_URL` for any new link or asset; never absolute paths like `/foo`.

## Images
- Hero: `images.hero` in `src/site.ts`. `src` is an imported file from `src/assets/` (optimized by Astro) or a string path under `public/` (e.g. `'images/hero.webp'`). Replace `alt`, clear `credit`/`creditUrl` and set `stock: false` for the client's own photo.
- Gallery (3 Unsplash stock photos + 1 placeholder; clear `creditLine`/`stockNote` when using client photos): `gallery.items[]`, each with `src` (same two options), `alt`, `label`. Empty `src` shows a marked placeholder. Only use before/after pairs if they are real jobs.
- Use webp, max 1600 px wide, with real alt text. Stock photos need an entry in `CREDITS.md`.

## Theme
- Colors live in `site.ts` under `theme.colors.dark` and `theme.colors.light` (roles: page, surface, raised, fg, muted, line, accent, onAccent, brand, field). Keep text at 4.5:1 contrast or better in both.
- `theme.default` is `'dark'`. Do not change it unless the client's brief requires it.
