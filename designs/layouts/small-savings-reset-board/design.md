# Reset board — a dark schematic for numbers that move on a schedule

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/trackers/small-savings-reset-board/index.html` (13 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A board whose numbers are set by somebody else on a calendar: a rate card, a price table, a policy index, a scoreboard. The page has to do three things in this order — show the current numbers, let the reader re-price them against their own inputs, and print the formula so the arithmetic can be checked. Use it when the reader's job is to *audit* the number, not to read around it.

Do not use it for editorial, opinion or explainer pages. The grid background, the amber chips and the hairline table all imply instrumentation, and instrumentation that turns out to be decoration is worse than no instrumentation.

## Palette

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--bg` | `#0e1620` | `#f4f1e8` | page; a 24px graph-paper grid drawn in `--rule-soft` |
| `--surface` | `#15212d` | `#fffdf8` | cards, table body |
| `--surface-2` | `#1a2836` | `#f7f2e6` | table headers, sensitivity tiles |
| `--text` | `#e8eef4` | `#161f28` | body |
| `--dim` | `#93a6b6` | `#5a6a77` | deks, subheads, source list |
| `--faint` | `#6c8093` | `#7b8b98` | labels, captions, hints |
| `--rule` | `rgba(160,190,215,.16)` | `rgba(28,40,52,.16)` | card borders, table rules |
| `--amber` | `#d9a03c` | `#9a6c12` | the one accent: the headline figure, the eyebrow, the focused row, the deadline chips |
| `--teal` | `#5fb3a8` | `#2f6b62` | positive values only |
| `--clay` | `#d2765f` | `#a8422c` | negative values only |
| `--blue` | `#7fb0d8` | `#1f4b73` | links |

Three accents, each with a job: amber marks the number you came for, teal and clay mark sign and nothing else. A fourth accent turns a comparison table into confetti.

## Type

- **Display: Bricolage Grotesque**, fallback Segoe UI Semibold → Trebuchet MS → system-ui. `clamp(30px, 4.9vw, 52px)`, weight 700, tight tracking. Grotesque, not serif: the page is an instrument, and a serif headline would read as an article.
- **Body: IBM Plex Sans**, fallback Segoe UI → system-ui. 16px/1.55.
- **Figures, labels, table, chips: system mono** with `font-variant-numeric: tabular-nums` set once on `body`. Every rupee and percentage is mono, so two columns of money line up and a reader can check `1.071^15` by eye against the printed value.
- No web font is loaded. The fallback stack *is* the design, which is what lets the page open from `file://` with no network and no layout shift.

## Structure that worked

1. **Chips before headline.** Three dated facts in the masthead (next CPI, next notification, current repo) tell the reader how fresh the board is before they read a claim. On a tracker this is the single most useful element on the page.
2. **Hero as a two-column split with one enormous number.** Left: the computed answer. Right: the three inputs it came from, as a ruled stack. The reader can see the input→output relationship without scrolling or touching a control.
3. **Controls in a left rail, output in the right column.** On mobile the rail stacks above the table, so the inputs still come before the numbers. Each input carries its default and its source in 10px mono under the field.
4. **One table, eight columns, sticky header, no pagination.** Eleven rows is short enough to scan; the `tfoot` carries the caveats so they cannot be missed by someone who reads only the table.
5. **Sensitivity as a strip of small tiles, not a chart.** Six numbers, each a delta in percentage points, is more precise than a tornado chart and renders in one row.
6. **The formula printed on the page, in a monospace block, with the payout-scheme exception spelled out underneath.** This is what makes the page quotable by an AI answer engine and checkable by a skeptic.
7. **A dated "what resets when" timeline.** It converts a static table into a tracker with a refresh contract.

## What not to do

- **Do not put the disclaimer in a modal or a footnote.** It sits in a bordered note inside the inputs card, and again in the footer.
- **Do not add a fourth accent for a third state.** If a number needs a third state, it needs a word, not a colour.
- **Do not animate the numbers.** A counting-up animation on a rupee figure makes a reader distrust it; this page has no entrance animation at all, deliberately.
- **Do not use the graph-paper background behind the table.** The table sits on a solid surface; the grid belongs to the page margin only.
- **Do not shrink the table with `font-size` to fit mobile.** It scrolls horizontally inside `.tablewrap` instead — clipping a money column is worse than a scroll.

## Reuse

The same shell fits: a bank FD rate ladder, an insurance premium table, a tariff schedule, an exam cut-off board, a toll-rate card. Change `SCHEMES`, the two macro defaults and the source list; leave the layout alone.
