# Deploying the site

The site is a static Astro build. The command is `npm run build`. The files to publish are the `dist/` directory. There is no server, no database, and no account with a paid host.

Two environment variables are the only host-specific settings. Set them in the host's dashboard or in the GitHub Actions workflow. Do not edit page components to move hosts.

| Variable | Meaning | GitHub project site (current URL) | Domain root (Vercel, Cloudflare, or a custom domain) |
| --- | --- | --- | --- |
| `SITE_URL` | Origin used for canonical URLs, the sitemap, RSS, and Open Graph. No path, no trailing slash. | `https://jmh55.github.io` | `https://example.com` |
| `BASE_PATH` | Path prefix. Use `/` at the root of a domain. | `/web` | `/` or unset |

`NOINDEX=true` adds `<meta name="robots" content="noindex, follow">` to every page. Useful for a Vercel or Cloudflare preview environment. Leave it unset in production.

Local commands:

```bash
npm ci
npm run dev          # http://localhost:4321/  (BASE_PATH defaults to /)
npm run build
npm run preview
BASE_PATH=/web SITE_URL=https://jmh55.github.io npm run build
```

Node 22 or newer. `npm run check` builds with the default root settings and runs `scripts/verify-dist.mjs`.

## Recommendation

Stay on **GitHub Pages** for the canonical site.

The GitHub profile already lists `https://jmh55.github.io/web/` as the website. The repo is `jmh55/web`, so the free project URL is that path, and the workflow in `.github/workflows/pages.yml` is written for it. No second account, no bill, and GoDaddy DNS can point a domain at Pages with A and CNAME records while email stays at GoDaddy.

Use **Cloudflare Pages** later if the apex domain (the bare `example.com`, not `www`) is painful on GoDaddy, or if you want a preview URL for every pull request. Cloudflare DNS can CNAME an apex. GoDaddy DNS cannot. Use **Vercel** for the same preview workflow if you already prefer it. Both deploy this repo with the settings below and no application code changes.

This pull request does not change the live site and does not change GitHub Pages settings.

## Do this before you merge

Checked 5 December 2026: the live site is the file `index.html` in the root of `main`. The response body was 9,966 bytes, the same size as that file. There was no Actions workflow on `main`. Pages is publishing the branch root, not a build output.

This branch removes that root `index.html`. The new site exists only after `npm run build`, in `dist/`, and `dist/` is not committed.

If you merge while Pages is still "Deploy from a branch":

- GitHub will publish the new `main` root.
- There is no root `index.html` on this branch, so `https://jmh55.github.io/web/` can 404 until you switch the source.
- The Actions workflow will also run. Its deploy job fails until Pages source is "GitHub Actions".

Merge when you can watch it, then switch the source immediately:

1. Merge the pull request.
2. On GitHub, open **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Confirm the "Deploy GitHub Pages" workflow goes green. The site URL stays `https://jmh55.github.io/web/`.
5. Hard-refresh. Canonical links and the sitemap should use `https://jmh55.github.io/web/`.

Do not add a `CNAME` file for the project URL. With an Actions source, GitHub ignores `CNAME` and keeps the custom domain in the Pages setting. This repo intentionally has no `CNAME` file, so merging cannot retarget a domain.

## GitHub Pages

Workflow: `.github/workflows/pages.yml`.

- Triggers on a push to `main`, and on **Run workflow**.
- Builds with `SITE_URL=https://jmh55.github.io` and `BASE_PATH=/web`.
- Uploads `dist/` and deploys it with the official Pages actions.
- CI (`.github/workflows/ci.yml`) builds both shapes on pull requests: domain root, and `/web`. CI does not deploy.

For a custom domain on Pages, change the two env lines in `pages.yml` to the new origin and `BASE_PATH=/`, then set the domain in the Pages UI (step 2 under GoDaddy below). That is a configuration edit, not a change to the site components. Vercel and Cloudflare do not need that file edited if you set the same variables in their dashboards.

## Vercel

No code changes.

1. Import `jmh55/web`. Framework preset: Astro. If it is not detected: build command `npm run build`, output directory `dist`, Node 22.
2. Production environment variables: `SITE_URL` = the production origin (`https://your-domain` or the `*.vercel.app` URL), `BASE_PATH` = `/`.
3. Preview environment: `NOINDEX` = `true`. Set `SITE_URL` to the production origin if you want preview pages to canonicalize to production.
4. Deploy. Vercel serves `dist/` as a static site.

## Cloudflare Pages

No code changes.

