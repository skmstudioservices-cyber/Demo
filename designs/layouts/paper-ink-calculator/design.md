# Paper & ink calculator

Frozen reference copy of a design used in a shipped build. Kept so the look survives after the build moves to its real site.

- **Source:** `builds/tools/uppsc-pcs-2025-reset-index/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A single-purpose tool where the answer matters more than the brand: calculators, checkers, converters. It reads like a printed worksheet, which makes a numeric answer feel considered rather than generated.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#faf7f2` | `#161513` | page background, warm rather than white |
| `--paper-2` | `#f3ede4` | `#1e1c19` | panels, inputs, method blocks |
| `--ink` | `#1c1a17` | `#f2ece2` | body text |
| `--accent` | `#b4441f` | `#e0703f` | terracotta — one accent only |
| `--good` / `--warn` / `--bad` | `#3f6b46` / `#a86a12` / `#8c2418` | lighter equivalents | result bands |

## Type

- Display and numbers: **Instrument Serif** (fallback Georgia) — the score is set at 4.1rem with tabular numerals.
- Body: **IBM Plex Sans**.
- Labels and data: **JetBrains Mono**, uppercase, letter-spaced 0.12–0.16em.

## Structure that worked

1. Kicker line, then a serif H1 under 25 characters per line.
2. A four-item answer box with `01–04` mono markers — the reader's question answered before anything is asked of them.
3. Two-column tool: inputs left, result right. On mobile the inputs stack above the result.
4. A breakdown of the score as labelled bars, so the number is auditable.
5. Method block with the formula in `<pre>`, then a disclaimer with a warning-coloured left rule.

## Do not

- Add a second accent colour; the terracotta is the whole identity.
- Put the result above the inputs on mobile — people need to see what they entered.
- Use gradient text or glowing cards on a page whose job is credibility.
