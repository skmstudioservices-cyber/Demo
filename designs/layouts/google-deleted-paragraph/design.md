# Design — The archive slip

**Source build:** `builds/tools/google-deleted-paragraph/index.html` (24 December 2026)
**Preview:** `designs/layouts/google-deleted-paragraph/preview.html`
**Theme:** `designs/layouts/google-deleted-paragraph/theme.css`

A page about a deleted document should look like the folder it came out of. This one is a manila archive slip: buff ground with a single faint vertical rule pattern, cream index cards, a rotated red **REMOVED** stamp, and a quote ledger whose every row carries the date it was published and the date it disappeared. The one figure that matters — the citation score — sits in a mono numeral against a didone quote, so the arithmetic reads as a record rather than a dashboard.

## Palette

| Token | Light | Dark | Meaning |
|---|---|---|---|
| `--ground` | `#e7ddc6` | `#17150f` | Manila folder the cards sit in |
| `--card` | `#fbf6e8` | `#201d15` | Index card: quote rows, tables, method block |
| `--card-2` | `#f2e9d4` | `#2a2619` | Recessed: the input panel, the working strip, the self-test well |
| `--ink` | `#211b12` | `#efe6d2` | Body text, hard rules, inverted CTA block |
| `--dim` | `#6b5f4c` | `#a99d84` | Sources, captions, labels |
| `--rule` | `#cdbf9f` | `#3a3425` | Dotted output rules, table row rules |
| `--rule-hard` | `#a8977a` | `#4d4531` | Panel borders, strip dividers |
| `--gone` | `#8c2f1e` | `#e08a72` | **Withdrawn.** The stamp, the withdrawn badge, the left rule on a dead quote, section numbers |
| `--live` | `#2c5f3f` | `#7fc09a` | **Standing.** The live badge and the top verdict band |
| `--cite` | `#2b4a6f` | `#8fb2d8` | **Method.** Kicker, dates column, the working strip's left rule, links |

Three accents, three fixed meanings. Red never appears as decoration; it marks a statement that has been withdrawn and nothing else.

## Type pairing

- **Display — didone serif:** `"Bodoni MT", "Didot", "Hoefler Text", "Playfair Display", Georgia, serif`. Used only for the H1, section headings, the quoted sentences and the verdict line. The high-contrast serif is what makes a quoted sentence look like a document rather than a caption.
- **Body — humanist sans:** `"Avenir Next", "Segoe UI", "Helvetica Neue", Arial, sans-serif` at 16.5px/1.62.
- **Labels, dates, every figure:** `ui-monospace, "SF Mono", Menlo, Consolas, monospace` with `font-variant-numeric: tabular-nums`, so the score and the date columns line up down the page.

Zero webfonts. The page opens from `file://` and matches `external_requests: []`.

## Structure that worked

1. **Masthead as a stamp and a strip.** The rotated `REMOVED 21 DEC 2026` stamp is the only decoration on the page and it carries the news peg. The four-cell strip under it (15 Dec · 6 days · 47/100 · 4 positions) states the whole story before the first scroll.
2. **Quote rows with dates in the same block.** Each verbatim quote carries a coloured left rule (red withdrawn, green standing) and a mono meta line: published, gone, days lived. A reader can lift the row and quote it correctly.
3. **The checker as one bordered two-column panel** — 330px recessed inputs on the left, results on the right, collapsing at 860px. Four output rows are dotted-rule lines, not cards, and each carries a third line explaining what the term means. The substituted arithmetic is reprinted in mono on every keystroke.
4. **The score in the hero.** `clamp(2.6rem,7vw,3.9rem)` mono numeral with `/100` at 0.36em, the verdict in didone beside it. Colour follows the band: green ≥80, blue 60–79, red below 60.
5. **A position ledger as a real `<table>`** with a mono date column and a plain-source column, so six Google statements become one glance.
6. **The method block** prints the formula in mono, then a four-cell weight grid where each cell is a weight, a name and a one-line definition — the reader can redo the sum in twenty seconds.
7. **A 2×2 limits grid** with no gaps and every heading in the red, because each cell is a cost of using the score.
8. **A self-test well** that re-runs seven assertions through the page's own `compute()` on load. It caught one wrong expectation during the build: the live statement on its own date scores 93.33, not 100, because only two outlets carry it (n/3 = 0.667).

## What not to do

- Do not put the stamp anywhere else. One rotated object on a page; two is a scrapbook.
- Do not use red for anything but a withdrawn statement. A red button or a red hover breaks the one-accent-one-meaning rule.
- Do not add a second accent for "warning". The palette has exactly three.
- Do not turn the four weighted terms into four cards. They are one ruled list, because they sum to one number.
- Do not drop the dates from the quote rows to save height. The dates are the asset.
- Do not use a gradient, a shadow or a glow. The page is paper: borders and rules only.
