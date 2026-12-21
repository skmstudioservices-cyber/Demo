# Design — Audit sheet (citation index)

**Slug:** `aeo-readiness-index` · **Source build:** `builds/tools/aeo-readiness-index/index.html`
**Live preview:** `/designs/layouts/aeo-readiness-index/preview.html`
**Frozen:** 2026-12-21 · **Zero external requests** — every font is a local stack, so the page opens offline.

## The idea in one line

A surveyor's audit sheet, not a dashboard: cool grey-green ground with a hairline column grid, a single spruce accent that means "this is the instrument", and one number so large it works as a signature. Ochre is used for exactly one thing — weight — so a reader can tell what a check is worth before reading what it is.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#eef1ee` | `#0e1513` | Page ground — a 48px vertical hairline grid plus a 320px spruce wash at the top |
| `--surface` | `#fbfcfa` | `#151d1a` | Boards, check rows, tables |
| `--surface-2` | `#e4e9e4` | `#1d2724` | Table heads, method block, footer totals |
| `--ink` | `#12211f` | `#e6ece8` | Body type — near-black with a green cast, never pure `#000` |
| `--dim` | `#5c6a66` | `#93a29c` | Captions, evidence lines, secondary columns |
| `--rule` / `--rule-strong` | `#d2dad4` / `#b3bfb8` | `#27322e` / `#3a4641` | Hairlines and panel borders |
| `--accent` | `#0b6b5f` | `#54bda8` | Spruce — the index, passing rows, links, focus |
| `--ochre` | `#a86a12` | `#d7a44f` | Weight chips only. Never a verdict, never a heading |
| `--fail` | `#8c2f2a` | `#e08b83` | Failing rows and the NO side of a toggle |

**Rule:** ochre appears only where a weight is printed. If a thing is not a weight, it is spruce or it is ink. The build that preceded this one on the same site used oxidised copper as its single accent; keeping copper here would have made the two pages look like one product line and neither would have been memorable.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display (`h1`, `h2`, band name, FAQ summaries) | `"Optima","Candara","Gill Sans","Gill Sans MT","Trebuchet MS",sans-serif` | A humanist sans with flared stems reads as signage on a technical sheet — and it ships on Windows and macOS, so no font request |
| Body | `"Charter","Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif` | Serif body on a cool ground, the same inversion the bank-holiday sheet uses in the opposite direction: there mono led, here serif carries the argument |
| Data, weights, formula | `ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace` with `tabular-nums` | Every figure that changes must line up in a column when it changes |

## Structure that worked

1. **The answer is a single 76px figure.** Index, band name and one sentence of interpretation sit in a bordered board with four KPIs joined by a hairline — one instrument, not four cards. This is the screenshot; do not shrink it.
2. **The twelve checks are rows, not cards.** Each row is a 34px number column, the check, a YES/NO toggle pinned right, then the reason and the dated evidence line beneath. The left border is the only thing that changes colour on toggle, so twelve rows stay scannable at a glance.
3. **Weight as a chip inside the check name.** `w 4` in ochre, inline, so the weight travels with the thing it weights and never needs a legend.
4. **A twelve-segment bar above the KPIs.** Each segment is one check, filled at its own weight. It makes "you are passing the cheap checks and failing the expensive one" visible before any table is read.
5. **The fix queue sorts by points per hour, and says so in the header.** Weight, points gained, effort minutes, rate. The footer row is the ceiling — index after all fixes = 100 — which stops the table reading as a list of chores.
6. **The method block prints the substitution, not just the formula.** `index = 100 × 12 ÷ 30 = 40.0` under the board, recomputed on every change. A tool that shows its arithmetic is quotable; one that asserts a number is not.
7. **Three presets in one row under the checks.** "Typical clinic", "all failing", "all passing" — the last one is the proof the scale reaches 100, and it is the cheapest self-test a reader can run.
8. **The FAQ uses `<details>` with a mono +/− marker.** Six questions, no accordion JavaScript, and the open state is real HTML for the crawler.

## What not to do

- **Do not put the index in a dial or a ring.** A gauge implies a measurement of something physical; this is a weighted checklist and a bar of twelve segments is honest about that.
- **Do not colour a check row green when it passes and red when it fails beyond the 3px left border.** Twelve saturated rows read as an alarm panel.
- **Do not let ochre become the accent.** It was tried on the band label during the build and the page immediately read as a warning page rather than a sheet.
- **Do not add a webfont.** The whole point is that the page computes with the network off; a font link breaks the promise the standfirst makes in its last line.
- **Do not soften the "what this is not" paragraph.** It is the design's spine: the number is large, and the paragraph that limits it sits directly under the method.

## Reuse

The row pattern (number · claim · weight chip · toggle · evidence line) and the twelve-segment weight bar are the reusable parts. Any scored checklist — a document checklist, a readiness audit, a compliance self-check — can be built from these two components without touching the palette.
