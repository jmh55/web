# Jason Holland

Personal site and blog. Static [Astro](https://astro.build) build, no trackers, no paid services.

The live URL is [https://jmh55.github.io/web/](https://jmh55.github.io/web/). Read [DEPLOY.md](DEPLOY.md) before changing how the site is published.

## Develop

```bash
npm ci
npm run dev
```

Node 22+. The dev server is at `http://localhost:4321/`.

```bash
npm run build
npm run preview
npm run check
```

`BASE_PATH=/web SITE_URL=https://jmh55.github.io npm run build` matches the current GitHub Pages project URL. Leave `BASE_PATH` unset for a domain root (Vercel, Cloudflare Pages, or a custom domain).

## Edit

- Copy, links, skills, projects: `src/data/site.ts`
- Portrait: `src/assets/portrait.jpg`
- Posts: `src/content/blog/*.md` with `draft: true` or `draft: false`
- Open Graph image: `public/og.png`

Draft posts are built so the layout can be reviewed. They are marked noindex and left out of `rss.xml` and the sitemap.
