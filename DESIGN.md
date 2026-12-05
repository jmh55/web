# Design directions

The live homepage (`/`) is unchanged. It stays the fallback until Jason picks. Three light-first alternatives share the same copy and can be reviewed at:

- `/design/a/` Journal
- `/design/b/` Drawing
- `/design/c/` Swiss

They are `noindex` and left out of the sitemap. Each has a dark toggle, but the first paint is light. A text row at the top switches among them and back to the current site.

Fonts are self-hosted (fontsource), Latin files only. No Google CDN.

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
