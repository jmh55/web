# Copy review

Edited after Jason set the title on PR #1. The words of the title are unchanged. A line break is used where the title is the visual heading. An en dash is used where it has to be one line (page title, meta tags, the facts list, JSON-LD). "Yield Engineer" is removed.

Labels that were already plain were left as they were: navigation, LinkedIn / GitHub / Email, "About", "Skills", "Experience", "Contact", "Current role", "Public repo", "Planned", "View repository", "No public repository yet.", "No published posts yet.", "Open the blog", and "Email or LinkedIn. I read both."

## Title

Before: `Senior Integration / Yield Engineer`

After: `Senior Integration Engineer` / `Foundry Enablement for Advanced Packaging`

Reason: Jason's title. Split onto two lines in the hero and on the experience card so the second half is not a run-on. Same words, en dash, in the document title, meta description's role clause, Open Graph title, image alt, image, and the facts list.

Before: `Senior integration and yield engineer at Intel. Advanced packaging, fab-data automation in Python, and GDS layout scripting.`

After: `Senior Integration Engineer at Intel. Foundry enablement for advanced packaging, fab data in Python, and GDS layout scripting.`

Reason: Meta description has to match the new title and drop "yield."

Before: Open Graph image alt `Jason Holland, senior integration and yield engineer at Intel`

After: `Jason Holland, Senior Integration Engineer – Foundry Enablement for Advanced Packaging, Intel Corporation`

Reason: Same title, one line, because alt text cannot break.

Before: Open Graph card subtitle `Senior Integration / Yield Engineer` / `Intel Corporation`

After: `Senior Integration Engineer` / `Foundry Enablement for Advanced Packaging`, with `Intel Corporation` as the small label above the name.

Reason: The card is an image, so the title had to be redrawn. "Yield" is gone.

## Landing

Before: kicker `Semiconductor advanced packaging`

After: removed

Reason: It repeated the new title and did not add a fact.

Before: `I work on advanced packaging at Intel: wafer bumping, die-to-package bumping, and bringing that process technology to market.`

After: `I work on foundry enablement for advanced packaging at Intel. That includes wafer bumping and die-to-package bumping.`

Reason: "Bringing that process technology to market" was a slogan. The new sentence uses the title and the two packaging facts we actually have.

Before: `Day to day that means fab-data analysis. Python automation, SQL pulls, and dashboards, plus GDS layout scripting with gdsfactory and KLayout. I use agentic coding and AI-assisted workflows in the work, and I am starting to write about the parts of it I can share.`

After: `Day to day I work on fab data and layout: Python automation, SQL pulls, dashboards, and GDS scripting in gdsfactory and KLayout. I use coding agents on that work, and I am starting to write about what I can share in public.`

Reason: The old second sentence was a fragment, and "agentic coding and AI-assisted workflows" was the buzziest line on the page. "Coding agents" is the same fact in plain words.

Before: portrait caption `Advanced packaging, Intel`

After: `Intel Corporation`

Reason: The title next to the photo already says advanced packaging. The caption only needed the employer.

## About

Before: `I am a semiconductor professional. I like building things that make a difference, and I like a complex problem that ends in a clean solution. The job is getting a new technology to market.`

After: `I work in semiconductor process integration. This page covers only what I can say in public: the packaging work, the data, and the layouts.`

Reason: "Make a difference," "clean solution," and "new technology to market" were leftover slogan lines. They did not name the work.

Before: `Project management, supply chain, and coaching engineering teams sit next to the technical work. This site is mine. It is not an Intel publication, and it does not describe internal programs, data, or process detail.`

After: `I also do project management, supply chain work, and coaching for engineering teams. This is my personal site, not an Intel publication. It does not describe internal programs, data, or process detail.`

Reason: "Sit next to" was vague. The three activities are still only what the old draft page listed.

Before: facts focus `Advanced packaging process integration`

After: `Wafer and die-to-package bumping`

Reason: The role line already says advanced packaging. The bumping work was the more specific fact, and it was buried in a paragraph.

## Skills

Before: group `Process integration` included `Bringing new technology to market`

After: that item is gone. The group is wafer bumping, die-to-package bumping, and advanced packaging projects.

Reason: It was a tagline, not a skill. Putting it back needs a plainer sentence from Jason if he still wants it.