1. **Workers & Pages → Create → Pages → Connect to Git**.
2. Build command: `npm run build`. Build output directory: `dist`. Production branch: `main`. Node 22 (set `NODE_VERSION` = `22` if the default is older).
3. Environment variables, production: `SITE_URL` = `https://your-domain` (or the `*.pages.dev` URL until the domain is attached), `BASE_PATH` = `/`.
4. Preview variables: `NOINDEX` = `true`.
5. Deploy.

## A custom domain from GoDaddy

Buy or use a domain you already own at GoDaddy. You do not need GoDaddy hosting, Website Builder, or forwarding. Forwarding overwrites the apex A record and hides the origin. Remove forwarding before you edit DNS.

Write down the current DNS records first, especially MX and TXT, so email keeps working. Only replace records for the hostnames below. DNS can take a few minutes or up to a day or two.

After the site is on the new hostname, set `SITE_URL` to `https://that-hostname` and `BASE_PATH` to `/`, then rebuild. Until you do, canonical URLs and the sitemap still point at the old origin.

### Point GoDaddy at GitHub Pages

GitHub's current apex addresses (from [GitHub's Pages domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)):

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `jmh55.github.io` |

In GoDaddy: **Domain Portfolio → the domain → DNS**. Delete parking or old A/AAAA/CNAME rows for `@` and `www` that point somewhere else. Do not delete MX or mail TXT records. Add the rows above. GoDaddy wants the CNAME name as `www`, not `www.example.com`, and the value without `https://`.

Then, only when you are ready for the domain to go live:

1. Update `SITE_URL` and `BASE_PATH` in `.github/workflows/pages.yml` and let that deploy finish. The site must answer on `https://jmh55.github.io/web/` with root-relative asset paths before the domain cut, or do the env change in the same push as the DNS change and accept a short mismatch.
2. Repo **Settings → Pages → Custom domain**. Enter the domain (`www.example.com` or the apex). Save.
3. Wait until the DNS check succeeds, then turn on **Enforce HTTPS**.

Prefer `www` if you want one hostname. Add both `example.com` and `www.example.com` in the Pages custom-domain field only in the way GitHub's screen allows, and follow the HTTPS check it shows. Do not add a wildcard `*.example.com` record. GitHub warns that wildcards make subdomain takeovers easier.

Verify:

```bash
dig example.com +noall +answer -t A
dig www.example.com +noall +answer -t CNAME
```

The A answers should be the four GitHub addresses. The CNAME should end in `github.io`.

### Point GoDaddy at Vercel

In the Vercel project, **Settings → Domains → Add**. Vercel prints an A record and a CNAME for that project. Use those values. Vercel has used `76.76.21.21` and `cname.vercel-dns.com` in the past, and newer projects often get a project-specific IP and hostname. Copy the screen. Do not reuse a record from another project or from a blog post.

In GoDaddy, for the apex: A record, name `@`, value the IP Vercel shows. For `www`: CNAME, name `www`, value the hostname Vercel shows. Remove conflicting A/CNAME rows for those names only.

Set `SITE_URL` to `https://your-domain` and `BASE_PATH` to `/` in the Vercel production environment, then redeploy so the sitemap matches the domain.

### Point GoDaddy at Cloudflare Pages

Add the hostname under the Pages project → **Custom domains**. Cloudflare shows the target, which looks like `your-project.pages.dev`.

`www` from GoDaddy is straightforward: CNAME, name `www`, value `your-project.pages.dev`.

The apex is not. GoDaddy DNS does not offer CNAME flattening, so you cannot put a CNAME on `@`. Two workable options:

1. Use `www` as the public site, and a GoDaddy forward from the apex to `https://www.example.com` only if you accept that forwarding product. Test that it does not lock the `www` record.
2. Move DNS to Cloudflare (free). In GoDaddy, change **nameservers** to the two Cloudflare gives you, after you have copied MX and TXT into the Cloudflare zone. Cloudflare will add the Pages records, including the apex. This is the cleaner option if `example.com` itself must load the site.

Set `SITE_URL` and `BASE_PATH=/` in Cloudflare Pages, then redeploy.

## After it is live

- Open `/`, `/blog/`, `/blog/what-this-blog-is-for/`, `/rss.xml`, `/sitemap-index.xml`, and `/robots.txt`.
- The draft post should show a Draft banner, should not appear in the RSS items, and should not appear in the sitemap.
- View source and confirm there is no analytics script.
- Replace the draft when the first real post exists. See TODO.md.
