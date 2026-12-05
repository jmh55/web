import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = (process.env.SITE_URL || 'https://jmh55.github.io').replace(/\/$/, '');

function normalizeBase(value) {
  if (!value || value === '/') return '/';
  let base = value.trim();
  if (!base.startsWith('/')) base = `/${base}`;
  if (base.length > 1 && base.endsWith('/')) base = base.slice(0, -1);
  return base;
}

const base = normalizeBase(process.env.BASE_PATH || '/');

function draftSlugs() {
  const dir = path.join(process.cwd(), 'src/content/blog');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .filter((file) => {
      const text = fs.readFileSync(path.join(dir, file), 'utf8');
      return /^draft:\s*true\s*$/m.test(text);
    })
    .map((file) => file.replace(/\.md$/, ''));
}

const drafts = draftSlugs();

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/design/') && !drafts.some((slug) => page.includes(`/blog/${slug}`)),
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      defaultColor: false,
    },
  },
  vite: {
    define: {
      __SITE_NOINDEX__: JSON.stringify(process.env.NOINDEX === 'true'),
    },
  },
});
