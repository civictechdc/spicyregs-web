// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
// Static marketing site — no adapter needed, ships zero JS by default.
// Deployed to GitHub Pages at https://civictechdc.github.io/spicyregs-web/
// (project page), so `base` is the repo name. If a custom domain is added
// later, set `site` to that domain and change `base` back to '/'.
export default defineConfig({
  site: 'https://civictechdc.github.io',
  base: '/spicyregs-web',
});
