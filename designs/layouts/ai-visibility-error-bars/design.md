# Survey sheet

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/ai-visibility-error-bars/index.html` (15 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

Any page whose job is to show **how sure a number is** — a confidence interval, a margin of error, a sample size, a resolution limit, a threshold with slack around it. It assumes the reader is sceptical and wants to see the instrument, not the conclusion.

It works because the page is ruled like a survey sheet: a faint 28px baseline grid runs behind everything, the type is a high-contrast didone for display against a humanist sans for body and tabular mono for every figure, and the two answers that must be compared are drawn as **rulers** rather than written as sentences. The reader sees that one ruler is coarse and one is fine before reading a word about it.

Do not use it for a product page, a listicle or anything where the number is decoration. The whole layout is an instrument with a table bolted on.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#eef1ec` | `#0e1413` | page; cool bone, carries the baseline grid |
| `--surface` | `#fbfcf9` | `#161d1b` | panels, rulers, table body |
| `--surface-2` | `#e6ebe5` | `#1b2523` | table headers, the working strip |
| `--ink` | `#131b1a` | `#e6ece8` | body |
| `--dim` | `#5b6864` | `#93a09b` | deks, hints, axis labels |
| `--rule` | `#d3d9d2` | `#27322e` | panel edges, table frame |
| `--hair` | `#e2e7e0` | `#1f2a26` | row rules **and the background grid** — one token does both |
| `--teal` | `#0d5c56` | `#6fb8ac` | structure, the point estimate, section numbers, links |
| `--teal-soft` | `#dcebe7` | `#162e2b` | the selected band, callout fill, row hover |
| `--oxide` | `#a63a1f` | `#d9805f` | intervals, lost resolution, the working strip's edge |
| `--oxide-soft` | `#f2e0d8` | `#33201a` | reserved; the "over cap" state |
| `--sage` | `#4d6b3f` | `#8fb57a` | reserved for a pass state |

Two accents only: teal for the measurement, oxide for the uncertainty. Teal never marks a warning and oxide never marks a result, which is what keeps the two rulers readable at a glance.

## Type

- **Display: Bodoni MT**, fallback Didot → Playfair Display → Georgia. `clamp(2rem, 5.4vw, 3.5rem)`, weight 400, line-height 1.02, tight tracking, italic reserved for the word that carries the correction (*cannot*).
- **Body: Optima**, fallback Candara → Segoe UI → system-ui. 16px/1.6, max 72ch.
- **Figures: ui-monospace**, `font-variant-numeric: tabular-nums` everywhere a number is compared to another number — the answer strip, the rulers' axis labels, the working, the table's price and allowance columns.

No web font is loaded. The fallback stack is the design, which is what lets the page open from `file://` with no network. The didone-versus-humanist contrast is doing the work that a webfont would normally do.

## Structure that worked

1. **A four-cell answer strip directly under the masthead, on a ruled band.** Each cell is label → figure → one-line explanation. Two figures are teal (the good news: it is finer than Google) and one is oxide (the bad news: the grid is a third sampled). The colour is the verdict, so the reader does not need the paragraph.
2. **A dateline strip welded to the masthead** carrying the three dates that make the claim checkable. It doubles as a border between the headline and the answer strip.
3. **A preset row above the inputs.** Five buttons, each labelled with a real vendor and its real price. The reader's first interaction is their own buying decision, not an abstract number — this is the single highest-value element on the page.
4. **Rulers instead of sentences.** Both SVGs are drawn from the same state as the numbers, on a 900×132 viewBox with a 40–860 drawing area, so they scale without re-layout. The interval bar and the band strip use the same 0–100% scale, which is what makes the comparison honest.
5. **The working strip last, on the darker surface, with an oxide left edge.** Eight lines, each showing the substitution. It is the page's proof and it belongs below the claim, not above it.
6. **The table's blind-spot column in oxide.** The last column is the argument; colouring it makes the table scannable in one pass.

## What not to do

- **Do not put the working above the rulers.** The rulers are the insight; the arithmetic is the receipt. Reversing them makes the page read as homework.
- **Do not load a didone below 24px.** Bodoni's hairlines disappear at body size and the page starts to look broken. It is display-only here for that reason.
- **Do not add a third accent.** Teal and oxide are load-bearing: one means "this is the measurement", the other "this is the uncertainty". A third colour removes the meaning of both.
- **Do not use the baseline grid on a page without numbers.** Behind prose it reads as lined paper and cheapens the type. It only works because the content is tabular.
- **Do not animate the rulers.** They redraw on every keystroke already; a transition on top of that makes the interval feel like a progress bar. Static redraw, no easing.
- **Do not drop the `noindex` while it is in `builds/`.** Every page in the staging hub carries it; the design copy inherits it and that is correct.

## Reuse

Lift `theme.css` whole for: a sample-size calculator, a confidence-interval explainer, an SLA or uptime page, a poll with a margin of error, a pricing page where you want to show what a plan does *not* cover, or any "is this difference real" comparison. The ruler pattern (`drawA` / `drawB` in the source build) is the reusable part — two SVGs on a shared scale, one fine and one coarse.