Before: group `AI-assisted engineering` with `Agentic coding` and `AI-assisted workflows`

After: group `AI tools` with `Coding agents` and `AI on engineering tasks`

Reason: The old labels sounded like product copy. The underlying fact is unchanged: he uses coding agents and AI on engineering work.

Unchanged skill lines: fab data analysis, Python automation, SQL data pulls, dashboards, GDS, gdsfactory, KLayout, project management, supply chain, coaching engineering teams.

## Projects

Before: `Public repositories, plus one project that is planned and not public yet. None of these are internal Intel tools.`

After: `Side projects with public repositories, plus one that is only planned. These are not Intel tools.`

Reason: Shorter, and "internal Intel tools" was more defensive than it needed to be.

Before: `A planned public project: turn a text description into GDS layout with AI, using gdsfactory and KLayout.` Stack: `AI, gdsfactory, KLayout`

After: `Planned: generate a GDS layout from a text description with AI, using gdsfactory and KLayout.` Stack: `gdsfactory, KLayout`

Reason: "Turn a text description into GDS layout" was slightly off grammatically. "AI" stayed in the sentence and came off the stack line, where it looked like a tool name.

Before: `Vibe-coded single-page apps. The repo has three so far: CoinHunter, a quarter-error search; a world clock; and a CSV-to-ICS calendar generator.`

After: `Three single-page apps: CoinHunter (a quarter-error search), a world clock, and a tool that turns a CSV into an ICS calendar.`

Reason: "Vibe-coded" is insider shorthand. The three apps are the fact. "Quarter-error search" is still only the public page title; see the questions below.

Before: `A small Flask app that draws custom text on a simulated Oregon license plate and exports a PNG.`

After: `A small Flask app that puts custom text on a simulated Oregon license plate and exports a PNG.`

Reason: "Draws custom text" was the wrong verb. The app composites text onto a plate image.

Before: `btop.ps1, a Windows console dashboard for CPU, memory, disk, network, and the processes using the most CPU.`

After: `btop.ps1, a Windows console view of CPU, memory, disk, network, and top processes.`

Reason: "Dashboard" plus "the processes using the most CPU" was wordy. Same program.

Before: `Personal Thinkorswim studies: ATR buy zones, half-ATR support and resistance, a market-structure high/low cloud, and a supertrend variant.`

After: `Personal Thinkorswim studies: ATR buy zones, half-ATR support and resistance, a market-structure high/low cloud, and a Supertrend study.`

Reason: "Variant" did not say variant of what. Supertrend is the study's name.

## Experience

Before: `Process integration for advanced packaging, including wafer and die-to-package bumping. The technical work is fab-data analysis and the layouts behind it: Python, SQL, dashboards, gdsfactory, and KLayout. The role also includes project management, supply chain, and coaching engineering teams.`

After: `Wafer bumping and die-to-package bumping, and the data and layout work that goes with them: Python, SQL, dashboards, gdsfactory, and KLayout. The role also includes project management, supply chain, and coaching engineering teams.`

Reason: The card heading is already the new title, so the paragraph does not repeat "foundry enablement" or "process integration." "The layouts behind it" was fuzzy.

The line above the card is still `Current role`. There is no start date to put there.

## Writing, blog, footer

Before: `I am starting a public writing habit next to LinkedIn. The subjects are the ones I can talk about outside work: Python and SQL automation, GDS scripting, and AI-assisted engineering.`

After: `I am going to write here and on LinkedIn about work I can discuss in public: Python and SQL automation, GDS scripting, and using AI on engineering tasks.`

Reason: "Writing habit next to LinkedIn" and "AI-assisted engineering" were awkward. The sentence still matches the plan to write publicly. It does not claim the LinkedIn posts already exist.

Before: `The blog is set up. The first post is still a draft, so the layout is visible and nothing is published yet.`

After: `Nothing is published yet. The post on the blog is a draft.`

Reason: "The blog is set up" and "so the layout is visible" were notes to ourselves.

Before: blog intro `Public notes on the work I can talk about: Python and SQL automation, GDS scripting, and AI-assisted engineering. Posts marked draft are layout samples, not published articles. They are left out of the RSS feed and the sitemap.`

After: `Notes on work I can discuss in public: Python and SQL automation, GDS scripting, and using AI on engineering tasks. Drafts are not published articles. Subscribe with the RSS feed.`

