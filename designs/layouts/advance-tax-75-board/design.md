# Deadline ledger

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/advance-tax-75-board/index.html` (8 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A statutory deadline with arithmetic behind it: a tax instalment, a filing date, a rate change. The page has to answer two questions in order — *is this still current* and *what is my number* — and it has to survive being printed, screenshotted into a WhatsApp group and checked by a chartered accountant. Use it for anything where the reader must be able to audit the working by eye.

Do not use it for editorial or evergreen content. The gold rule, the countdown chip and the dotted arithmetic lines all imply a date that is running out.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#fbf9f4` | `#12181d` | page; warm paper, never white |
| `--surface` | `#ffffff` | `#182026` | cards, table body |
| `--surface-2` | `#f4f1e9` | `#1e272e` | table headers, the input card's gradient foot |
| `--text` | `#16202a` | `#ece7dc` | body |
| `--dim` | `#5c6a76` | `#9aa7b1` | deks, hints, source list |
| `--border` | `rgba(20,30,40,.14)` | `rgba(255,255,255,.12)` | hairlines, and the 34px page rule |
| `--navy` | `#1e3a5f` | `#a8c4e0` | the answer, the italic in the headline, links |
| `--gold` | `#a97b22` | `#e0b969` | the deadline accent: eyebrow, section numbers, focus ring, the hero card's left edge |
| `--gold-soft` | `#f0e4c8` | `#2c2617` | the "today" row in the ladder, the threshold flag |
| `--red` | `#9c2f2f` | `#e08383` | the shortfall flag and the countdown figure |
| `--green` | `#2f6b4f` | `#7fc0a0` | "already past 75%", the September harbour |

Two accents only: gold for the deadline, navy for the answer. Red and green are reserved for state (short / safe) and never decorate. A third accent makes the ladder unreadable.

## Type

- **Display: Instrument Serif**, fallback Iowan Old Style → Palatino → Georgia. `clamp(34px, 5.4vw, 58px)`, weight 400, line-height 1.04, italic reserved for the two words carrying the correction (*75%, not 30%*). No web font is loaded — the fallback stack is the design, not a degraded version of it, which is what lets the page open from `file://` with no network.
- **Body: Public Sans**, fallback Segoe UI → system-ui. 16px/1.55.
- **Figures, labels, table numbers, the clock: system mono** (`ui-monospace` first), with `font-variant-numeric: tabular-nums`. Every rupee figure is mono; that is what lets two columns of instalments line up and lets the reader check 0.75 × 5,00,000 by eye.

## Structure that worked

1. **Masthead strip** — eyebrow on the left naming the Act and the tier, live countdown chip on the right. The chip is computed from the reader's own clock, so the page is never stale in the one place staleness would be fatal.
2. **Asymmetric two-column body** — inputs 51%, output 49%, output sticky on desktop and stacking on mobile. The output column is a single card so a screenshot captures the whole answer.
3. **Arithmetic as a dotted ledger** — five mono lines, label left, figure right, no boxes. This is the element to reuse: it makes a computation look auditable rather than magic.
4. **One flag per state**, never two at once: red for the shortfall, green for safe, gold for below-threshold. The flag carries the quotable sentence with the reader's own numbers already substituted.
5. **A real `<table>` for the ladder** with the current row tinted gold (`tr.now`), and a "still to pay from here" column that assumes the December cheque is made — the one row a reader most often gets wrong.
6. **`<details>` FAQ** — no JS, prints open if the reader expands it, keeps the page short above the fold.

## What not to do

- **Don't load a webfont for this.** The first version of this build pulled Instrument Serif and JetBrains Mono from Google Fonts; it looked right on a desk and fell back to Times in a tunnel. The fallback stack here is deliberate.
- **Don't put the answer in a chart.** The number is one figure with three lines of working behind it; a chart adds nothing and hides the arithmetic.
- **Don't animate the countdown.** A pulsing deadline reads as an ad.
- **Don't colour the numbers by value.** Red on a large instalment implies it is wrong. Colour encodes state, not size.
- **Don't use the gold rule as decoration elsewhere** — it only means "date is running out". Reusing it on an evergreen page makes the deadline pages look ordinary.
- **Don't drop the "not advice" line.** The page does arithmetic on a figure the reader supplies; say so once, plainly, at the foot.
