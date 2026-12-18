// Fails when a real-client build (demo:false) still contains [TO CONFIRM], [SAMPLE], [POR CONFIRMAR], [MUESTRA] or [PENDIENTE] in the HTML.
// Demo builds (data-demo="true") are skipped. Runs after `astro build` (see package.json) or alone: npm run check:launch
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const htmlFiles = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && htmlFiles.push(p);
  }
})(dist);

if (!htmlFiles.length) { console.error('check:launch: no HTML in dist/. Run `astro build` first.'); process.exit(1); }

const markers = /\[(TO CONFIRM|SAMPLE|PENDIENTE|POR CONFIRMAR|MUESTRA)[^\]]*\]?/g;
let failed = false;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  if (/<html[^>]*data-demo="true"/.test(html)) { console.log(`check:launch: ${file} is a demo (demo:true), skipped.`); continue; }
  const text = html;
  const hits = text.match(markers) ?? [];
  // Real-client builds also need filled-in JSON-LD fields and absolute hreflang URLs.
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    JSON.parse(json, (k, v) => { if (v === '') hits.push(`empty JSON-LD field: ${k}`); return v; });
  }
  if (/hreflang="[^"]+" href="\//.test(html)) hits.push('relative hreflang: set `site` in astro.config.mjs');
  if (hits.length) {
    failed = true;
    console.error(`check:launch FAILED: ${file} has ${hits.length} unresolved problem(s):`);
    [...new Set(hits)].slice(0, 20).forEach((h) => console.error('  - ' + h));
  }
}
if (failed) { console.error('Set real content in src/site.ts, or keep demo:true.'); process.exit(1); }
console.log('check:launch: OK');
