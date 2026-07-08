// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
// Static marketing site — no adapter needed, ships zero JS by default.
// Served at the root of the custom subdomain spicyregs.civictechdc.org via
// GitHub Pages, so there is no base path. (The public/CNAME file tells Pages
// the custom domain.)
export default defineConfig({
  site: 'https://spicyregs.civictechdc.org',
});