Reason: "Layout samples" and the sitemap explanation were build notes. The feed link stays.

Before: blog meta `Public notes by Jason Holland on fab-data automation, GDS layout scripting, and AI-assisted engineering.`

After: `Notes by Jason Holland on fab data, GDS scripting, and using AI in engineering work.`

Reason: Same topics, less padded. RSS uses the same kind of sentence.

Before: draft banner `Draft. This is a layout sample, not a published article. Search engines are asked not to index it. It is left out of the RSS feed and the sitemap.`

After: `Draft. This is not a published article. It is not in the RSS feed or the sitemap.`

Reason: "Search engines are asked not to index it" was machinery. The page still sends `noindex`.

Before: `© … Jason Holland. Personal site. Not an Intel publication. No trackers.`

After: `© … Jason Holland. Personal site, not an Intel publication.`

Reason: "No trackers" is true and still how the site is built, but it read like a product disclaimer in the footer.

Before: 404 `That page is not here.` / `The link may be old, or the page may have been a draft that was removed.`

After: `That page is not on this site.` / `The address is wrong, or the page was removed.`

Reason: The old second sentence guessed at a cause.

## Sample post

Before: `A draft sample so the blog layout is visible. Not a published article.`

After: `A draft, not a published article.`

Reason: The description is what shows on the blog index. "Layout sample" was for us.

Before: `I am going to write in public about the work I can talk about. Getting fab data into a decision. Changing a layout quickly. Using AI as a working tool rather than a demo.`

After: `I plan to write here about work I can discuss in public.`

Reason: Three sentence fragments, and "rather than a demo" was a pose. The specific topics are in the list under it.

Before: `How I structure a Python pull so a process question can be rerun`

After: `How I structure a Python data pull so I can ask the same process question again`

Reason: "Rerun" was compressed. Same idea.

Before: `What gdsfactory and KLayout are good for when a layout has to change quickly`

After: `How I use gdsfactory and KLayout when a layout has to change`

Reason: "What they are good for" sounded like a product review. The note is about his own use.

Before: `Where agentic coding helps on a real task, and where I still want a person in the loop`

After: `Where coding agents help on a real task, and where I would rather do the work myself`

Reason: "Person in the loop" is jargon.

Before: `Small public tools, including a text-to-GDS experiment once that project exists`

After: `Small public tools, including a text-to-GDS experiment once that project is public`

Reason: "Exists" could mean a private repo. We only know it is not public yet.

The hallway sentence is unchanged: `If it is not safe to say in a public hallway, it does not belong here.`

Before: `A published note that includes a snippet will look like this. The example is generic. It is not from a work codebase.`

After: `A post with code will look like this. The example is made up. It is not from work.`

Reason: "Generic" and "work codebase" were stiffer than they needed to be. The code comment now says `A made-up example. No fab data.`

Before: `This page is a draft so the layout can be reviewed. The first real post will replace it.`

After: `I will replace this draft with the first real post.`

Reason: The banner already says it is a draft. This line only needs to say what happens next.

## Open questions

These are facts the copy still does not have. Nothing below was filled in with a guess.

1. What should one sentence about "foundry enablement" say, beyond the title and wafer / die-to-package bumping? The page does not define that phrase.
2. When did the Intel role start, and which earlier roles, if any, should be on the page? The card still says "Current role" because there is no date.
3. Should project management, supply chain, and coaching stay? They come from the old `index2.html` draft, not from a resume.
4. Should "bringing new technology to market" come back? It was removed because it read as a slogan. A plain replacement needs your wording.
5. Do you want the skill labels to say "agentic coding" and "AI-assisted workflows" again? They were rewritten as "Coding agents" and "AI on engineering tasks."
6. Is the portrait in `src/assets/portrait.jpg` the one hiring teams should see?
7. Should X (`x.com/jmhintc`) stay, and should Instagram come back?
8. CoinHunter is described as "a quarter-error search" because that is the public page title. Replace that phrase if it is the wrong plain-English description.
9. Is text-to-GDS still only a plan, and is "with AI, using gdsfactory and KLayout" the right public description?
10. The writing section says you are going to write on LinkedIn. Say if that should wait until those posts exist.
11. Education, city, and a resume PDF are still absent. Add them only if you want them public.
