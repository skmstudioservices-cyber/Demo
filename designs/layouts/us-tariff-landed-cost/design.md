# Customs entry form

Frozen reference copy of a design used in a shipped build. Kept so the look survives after the build moves to its real site.

- **Source:** `builds/tools/us-tariff-landed-cost/index.html` (refreshed 6 December 2026)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A regulated number that is not yet law — a proposed duty, a pending fee, a rule in consultation. The design's job is to let the reader compute confidently while never letting him forget the status. Any tool where a wrong reading of the status is worse than a wrong arithmetic: tariff, tax, fee, penalty, compliance deadline.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f5f3ee` | `#121316` | page, warm paper rather than white |
| `--surface` | `#fffdf8` | `#1a1c20` | panels and cards |
| `--surface-2` | `#faf7f0` | `#20232a` | panel headers, inputs |
| `--ink` | `#15171b` | `#ece7dd` | body text |
| `--dim` | `#6c6f76` | `#9aa0aa` | labels, sub-labels, sources |
| `--rule` / `--rule-strong` | `#ddd6c8` / `#b9b1a0` | `#2e3239` / `#464b54` | hairlines; the strong rule only for the top and bottom frame |
| `--accent` | `#1f4e79` | `#7fb0dc` | customs ink blue — links, selected row, focus ring |
| `--accent-soft` | `#e4ecf4` | `#1d2a36` | selected row, tags |
| `--warn` | `#a8412a` | `#e08a6d` | the proposal stamp, the cost increase, exemption warning |
| `--good` | `#2c6a4f` | `#79c9a2` | a zero or negative delta |

Two accents, not one: blue carries the tool, red carries the status. That split is the whole idea — the reader can tell "this is my number" from "this is not yet the law" without reading.

## Type

- Display: **serif** (Georgia / Iowan Old Style) at `clamp(1.6rem, 4.2vw, 2.5rem)`, weight 400, with the three rates in `<b>` so the headline carries the numbers.
- Body: system sans, 16px/1.6.
- Every figure, label, tag and table cell: **mono** with `font-variant-numeric: tabular-nums`. A customs form is a document of aligned columns; proportional numerals break the illusion and the alignment.

## Structure that worked

1. **Form bar** — mono document code left, rotated 2.5° bordered stamp right. The stamp is the compliance control made visual; it is the first thing on the page and the last thing a reader forgets.
2. **Status strip** — three equal cells on 1px rules: rate in force, comments close, earliest effect. Dates, not adjectives, and each with a one-line sub-label.
3. **Two-column tool** — inputs left with the unit and a "dutiable / not dutiable" sub-label on each; results right. The sub-labels do the teaching that a tooltip would hide.
4. **Hero result** — the landed cost at the chosen scenario and the delta against today, side by side, split on a 1px rule. Two numbers, no more.
5. **Three-row comparison table** with the selected row in `--accent-soft` and a mono tag on each row saying in force / proposed. The tag is what makes the table honest.
6. **Horizontal bars** under the table, scaled to the largest value, the worst case in warn red. Same data, second shape — the gap is felt, not read.
7. **The insight block** — a bordered left-rule box printing the exact arithmetic of the price cut, with the check line at the end ("= $114,800 — exactly today's landed cost"). Printing the check is the credibility move.
8. **A second formula box directly under the first** — same component, second question ("your margin against a rival at 18% and 20%"). Reusing the box instead of inventing a chart keeps the page calm and tells the reader both numbers come from the same arithmetic. Each line ends in a plain-English verdict ("your buyer is cheaper than theirs"), not just a figure.
9. **A dated "This week" line under the status strip** — three dated developments, each with its source and date, so a returning reader can see the page is alive without a changelog.
8. **Formula block** — four monospaced lines with the left-hand terms in accent, then a prose paragraph explaining the weight of each input.
10. **FAQ as `<details>`** — first one open so the page never looks like an empty accordion.

## Do not

- Do not let the stamp shrink below ~10px mono or lose its rotation; straight and small it reads as a badge, not a warning.
- Do not use the warn red for ordinary numbers. It means "not in force" and "this costs you more", nothing else.
- Do not put the bars above the table. The table is the evidence; the bars are the feeling.
- Do not round the per-unit figure to whole dollars — a $0.20 difference per piece is the entire margin in textiles.
- Do not stack the hero above the inputs on mobile in a different order than desktop; inputs first, always.
- Do not add a third accent for "savings". A negative delta is `--good` and needs nothing else.
- Do not let the "This week" line grow into a news feed. Three dated lines, replaced on refresh, never appended.
