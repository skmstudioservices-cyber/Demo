# Drafting sheet with a signal bar

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/ai-click-haircut/index.html` (18 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page that prices a loss, or reports a number that is going down. The design is a drafting sheet: graph paper behind the content, a condensed technical display face, monospace for every figure, and one signal colour for the number the reader came for.

It suits calculators where the output is a cost — clicks lost, rupees gone, days late, capacity short. It does not suit anything celebratory, and it does not suit editorial. A graph-paper grid under a headline reads as "measured", which is the point, and reads as a school exercise book on a lifestyle page.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#eef1f5` | `#0c1419` | page ground; cool grey, never white |
| `--paper-2` | `#e4e9f0` | `#111c23` | panel headers, table heads, recessed surfaces |
| `--card` | `#fbfcfe` | `#141f27` | result panels, tables |
| `--card-2` | `#f4f7fa` | `#111a21` | inputs, the working strip |
| `--ink` | `#10202c` | `#e9eff4` | headings, values |
| `--ink-2` | `#2b3f4e` | `#c2ced8` | body copy |
| `--dim` | `#5f7180` | `#8b9aa6` | labels, hints, footnotes, legends |
| `--rule` / `--rule-2` | `#cdd7e2` / `#aebdcd` | `#24343f` / `#374a58` | hairlines; `--rule-2` for input borders and the section rule |
| `--voice` | `#0f5d73` | `#5cbdd0` | the single voice: kicker, section numbers, links, the working strip's labels, the highlighted ladder row |
| `--loss` | `#9c3b16` | `#e28a63` | the loss figure, the hero number, the "not covered" tag |
| `--keep` | `#1f6b4a` | `#7fc4a1` | what survives, and only that |

Three accents, three meanings, no decoration. Teal is the page speaking; oxblood is money leaving; green is money staying. If a fourth colour is needed, the design is being used for the wrong page.

The background is three layers on one element: a 22px two-axis grid at 5.5% opacity, and a teal radial wash at the top right. That grid is the whole aesthetic — remove it and the page becomes a generic card stack.

## Type pairing

- **Display:** Franklin Gothic Medium → Franklin Gothic Book → Arial Narrow → Impact (condensed technical grotesque). H1 at `clamp(2.05rem, 5.4vw, 3.35rem)`, weight 500, tracking −0.015em, measure capped at 24ch with `text-wrap: balance` so the italic-free accent phrase lands on the second line.
- **Body:** Segoe UI → Corbel → Candara (humanist sans). 16px / 1.62. Not Inter, not Roboto — Corbel's open apertures keep long paragraphs readable under the grid.
- **Data:** platform monospace with `font-variant-numeric: tabular-nums`. Every computed figure is mono, so a column of rupees lines up and the reader can audit the arithmetic by eye.

No web fonts anywhere. The page has to open from a folder with no connection, so every family carries a system fallback rather than a `<link>`.

## Structure that worked

1. **Stamp before input.** A 3px left-ruled block under the standfirst states what is a snapshot and what is not live. On a story-driven tool this is what stops the reader assuming a live feed.
2. **The news payload as a table, above the calculator.** Five rows, four columns, and the last row is the argument ("everyone else — not covered"). The reader gets the story before being asked for a number.
3. **Two-column calc: 340px input panel, fluid result.** Collapses at 820px. The input panel is recessed onto `--paper-2`; the result panel is elevated with one shadow.
4. **Hero loss figure at up to 3.6rem in oxblood**, with a mono sub-line carrying the share and the kept-of-base counts. One number dominates; seven supporting cells sit in a 4×2 hairline grid below it, each with a one-line note under the value.
5. **The working strip** — a `white-space: pre` mono block that reprints every substitution with the substituted values inline. This is the trust device: the reader can check the page against a calculator.
6. **A ladder table where only the reader's own row is tinted.** Cheap personalisation, high perceived usefulness.
7. **`<details>` FAQ with the first item open.** Keeps the objections near the number without a wall of text.

## What not to do

- **Do not soften the oxblood.** It is the only colour carrying bad news; a muted terracotta makes the loss look decorative.
- **Do not add a chart.** The ladder bar is enough. A bar chart of ten percentages invites the reader to compare bar lengths instead of reading the sourced figures.
- **Do not put the grid behind body text at higher than 6% opacity.** Above that, long paragraphs shimmer.
- **Do not use the condensed display face for body copy.** It is a headline face; at 16px it sets too tight and reads as a caption.
- **Do not centre the hero number.** Left-aligned at the panel's own margin, it reads as a figure in a report; centred, it reads as a marketing stat.
- **Do not let the input panel scroll.** Seven fields fit at 340px; if a build needs ten, split into two panels rather than making the form a scroller.
