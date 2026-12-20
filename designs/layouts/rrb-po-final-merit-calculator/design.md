# Tabulation sheet

Frozen reference copy of the design used in the RRB PO final merit calculator. Kept so the look survives after the build moves to examstatus.

- **Source build:** `builds/tools/rrb-po-final-merit-calculator/index.html` (built 2026-12-21)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **a total made of weighted parts**. Two or more components, each on its own scale, each with a published weight, added into one number the reader is judged on. Marksheets, scorecards, merit lists, weighted indices, credit scores, exam final scores.

Use it when the interesting finding is not the total but the **exchange rate between the parts** — how much one mark in component A is worth in component B. That is the shape this design was built to carry, and it is why the total sits beside a three-cell strip rather than alone.

Do not use it when there is one input and one output: that is `paper-ink-calculator`'s job. Do not use it when the answer is a deadline: that is `fee-clock-ledger`.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f1f3e9` | `#101512` | page background; a 28px horizontal rule gives it the feel of continuous stationery |
| `--band` | `#e6eadb` | `#161d18` | the sheet header and the total band — the tinted surface is what tells the eye "this is the printed part" |
| `--surface` | `#fdfef8` | `#1a221c` | panels, the tabulation sheet, table rows |
| `--ink` | `#141d18` | `#e8eade` | body text; a green-black, not a pure black |
| `--dim` | `#5b665c` | `#98a396` | labels, hints, secondary text |
| `--rule` / `--rule-2` | `#c6cfbb` / `#a7b39b` | `#2b342d` / `#3d493f` | hairlines, then the heavier rule for panel borders and inputs |
| `--mains` | `#1f6b4a` | `#5fbd92` | component one's whole identity: its tag, its column, its cell in the exchange strip, its outline in the grid, the 4px top rule of the sheet |
| `--mains-soft` | `#dcebe2` | `#17291f` | that component's tag fill and its highlighted grid cell |
| `--interview` | `#8a5a05` | `#d5ab5c` | component two's identity: tag, exchange cell, the solver's left border |
| `--interview-soft` | `#f4e9d3` | `#2b2317` | component two's tag fill |
| `--bad` / `--bad-soft` | `#a8341a` / `#f6ded7` | `#e08a75` / `#33201b` | a grid cell below the target |

Three rules make it work. **Each component owns one colour for its whole life** — the mains is green everywhere it appears, the interview is amber everywhere it appears, so a reader who has not read a word can still tell which number belongs to which paper. **Green is never decoration**: it is the first component and the "above target" state, nothing else. **The total band is the only filled block on the page** — one filled area, one answer.

## Type

- **Display:** Iowan Old Style → Palatino → Georgia, serif. The H1 is `clamp(1.9rem,4.4vw,3rem)` at `1.06` line-height with one italic clause in the component colour. The italic is where the page's attitude lives ("*two*").
- **Body:** system sans (`ui-sans-serif`, Segoe UI, Candara).
- **Every figure:** `ui-monospace` with `font-variant-numeric: tabular-nums`, at 600–700 weight. The final score is 46px with the denominator set at 16px beside it, so the number reads as a printed total rather than a headline.
- **No web fonts.** The stack degrades to Georgia and the system mono, so the page keeps its character offline and in a printout.

## Structure that worked

1. **Masthead states the finding, not the topic.** "One mains mark is worth *two* interview marks" — the exchange rate in the H1, before any input. A reader who never touches the form still leaves with the fact.
2. **A 320px form against a sheet that is taller than the form.** The answer is longer than the question; the layout says so.
3. **The tabulation sheet prints its own substitutions.** Five columns — component, max, weight, your marks, contribution — and the total band repeats the arithmetic (`0.4 × 120 + 0.2 × 60 = 48 + 12`). A reader can audit the total without trusting the script.
4. **Per-mark values as tags inside the component name.** `0.40 / mark` and `0.20 / mark` sit where the eye already is, and they are the page's actual finding.
5. **The exchange-rate strip of three cells.** Two derived constants and their ratio, each with the reason in the caption ("80 points spread over 200 marks"). This is the most quotable block on the page and the one an AI answer lifts.
6. **The solver states the arithmetic, then back-checks it.** `I = (65 − 48) ÷ 0.2 = 85.00 · check: 0.4 × 120 + 0.2 × 85 = 65.00`. The back-check is the difference between a calculator and a claim.
7. **Three states, not one.** Reachable, out of reach above the maximum, already cleared by the first component — the third state is the one most calculators forget, and printing "more than 100" instead of a nonsense number is what makes the tool citable.
8. **Sensitivity grid with the input cell outlined.** Rows are component one, columns component two, cells below the target in clay and above in green, so the grid reads as a map rather than a table.
9. **The clock is computed, never typed.** Days since the exam date and days to the next paper are derived in the browser from a `Date.UTC` constant, so the page does not go stale when nobody edits it.
10. **Stated / derived tags in the data table.** Every row is tagged, and every derived row carries its arithmetic in the source cell. It is the single decision that makes the table safe to cite.
11. **Self-test block.** Eleven assertions re-run through the page's own functions on load and print PASS or FAIL.

## What not to do

- **Do not print a total without the substitution beside it.** The band exists to show `48 + 12`, not just `60`.
- **Do not let a second component borrow the first one's colour.** Two components, two colours, held for the whole page.
- **Do not put the target input in the sheet.** It is a planning number, not a mark; it belongs in the form with the other assumptions.
- **Do not state a cut-off, a rank or a probability.** This design's authority is that every number is either published or arithmetic. The moment one row is a guess, the tags stop meaning anything.
- **Do not add a share button, a progress ring or a chart.** The marksheet is the visual. A gauge would compete with the printed total.
- **Do not widen the grid past six columns.** Beyond that it stops being a map and becomes a spreadsheet; add a step control instead.
