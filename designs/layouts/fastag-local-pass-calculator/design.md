# Design — the toll counter

**Source build:** `builds/tools/fastag-local-pass-calculator/index.html`
**Slug:** `fastag-local-pass-calculator`
**Live preview:** `/designs/layouts/fastag-local-pass-calculator/preview.html`
**Captured:** 2026-12-02

## What this design is for

A money decision with three options and four gates. The reader arrives mid-question ("is this pass worth ₹1,500?"), so the page is built as a counter transaction: gates on the left, a receipt on the right that answers before they scroll.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--paper` | `#f2ede2` | `#131210` | Page ground — warm newsprint, not white |
| `--surface` | `#fffdf6` | `#1c1a16` | Receipt card, input fields, table cells |
| `--ink` | `#16150f` | `#f2ece0` | Body text, the 2px masthead rule, receipt header bar |
| `--dim` | `#6a6355` | `#9c9384` | Standfirst, labels, method prose |
| `--rule` | `#d9d1bf` | `#332f27` | Dotted dividers, field borders, bar tracks |
| `--stamp` | `#a3341c` | `#e0703f` | Kicker, H1 emphasis, score fill, blocked panel, source links |
| `--stamp-soft` | `#f0ded6` | `#33221a` | Blocked-panel ground, inline `code` |
| `--olive` | `#4d5a30` | `#b4c489` | The winning option — bar fill, winning row, saving box |
| `--olive-soft` | `#e4e7d6` | `#242a1a` | Saving box ground, highlighted table row |

Two accents with one job each: **stamp red = the government stamp / the rule**, **olive = the money you keep**. Nothing else is coloured. That is the whole system.

## Type pairing

- **Display:** Iowan Old Style → Palatino → Palatino Linotype → Georgia, serif. Used only for the H1 and the receipt verdict line. At 1.42rem the verdict reads like a printed receipt total; at 3rem the H1 reads like a broadsheet.
- **Body:** system sans (`ui-sans-serif`, Segoe UI, Roboto). Everything a reader has to *read*, including all method prose.
- **Numerals:** `ui-monospace` with `font-variant-numeric: tabular-nums`. Every rupee amount, every break-even, every score part. Money in a column must line up.

The rule: serif for the statement, sans for the explanation, mono for the number. Never mix two of them in one line of running text.

## Structure that worked

1. **Masthead as a stamp line.** Four dated facts (rule in force, app sales, revision date, plazas live) in one mono row under the standfirst. It gives the page its news hook without a news lede.
2. **Gates before inputs.** Toggling a gate off replaces the receipt with a red panel naming the rule that blocks you. The reader learns the exclusion before spending effort on numbers — and the four gates are the part a journalist quotes.
3. **Sticky receipt.** On desktop the answer panel holds position while the reader scrolls the method. The verdict, the three bars and the score stay in view.
4. **Bars, not a chart.** Three horizontal bars against the largest cost make ₹40,800 vs ₹1,500 obvious at a glance, with no axis, no library, no SVG.
5. **The score shows its arithmetic.** `Sv 0.6429 × 0.50 = 32.14` printed under the bar. A reader who distrusts the number can check it in their head.
6. **Sensitivity table with the reader's own row marked.** The highlight follows the input, so the table is never abstract.
7. **Preset chips.** Four one-click scenarios (office commute, weekend trips, city-fringe plaza, rare user) that change every input at once — the fastest way to show the tool has range.

## What not to do

- Do not put the calculator inside a card with a border on a white page. The warm paper ground is what makes the receipt read as a receipt.
- Do not colour the three bars in three colours. Two states only: grey for "you pay this", olive for "you pay this instead".
- Do not use red for the winning option. Red here means the rule or the block, never the win.
- Do not add a donut or a line chart. The bars and the table carry it; a third chart is decoration.
- Do not hide the formula behind a "how it works" accordion. The method section is the quotable part of the page.
- Do not use rounded corners above 4px or drop shadows above one pixel. This is a counter, not a dashboard.
- Do not auto-fill the toll rate from a table of plaza rates unless that table is sourced and dated — a wrong rate in a money answer is worse than no rate.

## Reuse

This layout suits any **three-option cost comparison with eligibility gates**: monthly vs annual vs pay-as-you-go for anything (insurance, gym, streaming bundles, data plans, hostel mess plans). Swap the gate block for whatever the qualifying conditions are, keep the receipt, keep the two-accent rule.
