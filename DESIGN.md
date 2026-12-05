# Design directions

The homepage (`/`) is the combined design: Swiss structure with the technical-drawing details. Light is the default. Dark is the toggle.

The earlier three directions are still on the branch for comparison. They are not in the site navigation.

- `/design/a/` Journal
- `/design/b/` Drawing
- `/design/c/` Swiss

## Default · Swiss + drawing

Crisp white field, very large Instrument Sans, dates in the margin beside each role, square corners, no filled cards. A faint grid sits behind the hero only. Copper is the accent. Field labels (the Intel Foundry mark, fact labels, skill headings, dates, the theme control) are IBM Plex Mono.

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#fafafa` | `#101418` |
| Ink | `#121417` | `#f3f1ee` |
| Muted | `#5c656e` | `#a8b0b8` |
| Rule | `#d8dde2` | `#2c343c` |
| Copper | `#8a4b22` | `#e2a15a` |
| Button text | `#ffffff` | `#1a1208` |

- Display and body: Instrument Sans 400 and 600
- Labels: IBM Plex Mono 400 and 500

Copper `#8a4b22` on `#fafafa` is about 6:1. White on that copper is the filled button. In dark mode the button text is `#1a1208` on `#e2a15a`.

The comparison pages are `noindex` and left out of the sitemap. A text row on those pages switches among them. Fonts everywhere are self-hosted, Latin files only.

## A · Journal

Editorial engineering notebook. Numbered sections, italic display type, hairline rules, no filled cards, links instead of pills.

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#f6f1e7` | `#1c1916` |
| Ink | `#221e1a` | `#f4efe6` |
| Muted | `#5c5348` | `#c4b8aa` |
| Rule | `#d4cbbd` | `#3a342c` |
| Accent | `#7c2d2d` | `#e7b2a8` |

- Display: Fraunces (variable, weight axis)
- Body: Public Sans 400 and 600

## B · Drawing

Datasheet. Cool sheet, a faint construction grid, monospace labels, copper rules, square corners. Experience reads as a spec row.

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#eef2f5` | `#0e141b` |
| Ink | `#1a2330` | `#e7edf2` |
| Muted | `#4e5966` | `#a9b4c0` |
| Rule | `#c5ced6` | `#2c3844` |
| Accent (copper) | `#8a4b22` | `#e2a15a` |

- Body: IBM Plex Sans 400 and 600
- Labels: IBM Plex Mono 400 and 500

Filled buttons use white text on the light copper, and near-black text on the dark amber, so the label stays readable.

## C · Swiss

Consulting case study. Near-white field, very large name, one signal red, no ornament, years set large beside each role.

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#fafafa` | `#0c0c0c` |
| Ink | `#111111` | `#f5f5f5` |
| Muted | `#4a4a4a` | `#b5b5b5` |
| Rule | `#d6d6d6` | `#2a2a2a` |
| Accent | `#9d2c0a` | `#ff5a2a` |
| Button fill | `#c8370d` | `#ff5a2a` |

- Type: Instrument Sans 400 and 600

Small links use `#9d2c0a` (about 7:1 on `#fafafa`). The button fill is `#c8370d` with white text (about 5.2:1).
