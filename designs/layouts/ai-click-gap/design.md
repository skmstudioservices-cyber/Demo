# Instrument panel — one number, its inputs on the left, its proof underneath

Frozen reference copy of the design used in **The AI Click Gap** build. Kept so the look survives after the build moves to skmtools.

- **Source build:** `builds/tools/ai-click-gap/index.html`
- **Preview:** `preview.html` (the whole page, working, no network needed)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is **one computed number that the reader is slightly suspicious of**. The layout answers the suspicion in order: four inputs on the left, the answer on the right at display size, then the method and the evidence underneath in a plain reading column. Use it for any calculator where the number is a claim about the reader's own business — lost clicks, lost rupees, a shortfall, a break-even — and where the reader will want to check the arithmetic before believing it.

Not for a live ticker (that is the tracker look), and not for a page whose value is a table of many rows.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#eef2f4` | `#0c1418` | page ground, with a 24px graph-paper grid in `--grid` |
| `--surface` / `--surface-2` | `#fbfcfc` / `#f2f6f7` | `#121d22` / `#16242a` | the two panes; inputs sit on `--surface-2` |
| `--recess` | `#e6ecee` | `#0f1a1f` | formula block, table header, the bar trough |
| `--ink` / `--ink-2` | `#0e1e26` / `#3b4f59` | `#e6eef1` / `#b6c7cd` | headline and body |
| `--dim` | `#6d8189` | `#7f959d` | labels, captions, table meta |
| `--rule` / `--rule-strong` | `rgba(11,45,60,.14)` / `.28` | `rgba(180,215,225,.14)` / `.28` | hairlines, then input borders |
| `--accent` | `#0b5d7a` | `#5fb6d4` | petrol blue — kicker dot, section labels, the formula's emphasis, focus rings |
| `--accent-soft` | `#dceaf0` | `#12303b` | preset buttons, inline `code`, hover |
| `--good` / `--good-soft` | `#2f6b4f` / `#dfeae3` | `#78c39c` / `#122a20` | the "kept" slice of the bar, the CTR-without-AI figure |
| `--bad` / `--bad-soft` | `#9c2f26` / `#f6e0dd` | `#e58b80` / `#2e1512` | the "lost" slice, the hero number when it is a loss |
| `--warn` / `--warn-soft` | `#a86400` / `#f7ecd8` | `#e0a94f` / `#33280f` | reserved for a caveat chip; unused on this page |

Two rules that make it work. **The accent never carries a verdict** — petrol blue is structure (labels, formula, focus), and the only coloured judgement is green against red in the split bar. And **the grid is the instrument**: the faint graph paper is what makes the page read as a measuring device rather than an article, so it must stay at 7% opacity; stronger and the text fights it.

## Type pairing

- **IBM Plex Sans** (400/500/600) for prose, labels and the H1. Slightly narrow, engineering-document feel, and it has an Indian-locale `toLocaleString` habit that suits rupee figures.
- **IBM Plex Mono** (400/500/600) for every number that the page computes, every formula line, section labels and table numerics.
- The pairing rule: **if the page calculated it, it is mono; if a human wrote it, it is sans.** The hero number, the delta cells, the formula block and the table's `num` column are all mono. Nothing else is.

## Structure that worked

1. **Kicker** — site · what the page is · build date, in mono caps with a single accent dot.
2. **H1 as a question** ("What did AI answers actually cost you?") and a standfirst that names the data source before the promise.
3. **Two panes** on a 12-column grid: inputs left (labelled, each with a `small` that says exactly which Search Console screen to copy from), output right.
4. **Hero number at display size** with the percentage of the whole in parentheses — the reader gets the absolute loss and its scale in one glance.
5. **A 2×2 cell grid** for got / would-have-had / CTR now / CTR without, then a two-cell money strip at larger weight.
6. **A split bar** with a legend naming both slices, so the ratio is seen, not read.
7. **Method section** in a narrower reading column: the formula as a monospace block with a `#` comment line, then the evidence table with a `caption` that makes the claim ("measured, not modelled"), then a worked example that repeats the loaded numbers, then a caveats list.
8. **Footer** with the build date, the source cutoff date and a one-line privacy statement.

## What not to do

- **Do not put the method above the calculator.** The reader came for their number; the proof is what stops them leaving, not what they arrive for.
- **Do not round inside the formula and re-use the rounded value.** This page rounds for display only (`2,923.62` shown as `2,924`), and the money figure is computed from the unrounded loss. Rounding first moved the annual figure by ₹84 in testing.
- **Do not add a second accent colour** for the "lost" number. Red is already the loss; a third hue turns an instrument into a dashboard.
- **Do not use the presets as a substitute for real inputs** — they exist so a first-time visitor sees a filled page, and each one is labelled with what it is.
- **Do not let the table wrap to two lines per row.** Four evidence rows are the ceiling; a fifth belongs in a separate sources page.

## Reuse

Swap the four inputs and the constant, keep every class name: this is the right shell for any "what did X cost me" calculator where the constant comes from a published study. Candidates already in the portfolio: cloud-bill overspend, EMI repricing delta, EV range loss in winter.
