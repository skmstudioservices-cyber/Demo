# The departure board

Frozen reference copy of the design used in the RRB ALP CBT-1 cut-off gap board. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/rrb-alp-cbt1-cutoff-gap/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose subject is **a board that has just published numbers** — a result, a cut-off, a timetable, a seat count, a list of dates — and whose reader wants one figure and the deadline that goes with it. The metaphor is a railway departure board: four split-flap cells across the top give the dates before any prose, then a calculator, then the tables.

It is a cousin of the dated-notice tracker (`builds/tools/rrb-je-cbt1-result-clock/`) — same subject, different instrument: that one counts days from a notice, this one computes a gap and a ratio from a published table. Deep near-black ground with one amber, a mono face on every figure, and a single 1px seam across each flap cell that reads as the split in a split-flap tile.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--board` | `#efe9dc` | `#0f1216` | page ground; a 4px repeating-linear-gradient draws a faint scan line over it (10% black in dark, 3.5% in light) |
| `--panel` | `#fffdf7` | `#161b21` | calculator input panel, table first-column background, the self-test strip |
| `--flap` | `#f7f1e3` | `#1e242c` | the four board cells, the output panel, even table rows, `<details>` rows |
| `--flap-2` | `#efe7d6` | `#232a33` | the input fields themselves (selects and the number box) |
| `--ink` | `#1b1a17` | `#e9e2d0` | body text |
| `--dim` | `#6a6255` | `#8d949e` | labels, hints, workline, sources |
| `--rule` | `#d8cfbc` | `#2b323b` | every hairline, the 2px cell gaps, the 2px header and footer rules |
| `--amber` | `#8a5a00` | `#f2b31a` | the accent: the eyebrow, the flap values, the hero gap figure, the live input underline, the `+` on a `<details>`, source links, the marked Muzaffarpur row |
| `--amber-soft` | `#f6e9c8` | `#2a2110` | the warning flag background, the marked row tint |
| `--ok` / `--bad` | `#1c6b34` / `#a52a1b` | `#7ad18a` / `#ff7a68` | gap above zero / below zero, and the self-test pass and fail |

Two rules that make it work: **the accent is the answer and the date, nothing else** — amber marks the four flap values, the hero gap figure, the live input underline and the one anomalous table row, and never a heading decoration; and **the seam is the flap** — every cell in the board grid is separated by a 2px gap showing `--rule` as the grid background, with a 1px line at 50% height inside each cell. That is what makes four boxes read as one machine.

## Type

- **Display, H1 and H2 only:** Bricolage Grotesque → Trebuchet MS → Segoe UI, 800 weight on the H1, `letter-spacing: -.025em`, clamped 28–46px.
- **Body and prose:** IBM Plex Sans → Segoe UI → Candara.
- **Every figure, every label, every caption:** JetBrains Mono, uppercase and letter-spaced .14–.2em at 9.5–11px for labels; `font-variant-numeric: tabular-nums` on every number so the columns do not jitter as you type.
- **No web fonts are loaded.** The stack degrades to Trebuchet and the system mono, which is what keeps `external_requests: []` true and the page identical offline.

## Structure that worked

1. **Four split-flap cells before any prose.** Result declared · scorecard window · CBT-2 · vacancies. The reader gets all four dates in the first screen, before a sentence.
2. **A warning flag above the board, not below it.** "Six of the 21 boards had uploaded a cut-off sheet" — the page says what it does not know before it says what it does.
3. **A 1 : 1.12 input/output split with the answer wider than the question**, the output on `--flap` so the eye knows which side is output before reading either.
4. **The hero figure is the signed gap, colour-coded** — amber when unknown, green above zero, red below — set at clamp(38px, 8vw, 60px) in the mono face.
5. **A printed workline under the answer** (`gap = 70.00 − 73.1758 = −3.1758 · ratio = 10,650 ÷ 718 = 14.83× · cap used = 10,650 ÷ 10,770 = 98.9%`). Never show a result without the substituted line above it.
6. **A four-cell key-value grid under the workline** — cut-off, qualifying floor, ratio, days left — so the secondary numbers do not compete with the hero.
7. **The rule table next, with the one anomalous row tinted** (`tr.mark` on Muzaffarpur). The page points at its own doubt instead of hiding it.
8. **A sticky first column** on the zone table, so the board name stays visible while the six category columns scroll sideways on a phone.
9. **A 10-assertion self-test strip** printed on the page, above the sources. The arithmetic is checkable without opening devtools.
10. **`details`/`summary` with a `+`/`−` in the accent** for the FAQ, so six answers sit in a third of the vertical space.

## What not to do

- Do not add a second accent colour. Amber is the date, the figure and the one flagged row.
- Do not put the zone table above the calculator. The reader who has one score should not scroll a 6 × 6 table to find the input.
- Do not animate the flaps or count the hero figure up. A result that flips like a game show reads as entertainment; this is a government result.
- Do not drop the sticky first column — a table of six boards and six communities is unreadable on a phone without it.
- Do not use this look for an opinion piece, a review or anything without a published number and a date. A departure board with no departure is decoration.
- Do not ship without the sources list. Every figure on the page is a board's published number and the reader must be able to check it in one click.
- Do not print a rank, a percentile or a prediction. This design belongs to published numbers, and one estimate breaks the contract the footer makes.
