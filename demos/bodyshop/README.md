# Auto body shop demo template

Astro + Tailwind, static, English only. Demo with sample content (noindex, demo banner, disconnected form).

## Run
```
npm install
npm run dev                          # local dev
BASE=/web-demos/bodyshop/ npm run build && npm run preview   # as published
npm run build                        # served at /
```

## New client
1. Copy this folder to `demos/<client>/` (without node_modules, dist, .astro).
2. Edit only `src/site.ts`: brand, phone, address, areas, hours, BAR number, services (`enabled`), gallery images (put files in `public/`), reviews (real ones only), form (`connected` + `endpoint`), SEO, `theme` colors and fonts.
3. For a real client set `demo: false` (removes banner, [SAMPLE] notes, noindex; enables AutoBodyShop JSON-LD) and fill `seo.postal`.
4. Resolve every `[TO CONFIRM]` before publishing.

Use `import.meta.env.BASE_URL` for any new link or asset; never absolute paths like `/foo`.
