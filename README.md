# Jason Holland

Personal site and blog. Static [Astro](https://astro.build) build, no trackers, no paid services.

The live URL today is [https://jmh55.github.io/web/](https://jmh55.github.io/web/). This repo's `main` branch is still the old single-file page until the rebuild is merged and Pages is switched to GitHub Actions. Read [DEPLOY.md](DEPLOY.md) before merging. [AUDIT.md](AUDIT.md) is the review of the old site. [TODO.md](TODO.md) is the list of facts only Jason can confirm.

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
