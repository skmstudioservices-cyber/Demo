# The almanac page

Frozen reference copy of the design used in the Delhi 2026 air report card. Kept so the look survives after the build moves to airqualitynearme.

- **Source build:** `builds/tools/delhi-2026-air-year-report-card/index.html` (built 2026-12-31)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page that reports **a year that has closed**, from official figures that disagree with each other in wording but not in direction. The reader arrives asking "so what was the number" and stays for "which body said what". Use it when the page has a headline figure, a comparable multi-year table, a second official count that is *not* the same measure, and a calculator that turns the figure into the reader's own target.

It is the light sibling of the blueprint countdown (`digipin-go-live-countdown`): a blueprint is for a date still coming, an almanac page is for a year already filed. Do not use it for a live reading — this is a printed report card, not a dashboard.

## Palette

| Token | Light (default) | Dark | Use |
|---|---|---|---|
| `--bg` | `#f1f0e8` | `#12150f` | page ground, putty paper; one 28px hairline rule at 5.5% ink gives it the feel of a ruled almanac sheet |
| `--surface` | `#fbfbf5` | `#1a1e16` | cards, table body, calculator output column |
| `--surface-2` | `#eef0e4` | `#22271c` | table heads, calculator input column, the self-test strip |
| `--ink` | `#1b211b` | `#e8e7d8` | body text |
| `--dim` | `#5c6559` | `#9aa08c` | labels, notes, sources |
| `--rule` / `--rule-2` | `#d5d4c5` / `#b7b8a4` | `#2e3326` / `#454c39` | hairlines, then the heavier rule for borders and inputs |
| `--leaf` | `#3f6b3a` | `#9cc47f` | the one structural accent: the year-2026 row, the good number in the cells, links, section numerals, the verdict bar |
| `--leaf-soft` | `#e3ecd9` | `#243019` | the current-year row and row hover |
| `--clay` | `#a4472a` | `#e08a63` | the worse figure and the caveat box only (the 139 days not clean, the caveat rule) |

Two rules make it work. **The leaf is the year being reported and the clay is the caution** — never swap them, and never use either as decoration. **The 28px rule texture is the only texture** — no gradients, no shadows, no glow; it is a printed page.

## Type

- **Display:** Georgia → Iowan Old Style → Palatino Linotype → serif. H1 at `clamp(2.3rem,7vw,4.1rem)`, line-height 0.98, letter-spacing −0.02em, with the strap line in the body face at 1rem, dim.
- **Body:** Segoe UI → Candara → Gill Sans → Optima → system-ui.
- **Labels, numbers, table heads:** a ui-monospace stack, uppercase, letter-spaced 0.1–0.2em at 9.5–10.5px. Every figure is tabular.
- **Zero web fonts, zero external requests.** The page opens offline and prints on A4.

## Structure that worked

1. **A one-line top band** — site on the left, date on the right, over a heavier rule. It stamps the page before the H1.
2. **The headline number in the H1** ("226 clean days") with the strap line carrying the average and the comparison years. One number in the H1, one in the strap — the page's answer in two lines.
3. **Four cells in a 1px-gap grid** — 226 · 187 · 61.9% · 139 — each with the arithmetic that produced it in the label, and the source in a caption underneath.
4. **A five-bar ribbon** for the five-year average AQI, scaled to the worst year (201), above the full table. The shape is readable before the table is.
5. **The two-count block**: a two-column pair with the same layout for both official counts — who said it, the date, the big number, the quote — then a caveat box headed "Read the difference before quoting either number".
6. **A 300px / 1fr calculator** with six inputs and eight outputs, each output printing the sum that produced it in a `<small>` line.
7. **A dated enforcement ledger** as a plain three-column table — the second half of the same statement.
8. **A numbered source list with dates**, then a 16-assertion self-test strip printed on the page.
9. **A footer that says what the page is not** — not a CPCB/CAQM/Delhi government page, no health advice — before the next link.

## What not to do

- Do not merge the 226 and the 220 into one "clean days" number. They are different periods and different definitions; the page exists to say so.
- Do not use the clay colour for anything but the caution. A second use turns the warning into a theme.
- Do not hard-code a "safe air" or health line anywhere. This is a record, not advice.
- Do not add a live AQI reading to this page. It is a report card for a closed year; the live reading belongs on the station board and is a link away.
- Do not drop the self-test strip; it is the only place a reader can check the arithmetic without devtools.
- Do not use this look for a page with a live number or a countdown — use the blueprint or a tracker for that.
- Do not print a figure without the body that issued it and its date in the same sentence.
