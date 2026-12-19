# Design — the rank ladder

**Slug:** `clat-2027-rank-inflation`
**Source build:** `builds/tools/clat-2027-rank-inflation/index.html` (19 December 2026)
**Preview:** `preview.html` · **Theme:** `theme.css`

## What it is

A technical-drawing page: cool graph paper, a deep slate ink, and one signal red that means *you*. It reads like a measurement sheet taped to an exam-hall noticeboard rather than a dashboard, which is the right register for a page whose entire claim is "here is the arithmetic".

## Palette

| Token | Light | Dark | Job |
|---|---|---|---|
| `--bg` | `#eef1f4` | `#0c1218` | Cool graph paper, ruled every 28px with a 1px line at 8% ink |
| `--bg2` | `#e3e8ee` | `#0a0f14` | Radial wash behind the masthead only |
| `--surface` | `#fbfcfd` | `#131b22` | Every panel and table body |
| `--surface-2` | `#f1f4f7` | `#0f171d` | Inputs, table heads, the self-test block — recessed |
| `--ink` | `#0f2231` | `#e6edf2` | Type, hairlines at 16% |
| `--dim` | `#5a6b78` | `#93a4b1` | Labels, captions, secondary prose |
| `--ladder` | `#1d4f70` | `#7fb3d4` | The model line, links, row hover |
| `--you` | `#b23320` | `#ef8a72` | The reader's marker, the hero number, the top border of the result panel |
| `--seat` | `#9a7408` | `#d9b357` | The 1,594 seat line, and every "shift" column in the tables |
| `--ok` | `#2c6b4f` | `#6fbf96` | Self-test PASS only |

Three colours with fixed jobs: blue is the model, red is the reader, gold is the seat. Nothing else is allowed a colour, so a reader learns the legend once and reads the rest of the page without it.

## Type pairing

- **Display — `Iowan Old Style`, Palatino Linotype, Palatino, Book Antiqua, Georgia, serif.** One H1, the deks, the section ledes and the verdict sentence. Serif at 1.16rem for ledes is what makes this page read as a notice rather than an app.
- **Body — `Gill Sans`, Gill Sans MT, Candara, Trebuchet MS, Calibri.** Humanist, slightly wide, comfortable at 16px/1.62.
- **Data — `ui-monospace`, SF Mono, Menlo, Consolas.** Every label is 10.5px mono with 0.14em tracking; every figure is mono with `font-variant-numeric: tabular-nums`, so the rank column lines up down the page and the hero number does not jitter when it recomputes.

No webfonts. The page must open offline, so the pairing is built from fonts that ship with the OS. The fallback chain is the design, not a compromise.

## Structure that worked

1. **Hero is a two-column instrument panel**, not a centred headline: input left at a fixed 340px, result right at fluid width. The eye goes marks → rank in one movement, and the layout never reflows into a stack until 840px.
2. **The result panel is the only element with a coloured top border** (4px red). Everything else is a 1px hairline. That single border does the hierarchy work that a shadow would otherwise be asked to do.
3. **A 1px-gap grid for the four secondary metrics** (`grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--rule)`). The gap is the border. No card shadows anywhere on the page.
4. **The chart is computed, not drawn.** A log-scale y-axis from rank 1 to 1,00,000, six anchor dots with leader labels, a dashed gold seat line, a dashed red crosshair. Axis labels are 9.5px mono so they recede.
5. **Tables use a gold "shift" column.** The one column that carries the story (`+17.3`, `+11.0`) is the only coloured column, and it is the only one a reader needs after the first row.
6. **The self-test block is mono at 0.82rem with dotted separators**, deliberately looking like machine output rather than prose. PASS in green, FAIL in red, one summary line at the bottom.

## What not to do

- **Do not put the reader's number in the same colour as the model.** Red is the reader; blue is the fit. The moment both are red, the chart stops distinguishing "what you scored" from "what the model thinks".
- **Do not use a linear rank axis.** At linear scale everything above rank 5,000 is a flat line at the top and the whole story disappears. Log is not decoration here; it is the only way 466 and 15,000 share an axis.
- **Do not add a fifth accent.** No amber warnings, no green "good score" badges. A page that congratulates the reader on a score that misses the seat line by 13,406 places is lying with colour.
- **Do not let the anchor labels sit at a fixed offset.** Four anchors fall inside five marks of each other (95, 96, 100, 101). They need per-anchor offsets and alternating `text-anchor` — a uniform `dx:+8` produces a pile of overlapping numbers, which is exactly what the first render did.
- **Do not centre the section ledes.** Left-aligned at a 62ch measure keeps the eye on the same vertical line as the tables below.
- **Do not animate the number.** A rank that counts up from zero reads as a toy; this page's authority is that it is a table with an input.
