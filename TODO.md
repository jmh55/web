# TODOs for Jason

Flagged items the rebuild could not fill in without inventing them. The page does not show yellow TODO banners. Edit `src/data/site.ts` for copy, `src/assets/portrait.jpg` for the photo, and `src/content/blog/` for posts.

## Confirm before you merge

1. **Job title.** The live homepage only says "Intel Corporation." `index2.html` says "Senior Integration/Yield Engineer, Intel Corporation." The new site uses **Senior Integration / Yield Engineer** at Intel. If that is stale or more specific than you want, change `role` in `src/data/site.ts` (it is repeated on the hero, the facts list, the experience card, the page title, and the portrait caption's "Intel" line). The Open Graph image `public/og.png` has the same title burned in. Regenerate that image if the title changes.
2. **Portrait.** `src/assets/portrait.jpg` is a recompressed `img/hs1.png` from the old site. It looks like a generated or stock studio headshot. Replace the file if it is not the likeness you want hiring teams to see. Keep a roughly square photo. The template crops it to 4:5.
3. **Claims carried over from `index2.html`.** The new page says you do project management, supply chain, and coaching engineering teams, and that you bring new technology to market. Say if any of those should come off. "Manager" from the old badge was not used as a job title.
4. **X.** `https://x.com/jmhintc` is in the footer because the old site linked `twitter.com/jmhintc` (it redirects). Remove `profiles.x` in `src/data/site.ts` if that account should not sit on a hiring page. The meta tag `twitter:creator` is `@jmhintc` in `src/layouts/Base.astro`.
5. **Instagram.** The old site linked `https://www.instagram.com/jholland555/`. It is not on the new page, so a personal account is not one click from the resume. Add it to `profiles` only if you want it here.
6. **Merge window.** Read the top of `DEPLOY.md`. Merging while Pages still deploys the branch root will take down the current homepage until you switch the source to GitHub Actions.

## Add if you want them public

7. **Dates and earlier roles.** No start date, previous employer, or location was on the old site, so none were invented. The experience card says "Current role" only. Add dates and earlier jobs in `experience` when you want them on the page.
8. **Education, certifications, patents, city.** Not on the old site. Add them yourself if they should be public. Do not put a home address or family details on this page.
9. **Tools and depth.** Skills are only what you listed for this rebuild plus the `index2.html` project-work lines: bumping and advanced packaging, Python, SQL, dashboards, GDS, gdsfactory, KLayout, agentic coding, AI-assisted workflows, project management, supply chain, coaching. Add or delete names in `skillGroups`. Nothing like JMP, Spotfire, or a year count was added.
10. **A stronger line about AI at work.** The page says you use agentic coding and AI-assisted workflows. It does not say "one of the most experienced people at Intel," because that is a ranking the old site did not state. Add a sentence in `hero.support` if you want it said that plainly.
11. **Resume PDF.** `index2.html` had a Resume button that went nowhere. There is no PDF in the repo. Drop a public PDF in `public/` and add a link if you want one. Do not link a file that contains a home address or anything Intel-confidential.
12. **Which side projects belong on a hiring page.** All four public repos you named are listed, with text-to-GDS marked Planned. ThinkScript and LicensePlateSim are accurate and obviously personal. Move or remove either one in the `projects` array if you want the page narrower.
13. **Text to GDS.** When the public repo exists, set `href` on that project and change `status` from `Planned` to `Public repo`.
14. **Other public repos.** `APPLE-PY`, `CHERRY-PY`, `PythonMVAtraining`, and `BLUEBERRY-PY` are not linked. `BLUEBERRY-PY` is publicly described as "WorkScripts" and was not opened. If that repo has anything you would not hand to a stranger, make it private. Say if another repo should be featured.
15. **LicensePlateSim README.** The public README contains a local Windows user path. It was not copied onto this site. Delete that path from the LicensePlateSim repo when you have a minute.
16. **GitHub profile.** The public profile bio is empty and `hireable` is unset. The website field already points at `https://jmh55.github.io/web/`. A one-line bio there would match this page. That edit is on GitHub, not in this repo.
17. **First real blog post.** `src/content/blog/what-this-blog-is-for.md` is `draft: true`. It renders with a Draft banner, `noindex`, and it is excluded from RSS and the sitemap. Replace it, or add a new markdown file with `draft: false`, when you want something actually published. Drafts stay visible on `/blog/` on purpose so you can see the layout. Delete a draft file to remove it entirely.
18. **Domain.** When you pick a domain at GoDaddy, follow `DEPLOY.md`. No extra hosting product is required.

## Copy rules already in force

Do not add Intel process recipes, internal data, customer names, program codenames, yields, or headcount. Do not add family details or a home address. The footer already says this is a personal site and not an Intel publication.
