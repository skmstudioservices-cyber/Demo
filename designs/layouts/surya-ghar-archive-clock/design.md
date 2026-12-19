# Design — Docket & Clock (deadline calculator)

**Slug:** `surya-ghar-archive-clock` · **Source build:** `builds/tools/surya-ghar-archive-clock/index.html`
**Live preview:** `/designs/layouts/surya-ghar-archive-clock/preview.html`
**Frozen:** 2026-12-20 · **Zero external requests** — every font is a local stack, so the page opens offline.

## The idea in one line

A government docket, not a dashboard: cool concrete paper, a two-field form on the left, and a verdict panel whose only coloured element is a 4px top rule and a grace bar that fills as the days are spent. Sulphur yellow is the paper's accent, pine means protected, oxide means the clock has run out — and those last two never decorate anything.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#edeee8` | `#11140f` | Page ground — cool concrete paper, with a faint sulphur wash at the top of the viewport only |
| `--surface` | `#fbfcf8` | `#181c16` | Panels, table rows, KPI cells, FAQ blocks |
| `--surface-2` | `#e2e5da` | `#20251d` | Panel heads, even table rows, formula block, sample buttons |
| `--surface-3` | `#d6dacd` | `#2a3026` | Sample-button hover only |
| `--ink` | `#141a17` | `#e9ede2` | Body type — near-black with a green cast, never pure `#000` |
| `--dim` | `#5c665f` | `#9aa597` | Captions, labels, secondary lines, source cells |
| `--rule` | `#cdd2c6` | `#2c3227` | Hairlines, table dividers |
| `--rule-strong` | `#aeb6a6` | `#3d4536` | Panel borders, input borders, the grace bar's trough |
| `--sulphur` | `#9a6b00` | `#e0b13a` | The paper's accent: kickers, section labels, links, focus rings, derived tags, the formula's left rule |
| `--sulphur-soft` | `#f2e6c4` | `#2f2713` | Derived tags, the AT RISK band fill |
| `--pine` | `#0b6b4f` | `#4fc79b` | PROTECTED — the verdict rule, the badge, the filled grace bar. Nothing else |
| `--pine-soft` | `#d8e9df` | `#14291f` | PROTECTED badge fill |
| `--oxide` | `#a8331b` | `#f0795c` | ARCHIVABLE NOW — verdict rule, badge, bar, and the no-JavaScript notice. Nothing else |
| `--oxide-soft` | `#f3dcd5` | `#2e1a15` | ARCHIVABLE badge fill |

**Rule:** pine and oxide are state, not decoration. A heading in pine means the page is lying about something. Sulphur is the only colour allowed to be ornamental, and it is allowed exactly three ornamental jobs: the kicker, the section label rule, and the H1's one emphasised word.

**Why this palette is not the passbook's.** `bank-holiday-checker` runs warm ledger stock (`#f2eee3`) with oxblood and bank green. This one is a cooler, greener paper (`#edeee8`) with a sulphur primary — a different room in the same building. Do not merge them.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display (`h1`, `h2`, `h3`, verdict headline) | `"Gill Sans","Gill Sans MT","Trebuchet MS","Segoe UI","Noto Sans",sans-serif` at weight 700, tracking `-.018em` | A humanist grotesque with a government-form provenance. Deliberately not a serif (the CLAT ladder) and not mono-display (the passbook) |
| Body | the same sans stack, weight 400, `1.62` line height | One family for the whole page; the contrast comes from weight and colour, not from a second face |
| Data / labels / every figure | `ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace` with `tabular-nums` | Dates, day counts and percentages line up in columns because they are mono. Kickers, section labels, table heads, chips and tags are all mono uppercase with `+.10em` to `+.20em` tracking |

Gill Sans falls back to Trebuchet then Segoe then Noto, so the page never renders in a generic default on any of the three desktop OS families. No webfont, no request.

## Structure that worked

1. **The verdict panel carries a 4px top rule whose colour is the answer.** One element changes colour, and it changes to the state word. Nothing else on the page is allowed to compete with it. `data-state` on the panel drives the rule, the badge, the bar fill and the badge fill from a single attribute — three CSS rules, no JavaScript colour logic.
2. **Two-field form, third field revealed.** The vendor-date input is `hidden` until the toggle says a vendor exists. A form that never asks for a date which cannot change the answer reads as competence.
3. **The grace bar is the screenshot.** `100 × (R − basis) ÷ grace`, clamped 0–100, with the fraction printed as text beside it (`Grace used · 15 of 45 days`). A bar alone is decoration; a bar with its own arithmetic in the label is evidence.
4. **The weights are printed as a monospace formula block, not hidden in code.** The `.formula` block shows `S·w_S + V·w_V + 15·w_15 + 45·w_45` and the two weight tuples. This is the single decision that makes the page citable — a reader can redo it by hand.
5. **`stated` vs `derived` tags in the data table.** Two derived rows sit in the same table as eight sourced rows and are tagged in sulphur, with the arithmetic written into the source cell. The table can therefore be quoted without a footnote.
6. **A self-test block in near-black.** Four worked examples re-computed on load from the same `compute()` function, printing PASS or FAIL. The block is visually recessed (dark, mono, no shadow) so it reads as machinery rather than content.
7. **`<details>` for the FAQ, closed by default.** Four questions, each answering a different fear: the rule, the consequence, the reopening date, the odd input field. Keeps the page short above the fold.

## What not to do

- **Do not use pine or oxide as accents.** They are the answer. A pine link means a page that contradicts itself.
- **Do not add a gradient hero, a coloured KPI card or a glow.** The paper is the design. The only fills are `--surface-2` and the three soft state tints.
- **Do not centre the two-column split.** `340px | 1fr` with `align-items:start` is what makes it a docket: form on the left, verdict on the right, and the verdict panel taller than the form because the answer is longer than the question.
- **Do not drop the 2px ink rule under the masthead.** It is the only heavy line on the page and it is what makes the header read as a letterhead.
- **Do not put the state word in a sentence.** The badge is a fixed-width block that does not reflow; a badge whose width changes with the word looks like a button.
- **Do not load a webfont.** The offline guarantee is part of the build, and `meta.json` claims `external_requests: []`. A Google Fonts link makes that claim false.
- **Do not let the table scroll on desktop.** It is `min-width:640px` inside an `overflow-x:auto` wrapper — fine at 375px, and it must not be forced to scroll at 1024px by an extra column.

## Reuse

This layout is the template for any **deadline-and-grace calculator**: an RTE admission window, a 30-day insurance claim clock, a 90-day GST composition switch, a 21-day consumer-complaint escalation, a subsidy or subsidy-adjacent filing deadline. The parts that transfer unchanged are the `data-state`-driven verdict panel, the grace bar with its fraction printed beside it, the `stated`/`derived` table tags, and the dark self-test block. The parts that must change are the palette accents (keep them semantic), the two lane cards, and the round-date list.
