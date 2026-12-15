# Design — paper-and-ink rate ledger

**Source build:** `builds/tools/petrol-price-cut-threshold/index.html`
**Captured:** 15 December 2026
**Files:** `preview.html` (the whole page), `theme.css` (the extracted style block)

## The idea in one line

A working paper from an accounts desk, printed on the paper a petrol pump receipt comes on — so the page reads as something that was *counted*, not something that was designed.

The subject is a price. The design therefore behaves like a ledger: ruled lines, dotted separators, tabular figures everywhere a number appears, a torn-off total at the bottom of each block, and one red pen for the answer.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--paper` | `#f4efe4` | `#141210` | page ground, warm cream |
| `--paper-2` | `#fbf7ee` | `#1c1916` | cards, receipts, panels |
| `--ink` | `#191613` | `#f2ebdd` | headings, figures, the total rule |
| `--ink-2` | `#4a423a` | `#cdc2b0` | body prose |
| `--dim` | `#7d7367` | `#94897a` | labels, small print, datelines |
| `--rule` | `#d8cdba` | `#332d26` | hairlines, dotted separators |
| `--rule-2` | `#c4b7a0` | `#463e34` | card borders, table edges |
| `--red` | `#b2401c` | `#e2714a` | the accent: kicker, answer, "not yet", links |
| `--red-soft` | `#f0ddd3` | `#33211a` | accent wash |
| `--amber` | `#a9741a` | `#d9a247` | today's row in the ladder, VAT bar |
| `--amber-soft` | `#f2e6cb` | `#2e2517` | highlighted table row |
| `--green` | `#3d6b45` | `#87b48d` | "affordable", dealer-commission bar |
| `--green-soft` | `#dfe8dc` | `#1e2a20` | success wash |

Four semantic accents, each with a job and no overlap: red = the answer and the cost, amber = *today*, green = *affordable*, ink-2 = neutral data. Nothing is decorative.

**Why this palette and not a fuel-brand one.** Petrol retail branding is saturated yellow-on-blue or green-on-white. Copying it would make the page look like an advertisement and undercut the one thing it is selling, which is neutrality. Warm paper reads as a document; documents get cited.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display and prose | `"Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Times New Roman",serif` | A book serif on warm paper. It makes an arithmetic page feel like a printed paper, and it differentiates hard from the sans-serif default of every price-tracking site. |
| Figures, labels, code | `ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace` | Every rupee figure, every axis label, every dateline. `font-variant-numeric: tabular-nums` so columns line up when the numbers change. |
| No webfont | — | The page must open offline with zero external requests. Both stacks are local-first with real fallbacks, so nothing is lost in the sandbox and nothing flashes on load. |

Scale: H1 `clamp(1.85rem, 5.2vw, 3rem)` at `letter-spacing: -.022em`; standfirst 1.06rem; body 16px/1.62; mono labels at 9.5–10.5px with `.13em–.2em` tracking and uppercase. The gap between a 10px tracked label and a 48px serif headline is what creates the hierarchy, not weight.

## Structure that worked

1. **The answer above the controls.** The verdict band sits before the inputs. A reader who trusts the number never has to touch a field; a reader who does not can audit it in place. Most calculator pages invert this and lose the first reader.
2. **A dateline strip welded to the masthead.** Brent, USD/INR and the retail price, each with its source and date, in one tracked mono line. It sets the page's contract — *everything here is dated* — before the first claim.
3. **The receipt block.** Three published lines plus a bold total with a 2px ink rule above it. The total is not computed by the page; it is the published RSP, and the page proves the three lines add to it. That single proof does more for trust than any disclaimer.
4. **The bar stack with the smallest share last.** Company 67.7%, VAT 16.2%, excise 11.7%, dealer 4.4%. Ordered by size, so the eye reads the argument without a caption.
5. **The three-stat translation row.** 158.987 litres · ₹0.6918 per dollar · $1.4454 per rupee. Each stat is one number and one sentence of derivation. This is the most screenshotted element on the page and the one a journalist quotes.
6. **The ladder with today's row marked in amber and a left inset rule.** 31 rows, `$75–$105`. The reader finds their own answer instead of arguing with ours.
7. **The working, printed.** A red left-edge strip, monospace, every step with the live numbers substituted and each result in red. This is the page's trust device and its differentiator; it also means the page can never show a number it cannot derive.
8. **Sources as a two-column grid with the date right-aligned in mono.** Ten rows. The date column is the point: a list of links is a bibliography, a list of links with dates is evidence.

## What not to do

- **Don't put the inputs first.** It reads as a form, not an answer, and the reader bounces.
- **Don't use a green/red traffic light for the verdict without a number beside it.** Colour alone gets misread as a recommendation. The band always carries the rupee figure.
- **Don't let the serif near the figures.** Serif digits at small sizes with proportional spacing break every column on the page. Mono only, tabular only.
- **Don't add a chart.** A bar stack and a table carry this better than a line chart of Brent, and a chart invites the reader to read a trend into a model that has no time axis.
- **Don't animate the numbers.** A count-up on a ₹ figure that is meant to be audited makes the page feel like marketing. Only the bar widths animate, once, on load.
- **Don't dark-mode-invert by swapping hue.** The dark palette keeps the same four semantic accents at higher lightness and drops the paper warmth to near-black; it is a separate set of tokens, not a filter.
- **Don't stack a second accent colour on the verdict.** One answer, one colour, one edge.

## Reuse

`theme.css` is drop-in for any build whose argument is *a published number, taken apart*. The receipt block, the dotted-rule line item, the 2px total rule, the amber today-row and the red-edge working strip are the transferable components. Lift the whole style block and change only the `:root` accents — the structure is what carries it.
