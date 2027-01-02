# The pump receipt

Frozen reference copy of the design used in the delhi-litre build. Kept so the look survives after the build moves to its real site.

- **Source:** `builds/tools/delhi-litre/index.html` (built 3 January 2027)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose whole job is to itemise one price the reader already pays. Anything that comes with a printed breakdown: a fuel bill, an electricity tariff slab, a phone plan, a tax deducted at source slip, a hospital bill. Light-first and paper-toned, so it reads as a document rather than a dashboard. Avoid it for anything that is not a sum — the receipt metaphor only works when the numbers add up to a total the reader already knows.

## Palette

| Token | Light (default) | Dark | Use |
|---|---|---|---|
| `--bg` | `#e7e1d0` | `#12110e` | the counter-top ground, under a 28px repeating rule line at 5.5% |
| `--paper` | `#fffdf4` | `#1b1a15` | the receipt slip, the fact strip, the calculator panel, the ladder table |
| `--paper2` | `#f3eedf` | `#23211a` | inputs, the arithmetic block, the inactive toggle |
| `--ink` | `#1b1913` | `#efe8d6` | body text, the H1, the receipt total rule |
| `--dim` | `#6b6355` | `#9a917d` | labels, sources, hints, the dealer bar segment |
| `--rule` / `--rule-strong` | `#d6ccb3` / `#a89c7e` | `#38342a` / `#5a5340` | hairlines; the strong rule only on inputs and the dotted leader |
| `--green` | `#14603f` | `#6fbf95` | pump green — the section label dot, the active toggle, the output panel top rule, the oil-company bar segment, links |
| `--green-soft` | `#e0efe7` | `#152a20` | reserved for tinted callouts |
| `--tax` | `#9e2b1e` | `#e08a72` | tax red — the tax line in the receipt, the hero monthly-tax figure, the excise and VAT bar segments, the caution rule |
| `--tax-soft` | `#f8e5e0` | `#2b1a15` | the "what this is not" note |
| `--amber` / `--amber-soft` | `#8a6410` / `#f6edd2` | `#d9a83c` / `#2a2314` | the "← you" row in the ladder, and nothing else |

Two inks, one job each: green is the oil company and the structure, tax red is the government's share and the money figure. The dealer segment borrows `--dim` so it reads as a footnote. Never use red for a link and never use green for a tax figure.

## Type

Zero web fonts, zero external requests. Three stacks doing three jobs:

- **Display and every figure:** `ui-monospace, "SF Mono", Menlo, Consolas, "Courier New", monospace` — the ₹102.12 H1, the receipt, the amounts, the ladder, the arithmetic, all labels. The page is a printed slip; the mono carries it.
- **Body:** `"Avenir Next", "Segoe UI", Tahoma, Verdana, sans-serif` — ledes, FAQ answers, the caution note.
- **Section headings:** `"Franklin Gothic Medium", "Arial Narrow", Haettenschweiler, Arial, sans-serif`, uppercase at 1.25rem — condensed sign-painter caps, the forecourt price board.

The H1 is `clamp(3rem, 13vw, 5.4rem)` at line-height .92 with the subhead set as a `<small>` inside the same heading — the one place two typefaces meet on purpose.

## Structure that worked

1. **The number is the H1**, with the sentence that explains it set small and dim inside the same heading. A journalist can quote it; an AI answer can lift it.
2. **Four-cell fact strip directly under the hero**, each cell carrying its own value, its own date and its own source line. It answers "where is that from" before anyone asks.
3. **The receipt is the asset.** A real till-roll slip: dotted leaders between label and amount, a dashed top rule, a torn zig-zag bottom edge drawn with two linear-gradients, and a total line ruled in solid ink. The build-up reads as a document, not a chart.
4. **A four-segment split bar** beside the slip, with the percentage printed inside each segment (oil company 67.7% / excise 11.7% / VAT 16.2% / dealer 4.4%) and a legend that names each amount in rupees. Unlabelled bars are decoration; this one is not.
5. **The substituted arithmetic block** — `white-space: pre-wrap` mono, green 3px left rule — prints the actual numbers. It is the block an answer engine quotes and the block a sceptical reader checks.
6. **The caution note sits after the calculator**, not before. The reader who has just seen the number is the one who needs the caveat.
7. **The ladder tints one row only** — the current one, amber, suffixed "← you". Eight rows; more becomes a table nobody reads.
8. **The self-test strip** in an auto-fit 250px grid, PASS in green, count printed in the section heading.
9. **FAQ in `<details>`**, matching the FAQPage schema word for word.

## What not to do

- Do not lighten `--paper` to pure white. The warm paper against the greyed ground is the design; without it this is a generic calculator.
- Do not put tax red on links, section labels or the top bar. Red belongs to the tax figure and the caution rule only.
- Do not drop the dotted leaders or the torn edge from the receipt. They are what makes it a receipt rather than a definition list.
- Do not move the caution note above the calculator. It reads as a disclaimer and gets skipped.
- Do not add a second chart. One slip, one bar, one ladder, one number.
- Do not set the body in mono as well. The contrast between mono figures and a sans paragraph is what makes the figures read as instrument readings.
- Do not let the fact strip go to one column on desktop; four cells across is the whole point.
- Do not reuse this look for a page with no total to add up to. The metaphor fails the moment the numbers do not sum.
