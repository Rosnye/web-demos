import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: process.env.BASE ?? '/',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
