# Paper ledger with a benchmark ladder

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/ai-baseline-benchmark/index.html` (22 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page where the reader supplies four or five numbers and the page places them in a published distribution. The design is a printed ledger: warm cream ground, a serif headline, monospace for every label and every figure, and one accent that marks the reader's own row.

It suits a comparison table that has a "you are here" row — benchmark boards, percentile checkers, rate ladders, anything where the answer is a rank rather than a single number. It does not suit a page whose answer is one big figure with nothing to compare it to; for that, the drafting-sheet design in `designs/layouts/ai-click-haircut/` is better.

The distinguishing move is that the table is sorted by the computed ratio and the reader's row is inserted into the sort. That is what makes the design worth keeping: the ranking is visible, not explained.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f6f3ec` | `#131211` | page ground; warm cream, never white |
| `--surface` | `#fffdf8` | `#1b1917` | panels, table body, KPI tiles |
| `--surface-2` | `#f1ece1` | `#232019` | table heads, secondary buttons, bar troughs |
| `--ink` | `#191713` | `#f2ece1` | headings and every computed value |
| `--dim` | `#6d6459` | `#a49a8b` | labels, hints, notes under each value |
| `--rule` / `--rule-strong` | `#ddd4c4` / `#c9bda8` | `#332e27` / `#4a4238` | hairlines; `--rule-strong` for input borders |
| `--accent` | `#a8401c` | `#e07a4e` | terracotta: kicker, lead KPI tile, the reader's own row, the primary button |
| `--accent-soft` | `#f2e2d8` | `#33221a` | the lead tile's ground, the reader's row tint |
| `--slate` | `#2c4356` | `#9dbbd4` | the four published benchmarks — bars, tags, the money block's rule |
| `--slate-soft` | `#e2e8ec` | `#1e2a33` | benchmark tags |
| `--good` / `--warn` | `#2f6b45` / `#8a5a12` | `#7dbf95` / `#d8a557` | reserved: pass/fail and stale-data flags |

Two accents, two meanings. Terracotta is *you*; slate is *the published studies*. The reader's row and the benchmark rows can therefore never be confused, which is the whole job of this page. `--good` and `--warn` are defined but unused here — they are there for the promoted version's data-freshness flag.

The background is two very faint radial washes on the body, one terracotta at the top left and one slate at the top right, at 6–7% opacity, over flat cream. They are almost invisible and they stop the page reading as a white void. Do not raise the opacity.

## Type pairing

- **Display:** Iowan Old Style → Palatino Linotype → Palatino → Georgia (old-style serif with real weight at 600). H1 at `clamp(1.85rem, 4.4vw, 2.85rem)`, tracking −0.018em, measure capped at 22ch. The KPI values use the same serif, which is what makes a column of percentages read as a printed table rather than a dashboard.
- **Body:** platform sans (Segoe UI on Windows, SF on Apple, Helvetica Neue elsewhere). 16px / 1.62. Plain, so the serif and the mono do the talking.
- **Labels and data:** platform monospace, uppercase at 9.5–10.5px with 0.1–0.2em tracking for every label, and tabular figures for every number. A reader checking the arithmetic should be able to align a column of percentages by eye.

No web fonts. The page has to open from a folder with no connection, so every family is a system stack with a named fallback rather than a `<link>`.

## Structure that worked

1. **A baseline strip before the inputs.** Three cells — days of history available, days in the reader's window, benchmarks compared — separated by 1px rules rather than gaps, so it reads as one printed band. It answers "why 18 May" before the reader is asked for anything.
2. **One panel, seven fields, three columns.** Four numbers, two dates, one optional value. Collapses to two columns at 760px and one at 460px. No scrolling form.
3. **Six KPI tiles, the computed ratio first and tinted.** The lead tile carries the answer; the other five carry supporting ratios. Every tile has a one-line mono note under the value that reprints the two numbers it came from — that note is what turns a dashboard into a page a journalist can cite.
4. **A verdict block above the table.** Rank, nearest named benchmark, one sentence, and the median comparison. The sentence is generated, so it is never stale relative to the table beneath it.
5. **The table sorted by ratio with the reader's row inserted.** Five rows, a drawn bar per row, the reader's row in terracotta. Sorting is the argument: the reader sees their position without reading a caption.
6. **The formula as a `white-space: pre` mono block.** Not a styled code component — a plain printed block. It reads as an appendix, which is what it is.
7. **Method, then sources, then FAQ.** Objections handled in that order: what it measures, what it cannot, why four benchmarks, then the six dated links, then five `<details>`.
8. **`<details>` closed by default here.** The page already carries a lot of prose; opening the first item would push the sources off-screen.

## What not to do

- **Do not drop the sort on the benchmark table.** Alphabetical or chronological order turns the reader's row into a coincidence. The rank is the product.
- **Do not colour the benchmark bars in the accent.** Terracotta belongs to the reader alone. Slate for the four studies, always.
- **Do not put the serif on body copy.** It is a display face at 600 weight; at 16px in paragraphs it sets too light against the cream.
- **Do not remove the per-tile mono note.** Without it the tiles are a dashboard; with it they are auditable arithmetic.
- **Do not add a second chart.** The five bars are the chart. A donut or a sparkline beside them invites comparison by area instead of by the printed number.
- **Do not raise the background washes above 8% opacity**, and do not let them sit behind the table. Cream plus a hint of colour is the aesthetic; a visible gradient makes the table look like a card floating on a poster.
- **Do not widen past 1000px.** The table needs the full width, and the measure for the prose sections is already at its limit.
