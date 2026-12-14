# Blueprint instrument panel

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/real-rate-board/index.html` (15 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose argument is a single ratio, where the reader must be able to check the number by hand. The design's job is to look measured rather than persuasive: a technical drawing of an arithmetic, not a dashboard of someone's opinion.

It suits rate-versus-inflation, cost-versus-benefit, "is this number above that number" pages, and anything where the reader types one input and the page owes them the working. It also suits a matrix: rows of rates, columns of conditions, every cell computed.

Do not use it where the story is emotional or where the reader needs a recommendation. The measurement grid and the monospace receipt read as a lab report; on a page that is supposed to reassure, they read cold.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#eef1f4` | `#0d151c` | page ground, cool blue-grey, never cream |
| `--paper-2` | `#e2e8ee` | `#111c25` | gradient wash, secondary ground |
| `--card` | `#fbfcfd` | `#14202a` | panels, table body |
| `--card-2` | `#f2f5f8` | `#182631` | inputs, receipt, row headers |
| `--ink` | `#0f2233` | `#e6edf2` | text, table header fill, structural rules |
| `--ink-2` | `#31465a` | `#c2ced8` | body copy, labels |
| `--dim` | `#6b7d8c` | `#8496a4` | metadata, sources, captions |
| `--rule` | `#cfd8e0` | `#25343f` | borders |
| `--neg` | `#a8231b` | `#f08a80` | negative real return, the masthead accent |
| `--neg-soft` | `#f8e3e1` | `#3a201d` | negative cell fill |
| `--pos` | `#0f5a48` | `#6fc3a8` | positive real return |
| `--pos-soft` | `#dcece7` | `#16302a` | positive cell fill |
| `--amber` | `#8a5a06` | `#e2b25e` | break-even line, the reader's current row |
| `--amber-soft` | `#f6e8cd` | `#332814` | current-row outline, break-even strip |
| `--grid` | `rgba(15,34,51,.055)` | `rgba(230,237,242,.05)` | the 32px measurement grid on the body |

Three accents only, each with one job: red is a loss, green is a gain, amber is "this is where you are" or "this is the line". Nothing else gets a colour.

## Type pairing

- **Display and body:** `"Optima","Gill Sans","Gill Sans MT",Candara,"Trebuchet MS",sans-serif` — a humanist sans that reads technical without being a terminal. It carries the H1, the dek and the method prose.
- **Figures, labels, tables, receipts:** `ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,"Liberation Mono",monospace`, always with `font-variant-numeric:tabular-nums` so digits sit in columns.

No webfont is loaded. The pairing is chosen so the page looks deliberate offline and in a screenshot — which is where most of its readers will meet it.

## Structure that worked

1. **A two-layer header.** Kicker (context, date, staging flag) then an H1 that states the computed verdict, not the topic: *"a 7% deposit is losing 1.20% a year at the 30% slab"*. The page answers before the form.
2. **An official-numbers strip that abuts the masthead** — five cells, no gap, sharing the header's rule. Each cell carries its source and date at 9.5px. This is the block that gets screenshotted and cited.
3. **A provenance line under the strip**, small mono, naming the base year and the provisional status. It exists to stop a factual error, and it costs two lines.
4. **Inputs on the left at 340px, outputs on the right.** The inputs column is short and ends with a "what this page does not do" box, which is read as often as the answer.
5. **The verdict panel is the only element with a coloured left edge that changes** — red when the answer is negative, green when positive. The border colour is the fastest possible signal.
6. **A ±6% scale bar with a hard zero marker.** A single number does not tell a reader whether −1.20% is bad or catastrophic; the bar does, in one glance, without a chart library.
7. **The receipt.** Seven numbered mono lines reprinting the arithmetic with the reader's own inputs. This is the trust device: a reader who checks line 2 by hand believes everything else.
8. **The matrix as the second act.** 13 rows × 4 columns, red and green fills, the reader's row outlined in amber. The table is the linkable object; a single number is not.
9. **A break-even strip in words under the table** — one amber-bordered paragraph listing the break-even for each slab. It replaced an earlier idea of italicising the nearest row, which could not show four break-evens on one shared row label.
10. **Weights as a diverging bar chart in HTML**, not an SVG: each row a label, a centre-anchored bar, a signed value.
11. **One inline SVG chart**, hand-built, 640×220 viewBox, responsive by `width:100%`. No library, no CDN, works offline.

## What not to do

- **Do not italicise a table row to mark a threshold.** A row's label is shared across every column, so a per-column break-even cannot live there. Print it as a sentence under the table.
- **Do not put the grid background on the cards.** It belongs on the body only; on panels it turns into noise behind the figures.
- **Do not use the amber for a value.** Amber means position or threshold. A fourth data colour destroys the red/green reading.
- **Do not use the `n − i` shortcut anywhere in the copy.** At these magnitudes it disagrees with the exact Fisher form by 0.07 percentage points, and a reader who checks will find it.
- **Do not pre-fill a market rate.** The whole credibility of the page rests on the reader supplying their own number.
- **Do not add a second serif or a webfont.** The mono/sans split is the entire typographic idea.
- **Do not let the table overflow the card.** It needs `overflow-x:auto` on the wrapper and a sticky `thead` in the ink colour, or the header disappears on mobile.

## Reuse notes

The `.receipt` block, the `.scale` bar and the `.wips`-style diverging rows are the three pieces worth lifting into other builds. All three are pure CSS with a computed inline width, so they port without JavaScript.
