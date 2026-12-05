# Audit of the current site

Reviewed 5 December 2026. The live site is [https://jmh55.github.io/web/](https://jmh55.github.io/web/). This file describes that site, which is the `main` branch, not the rebuild on this branch.

## How this was checked

- Read `index.html` (the live page), plus `index1.html` and `index2.html` (older drafts that are also public).
- Compared the live response to the repo. GitHub returned `content-length: 9966` and `last-modified: Thu, 18 Dec 2025`, which matches `index.html` (9,966 bytes). The latest commit is 17 December 2025. The site was created 7 April 2024.
- Measured image files and checked the public URLs.
- Checked the public GitHub profile and the public file lists or READMEs for LicensePlateSim, Vibe-Web, ThinkScript, and PowerShell.
- Did not open `BLUEBERRY-PY`. Its public description is `WorkScripts`. It is not linked from the new site.
- Did not run a browser contrast tool against the gradient. Contrast notes below are from the CSS, where the background is a moving gradient and a translucent chip, so a single ratio would overstate precision.

## What a hiring manager sees today

The live page is one centered card on a purple gradient:

- Name: Jason Holland
- Line under the name: "Intel Corporation"
- Bio: "Passionate technologist developing futuristic technologies. I love building things that make a difference and solving complex problems with elegant solutions."
- Four icon links: GitHub, LinkedIn, X (still labeled Twitter), Instagram
- A "Get In Touch" button that opened a personal email address. That address is not repeated here.
- A portrait, `img/hs1.png`

That is the entire page. There is no skills section, no projects, no experience, no writing, and no proof of the work. The GitHub profile bio is empty, `hireable` is unset, and the profile website field already points at this URL. For someone who lands here from LinkedIn or GitHub, this page is the whole story, and it does not say what Jason does.

The copy also reads like a template. "Driving Technology Forward" is the document title. The footer of the unused `index2.html` says the page was made with AI and mentions "the limitless potential it brings." A hiring team in semiconductors is looking for packaging, data, and tools. None of those words appear on the live page.

## Content that does exist, and where

| Fact | Where it actually is | Problem |
| --- | --- | --- |
| Intel Corporation | Live page, and `index2.html` | Live page gives no role |
| "Senior Integration/Yield Engineer" | `index2.html` only | Not on the live page. Easy to miss, and it may be stale. |
| "Engineer • Innovator • Manager" | `index2.html` badge | "Manager" is not backed by a title anywhere else |
| "I work to bring new technologies to market." | `index2.html` | Stronger than the live bio, but unpublished as the homepage |
| Project management, data analysis, supply chain, coaching | `index2.html` "What I Offer" | Three vague nouns. No tools, no domain |
| "Lifelong Semiconductor professional…" | `index2.html` | Generic. No years, which is correct only because none are stated |
| Resume and Contact buttons | `index2.html` | Both are `href="#"`. They go nowhere |
| Social links on `index2.html` | same file | All four are `href="#"` |
| Email, GitHub, LinkedIn, X, Instagram | Live page | Email is already public. Fine as a contact method. |

Two other HTML files are reachable in production:

- [https://jmh55.github.io/web/index1.html](https://jmh55.github.io/web/index1.html) (1,472 bytes) uses the cartoon eagle `img/profile1.jpg` and a broken Instagram tag.
- [https://jmh55.github.io/web/index2.html](https://jmh55.github.io/web/index2.html) (11,909 bytes) is a second, unfinished landing page with placeholder copy: "You can replace the button above with a mailto or form."

A recruiter who edits the URL, or a crawler, can find both. They contradict the live page (title, portrait, and which links work).

`img/profile2.jpg` is a second cartoon eagle. Nothing in the live page uses it. Both cartoons are the wrong signal next to a job search.

The portrait `img/hs1.png` is a polished head-and-shoulders shot. It looks like a generated or stock studio portrait (even lighting, generic city bokeh). It may be exactly the likeness Jason wants. It needs a human confirmation before a hiring team treats it as a photo of him. See TODO.md.

## Tech

- Static HTML. The live page is one file with a large `<style>` block. No build, no framework, no package file.
- `README.md` is two lines: "website-1 / GitHub pages website".
- No GitHub Actions workflow. Pages is serving the repository root. That matches a "Deploy from a branch" source, folder `/` (root).
- Icons come from cdnjs (Font Awesome 6.4.0 on the live page, 5.15.3 on `index1.html`). That CSS file was about 100 KB when fetched.
- `index2.html` has a light/dark toggle and keeps the choice in `localStorage`. The live page does not.
- No analytics scripts. That part is good, and the rebuild keeps it.
- Repo description on GitHub is "GitHub pages website".

## Accessibility

Live page (`index.html`):

- `lang="en"` and a viewport meta tag are set. The name is an `h1`. The portrait alt text is the name. Those are the parts that are in good shape.
- Social links are icons only. The accessible name is a `title` attribute, which is unreliable for screen readers and does not show on touch. There is no visible text.
- GitHub's icon color is `#333` on a translucent white chip over a saturated purple gradient. That is very likely under the 3:1 non-text contrast bar. The bio is white at 80% opacity, so its contrast moves with the gradient.
- There is no skip link, no `<main>`, no `:focus-visible` style, and no `prefers-reduced-motion`. Four shapes and three words animate forever (`float` 20s linear infinite, `floatText` 15s infinite).
- The document uses `</br>`, which is not a valid break tag. Browsers repair it.
- If the Font Awesome request fails, the four links have no text left.

`index1.html`:

- The Instagram anchor is missing its `>`: `<a href="https://www.instagram.com/jholland555/"<i class="fab fa-instagram">`. The CSS rule above it is also missing a closing brace.
- Icon links have no accessible name.
- The portrait alt text is "profile image".
- `target="_blank"` is set without `rel="noopener noreferrer"`.
- The page is `height: 100vh` with no overflow strategy. The content is short enough that it happens to fit.

`index2.html`:

- The theme button has a real `aria-label`. Social links have `aria-label`s too, but the `href`s are `#`, so the names point at nothing.
- The avatar alt text is "Your avatar", and the `onerror` fallback is a broken base64 string (there is a space in the data URI), so a missing image does not fall back cleanly.
- Buttons for Resume and Contact are anchors to `#`.

## Mobile

The live page has one breakpoint at 768px. It reduces padding, type size, and hides the floating words. The card itself is `max-width: 500px` with `width: 100%`, so it does not obviously overflow. Tap targets on the social chips go from 60px to 50px, which clears 44px.

What fails on a phone is the content, not the column. There is nothing to scroll to. A hiring manager on a phone gets the same generic card, with icon-only links and no role.

`index1.html` social icons are a 24px font size, under a comfortable tap target. `index2.html` does stack the portrait above the text and has a 46px theme button.

## SEO and metadata

Live page:

- Title: "Jason Holland - Driving Technology Forward". It does not mention the role, Intel, or packaging.
- No meta description, canonical URL, Open Graph tags, Twitter card, favicon, sitemap, robots.txt, RSS, or structured data.
- One `h1`. Good, and then no other headings.
- The page can be indexed, and the indexed result will be the vague title plus whatever sentence a crawler pulls from the bio.

`index2.html` has a meta description ("Professional landing page. Connect on social, learn more about me.") that is also generic, and its social URLs are wrong, so it is a poor page to have in the index next to the real one.

## Performance

The HTML is small (10 KB). The page is still heavy for what it is:

- `img/hs1.png` is 1,823,444 bytes, 1024×1024, shown at 150×150 CSS pixels. No `width`/`height` attributes, so the layout can jump when it arrives. No modern format.
- Font Awesome is a render-blocking request to cdnjs. The full icon CSS is downloaded for four glyphs. cdnjs also sees the visitor's IP.
- `backdrop-filter: blur(20px)` plus infinite animations on four layers is extra paint work on low-power phones.
- `index2.html` inlines its CSS and SVG icons, which is the better pattern, but it is not the page being served.
- Cache on the live response was `max-age=600` from GitHub's edge. Normal for Pages. No asset hashing, so a replaced image can stay stale until that window passes.

There is no font download on the live page (system fonts). That part is fine.

## Links

Checked 5 December 2026:

| URL | Result |
| --- | --- |
| `https://github.com/jmh55` | 200 |
| `https://www.linkedin.com/in/jasonholland503/` | LinkedIn returned HTTP 999 to this client (their bot wall). The URL is the one already published on the site. Not treated as broken. |
| `https://twitter.com/jmhintc` | 200 after redirect to `https://x.com/jmhintc`. The account's posts were not readable from this client, so the handle was not re-verified beyond the redirect. |
| `https://www.instagram.com/jholland555/` | HTTP 429 from this client. Not verified. Left off the new hiring page on purpose. |
| `https://jmh55.github.io/web/index1.html` and `index2.html` | Both 200. They should not be public drafts. |
| `https://jmh55.github.io/web/img/hs1.png` | 200, 1.8 MB |
| A missing image path | 404, and there is no custom 404 page |

`index2.html` links are broken by construction (`href="#"`). The live page's four profile links and the mailto are the ones that were actually wired up.

## Other public repos, not featured

The GitHub account has nine public repos. The rebuild links the four Jason named, plus a planned text-to-GDS project that has no repo yet.

Left off on purpose:

- `BLUEBERRY-PY` ("WorkScripts"), `CHERRY-PY` ("Dev"), `APPLE-PY` ("NonWorkRelated"), `PythonMVAtraining` ("MSFT MVA Python Training"). Training leftovers and anything described as work scripts do not belong on a hiring page. `BLUEBERRY-PY` was not opened.
- LicensePlateSim's public README includes a local Windows path under `C:\Users\...`. That path was not copied onto this site. It is worth deleting from that repo. See TODO.md.

## What is worth keeping

- The name, Intel, the email, LinkedIn, GitHub, and the X URL.
- The role string in `index2.html`, used on the new site and flagged for confirmation because it is not on the live page.
- The plain claims from `index2.html`: bringing technology to market, project management, data analysis, supply chain, coaching engineering teams.
- A personal site on the existing Pages URL (`https://jmh55.github.io/web/`), which the GitHub profile already advertises.
- No trackers.

## What the rebuild changes

The new site says the role and the public-safe technical work up front, links the public projects, and adds a blog with a draft that is not in the RSS feed or the sitemap. It drops the gradient, the CDN, the cartoon pages, and the dead buttons. Details of what Jason still needs to confirm are in `TODO.md`. How to publish it without touching Pages settings from this branch is in `DEPLOY.md`.
