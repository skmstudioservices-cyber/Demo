# Design — Passbook Ledger (date checker)

**Slug:** `bank-holiday-checker` · **Source build:** `builds/tools/bank-holiday-checker/index.html`
**Live preview:** `/designs/layouts/bank-holiday-checker/preview.html`
**Frozen:** 2026-12-03 · **Zero external requests** — every font is a local stack, so the page opens offline.

## The idea in one line

A bank passbook page, not a dashboard: ruled paper, an ink stamp for the verdict, and mono numerals everywhere a figure appears. The only saturated colour that carries meaning is oxblood, and it is used for exactly one thing — a day the branch cannot open.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#f2eee3` | `#101312` | Page ground — warm ledger stock with a 34px horizontal rule |
| `--surface` | `#fffdf6` | `#181c1a` | Panels, table rows, calendar cells |
| `--surface-2` | `#eae4d4` | `#202523` | Panel headers, formula blocks, hover rows |
| `--ink` | `#15211c` | `#e9e6da` | Body type — near-black with a green cast, never pure #000 |
| `--dim` | `#5f665e` | `#9aa39c` | Captions, labels, secondary lines |
| `--rule` | `#d8d1bd` | `#2b312e` | Hairlines, table dividers, the page ruling |
| `--rule-strong` | `#bdb49a` | `#3d453f` | Panel borders, input borders, table head rule |
| `--accent` | `#0f5132` | `#5fbf8d` | Bank green — kickers, links, focus rings, the today outline |
| `--accent-soft` | `#dbe8de` | `#1c2a22` | Green tint where an accent needs a fill |
| `--shut` | `#a4161a` | `#f2726c` | Oxblood — closed days, the CLOSED stamp, all-office table rows |
| `--shut-soft` | `#f3dcd8` | `#2c1a19` | Closed cell fill, stamp fill |
| `--open` | `#146c43` | `#63c68e` | The OPEN stamp only |

**Rule:** oxblood means closed and nothing else. It never decorates a heading, never fills a button, never marks a hover. If a thing is not a closure, it uses `--accent`.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display (`h1`, `h2`, verdict lines, KPI values) | `ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace`, uppercase with `.02em` negative tracking on `h1` | A stamped ledger heading, not a magazine headline. Deliberately the inverse of the AQI board, which puts a serif on display |
| Body | `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` | Serif body reads as printed copy on stock; it is also the only serif that ships on every machine, so no font request |
| Data / labels | the same mono stack, `tabular-nums` | Dates, shares, day counts. Figures line up in columns because they are mono, not because of a table |

The mono-display / serif-body inversion is the whole identity. Do not flip it back.

## Structure that worked

1. **The H1 is the search query, with the date in oxblood.** `Is the branch open on 3 December?` — the reader's own sentence, and the one word they are unsure about is the only coloured word on the page.
2. **Checker panel, then stamp, then KPIs.** The verdict arrives as a rotated 2px-border stamp (like a passbook entry), the sentence beside it explains the stamp, and the three KPI cells underneath quantify it. The stamp is the focal point; nothing competes with it.
3. **31-day calendar grid, Monday-first.** Closed cells carry a small uppercase reason under the date (`Sun`, `2nd Sat`, `Christmas`). This is the screenshot people share — a whole month's closures visible at once, with reasons.
4. **The national table with all-office rows tinted.** `tr.all` gets the oxblood tint and a 3px inset bar on the first cell, so the seven nationwide dates read as a block before you read a single number.
5. **Method before sources.** The formula block (mono, left rule in accent, `white-space: pre`) comes before the citation list, because a checker that shows its arithmetic is the thing that earns the citation.

## What not to do

- **Do not use oxblood as an accent.** It is a semantic signal. A red heading here reads as an error state.
- **Do not add a gradient hero or a coloured KPI card.** The page is paper; the only fill is `--surface-2` on a panel header.
- **Do not centre the stamp panel.** The `auto 1fr` grid (stamp, then text) is what makes it look like an entry in a book rather than a modal.
- **Do not drop the 34px horizontal page ruling** (`background-size:100% 34px` on `body`). Without it the page becomes a generic card layout in one line of CSS.
- **Do not put the reason labels inside the grid on mobile.** They are hidden under 640px on purpose; the cell tint carries the meaning and the title attribute still holds the text.
- **Do not load a webfont.** The offline guarantee is part of the build; a Google Fonts link breaks it and the `external_requests: []` claim in `meta.json`.

## Reuse

This layout is the template for any **date-and-place checker**: a school holiday checker, a court holiday board, a temple darshan-timing checker, a railway fog timetable. The parts that transfer unchanged are the stamp verdict, the 31-day grid with reason tags, and the formula block. The parts that must change are the palette accents (keep them semantic) and the table's second column.
