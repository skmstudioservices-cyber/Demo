# Hazard gate — a toll / penalty / road-rule design

**Source build:** `builds/tools/mlff-penalty-calculator/index.html` (29 Nov 2026)
**Preview:** `preview.html` · **Tokens:** `theme.css`
**Use it for:** any page where a rule has a rupee number attached and the reader wants their own figure — tolls, penalties, fees, fines, surcharges.

## What it is

An asphalt-dark instrument panel with one signal colour and one alarm colour. The top of every page carries a hazard stripe — the painted bar you see on a toll gantry — and the only large type on the page is the computed total. It reads like a rate board, not a blog post.

## Palette

| Token | Dark (default) | Light | Role |
|---|---|---|---|
| `--bg` | `#14161a` | `#f3f0e8` | asphalt / daylight paper |
| `--surface` | `#1b1e24` | `#fffdf7` | cards, calculator body |
| `--surface-2` | `#20242b` | `#f8f5ec` | inputs, table headers |
| `--rule` | `#2e333c` | `#ded6c5` | hairline rules |
| `--rule-strong` | `#3d434e` | `#c9bfa9` | input borders, table head |
| `--ink` | `#f1eee7` | `#17181a` | body text |
| `--dim` | `#9aa0aa` | `#6c665a` | labels, secondary |
| `--hazard` | `#f2c200` | `#9a6f00` | the signal: labels, selected state, left border on the verdict box, the stripe |
| `--penalty` | `#e3523f` | `#b3311f` | the alarm: the big number when the penalty applies |
| `--ok` | `#5aa87f` | `#2f6b4c` | the honest path in the comparison bars |

Two accents only. Yellow means "this is the rule", red means "this is what it costs you", green means "this is the cheap door". Nothing else gets colour.

## Type

- **Display + body:** `"Helvetica Neue", "Segoe UI", Roboto, Arial, sans-serif` — the headline is uppercase, weight 800, letter-spacing `-0.035em`, line-height `0.98`. It is set as two short lines, not one long one.
- **Mono:** `ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` — every label, every number, every table cell that holds a figure, with `font-variant-numeric: tabular-nums`.
- **No webfonts at all.** That is deliberate: the build must open offline and look identical. The character comes from the case, the tracking and the numeral treatment, not from a downloaded typeface.

## Structure that worked

1. **Hazard stripe** — `repeating-linear-gradient(-45deg, hazard 0 14px, transparent 14px 28px)`, 8px tall, fixed to the top. Instantly reads as roadworks without a single icon.
2. **Three-cell status strip** under the hero — decision date, count of affected places, window close. It answers "is this current?" before the reader asks.
3. **Two-column calculator** — form left, receipt right, one shared border, no gap. The receipt is ruled like a thermal printout (`repeating-linear-gradient` every 28px) and the total sits in 3.7rem mono red.
4. **Three comparison bars** — same track, three fills at 16.7% / 33.3% / 100%, so "six times" is seen, not read.
5. **Table with inline flags** — a `conflict` flag and a `stale` flag sit inside the fee cell rather than in a footnote. The data's uncertainty travels with the number.
6. **Method card with a dashed formula block** — the arithmetic is a first-class component, not a paragraph.

## What not to do

- Don't use the hazard stripe on a page about something that is not a rule or a road — it is loud and specific.
- Don't add a third accent. Green and yellow and red already carry three meanings.
- Don't put the big number in yellow; yellow is the rule, red is the cost. Swapping them made the honest path look dangerous.
- Don't centre the headline. Left-aligned, tight, two lines is what makes it read like signage.
- Don't use this palette for a long read. It is a single-screen instrument; past ~1,500 words the dark ground wears out.
- Don't render the fee table with a flag removed to "clean it up" — the flags are the design's honesty.

## Reuse

Copy `theme.css` wholesale, then keep three components: `.strip`, `.calc` + `.receipt`, and `.bars`. They are independent of the toll subject and work for any "you owe X instead of Y" page — a late fee, a penalty rate, a surcharge.
