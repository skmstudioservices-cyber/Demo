# Challan slip

Frozen reference copy of the design used in the GST threshold checker. Kept so the look survives after the build moves to skmtools.

- **Source build:** `builds/tools/gst-notice-floor-checker/index.html`
- **Preview:** `preview.html` (the whole page, working checker included)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page that **reads a statute and hands back a verdict**. The reader arrives with one number and one fear, and the page has to look like a revenue form that was already printed for them — a ruled sheet, a serial number, a stamp, figures in tabular mono.

It suits a page whose authority comes from the document it quotes: a Bill, a rule, a threshold, a circular. The page has to feel official without pretending to be the government, so it keeps a serif body, a mono figure column and a plain "not advice" footer.

Do not use it for a single live market number (gold-drawdown-clock owns that) or for a rescue calculation with two inputs (gold-loan-ltv-rescue). This is a one-input, four-threshold checker.

## Palette

| Token | Light (default) | Dark | Use |
|---|---|---|---|
| `--bg` | `#eef1e9` | `#101511` | cool sage paper, with a 28px ruled baseline at 3.5% ink — the form |
| `--surface` | `#fbfdf7` | `#18201a` | every section card, clock tile, output cell |
| `--surface-2` | `#e6ebdf` | `#1f2a22` | preset chips, printed arithmetic block, table hover |
| `--rule` | `#cdd6c6` | `#2e3b31` | hairlines, the 1px output grid, input underline is ink not rule |
| `--ink` | `#14201a` | `#e9f0e6` | body, figures, H1 |
| `--dim` | `#5c6a60` | `#9aa89b` | labels, hints, captions |
| `--accent` | `#14584a` | `#7fc9ae` | bottle green: kicker, italic H1 phrase, the output ruler marker, the left rule on the formula block |
| `--accent-soft` | `#dcebe4` | `#1b3129` | the big exposure-score cell, the "below the notice floor" band of the ruler |
| `--ok` / `--ok-soft` | `#2c6b2f` / `#e3f0e1` | `#8fc98a` / `#1c2a1c` | verdict band: nothing can happen to you |
| `--warn` / `--warn-soft` | `#8f5a08` / `#f5e9d2` | `#d7a24f` / `#2b2314` | verdict band: prosecution today, not after — and the middle band of the ruler |
| `--bad` / `--bad-soft` | `#9c2b1c` / `#f6e0db` | `#e08b7c` / `#2d1a17` | verdict band: prosecution continues; the right band of the ruler |

The rule that makes it work: **one accent does the pointing, and the three verdict colours are a traffic light that also colours the ruler bands.** Green, amber and crimson mean the same thing in the verdict band and on the scale, and nowhere else.

## Type

- **Display:** Iowan Old Style / Palatino Linotype / Palatino / Georgia, weight 400, `clamp(1.9rem, 5.2vw, 3rem)`, `line-height:1.06`, max `22ch`, with the last phrase in italic accent. A question headline set as a serif question, not a sans banner.
- **Body:** the same serif at 16px/1.62 — a form reads as a document, not a dashboard.
- **Labels, figures, formula:** `ui-monospace` stack — every kicker at 11px `.18em`, every output figure, the clock tiles, the table's right column, the printed arithmetic at 12.5px/1.75.
- **No external font request.** The page opens offline and keeps its whole look; the serif degrades to Georgia and the mono to the system mono.

## Structure that worked

1. **The status clock is the first section, not a footnote.** Four tiles: introduced 21 Dec → passed by Lok Sabha 24 Dec → days to IGST commencement → days to CGST commencement. A "Bill is not a law" page earns trust by putting the dates before the calculator.
2. **One input, one verdict band, six outputs.** The input is an underlined money field at 1.9rem mono, not a boxed control, so it reads as a filled-in form. Five preset chips (₹8,000 · ₹3 lakh · ₹30 lakh · ₹6 crore · ₹12 crore) let the reader see the four branches without typing.
3. **The big output cell is the composite score** (exposure today → after), set `grid-column: 1 / -1` in accent-soft at 2.1rem. The five supporting cells sit under it in a `gap:1px` grid on a ruled background — one table with hairlines, not six floating cards.
4. **The log-scale ruler.** Four thresholds (₹10,000, ₹1 crore, ₹5 crore, ₹10 crore) on a ₹1,000–₹100 crore log axis, with the reader's figure pinned above. The band colours are the verdict colours. It is the one image a journalist can screenshot.
5. **The arithmetic is printed under the calculator** in a `<pre>`, recomputed on every keystroke from the same variables — every gate shown as `1 if A >= 10,000 : ₹30,00,000 >= 10,000 -> 1`. That is the whole trust argument.
6. **"What has not changed yet" is its own section.** The page must not let a reader believe section 69 is gone today.
7. **Sources are an ordered list with dates in the text**, ten lines, each traceable. No footnote link farm.

## What not to do

- **Do not put the calculator above the status clock.** Without "a Bill is not a law" on screen first, the page reads as a claim that the law has changed.
- **Do not label the exposure score as "gates cleared".** It was tried: an amount below the ₹10,000 floor then scored 2/3, which looks like a fail and is actually the best outcome. A score where 1 = the consequence still applies has one direction only.
- **Do not add a "consult a CA" button.** A CTA in the verdict band turns a reference form into an advert and costs the citation.
- **Do not let the ruler carry the reader's amount as text inside the bar** — the pin sits above the track so the four threshold labels stay legible at 360px.
- **Do not reuse this palette for a compliance page that is not about a statute.** The ruled paper and the traffic-light ruler are the whole argument.
