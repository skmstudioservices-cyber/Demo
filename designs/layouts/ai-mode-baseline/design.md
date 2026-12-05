# Paper ledger with an AI share bar

Frozen reference copy of the design used in the AI Click Share build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/ai-mode-baseline/index.html`
- **Preview:** `preview.html` (the whole page, working, no network)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is **one ratio, with the two parts of the ratio visible**. The stacked share bar is the whole idea: the reader sees their AI slice against their classic slice before they read a single secondary number. Use it when a total splits into two parts and the split is the story — AI vs classic clicks, paid vs organic, first-time vs returning, new vs repeat customers.

It is not for a single absolute answer. For one number with no denominator, use `paper-ink-calculator`.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f6f2e9` | `#15140f` | page ground; faint 28px rule lines give it the feel of a ruled ledger |
| `--paper-2` | `#efe9dc` | `#1c1a15` | formula panels, input backgrounds, share-bar trough |
| `--card` | `#fffdf7` | `#211e18` | calculator shell, facts strip |
| `--ink` | `#1a1813` | `#f1eade` | body text |
| `--dim` | `#6d6557` | `#a2977f` | labels, ledes, table meta |
| `--rule` / `--rule-2` | `#ddd4c2` / `#c8bca6` | `#332e24` / `#47402f` | dotted row separators, then the heavier rule on headers and inputs |
| `--accent` | `#a8411f` | `#e07a4c` | terracotta — the AI slice, the H1 italic, the CTA, the big number |
| `--accent-soft` | `#f2e2d8` | `#33211a` | table row hover, accent wash |
| `--good` / `--good-soft` | `#3d6b4a` / `#e4ece1` | `#8fbd94` / `#1e2a20` | the shortfall row, and the "yes" column in a capability table |
| `--warn` | `#8a6410` | `#d9a94e` | reserved; unused on this page |

Two rules that make it work: **the accent means "this is the part we are measuring"** — it is on the AI slice of the bar and nowhere it would read as a warning; and **grey is never decorative**, it is always the remainder (the classic clicks, the thing being compared against).

## Type

- **Display, H1, big number:** Instrument Serif, falling back to Iowan Old Style, Charter, Georgia. The H1 runs at `clamp(2rem,4.6vw,3.1rem)` and the headline figure at 3.4rem with `font-variant-numeric: tabular-nums`, so digits do not jitter as the reader types.
- **Body:** IBM Plex Sans, falling back to Segoe UI, Candara.
- **Labels, inputs, all figures, footnotes:** IBM Plex Mono, uppercase with 0.1–0.2em tracking at 9.5–11px.
- **No web fonts are loaded.** The stack degrades to Georgia and the system mono, so the page holds its character offline, in a printout, and inside an email preview. This was a deliberate trade: a CDN font would have cost the "opens offline" claim.

## Structure that worked

1. **Three-fact strip directly under the header.** Three numbers with mono captions, boxed in one bordered row. It answers "is this usable for me" before the reader reaches the inputs.
2. **Calculator with a top border in the accent colour**, not a drop shadow. A 3px accent border marks the interactive block more cheaply and more precisely than elevation.
3. **Big number left, caption right, baseline-aligned.** The `flex-end` alignment keeps a 3.4rem serif figure and a 10px mono caption on the same optical line.
4. **Stacked share bar under the headline number**, 14px tall, two flat fills, no radius. Flat fills read as data; rounded and gradient fills read as a dashboard widget.
5. **A live formula panel that substitutes the reader's own numbers.** This is the part worth stealing for any calculator: the method paragraph writes itself, so it is never out of date and never disagrees with the result.
6. **Dotted separators on output rows, solid on section rules.** The page has two kinds of line and each means one thing.
7. **Sample data labelled in the lede, not the footnote.** "These rows are sample data, they are not measurements" sits above the table where it is read.

## What not to do

- Do not load a Google Fonts link into this layout. The whole point is that it survives offline; a CDN font makes the preview lie.
- Do not put the accent on the classic slice of the bar. The accent marks what is being measured, and swapping them inverts the meaning silently.
- Do not add a fourth colour. There are three roles — measured, remainder, good — and a fourth makes the reader hunt for a distinction that is not there.
- Do not round the share bar or give it a gradient. It stops reading as data.
- Do not move the sample-data warning below the table. It is the first thing a journalist would misquote.
- Do not let the formula panel scroll horizontally without `overflow-x:auto`; the substituted equations are long and the panel is `white-space:pre`.
