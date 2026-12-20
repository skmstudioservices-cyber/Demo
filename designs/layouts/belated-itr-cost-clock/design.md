# Design — Revenue counter receipt (deadline calculator)

**Slug:** `belated-itr-cost-clock` · **Source build:** `builds/tools/belated-itr-cost-clock/index.html`
**Live preview:** `/designs/layouts/belated-itr-cost-clock/preview.html`
**Frozen:** 2026-12-20 · **Zero external requests** — system serif + system mono only, no webfont, no script tag beyond the page's own inline block, so the preview opens offline and looks identical.

## The idea in one line

A demand notice, not a dashboard: cool slate paper ruled at 80px like a form pad, the answer printed as a receipt with a dashed tear line above the total, and every rupee line carrying its section number in the gutter.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#eef1f3` | `#0e1418` | Page ground — cool slate, ruled with an 80px vertical hairline |
| `--surface` | `#ffffff` | `#161e24` | Receipt, form, tables, KPI cells |
| `--surface-2` | `#e6ebee` | `#1d272e` | Inputs, formula block, table heads, weekend cells |
| `--ink` | `#101820` | `#e8eef2` | Body type and the 2px masthead rule |
| `--dim` | `#5c6a74` | `#94a3ad` | Labels, notes, captions, sources |
| `--rule` | `#d3dbe0` | `#28343c` | Hairlines, table dividers |
| `--rule-strong` | `#b6c2ca` | `#3a4952` | Panel borders, input borders, the dashed tear |
| `--accent` | `#14506b` | `#5fb3d1` | Petrol — the structural colour: kicker, focus ring, the "today" cell, the 4px top rule when the window is open |
| `--accent-soft` | `#e0ebf1` | `#14272f` | Badge fill, active tab |
| `--cost` | `#8a3b12` | `#e8905a` | Copper — money that must be paid: the TOTAL band, the 31 Dec cell, the closed-window rule |
| `--cost-soft` | `#f6e6db` | `#2e1d13` | TOTAL band fill, the 31 Dec cell |
| `--safe` | `#0f6b4f` | `#57c39a` | The on-time verdict only |

**Rule:** petrol is structural, copper is money owed, green is "nothing owed". Copper never decorates a heading and green never appears unless the computed state is genuinely on time — the state is set by one `data-state` attribute on the receipt, not by JavaScript colours.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display (`h1`) and all data | `ui-monospace,"SF Mono",Menlo,Consolas,monospace`, weight 700, tracking `-.035em` | A form printed by a machine. Figures are mono because they must align in columns, and the H1 is mono so the page reads as a document rather than an article |
| Body | `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` | Serif body reads as printed statute beside mono arithmetic — the contrast is the identity |
| Labels | mono, uppercase, `.09em`–`.2em` tracking, 9–11px | Form-field captions |

The mono-display / serif-body inversion is deliberate and is the opposite of the passbook build, which puts serif on display. Do not flip it back.

## Structure that worked

1. **The H1 is the query with the date in it.** `What a belated ITR actually costs on 31 December 2026` — no cleverness, the searcher's sentence.
2. **The 31-cell December strip above the fold.** Weekends dimmed, today outlined in petrol, 31 December stamped in copper. It costs 15 lines of JavaScript and it is the screenshot: the whole month's runway visible at once, with the one deadline marked.
3. **Form left at a fixed 340px, receipt right.** The receipt is taller than the form, which is correct — the answer is longer than the question.
4. **Every receipt line carries a section number in the gutter** (`s.234F`, `s.234A base`, `Rule 119A(b)`) and a one-line note underneath showing the substitution with the reader's own numbers. That is what makes the page citable: the arithmetic is visible per line, not summarised at the end.
5. **Dashed tear line above the TOTAL band**, copper fill, the only filled block on the page. The total is the only thing that gets a solid colour.
6. **`data-state` drives the verdict.** `open` → petrol rule and badge; `closed` → copper; `ontime` → green. Three CSS rules, no colour logic in JavaScript.
7. **The path table directly under the receipt**, both rows computed from the same inputs, so "waiting costs ₹900" is a table row and not a claim.
8. **Self-test block on near-black**, thirteen checks re-running `compute()` on load and printing PASS/FAIL. A calculator that audits itself is the cheapest credibility available.

## What not to do

- **Do not put a chart on this page.** There is one number. A chart would be decoration and would slow the read.
- **Do not fill the TOTAL band with petrol.** Copper is the money colour; petrol in that band makes the total look informational instead of owed.
- **Do not move the money-page CTA above the receipt.** The receipt is the product. An audit link above it turns the page into a lead form with a calculator attached.
- **Do not round the interest to the rupee.** The statutory rounding is to ₹10 and the page says so; a "cleaner" number is a wrong number.
- **Do not drop the 80px vertical ruling** on `body`. Without it the page collapses into a generic card layout in one line of CSS.
- **Do not let the filing date exceed 31 December 2026** without the cap and the `WINDOW CLOSED` verdict. Silently computing a belated return in January is the one way this page can be wrong.
- **Do not load a webfont.** The offline guarantee is part of the build and the `external_requests: []` claim in `meta.json` depends on it.

## Reuse

This is the template for any **statutory-cost calculator**: a fee with a slab, an interest rate with a part-month rule, and a hard date. GST late fee under s.47, TDS interest under s.201, advance-tax interest under 234B/234C, professional-tax slabs — all of them fit this skeleton unchanged. The parts that transfer are the receipt with per-line section gutters, the `data-state` verdict, the path-comparison table, and the self-test block. The parts that must change are the slab boundaries, the rate, and the strip (a month grid only makes sense when the deadline is a date in a month you can draw).
