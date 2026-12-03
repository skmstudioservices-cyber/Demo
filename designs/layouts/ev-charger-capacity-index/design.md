# Design — EV charger capacity index

**Look in one line:** an instrument panel on bone paper — serif numerals doing the talking, monospace labels doing the filing, one teal accent for anything that is working and one amber for anything that is not.

**Source build:** `builds/tools/ev-charger-capacity-index/index.html`
**Preview:** `/designs/layouts/ev-charger-capacity-index/preview.html`
**Captured:** 4 December 2026

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--paper` | `#f7f5ef` | `#131518` | Page ground. Warm bone, not white — reads as paper, not as a dashboard |
| `--surface` | `#fffefb` | `#1a1d21` | Cards, calculator panel, table rows |
| `--ink` | `#16181c` | `#ece9e1` | Body text and headings |
| `--dim` | `#63635c` | `#98968d` | Sources, captions, method notes |
| `--rule` | `#ddd7c9` | `#2c3037` | Every hairline: section rules, table rows, field dividers |
| `--accent` | `#0f6f5c` | `#5fd0b4` | Kickers, the result block, links, the "working" state |
| `--accent-soft` | `#e2efe9` | `#16302a` | The results panel — the only tinted surface on the page |
| `--warn` | `#b8601b` | `#e0955a` | The two figures that show the gap (545 and 26) |

The rule that makes it work: **teal means usable, amber means scarce.** Nothing else is coloured. On a page where the entire argument is "counted vs usable", a second decorative accent would blunt the point.

## Type pairing

| Role | Family | Setting |
|---|---|---|
| Display | `"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif` | H1 and H2, weight 600, letter-spacing −0.018em, line-height 1.06 |
| Numerals | same serif | The result figure at `clamp(2.4rem, 6vw, 3.5rem)`, line-height 0.98, lining numerals |
| Body | `ui-sans-serif, -apple-system, "Segoe UI", Roboto, Helvetica, Arial` | 16.5px / 1.62 |
| Labels, kickers, sources | `ui-monospace, SFMono-Regular, Menlo, Consolas` | 10.5–13px, letter-spacing 0.1–0.2em, uppercase for kickers |

A serif figure next to a monospace label is the whole visual idea: the number is editorial, the unit is technical. It reads as a measurement, not a marketing claim.

## Structure that worked

1. **Kicker → serif H1 → lede → byline with dates.** The byline carries the source and its date before the reader has scrolled, which is what makes the page citable.
2. **Stat strip as a 4-cell grid with 1px gaps** (`grid-template-columns: repeat(4,1fr); gap:1px; background:var(--rule)`). The gaps are the rules — no border bookkeeping per cell. Collapses to 2×2 under 860px.
3. **Two-column calculator** — controls left with a dashed divider between fields, results right on the tinted `--accent-soft` panel. Under 860px the columns stack and the divider moves to the bottom.
4. **The result is one huge number plus a plain-English line underneath** ("from 91.8 usable car-compatible points running 8 hours a day"). Never a bare number.
5. **`<details open>` for the arithmetic**, with the substituted expression in monospace and the result in accent colour. The reader can audit the output without leaving the page.
6. **The national table puts a thin bar under the class name** in the first cell, so the count share is visible as a length rather than a percentage to compare mentally.
7. **Sliders for the two weights, number inputs for everything else.** A range input invites play, which is exactly what an assumption should invite.

## What not to do

- **Don't use the teal for anything decorative.** It is the "this works" signal. A teal heading rule on a section that is not about working capacity confuses the reader's key.
- **Don't drop the source line out of the stat cells.** Those four cells are the most screenshotted part of the page; a number there without a date is a liability.
- **Don't animate the result figure.** It updates on every keystroke and a counting animation makes the number feel like a toy. Instant swap only.
- **Don't put the calculator inside a bordered card on a bordered page.** One border level, then shadow. Two nested borders made the earlier `fastag-local-pass-calculator` layout look like a form.
- **Don't let the serif fall back to a default.** Georgia at 3.5rem with default letter-spacing looks generic; the −0.025em tracking is doing real work at that size.
- **Don't skip the `aria-live="polite"` on the results panel** — it is the only part of the page that changes without a click.

## Reuse

Drop-in for any "count vs capacity" page: a fuel-price ladder, a hospital-bed index, a school-seat ladder. Keep the stat strip, the two-column calculator and the `<details>` arithmetic block; swap the palette's accent and the serif for the site's own. Roughly 40 minutes to re-skin.
