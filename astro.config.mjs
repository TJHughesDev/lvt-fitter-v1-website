// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Update this to the live domain before deploying — it drives the sitemap
  // and the canonical / Open Graph URLs.
  site: 'https://www.lvtfitter.co.uk',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()]
  }
});
