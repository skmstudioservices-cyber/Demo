# The pay slip — a two-scenario sheet on ruled paper

Frozen reference copy of the design used in the 8th Pay Commission arrears calculator build. Kept so the look survives after the build moves to skmtools.

- **Source build:** `builds/tools/eighth-cpc-arrears-calculator/index.html`
- **Preview:** `preview.html` (the whole page, working, no network)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A calculator whose answer is **two scenarios side by side on the same input**, where the comparison is the point. The whole idea is the paired column: the reader sees the 30% answer and the 40% answer at the same baseline, with the derived number (the implied fitment factor) sitting in the same list, so the gap is legible before any prose. Use it for any "if X, then A or B" page — two interest scenarios, two tariff slabs, two deadlines.

It is not for a single absolute answer with no comparator. For one number with no denominator, use `paper-ink-calculator`; for a ratio split into two parts, use the share-bar ledger.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f6f3ea` | `#14130f` | page ground; a 32px repeating rule line at 38% opacity gives it the feel of a pay slip |
| `--paper-2` | `#efeade` | `#1c1a15` | formula panel, table header row, input backgrounds |
| `--card` | `#fffdf8` | `#211e18` | calculator shell, fact strip, tables |
| `--ink` | `#1b1a16` | `#f0eadc` | body text |
| `--dim` | `#6a6456` | `#a79b83` | labels, ledes, table meta, captions |
| `--rule` / `--rule-2` | `#dcd4c2` / `#c6bba4` | `#332e24` / `#4a4232` | dotted row separators, then the heavier rule on inputs, headers and table frames |
| `--s1` / `--s1-soft` | `#1f4b3f` / `#e2ece7` | `#7fb9a1` / `#1c2b25` | scenario one — the low band |
| `--s2` / `--s2-soft` | `#9a3d1f` / `#f4e4dc` | `#e08a60` / `#33201a` | scenario two — the high band, the kicker, the H1 italic, the 3px top border on the calculator |
| `--flag` / `--flag-soft` | `#8a6410` / `#f6eed7` | `#d7ab53` / `#2b2415` | the one row in the comparison table that is this page's own arithmetic, and the honesty note |

Two rules that make it work: **the two scenario colours never swap and never blend** — the left column is always the low band, the right always the high band, and the 3px top border of the calculator carries the high band's colour so the reader knows which way the page leans; and **the yellow flag means "this number is ours, not theirs"** — it is on the computed fitment row and the honesty note, nowhere else.

## Type

- **Display, H1, big number:** Iowan Old Style, falling back to Charter, Palatino, Georgia. H1 runs `clamp(2rem,4.8vw,3.15rem)` at 1.08 line height with the band italicised in the high-band colour; the scenario figure runs at 2.15rem with `font-variant-numeric: tabular-nums`.
- **Body:** Avenir Next, falling back to Segoe UI, Candara, Helvetica Neue.
- **Labels, inputs, all figures, footnotes:** the system mono, uppercase at 9.5–11px with 0.11–0.2em tracking.
- **No web fonts are loaded.** The stack degrades to Georgia and the system mono, so the page holds its character offline. This was a deliberate trade: a CDN font would have cost the "opens offline" claim.

## Structure that worked

1. **Three-fact strip directly under the header**, boxed in one bordered row: the rate in force, the arrears months, the report deadline. It answers "is this about me, today" before the reader reaches an input.
2. **The calculator's top border in the high-band accent colour**, not a drop shadow. A 3px accent border marks the interactive block more cheaply and more precisely than elevation.
3. **Preset chips for the pay-matrix start points.** Five buttons under the inputs — ₹18,000, ₹25,500, ₹35,400, ₹56,100, ₹78,800 — turn a blank field into a one-click answer for the reader who does not know their own basic pay.
4. **Paired scenario cards with a coloured left rule.** The 4px left border is the only thing that distinguishes the two columns; everything else is identical, so the eye compares figures, not styling.
5. **The 18-cell month grid.** A strip of 18 small squares, filled up to the reader's arrears month count. It makes "how many months am I owed" visible without a sentence.
6. **A live formula panel that substitutes the reader's own numbers.** The method paragraph writes itself, so it can never disagree with the result above it.
7. **The honesty note sits in a flag-yellow box directly under the calculator**, not in a footnote. It is the sentence a journalist would misquote.
8. **Dotted separators on output rows, solid on section rules.** Two kinds of line, each meaning one thing.

## What not to do

- Do not load a Google Fonts link into this layout. The whole point is that it survives offline; a CDN font makes the preview lie.
- Do not swap the two scenario colours, or merge them into one accent. The reader must be able to tell the low band from the high band at a glance and in a printout.
- Do not move the honesty note below the comparison table. It qualifies the headline number and belongs above it.
- Do not round the 18-cell month grid or give it a gradient. It reads as data only while it is a flat cell.
- Do not let the formula panel scroll horizontally without `overflow-x:auto`; the substituted equations are long and the panel is `white-space:pre`.
- Do not add a fourth colour role. There are three: low band, high band, and "this number is ours".
- Do not put an affiliate link on a pay-commission page. It reads as advice.
