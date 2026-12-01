# Design — Clean-room instrument

**Source build:** `builds/tools/air-purifier-cadr/index.html` (staging, 1 December 2026)
**Preview:** `designs/layouts/air-purifier-cadr/preview.html` · **Theme:** `theme.css`

A look for pages where the user supplies numbers and the page answers with one. It reads like a measuring instrument left on a workbench: cool paper-blue ground with a faint 26 px grid, a serif headline that carries the argument, and every figure in tabular monospace so digits line up and never shift as values change.

## Palette

| Token | Light | Dark | Job |
|---|---|---|---|
| `--bg` | `#eceff3` | `#0e161b` | page ground, carries the grid lines |
| `--surface` | `#ffffff` | `#16212a` | calculator panel and tables |
| `--surface-2` | `#f6f8fa` | `#1b2731` | input column, table head, recessed blocks |
| `--ink` | `#11202b` | `#e7eef2` | body text |
| `--dim` | `#5a6b78` | `#93a4ae` | labels, units, secondary prose |
| `--rule` | `#d3dce3` | `#27343e` | every border; 1 px only, no shadows-as-borders |
| `--accent` | `#14536b` | `#6cbcd6` | the answer, section labels, links |
| `--warn` | `#9c4318` | `#e2905f` | shortfall, high-load band |
| `--ok` | `#1b6a49` | `#74c69c` | meets the target |
| `--grid` | `rgba(20,83,107,.055)` | `rgba(108,188,214,.05)` | the graph-paper background |

Two signal colours only, and they always mean the same thing: green is "clears the threshold", rust is "does not". The accent blue never carries a judgement.

## Type pairing

| Role | Stack | Use |
|---|---|---|
| Display | `"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif` | H1, H2 only, weight 400, tracking −0.015em |
| Body | `"IBM Plex Sans","Aptos","Segoe UI",-apple-system,sans-serif` | all prose |
| Data | `"IBM Plex Mono","SFMono-Regular",ui-monospace,"Cascadia Mono",Menlo,monospace` | labels, inputs, every number, tags |

No webfont is loaded, so the page is identical offline and makes zero network calls. Georgia and Palatino ship with every desktop OS; the mono stack degrades to the system monospace without breaking the tabular alignment. Labels are 10–11 px, 600 weight, `.13em` letter-spacing, uppercase — that micro-caps mono is what makes the page read as an instrument rather than a blog.

## Structure that worked

1. **Hero calculator is one bordered panel split 1:1.** Inputs left on a recessed surface, the answer right on white. No gap between them — the shared border does the dividing, which keeps the pair reading as one object.
2. **The answer is a number, not a sentence.** 2.6–3.9 rem mono, accent colour, with the unit as a 0.28em `small`. The sentence underneath is secondary.
3. **The verdict box changes colour, not position.** Same box, three states (`--accent`, `--warn`, `--ok`), left border 3 px. Nothing moves on input, so the eye never has to re-find it.
4. **The table is sorted by what the visitor cares about** — air changes delivered, descending — not by price or brand. Rows carry a 3 px inset stripe on the first cell (`inset 3px 0 0 var(--ok)`), which reads as a verdict without adding a column of colour.
5. **Formula block first, weights table under it.** Monospace pre-formatted formula, then a two-column table naming each input and its weight. This is the pattern that makes a calculator auditable.
6. **Presets as dashed chips.** Four dashed buttons under the first input turn a blank form into a one-click demo without competing with the real controls.

## What not to do

- **Do not drop the grid background.** It is what separates this from a generic white form. Without it the panel floats on a flat grey.
- **Do not add a third signal colour.** Two states is the whole idea; a third makes every row ambiguous.
- **Do not centre the hero.** The asymmetry — inputs left, answer right — is load-bearing.
- **Do not use a gradient or glow on the big number.** It is already the largest thing on the page; decoration makes it look like a dashboard.
- **Do not put the affiliate or CTA block inside the result panel.** The number has to arrive unsponsored, or the page reads as a sales funnel with arithmetic attached.
- **Do not swap the mono for the body font in tables.** The tabular numerals are the reason the table is scannable at 10 rows.

## Reuse

Any "enter a few numbers, get a verdict" page: a tax or fee calculator, a distance or travel-time board, a dose or dilution table, a coverage or capacity sizer. Swap `--accent` to another deep, desaturated hue (ink blue, bottle green, oxblood) and keep the two signal colours where they are.
