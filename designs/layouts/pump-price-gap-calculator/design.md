# Forecourt price board

Frozen reference copy of the design used in the pump price gap build. Kept so the look survives after the build moves to its real site.

- **Source:** `builds/tools/pump-price-gap-calculator/index.html` (built 27 December 2026)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A price gap between two sellers of the same thing, where the reader wants one personal number and the gap moves by date. Any "two pumps, one price difference" tool: fuel, LPG, toll, courier rates. Cool concrete ground, teal for the tool, amber for the money you lose.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#e8edf0` | `#0d1217` | cool concrete ground — reads as forecourt, not paper |
| `--surface` | `#ffffff` | `#161d24` | panels, tables, receipt |
| `--ink` | `#11181e` | `#e9eff3` | body text, formula block fill, receipt header |
| `--dim` | `#56636f` | `#8ea0ad` | labels, sub-labels, sources |
| `--rule` / `--rule-strong` | `#cdd7dd` / `#9fb0ba` | `#29333c` / `#3d4b56` | hairlines; strong rule only for the top and bottom frame |
| `--teal` | `#0b5d63` | `#6fc6ca` | petrol teal — links, selected fuel, focus ring, state-run bar |
| `--teal-soft` | `#d7e8e9` | `#10333a` | selected chip, weights header |
| `--amber` | `#9a5600` | `#e2a750` | the gap and the cost — the hero figure, the dearer bar |
| `--amber-soft` | `#f6e7cd` | `#33270e` | the dated note, the highlighted table row |
| `--good` | `#1c7a4b` | `#74c79a` | a negative gap (private pump cheaper) |

Two accents with one job each: teal carries the tool, amber carries the gap and the money lost. Never swap them.

## Type

- Display: **Iowan Old Style / Palatino / Georgia** serif at `clamp(1.85rem, 4.6vw, 3rem)`, weight 600, with the ₹3–5 range in `<em>` amber.
- Body: system sans, 16px/1.6.
- Every figure, label, tag, table cell and formula line: **ui-monospace** with `font-variant-numeric: tabular-nums`. The whole page is a price board — aligned digits are the point.

## Structure that worked

1. **Masthead** with a teal dot kicker and a three-part dated stamp line (gap opened / gap closed / state prices unchanged) — the timeline is the proof the numbers are current.
2. **Four-cell stat strip** welded with 1px rules, the two gap figures in amber, the demand fall and the outlet count in ink. Every cell carries its date in the sub-label.
3. **Two-column tool** — inputs left (fuel toggle, three fields, four preset chips, a dated note), sticky receipt right. The fuel toggle is a two-button segmented control with `aria-pressed`, not a select.
4. **Hero receipt** — the annual gap at `clamp(2rem, 5vw, 2.7rem)` mono, a one-sentence verdict, two scaled bars (state-run vs private annual bill) where the dearer one is amber, and four key-value rows.
5. **Two date rows** in a table (3 Oct hike, 23 Dec cut), the current row highlighted in `amber-soft`, gap columns signed (`+₹5.00`, `−₹0.05`).
6. **Ten-city price table** with mono right-aligned numbers — the evidence the reader can check their own city against.
7. **Formula block** on an ink fill with teal terms and an amber result — five monospace lines, then the prose paragraph explaining the weight of each input and a weights table (all 1.0).
8. **Self-check panel** — 8 cases run on load, PASS in `--good`, FAIL in red, an n/8 summary. The arithmetic proves itself.
9. **FAQ as `<details>`** with the first one open.
10. **Dated sources list** as a plain `<ul>`, publication and date on every line.

## Do not

- Do not drop the two accents into one colour. Teal is the tool; amber is the gap. A page that paints the state-run bar amber loses the whole reading.
- Do not use amber for a negative gap — a cheaper private pump is `--good`, not amber.
- Do not round the per-litre gap to whole rupees; 25 paise and 5 paise are the story after the cut.
- Do not stack the hero above the inputs on mobile in a different order than desktop; inputs first, always.
- Do not let the preset chips become a dropdown — the four scenarios are the comparison.
- Do not drop the dated note under the inputs. The gap numbers are snapshots and the reader must see the date beside them.
- Do not add a third accent for "savings".
