# Night scoreboard (near-black ground, paper card, oversized mono numerals)

Frozen reference copy of the design used in a build. Kept so a later page can start from a look that already worked instead of inventing one under deadline.

- **Source build:** `builds/tools/pcs-prelims-score-board/index.html`
- **Preview:** `preview.html`
- **Tokens:** `theme.css`

## When to use it

A page whose job is to take four numbers from the reader and hand back a verdict. Built for an exam score calculator; the pattern fits any post-result page — a rent revision, a claim settlement, a marks-to-percentile conversion — where the reader arrives with data in hand and wants to know where they stand.

The look does two jobs at once: the dark ground says "this is a board, not an article", and the single paper-coloured card makes the calculator impossible to miss on a phone.

## Palette

| Token | Value | Used for |
|---|---|---|
| `--ground` | `#12151c` | page background |
| `--ground-2` | `#1a1f2a` | stat tiles, FAQ rows, cards on dark |
| `--paper` | `#fbfaf6` | the calculator card |
| `--paper-2` | `#f2eee4` | table heads, card header strip |
| `--ink` | `#1b2030` | text on paper |
| `--green` / `--green-bg` | `#1f7a4d` / `#e7f4ec` | passing verdict |
| `--amber` / `--amber-bg` | `#9a5b00` / `#fdf1d8` | near-miss verdict |
| `--rust` / `--rust-bg` | `#b4441f` / `#f8e6df` | failing verdict |
| `--line` | `#2c3444` | hairlines on dark |
| `--dim` | `#98a0b4` | secondary text on dark |
| `#8fd3a8` | mint | kicker, links, formula highlights |

Three verdict colours, never more. Green is the only bright thing on the page, so a pass reads instantly.

## Type pairing

Georgia (serif) for the H1, section headings and the CTA heading; the system sans for body copy; `ui-monospace` stack for every number, label, table header, formula and stamp. The rule: **anything a reader might compare or copy is mono; anything they read is sans or serif.** Big outputs run at 40px mono with a small `/200` suffix in dim.

## Structure that worked

1. Kicker naming the event and the date, then a serif H1 that carries the payoff ("and the 451 people standing where you are"), then a one-sentence sub that lists exactly what the page returns.
2. A four-tile stat strip immediately after the header rule, each tile carrying its own source line under the number. The reader gets the new fact before the tool.
3. One paper card holds the whole calculator: two input panels side by side (stacking at 680px), a 2px ink rule, then three oversized outputs, then a verdict strip, then a six-cell breakdown grid.
4. A black formula block with a mint left border for the three rules — `white-space: pre-wrap` so the arithmetic wraps on a phone instead of scrolling sideways.
5. Tables in white paper boxes with mono numerals and a `caption` that states what the table is.
6. FAQ as `<details>`, first one open.
7. A single CTA band at the end, one button, one link.

## What not to do

- Do not put the calculator below the fold on mobile. The stat strip earns the scroll; the tool must sit within two screens of the top.
- Do not use a third font. The serif/sans/mono split is the whole type system.
- Do not print a verdict without the number that produced it. "Short of target" is worthless; "73.0% against the 78.6% needed" is the product.
- Do not colour a number that has no state. Only the verdict strip carries green, amber or rust.
- Do not let a source line go missing under a stat tile. The tiles are the citation surface.

## Reuse

The paper card + verdict strip + formula block is the reusable unit. Drop the stat strip for pages with no external data, and the formula block for pages that compute without a rule worth publishing.
