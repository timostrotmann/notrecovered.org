// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static redirects keep bookmarks from the former bilingual site working on GitHub Pages.
const oldPaths = ['', 'network', 'contact', 'privacy-policy', 'legal-notice', 'blog', 'blog/new-website-announcement'];
const redirects = Object.fromEntries(['en','de'].flatMap(lang =>
  oldPaths.map(path => [`/${lang}${path ? '/' + path : ''}`, path ? `/${path}/` : '/'])
));

export default defineConfig({
  site: 'https://www.notrecovered.org',
  redirects: { ...redirects, '/mission': '/#mission' },
  integrations: [mdx(), sitemap({filter: url => !/^\/(en|de)(\/|$)/.test(new URL(url).pathname)})],
  vite: { plugins: [tailwindcss()] },
});
