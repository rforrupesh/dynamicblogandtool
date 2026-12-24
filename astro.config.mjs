import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { LOCALES, DEFAULT } from './src/i18n/config.mjs';

// es (Colombia) lives at the root, every other language under /<code>/
export default defineConfig({
  site: 'https://unificarpdf.com',
  trailingSlash: 'always',
  i18n: { defaultLocale: DEFAULT, locales: LOCALES, routing: { prefixDefaultLocale: false } },
  integrations: [sitemap({
    i18n: { defaultLocale: DEFAULT, locales: Object.fromEntries(LOCALES.map(l => [l, l === 'es' ? 'es-CO' : l])) }
  })]
});
