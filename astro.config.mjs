// @ts-check
// astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: 'en',        // By default the site will be in English
    locales: ['en', 'es'],    // The site will support English and Spanish
    routing: {
      prefixDefaultLocale: true, // Used to generate /en/ y /es/
    },
  },
});