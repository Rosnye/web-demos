# Website demos & templates

Sample websites and reusable templates. All businesses, names, phone numbers and content in these demos are placeholders.

| Demo | Folder |
|---|---|
| Auto body shop (EN) | [`demos/bodyshop`](demos/bodyshop) |
| Roofing (EN/ES) | [`demos/roofing`](demos/roofing) |
| Landscaping (EN/ES) | [`demos/landscaping`](demos/landscaping) |
| Taqueria (EN/ES) | [`demos/restaurant`](demos/restaurant) |

## How it works

Each folder in `demos/` is an independent [Astro](https://astro.build) project. On every push to `main`, the GitHub Actions workflow builds each one with its own base path and publishes everything to GitHub Pages. `site/index.html` is the gallery home page.

## Add a new demo

1. Create `demos/<name>/` with its own `package.json` and `package-lock.json`.
2. In `astro.config.mjs` use `base: process.env.BASE ?? '/'`. The workflow sets `BASE=/<repo>/<name>/`.
3. Add a card to `site/index.html`.
4. Push to `main`.

Build locally under the final path (Git Bash on Windows needs `MSYS_NO_PATHCONV=1`):

```sh
cd demos/<name>
npm ci
BASE=/web-demos/<name>/ npm run build
```

## Conventions

- Dark theme is the default in every demo, with a header button for light mode (choice saved in `localStorage`, applied before first render).
- Images come only from free-license sources (CC0, public domain, Unsplash, Pexels; CC BY with visible attribution only if nothing better). Each demo keeps a `CREDITS.md`.
- Demos with `demo: false` must pass `npm run check:launch` (no `[TO CONFIRM]` or `[SAMPLE]` left in the HTML).
