# Design — Cool-grey instrument sheet (split calculator)

**Slug:** `depth-wall` · **Source build:** `builds/tools/depth-wall/index.html`
**Live preview:** `/designs/layouts/depth-wall/preview.html`
**Frozen:** 2026-12-26 (look unchanged since the 2026-12-18 build) · **Zero external requests** — system UI stack and system mono, so the page opens offline.

## The idea in one line

A lab worksheet, not a dashboard: one cool grey ground, white cards stacked as numbered steps, and a single blue that only ever means "this is the thing to press". Red and green are reserved for the two halves of the split and never decorate anything.

## Palette

| Token | Value | Used for |
|---|---|---|
| `--bg` | `#f7f8fa` | Page ground — cool near-white, not cream |
| `--card` | `#ffffff` | The seven step cards, the stat tiles inside them |
| `--line` | `#e2e6ec` | Card borders, table hairlines, input borders |
| `--ink` | `#12161c` | Headings, figures, body |
| `--mut` | `#5b6675` | Labels, notes, the sources line, captions |
| `--accent` | `#0b5fff` | The primary button only, plus links |
| `--warn` | `#b42318` | The `frozen` tag and the error line — "this rank is behind the wall" |
| `--ok` | `#067647` | The `meas` tag — "this rank is still measurable" |
| tag fills | `#fef3f2` / `#ecfdf3` | The two pill backgrounds, one per state |

**Rule:** red means frozen and green means measurable, and nothing else on the page carries either colour. Blue is the pointer, never a verdict. There is no dark theme in this build — the page is deliberately light, and that is the one thing a reuse has to decide again.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display and body | `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` | The reader is pasting a CSV into a form; the page should read as an instrument, not a magazine. No webfont, so the offline claim holds |
| Formula, textarea, stat figures | `ui-monospace, SFMono-Regular, Menlo, monospace` with `font-variant-numeric: tabular-nums` | The pasted rows and the printed arithmetic are code. Mono says "check this by hand" |

Display is deliberately small: the H1 is 1.85rem, not a hero. The page's biggest type is the stat value (1.5rem) — the computed number is the headline, not the article's title.

## Structure that worked

1. **Seven numbered cards in the order a reader thinks.** Freeze clock → your own split → how it is computed → what the vendors said → what to do → questions → footer. The numbering (`1.`, `2.` …) is the navigation; there is no sticky menu on a 7-section page.
2. **The input box is pre-filled with the sample and renders on first paint.** A visitor sees a finished result (3 of 10 queries behind the wall, 30.0%) before typing anything, with the three buttons — Split / Load the sample / Clear — sitting under it.
3. **Four stat tiles, then the table, then the arithmetic in one line.** `Queries parsed 10 · Behind the wall 3 · Impressions frozen 6 · Still measurable 7`. The arithmetic line repeats the two divisions as decimals so the reader can verify the rounding.
4. **The formula block is the section, not a footnote.** Section 3 prints the whole calculation in mono and states the weight line verbatim: "Every input enters at weight 1.0." That paragraph is what earns the citation from an SEO publication.
5. **The sources line under the table names the domain and the date for every row.** No bare outlet names.
6. **A dated refresh row in the table, not a rewrite.** The fourth column ("Where it stands, 21 Dec 2026") let the build be refreshed on 26 December without changing the formula or the sample.

## What not to do

- **Do not add a chart.** The answer is two numbers and a share. A chart would be decoration.
- **Do not use the red or green as accents.** They are the two states of the split; a red heading reads as an error.
- **Do not add a gradient hero or a dark theme "toggle" for the sake of it.** This look is a worksheet. A second theme is a design decision, not a free add-on.
- **Do not gate the tool.** No email capture, no "unlock the full report" — the CTA sits after the answer, pointing at `/audit/`.
- **Do not load a webfont.** The offline guarantee is part of the build; a Google Fonts link breaks the `external_requests: []` claim in `meta.json`.
- **Do not silently update the vendor table.** The build's whole credibility is that every claim carries a date and a status column; a refresh must add a row or a column, never overwrite a dated statement.

## Reuse

This is the template for any **paste-and-split calculator**: a CSV in, a cut-off applied, two shares out. The parts that transfer unchanged are the numbered card stack, the four-tile stat grid, the "every input enters at weight 1.0" method paragraph, the state-tag pair, and the single-line arithmetic proof. The parts that must change are the cut-off rule (here, average position > 30) and the two semantic colours.
