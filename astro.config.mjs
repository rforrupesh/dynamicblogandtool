import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import { LOCALES, DEFAULT } from './src/i18n/config.mjs';

// Site address and base path are picked automatically:
//  - public/CNAME exists  -> custom domain, served from the root  (https://unificarpdf.com/)
//  - no CNAME, on GitHub  -> https://<owner>.github.io/<repo>/   (read from GITHUB_REPOSITORY)
//  - local dev            -> http://localhost:4321/
const cname = fs.existsSync('./public/CNAME') ? fs.readFileSync('./public/CNAME', 'utf8').trim() : '';
const [owner, repo] = (process.env.GITHUB_REPOSITORY || '').split('/');
const userSite = repo && repo.toLowerCase() === `${owner}.github.io`.toLowerCase();
const site = cname ? `https://${cname}` : owner ? `https://${owner.toLowerCase()}.github.io` : 'https://unificarpdf.com';
const base = !cname && repo && !userSite ? `/${repo}/` : '/';

// root-relative links inside markdown posts ("/en/blog/") get the base path too
const rebase = () => (tree) => {
  if (base === '/') return;
  const walk = (n) => { if (n.type === 'element' && n.tagName === 'a' && typeof n.properties?.href === 'string' && /^\/(?!\/)/.test(n.properties.href)) n.properties.href = base.replace(/\/$/, '') + n.properties.href; (n.children || []).forEach(walk); };
  walk(tree);
};

// es (Colombia) lives at the root, every other language under /<code>/
export default defineConfig({
  site, base,
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },   // no render-blocking CSS request
  markdown: { rehypePlugins: [rebase] },
  i18n: { defaultLocale: DEFAULT, locales: LOCALES, routing: { prefixDefaultLocale: false } },
  integrations: [sitemap({
    filter: (page) => !/\/tags\//.test(page),
    i18n: { defaultLocale: DEFAULT, locales: Object.fromEntries(LOCALES.map(l => [l, l === 'es' ? 'es-CO' : l])) }
  })]
});
