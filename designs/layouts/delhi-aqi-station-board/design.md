# Design — Delhi AQI Station Board

**Slug:** `delhi-aqi-station-board` · **Source build:** `builds/tools/delhi-aqi-station-board/index.html`
**Live preview:** `/designs/layouts/delhi-aqi-station-board/preview.html`
**Frozen:** 2026-11-30 · **Zero external requests** — every font is a local stack, so the page opens offline.

## The idea in one line

A measuring instrument on paper: warm off-white stock, ink-black type, and the only saturated colour on the page is the **CPCB band system**, which is semantically required — the six band colours are the government's own scheme, so they are information, not decoration.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#f5f2ea` | `#12110d` | Page ground — warm paper, not white |
| `--surface` | `#fffdf7` | `#1a1915` | Cards, tables, calculator panels |
| `--surface-2` | `#f0ece1` | `#211f19` | Output panels, table headers, hover rows |
| `--ink` | `#181509` | `#f0eade` | Body type — near-black with a brown cast, never pure #000 |
| `--dim` | `#6c6555` | `#a09a8b` | Captions, sources, secondary rows |
| `--rule` | `#ded6c4` | `#2e2b23` | Hairline borders; structure without weight |
| `--rule-strong` | `#c9bfa8` | `#403c31` | Input borders, table head rule |
| `--accent` | `#9c3412` | `#e8895c` | Burnt terracotta — kickers, links, the active band |
| `--accent-soft` | `#f2e2d8` | `#2a1d15` | The maximum row in the sub-index table |

### Band colours (semantic, not decorative)

| Band | Light | Dark | Text on it |
|---|---|---|---|
| Good | `#00a651` | `#1fbf68` | white |
| Satisfactory | `#79c143` | `#8fd15a` | ink |
| Moderate | `#f5c400` | `#f7cf2a` | ink |
| Poor | `#f27c00` | `#ff8f24` | ink |
| Very Poor | `#d91f11` | `#ff4433` | white |
| Severe | `#8d0d0d` | `#c62828` | white |

Rule: a band colour only ever appears **attached to a band**. It is never used as a decorative accent, a button fill, or a hover state. If you need emphasis and the thing is not an AQI band, use `--accent`.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display (`h1`, `h2`, big numbers) | `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` | A book serif at 2–3rem reads as a printed bulletin, and it is on every machine — no font request |
| Body | `"Avenir Next","Segoe UI",Candara,Optima,"Trebuchet MS",sans-serif` | Humanist sans, slightly narrow, holds up at 16px |
| Data / labels | `ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace` | Every label, every number, every unit. Tabular figures throughout |

The serif-versus-mono contrast does the hierarchy work: prose is serif, instrument readouts are mono, headings are serif. There is no sans-serif display type anywhere.

## Structure that worked

1. **Hero: one dated fact, three KPIs.** The hero carries the story number (311, up from 293) and nothing else. The KPI strip is a 2×2 grid with the hero cell spanning both columns — asymmetric by construction, so the eye lands on one number first.
2. **Calculator as a split panel.** Inputs left on `--surface`, output right on `--surface-2`, divided by a single hairline. No border between them beyond that line — the panel reads as one instrument, not two cards.
3. **The sub-index table is the proof.** It sits under the big number, in the output panel, with the winning row tinted `--accent-soft`. A reader can see *why* the number is what it is without scrolling.
4. **Band pill as a component.** One class, six `data-b` values. Reused in the readout, in every station row, and in the legend. This is the most reusable piece in the file.
5. **Bars, not sparklines.** "Share of 400" is a 6px bar in the band colour. At 59 rows a chart would be noise; a bar per row scans in one pass.
6. **Method last, three columns.** Formula, dated facts, and an explicit "what this page is not". The disclaimer is a section, not a footnote — it earns trust on a health-adjacent page.

## What not to do

- **Do not add a fourth colour family.** The page already runs two systems (paper neutrals + the six bands). A third breaks the "the only colour is information" idea instantly.
- **Do not put the purifier block above the table.** It is the only commercial element; above the data it turns the instrument into an ad.
- **Do not use `color-mix()` for the sticky bar background without a fallback** — it is the one modern-CSS dependency in the file. If you target older Safari, set a solid `--bg` first.
- **Do not animate the numbers.** A live-updating AQI that counts up reads as a dashboard toy. Entrance fade only, 500ms, and it respects `prefers-reduced-motion`.
- **Do not reuse the band pill for non-band statuses** (e.g. "sample", "live"). It is a semantic component; use `.tag` instead.
- **Do not drop the sample banner** to make the page look finished. A station board without a visible pull timestamp is the fastest way to lose the trust the design just built.

## Reuse

The palette and the split-panel calculator carry to any instrument page: a fee calculator, a toll calculator, a tariff checker. The **band-pill component plus the tinted maximum row** carries to any ranked table where one row is the answer. Change one accent, keep the paper.
