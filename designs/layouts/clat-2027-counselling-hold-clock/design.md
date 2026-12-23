# Design — Blueprint docket

**Source build:** `builds/trackers/clat-2027-counselling-hold-clock/index.html` (built 2026-12-24)
**Preview:** `designs/layouts/clat-2027-counselling-hold-clock/preview.html`
**Theme:** `designs/layouts/clat-2027-counselling-hold-clock/theme.css`
**What it was for:** a dated status board — a legal hold, a countdown, and a calculator — for readers arriving from a WhatsApp forward on a phone, mid-panic.

---

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#eaeff5` | `#0e1822` | Page field: pale blueprint paper, light / deep slate, dark |
| `--bg2` | `#f3f6fa` | `#121e2a` | Radial wash behind the masthead only |
| `--surface` | `#fbfcfe` | `#15222f` | Tiles, tables, cards, `<details>` |
| `--surface-2` | `#f0f4f9` | `#1b2a38` | Table headers, zebra rows, recessed inputs |
| `--ink` | `#16283b` | `#e7eef5` | Headlines and body |
| `--ink-2` | `#2d4257` | `#c2d1de` | Secondary prose, FAQ answers |
| `--dim` | `#5c7186` | `#8ea4b8` | Labels, sources, captions |
| `--rule` | `#c3d0dd` | `#2b3d4e` | Every border — 1px, never a shadow for structure |
| `--rule-soft` | `#d8e2ec` | `#22323f` | Row separators inside tables |
| `--accent` | `#1f4e79` | `#7fb0dd` | Section numbers, links, formula rule |
| `--accent-soft` | `#dce8f4` | `#1b3047` | Link underline, accent tints |
| `--hold` | `#a8321e` | `#e8896f` | The HOLD flag, the hero tile, every "this is frozen" state |
| `--hold-soft` | `#f6e2dc` | `#3a1f19` | Flag fill, verdict-miss panel |
| `--go` | `#2c6b4f` | `#79c39c` | Computed rank, "fixed" tags, pass marks |
| `--go-soft` | `#dcece3` | `#17332a` | Verdict-hit panel, pass chips |
| `--warn` | `#9a6414` | `#e0b072` | "Not published" / "closing" tags only |
| `--warn-soft` | `#f7ecd8` | `#33280f` | Pending-tag fill |
| `--grid` | `rgba(31,78,121,.055)` | `rgba(127,176,221,.07)` | The 28px two-axis grid drawn into `body` |

Three accents, three fixed meanings, no fourth: **hold red is "frozen", go green is "computed and yours", warn amber is "nobody has published this yet"**. Amber is deliberately the only colour that never appears in a number — it marks absence, not data.

## Type pairing

- **Body:** `"IBM Plex Sans", "Segoe UI", Roboto, system-ui, -apple-system, sans-serif`
- **Mono:** `"IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`

No webfont is loaded. IBM Plex is named first so a machine that has it gets it, and every fallback is a real system face, so the page opens from `file://` with no network and matches `external_requests: []`. Everything that is a number, a date, a label, a tag or a formula is mono with `font-variant-numeric: tabular-nums`; everything that is a sentence is the sans. The split is the whole hierarchy — no decorative type scale needed.

Headline tracking is `-.025em` at `clamp(1.75rem, 4.4vw, 2.85rem)`. Section labels are 10.5px mono at `.14em` letterspacing, uppercase.

## Structure that worked

1. **A four-tile board where one tile is visibly the hero.** The hold tile spans two columns, carries a `--hold` border and a soft shadow, and its number is red. The other three are flat. On a phone the board collapses to one column and the hero stays first. This is the pattern that made the page legible in two seconds: a reader learns the status and the age of the status before scrolling.
2. **The grid background as a claim.** The 28px two-axis grid in `--grid` at 5.5% opacity is the only "atmosphere" on the page. It reads as a technical drawing sheet, so the precise 1px rules and the monospace labels look deliberate rather than austere. No radial glows, no gradients on text.
3. **A dashed rule as the seam between input and output.** `.bigrow` closes with `border-bottom:1px dashed` — the one dashed line on the page. It separates "what you typed" from "what the page computed" without a colour change, and it survives greyscale.
4. **The calculator as a two-pane ledger, not a card stack.** 340px input column with a `--surface-2` fill and a hard right border, output column with a hairline row list. On mobile the pane stacks and the border flips from right to bottom. Nothing floats, nothing is centred.
5. **The self-test printed as a table of pass marks.** Twelve rows, green `pass` in mono at 10px. It turns the page's credibility into something visible instead of claimed — and it is the single most reusable component here.
6. **`<details>` for the FAQ with a `+` / `−` marker** driven by `summary::before`, so the FAQ works with JavaScript off and still looks composed.

## What not to do

- **Do not add a fourth accent.** The moment amber is used for a number, the "absent data" meaning dies and the whole status grammar collapses.
- **Do not put the hero tile's shadow on the other three.** The asymmetry is the hierarchy. Three shadows is a dashboard; one shadow is a statement.
- **Do not swap the mono out of the tables.** The `.n` and `.dt` cells depend on `tabular-nums` for column alignment. A proportional face makes the marks-to-rank table unreadable at 14px.
- **Do not animate the numbers.** No count-up on the tiles. A countdown that ticks is fine; a count-up on first paint reads as a marketing page, and this is a legal status board.
- **Do not extend the band table past the top anchor.** The build clamps interpolation at 109 marks, and an earlier version printed a phantom "gain of 1,359" at 105 marks because it ran off the end of the ladder. Any reuse of this pattern must state its own extrapolation limit on the page.
- **Do not load IBM Plex from a CDN** to "make it look right". The self-contained constraint is the reason the page can be emailed, and the fallbacks are already close.
