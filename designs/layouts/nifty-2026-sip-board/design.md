# Design — the year-end SIP receipt

**Source build:** `builds/tools/nifty-2026-sip-board/index.html`
**Slug:** `nifty-2026-sip-board`
**Live preview:** `/designs/layouts/nifty-2026-sip-board/preview.html`
**Captured:** 2026-12-27

## What this design is for

A year-end number that contradicts the headline: the index fell 3.25%, the SIP rose 4.90%. The page is a receipt for one reader's money, printed on the same newsprint ground as the toll-counter family — but here the hero figure is a value, not a fee, and the table is a path, not a ladder. The reader types a monthly amount and a start month; the receipt answers before they scroll.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--paper` | `#f2ede2` | `#131210` | Page ground, input fields, formula block, chips |
| `--surface` | `#fffdf6` | `#1c1a16` | Panels, receipt body, comparison box |
| `--ink` | `#16150f` | `#f2ece0` | Body text, the 2px masthead rule, the stat strip border, the receipt header bar |
| `--dim` | `#6a6355` | `#9c9384` | Standfirst, labels, ledes, source list |
| `--rule` | `#d9d1bf` | `#332f27` | Dotted dividers, field borders, table rules |
| `--stamp` | `#a3341c` | `#e0703f` | Kicker, the YTD loss, any negative move, the down-arrow verdict, source links |
| `--stamp-soft` | `#f0ded6` | `#33221a` | The method note, the red-arrow verdict block, source-link underlines |
| `--olive` | `#4d5a30` | `#b4c489` | The SIP's gain — the receipt value, the up verdict, the positive month moves |
| `--olive-soft` | `#e4e7d6` | `#242a1a` | The reader's own start-month row, the finish-line note |

Two accents, one job each: **stamp red = the year's loss and the cost of a lump sum**; **olive = what the SIP kept**. Red never marks the reader's own result when it is positive, and olive never marks the index's fall.

## Type pairing

- **Display:** Iowan Old Style → Palatino Linotype → Palatino → Georgia, serif. Only the H1 and the panel H2s.
- **Body:** system sans (`ui-sans-serif`, Segoe UI, Roboto) for everything a reader has to read.
- **Numerals:** `ui-monospace` with `font-variant-numeric: tabular-nums` for every rupee amount, unit count, month move, the formula block and the self-check. Rupee figures use `Intl.NumberFormat('en-IN')` so they print as ₹1,25,883.65.
- No webfont, no external request. The page opens offline.

## Structure that worked

1. **Masthead as a dated stamp row.** Five facts in one mono row (close, YTD, sessions left, 2025 close, last down year). The news hook with no news lede.
2. **A four-cell stat strip welded with rules**, led by the number the reader will repeat: −3.25% · +3.36% · 26,328/22,232 · ₹1,25,884.
3. **Inputs left, receipt right.** Two fields only (amount, start month) plus three amount chips. The receipt is a bordered card with an inverted header bar — it reads like something printed, not a dashboard.
4. **A verdict as a sentence**, not a badge: "The index lost 3.25% in 2026. This SIP is up 4.90% — because the red months bought more units."
5. **The comparison box under the receipt** answers the obvious counter-question (lump sum, 10-year average, 2015) without a second tool.
6. **The path table highlights the reader's start month** (`tr.me`, olive-soft) and dims the months they did not buy (`tr.off`), so the abstraction is never abstract.
7. **A finish-line table of three reference levels** gives the page its forward half without a forecast.
8. **A formula block that re-prints with the reader's numbers**, and a weights table that states every input at 1.00.
9. **Twelve self-check cases** printed in the page, each PASS/FAIL, so the arithmetic is auditable in the browser.
10. **FAQ as `<details>`**, six questions, each answer a standalone sentence that AI answers can quote.

## What not to do

- Do not treat the index return as the SIP return. The whole page exists because −3.25% and +4.90% are both true; a "Nifty fell 3.25%, so your SIP lost" line breaks the premise.
- Do not print a forecast of the 31 December close. State the gap (+3.36%) and stop.
- Do not quote the total-return index in the same sentence as the price index without saying which is which (−1.85% vs −3.25%).
- Do not colour the reader's own result red because the year is red — colour follows the sign of the reader's number.
- Do not add a second CTA or a sidebar. One audit link, at the foot of the board.
- Do not let the 2026 month-end closes be rounded to whole points in the data array: the receipt's paisa depends on the 2-decimal closes.
- Do not reuse the "five-cell stat strip" from the toll family here — four cells, because the fourth is the SIP value and it has to be the largest figure on the screen.

## Source build

`builds/tools/nifty-2026-sip-board/index.html` — prototype, spec (`spec.md`) and draft (`draft.md`) in the same folder. Design frozen 27 December 2026, before promotion.
