# Ledger — ruled paper, stamp red, one olive

**Source build:** `builds/tools/nta-date-conflict-checker/index.html`
**Frozen:** 2026-12-02 · **Status:** staging, owner promotes

A look for pages whose whole job is to put several dated documents side by side and let the reader see the disagreement. Built for an audit, not an advertisement.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f4efe3` | `#151310` | Page. Warm newsprint, never pure white |
| `--sheet` | `#fbf8f1` | `#1d1a15` | Panels, tables, code — 3% lift off the paper |
| `--ink` | `#17140f` | `#f2ece0` | Body and headlines |
| `--dim` | `#6e6555` | `#a49a88` | Secondary prose, table labels |
| `--faint` | `#8d8474` | `#8a8071` | Datelines, captions, column headers |
| `--rule` | `#d9cfba` | `#332d24` | Every hairline. There is no other border colour |
| `--rule-strong` | `#b9ac92` | `#4a4235` | Section rules, table outer edge |
| `--stamp` | `#8e2314` | `#e2795c` | The accent. Score, links, kicker, active tab |
| `--stamp-soft` | `#f0e0d8` | `#3a231b` | Score panel fill, date chips, code background |
| `--olive` | `#4f6134` | `#a8bd7e` | **Agreement only.** Never decorative |
| `--olive-soft` | `#e6ead8` | `#26301c` | Agreed-date chips, user-added rows |
| `--amber` | `#8a6208` | `#dfae4e` | Middle band on a bar |
| `--amber-soft` | `#f5e9cd` | `#33280f` | Amber fills |

Two accents, each with a job: **stamp red = conflict**, **olive = agreement**. Nothing else is coloured. If a future page uses this theme for something that is not a comparison, the olive has to go.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Everything readable | `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` | A serif body is the whole point. It reads as a printed gazette, which is what the content is: dated documents |
| Numbers, labels, dates | `ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace` | Every date and score is tabular. Monospace makes a column of dates align without a table |

Both stacks are system fonts. **No webfont request** — the page has to open offline and load with zero external calls.

Rules that carried the look:
- Headlines are serif at weight 600, never bold, letter-spacing `-.022em`, line-height `1.04`.
- Kickers and section labels are mono at 10–11px, uppercase, `letter-spacing .11–.22em`.
- Numbers get `font-variant-numeric: tabular-nums` everywhere. A ledger that does not align is not a ledger.

## Structure that worked

1. **Faint vertical rules on the paper.** `repeating-linear-gradient` at 48px, 2.2% opacity. It reads as ruled paper and costs one line of CSS. It is what stops the cream from looking flat.
2. **A 2px ink rule under the header.** The only heavy line on the page. Everything else is a hairline. That single heavy line does the work a shadow would otherwise do.
3. **The score panel as a two-cell grid, 170px + fluid.** Number on the left in `--stamp-soft`, prose on the right. Collapses to stacked under 640px. No card shadow, no radius above 4px.
4. **Breakdown bars with the weight printed beside them.** Each row is `name | track | value`, and the value cell carries `w 40 · 5/5 days`. The reader can check the arithmetic without scrolling to a formula block.
5. **The date strip.** One row per source over a shared day axis, agreed days repeated as a final olive row. This is the part people screenshot.
6. **Sticky table headers on a cream table.** `position:sticky; top:0` with the paper background, so the header never floats transparently over rows.
7. **Tabs that carry their own score.** Each tab shows `DCI 75` under the name, so the reader knows the comparison exists before clicking anything.

## What not to do

- **Do not add a third accent.** Red and olive are load-bearing. A blue "info" state breaks the grammar.
- **Do not put the score in a rounded card with a shadow.** The flat bordered panel is the look. Radius above 4px kills it.
- **Do not use this palette for a product page.** It reads as an audit. On a sales page it reads as cheap.
- **Do not swap the serif body for a sans.** The mono labels lose their contrast and the page becomes a generic dashboard.
- **Do not colour a bar for decoration.** The four bars are red, amber, olive, grey because each input means something different. Recolour them and the meaning goes.
- **Do not use emoji for the band label.** The band is mono, uppercase, coloured — text, not icon.
- **Do not drop the dark theme.** Both were checked. `--stamp` becomes `#e2795c` because `#8e2314` dies on `#151310`.

## Reuse

Closest siblings in the library: `ledger-table` (tables of dated rows), `control-room` (dense multi-metric). This one adds the score-with-visible-weights pattern and the source-strip. Best fit for: any page comparing what several official documents say about the same thing — fees, deadlines, eligibility, cut-offs.
