# The near-me ledger — a paper/ink two-column ledger design

**Source build:** `builds/tools/near-me-ai-proof/index.html` (5 Dec 2026)
**Preview:** `preview.html` · **Tokens:** `theme.css`
**Use it for:** any page that prices two routes to the same thing — two keyword sets, two ad channels, two plans, two cities, two suppliers. Also works for any single-page data study where one computed index has to carry the argument.

## What it is

A printed ledger, not a dashboard. Cream paper ground with two faint corner washes, a 2px rule under the masthead, serif headlines that read like a broadsheet, and monospace reserved strictly for numbers and section labels. The page makes one number enormous (the index) and puts every other number in a right-aligned tabular column, the way an accounts book separates a total from its line items.

The two-column split is the whole idea: **inputs on the left, what they cost on the right**, divided by a single vertical rule. It makes the page feel like arithmetic being worked out in front of you rather than a form being submitted.

## Palette

| Token | Light (default) | Dark | Role |
|---|---|---|---|
| `--bg` | `#f7f3ec` | `#161412` | the paper |
| `--surface` | `#fffdf8` | `#1e1b18` | panels, table body |
| `--surface-2` | `#f1ebe0` | `#26221e` | input wells, table header, index block |
| `--rule` | `#ddd3c4` | `#332d26` | hairlines, dashed KPI separators |
| `--rule-strong` | `#c4b7a4` | `#4a423a` | panel outlines, input borders |
| `--ink` | `#1d1a16` | `#f2ece1` | text, the masthead rule |
| `--dim` | `#6f6558` | `#a2978a` | labels, captions, method notes |
| `--terra` | `#b4441f` | `#e07a4c` | the big number, section dots, the expensive route, CTA button |
| `--teal` | `#12595a` | `#6fbdb8` | the cheap route, computed savings, bar fills |
| `--amber` | `#8a6412` | `#d8ac52` | the snapshot flag, warnings, the crowded-organic bar |

Terracotta and teal are a pair with jobs: **terracotta is what it costs, teal is what you save.** Amber appears only where a number is unreliable (the ad-count snapshot, the input guards). No fourth accent.

## Type

- **Headlines:** `ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif` at weight 400, letter-spacing −0.022em, line-height 1.04–1.2. Serif at regular weight is what stops the page reading as a SaaS landing page.
- **Body:** `"Avenir Next", Avenir, "Segoe UI", "Helvetica Neue", sans-serif` at 16px/1.65.
- **Every number, label and section kicker:** `ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, "Liberation Mono", monospace`, with `font-variant-numeric: tabular-nums` on table cells so columns line up.
- Section labels are 10.5px, letter-spaced 0.2em, uppercase, with a 7px terracotta square before them — no icons, no numbers in circles.

## Structure that worked

1. **Masthead with a meta strip.** Study name, run date, sample size and build date in four uppercase mono pairs. It answers "how much should I trust this" before the first claim.
2. **Hero index, two columns.** A giant serif number on a tinted block, and beside it the four weighted components as thin bars, each labelled with its weight, its raw fraction and its reason in one clause. A reader can audit the index without scrolling.
3. **The calculator, split by a rule.** Six inputs with a unit affix on the right of each field, six KPIs with dashed separators, a verdict line in a teal block that rewrites itself, and a formula strip pinned to the foot of the panel. The formula being visible is what makes the tool feel honest.
4. **A 14-row data table with a per-row source column.** Every row carries its own provenance, so no figure is orphaned. Snapshot data gets an amber flag inside the cell rather than a footnote.
5. **A pull quote as the only prose interruption.** One serif sentence at 1.22rem with a 3px terracotta left rule, one per page.
6. **A dark CTA band.** Inverted ink ground, one button, no second link. The page has exactly one exit.

## What not to do

- Do not put more than one big number on the page. The index earns its size because nothing else competes with it.
- Do not use the serif for body copy. At 16px it loses the crispness that makes the headline work; keep it for headlines and the pull quote only.
- Do not add a second vertical rule. The single left/right division is the layout; a third column turns it into a form.
- Do not round the panels. The 2px radius and the square section dots are what make it read as print. Rounded cards plus serif headlines reads as a wedding invitation.
- Do not animate the bars on scroll. They fill once on load, in 0.5s, and stop.
- Do not reuse this for a scored checklist — `designs/layouts/ai-visibility-check/` already owns that shape and the two must not converge.

## Reuse notes

The two-column split works whenever the reader supplies numbers and the page prices an alternative. Swap the accent pair for any two-outcome comparison (before/after, cheap/expensive, now/later). The index block survives on its own as a "one weighted number plus its components" component for any study page.

Offline-safe: no webfonts, no CDN, no external asset. Every typeface is a local fallback stack, so the page renders identically with the network off — which is the constraint every build in this hub carries.
