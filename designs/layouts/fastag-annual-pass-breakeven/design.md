# Design — the break-even sheet

**Source build:** `builds/tools/fastag-annual-pass-breakeven/index.html`
**Slug:** `fastag-annual-pass-breakeven`
**Live preview:** `/designs/layouts/fastag-annual-pass-breakeven/preview.html`
**Captured:** 2026-12-26

## What this design is for

One government fee, one cap, and one number the reader has to supply themselves. This is the sibling of the toll counter (`fastag-local-pass-calculator`): same newsprint ground, same two-accent rule, rebuilt around a single division instead of a three-way comparison. The page opens with the division already done (₹15.38 a crossing), then hands the reader four inputs and a sticky receipt that answers before they scroll.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--paper` | `#f2ede2` | `#131210` | Page ground, table header ground, bar tracks |
| `--surface` | `#fffdf6` | `#1c1a16` | Receipt card, input fields, tables, formula block |
| `--ink` | `#16150f` | `#f2ece0` | Body text, the 2px masthead rule, receipt header bar, score rule |
| `--dim` | `#6a6355` | `#9c9384` | Standfirst, labels, method prose, source cells |
| `--rule` | `#d9d1bf` | `#332f27` | Dotted dividers, field borders, table rules |
| `--stamp` | `#a3341c` | `#e0703f` | Kicker, H1 emphasis, date note, losing option, score fill, source links |
| `--stamp-soft` | `#f0ded6` | `#33221a` | The 24 Dec dated note, the losing saving box, inline `code` |
| `--olive` | `#4d5a30` | `#b4c489` | The winning option — bar fill, saving box, the reader's own ladder row |
| `--olive-soft` | `#e4e7d6` | `#242a1a` | Saving box ground, highlighted ladder row |

Two accents, one job each: **stamp red = the fee, the rule and the disruption note**; **olive = the money you keep**. Nothing else is coloured, and red never marks the winning answer.

## Type pairing

- **Display:** Iowan Old Style → Palatino → Palatino Linotype → Georgia, serif. Only the H1 and the receipt verdict line.
- **Body:** system sans (`ui-sans-serif`, Segoe UI, Roboto) for everything a reader has to read.
- **Numerals:** `ui-monospace` with `font-variant-numeric: tabular-nums` for every rupee amount, every ladder cell, the formula block and the self-check.
- No webfont is loaded. The page opens offline with zero external requests; the fallback stack *is* the design. (This is a deliberate departure from the usual "never use system fonts" rule: the whole counter family is built to survive on a toll plaza's 4G.)

## Structure that worked

1. **Masthead as a stamp line.** Four dated facts (fee, cap, plazas, passes sold) in one mono row. The news hook without a news lede.
2. **Hero stat strip welded with rules.** Four cells, no gap: ₹15.38 · 44 · 26 · 2.5 lakh. The quotable number is above the fold on a phone.
3. **The division first, the inputs second.** The reader sees ₹15.38 before they type anything, so the tool never looks like a blank form.
4. **Sticky receipt with the verdict as a sentence.** "Buy it — it repays itself at crossing 44." Not a badge, not a colour.
5. **Two bars only, one winner.** Paying per crossing vs the pass, against the larger of the two. Grey for what you pay, olive for what you keep.
6. **A dated note, not a banner.** The 24 Dec disruption sits in a `stamp-soft` block with the report attributed and the 26 Dec status recorded beside it.
7. **The ladder table highlights the reader's own row** — `tr.me` in `olive-soft` — so the generalisation is never abstract.
8. **The formula block prints the live numbers.** Not the formula alone: `ceil(₹3,075 ÷ ₹70) = 44 crossings`. A reader can check it in their head.
9. **Weights table totals 1.00** and a nine-case self-check recomputes on load and turns red if the arithmetic drifts.
10. **Preset chips** — four one-click scenarios that reset all five inputs at once.

## What not to do

- Do not turn the stat strip into four identical cards with shadows. The welded, borderless strip is what makes it read as a gazette figure band.
- Do not colour the ladder rows. Only the reader's own row gets a ground; the rest is white and rules.
- Do not use red for the winning option or for the "skip it" verdict. Red belongs to the fee and the rule.
- Do not put the news note at the top of the page. Trend second, product first, asset as the payoff — the note sits under the inputs.
- Do not hide the formula behind an accordion, and do not print the formula without the substituted numbers.
- Do not add a chart. Two bars, a table and a score track carry it; a fourth visual is decoration.
- Do not round the break-even crossing down. `ceil` is the honest rounding — the fee is repaid on crossing 44, not 43.
- Do not assume a plaza rate anywhere. Every toll value in the ladder is a parameter, never a claim about a named plaza.
- Do not add a webfont or a CDN script. The self-contained constraint is the point.

## Reuse

Any **single-fee, single-cap product where the reader supplies the unit price**: a monthly parking pass, a gym annual, a data top-up pack, a festival parking sticker. Swap `P` and `N` for the fee and the allowance, swap `T` for whatever the reader's per-use cost is, keep the receipt, the ladder and the two-accent rule.
