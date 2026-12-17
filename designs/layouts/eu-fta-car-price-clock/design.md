# Design — EU FTA price clock (tariff ledger)

**Source build:** `builds/tools/eu-fta-car-price-clock/index.html` · captured 17 December 2026
**Live preview:** `/designs/layouts/eu-fta-car-price-clock/preview.html`
**Theme:** `/designs/layouts/eu-fta-car-price-clock/theme.css`

A price page that has to look like it was printed by a customs office, not designed by a marketing team. The whole design argument is: *this is a document, and you can check it.*

## Palette

| Token | Light | Dark | What it means |
|---|---|---|---|
| `--paper` | `#f2ece1` | `#141210` | The page. Warm cream, two faint radial washes (terracotta top-left, sage top-right) so it reads as paper under light rather than a flat fill. |
| `--sheet` | `#fbf8f1` | `#1c1916` | Panels, table body, cards. One step lighter than the page, never white. |
| `--sheet-2` | `#eae2d4` | `#24201b` | Table head, hover, pressed preset. |
| `--sheet-3` | `#ded3c1` | `#2e2822` | Reserve — rules inside dark bands. |
| `--ink` | `#1b1815` | `#f0e9dd` | Type, and the 2px masthead rule. |
| `--ink-2` | `#332e27` | `#d8cfc1` | Dek, card body, secondary prose. |
| `--dim` | `#6d6459` | `#a49a8b` | Labels, captions, table head text. |
| `--rule` / `--rule-2` | `#d9cfbd` / `#c0b39c` | `#332d26` / `#473f35` | Hairlines / input borders. |
| `--stamp` | `#a03d26` | `#e0967c` | Terracotta. The duty, the big number, the active control. One meaning: *the number the story is about*. |
| `--stamp-soft` | `#f2e0d8` | `#2f1f19` | Bar fill, selected row. |
| `--good` | `#4a6b33` | `#a6c283` | Sage. Money saved, and the self-check PASS. |
| `--amber` | `#87631c` | `#dcb46a` | The caveat band ("what this is not"). |

Three accents, three meanings, no fourth colour. Nothing is coloured decoratively.

## Type

| Role | Stack | Why |
|---|---|---|
| Display (`--display`) | `"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif` | An old-style serif with real numerals and a bookish texture. Signals *printed schedule*, not *dashboard*. System fonts only — the page must open offline with zero requests. |
| Body (`--body`) | `Charter, "Bitstream Charter", "Sitka Text", Cambria, Georgia, serif` | Charter is a screen-first serif with a tall x-height; long explanatory paragraphs stay readable at 16.5px/1.62. |
| Figures (`--mono`) | `ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` | Every rupee, rate, date and label. `font-variant-numeric: tabular-nums` everywhere a column of numbers lines up. |

The pairing rule: **serif for the argument, mono for the evidence.** A headline is prose; a rate is a fact. Never set a percentage in the serif, never set a sentence in the mono.

No webfonts. That is a deliberate departure from the previous customs build (`eu-fta-landed-cost`, which loaded Instrument Serif + IBM Plex). It costs a little polish and buys a guarantee: the file opens from a USB stick, an email attachment or a staging server with no network, and looks the same.

## Structure that worked

1. **Masthead rule, then a 22ch headline.** A 2px `--ink` rule under the header does more for "official document" than any border radius. Headline capped at 22 characters per line so it breaks into three or four dense lines instead of one wide ribbon.
2. **Byline strip as a fact bar.** Four items — signed / in force / duty / quota — in mono at 11.5px, with the value in `--ink-2`. It answers the story for a reader who scrolls past everything.
3. **Two-cell hero, asymmetric 1.15fr / 0.85fr, divided by a hairline.** Left: one number at 46px in terracotta (landed cost today). Right: three labelled figures (year 5, saving, year 1). The asymmetry is the point — one hero number, three supporting, and the divider makes it read as a form with two fields.
4. **Controls in a bordered sheet with dashed internal dividers.** Inputs are mono at 15px on `--paper`, so they read as fillable fields on a form. Presets are small mono buttons that go `--ink` when pressed — a solid inverted chip reads as "this is selected" without a colour.
5. **SVG ladder with a dashed reference line.** Six bars, today's in solid terracotta and the rest in `--stamp-soft` with a terracotta stroke, plus a dashed line at today's landed cost labelled at the right edge. The dashed line is what makes the fall legible — without it the bars are just six rectangles.
6. **Working strip: mono, one line per operation, `=` in `--dim`, the result in terracotta.** `white-space: nowrap` on desktop so each line is a single equation; it wraps to blocks under 720px. This block is the citation magnet — a journalist can screenshot it.
7. **Table with a sticky head and a `caption` underneath.** The caption carries the calendar-year rule, which is a caveat, not decoration. The "today" row is filled `--stamp-soft` and bold; the saving column is the only green text on the page.
8. **Details/FAQ with a mono `+` / `–` marker and a 2px top rule on the first item.** No chevrons, no cards.
9. **Self-check line in the footer.** Green PASS chip with the six asserted values printed in it. It is the page proving itself, and it is a design element — the last thing on the page is a receipt.

## What not to do

- **Do not put the calculator above the hero.** The number the reader came for must be visible before any input. This page ships with a default sample so the hero is always populated.
- **Do not use a green/red pair for "before and after".** Saving is green; the current cost is terracotta, which is a *document* colour, not an error colour. Red would read as a warning about the duty, which is not the claim.
- **Do not animate the bars.** The ladder is a legal schedule; a bar that grows on scroll implies a projection. Static bars, one fade-up on the control panel only.
- **Do not load a webfont for the numerals.** A mono fallback that shifts by 2% between machines will misalign a six-column rupee table.
- **Do not use `Intl.NumberFormat('en-IN')` and then hand-format the same number twice.** One formatter for integers (`R`) and one for two decimals (`R2`) — mixing them produces `₹1,46,36,172.6` in a column of whole rupees.
- **Do not let the quota dispute live only in the FAQ.** It belongs on the page body as a card, attributed, because it is the single most contestable number in the story.
- **Do not put a price, an offer or a `Product` schema anywhere on the page.** There is nothing for sale; the money path is a text link after the result.

## Reuse

This look suits any *published schedule or rate card that a reader will check*: a tariff ladder, a fee table, a penalty slab, a deadline register. Swap `--stamp` for a different document colour and the structure holds. It is the natural pair to `eu-fta-landed-cost` (cool blue-grey, webfonts, exporter side) — same subject, opposite direction of trade, deliberately opposite temperature.
