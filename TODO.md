# TODOs for Jason

The interview answers are now the page copy. See `COPY-REVIEW.md` for what changed. Edit `src/data/site.ts` for wording, `src/assets/portrait.jpg` for the photo, and `src/content/blog/` for posts.

## Still open

1. **Portrait.** `src/assets/portrait.jpg` is the old headshot. Replace it if it is not the likeness you want. Keep it roughly square. The template crops it to 4:5.
2. **X and Instagram.** X (`x.com/jmhintc`) is still linked. Instagram is not. Change `profiles` in `src/data/site.ts` if that is wrong. `twitter:creator` is `@jmhintc` in `src/layouts/Base.astro`.
3. **CoinHunter.** The line still says "a quarter-error search," from the public page title. Replace it in `projects` if that is the wrong description.
4. **Charter school.** The page says several years on a board and does not name the school. Add the name only if you want it public.
5. **City.** Portland Technology Development is named as the organization for the bumping years, not as where you live now.
6. **2020–2024.** Now framed as people-manager experience: led the team, managed engineers, owned integration and yield for advanced packaging programs, handled excursion response. No headcount. Add more only if that scope is wrong.
7. **Resume PDF.** None is in the repo. Add a public file under `public/` and a link if you want one. Do not include a home address or Intel-confidential detail.
8. **LinkedIn writing.** The writing section says you are going to write on LinkedIn. Say if that should wait until the posts exist.
9. **Text to GDS.** Marked planned, with no public repo. When the repo exists, set `href` and change `status` to `Public repo`.
10. **Other public repos.** `APPLE-PY`, `CHERRY-PY`, `PythonMVAtraining`, and `BLUEBERRY-PY` are not linked. `BLUEBERRY-PY` is publicly described as "WorkScripts" and was not opened. Make it private if it should not be public.
11. **LicensePlateSim README.** That repo's README contains a local Windows path. It was not copied here. Worth deleting from that repo.
12. **GitHub profile.** The public bio is empty. The website field already points at `https://jmh55.github.io/web/`. A one-line bio there is an edit on GitHub, not in this repo.
13. **First real blog post.** `src/content/blog/what-this-blog-is-for.md` is `draft: true`. It is noindex and is left out of RSS and the sitemap.
14. **Merge.** Read `DEPLOY.md` before merging. Pages still has to be switched to GitHub Actions or the live URL can 404.
15. **Domain.** When you pick a GoDaddy domain, follow `DEPLOY.md`.

## Already decided

- Title: Senior Integration Engineer – Foundry Enablement for Advanced Packaging, Intel Foundry. No "Yield Engineer."
- Return in 2025 is stated. Retirement is not.
- No customer names, no outside foundry names, no patent specifics.
- Project management, supply chain, and coaching from the old draft page were removed because the interview did not repeat them.

## Copy rules

Do not add process recipes, internal data, customer names, or family details. The footer says this is a personal site, not an Intel publication.
