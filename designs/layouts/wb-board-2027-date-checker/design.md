# Design — The Panjika date sheet

**Slug:** `wb-board-2027-date-checker` · **Source build:** `builds/tools/wb-board-2027-date-checker/index.html`
**Live preview:** `/designs/layouts/wb-board-2027-date-checker/preview.html`
**Frozen:** 2026-12-29 · **Zero external requests** — every font is a local stack, so the page opens offline.

## The idea in one line

A printed examination programme read as an almanac: warm ivory stock, one big serif headline with the live day count inside it, a mono date sheet, and exactly two semantic colours — vermilion for "this is the number that moves", deep green for the board and for anything that is a date.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#f5f1e6` | `#12140f` | Page ground — warm ivory, no pattern |
| `--surface` | `#fffdf6` | `#191c16` | Panels, the checker, the date-sheet wrapper |
| `--surface-2` | `#ebe5d4` | `#20241c` | Table head, output cells, the method block |
| `--ink` | `#1b1c17` | `#ece7d8` | Body type — near-black with an olive cast, never pure #000 |
| `--dim` | `#6b6759` | `#9a9684` | Captions, labels, the second line of every cell |
| `--rule` | `#d8d1bd` | `#2c3027` | Hairlines, row dividers, the header rule |
| `--rule-strong` | `#b8b09a` | `#3d4236` | Table head rule, input borders |
| `--accent` | `#b3301f` | `#e2705c` | Vermilion — the live day count in the H1, the "soon" day cell, the verdict left rule |
| `--accent-soft` | `#f6e3dc` | `#2e1a16` | Verdict fill, the soon-row tint |
| `--green` | `#1f5a43` | `#63c090` | Board green — kicker, the pressed board button, the hours figure, links |
| `--green-soft` | `#dce9e1` | `#17251d` | Table row hover |
| `--gold` | `#8a6a15` | `#d9b34a` | Reserved for the "board notification" badge family; unused on this page |

**Rule:** vermilion marks a number that moves or a deadline that is close. It never decorates a heading, never fills a button, never marks a hover. Everything structural is green.

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display (`h1`, `h2.sec`, section numerals) | `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` | An examination programme heading, printed. The only large serif on the page |
| Body | `"Charter","Bitstream Charter","Sitka Text",Cambria,Georgia,serif` | Serif body reads as printed copy; it ships on every machine, so no font request |
| Data / labels / every computed figure | `ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace`, `tabular-nums` | Dates, day counts, hours. Figures line up in columns because they are mono |

Display serif over serif body, with mono carrying all the arithmetic. Do not put the day count in the serif — the number is data.

## Structure that worked

1. **The H1 carries the live number.** `Madhyamik 2027: 73 days to Mathematics` — the reader's own sentence, and the number is the only vermilion thing above the fold. It recomputes when the date, board or paper changes.
2. **A three-cell proof strip before the tool.** Candidates, centres, days to the first paper. Two fixed facts and one live number, so the page is quotable before anyone touches an input.
3. **The checker is one panel with a 2×2 control grid** — date, board toggle, paper select, hours slider — and a 3×2 output grid underneath. Six outputs, each with a one-line note that names its own formula (`73 days × 4 hours`).
4. **The verdict line** is a left-ruled vermilion block that says the same answer in a sentence. It is the sentence a reader screenshots.
5. **Two date-sheet tables with the same five columns.** Days-left and gap are computed columns, so the table is the tool's output and the citation target at the same time. A paper already held goes to `opacity:.45`; a paper within 30 days turns vermilion.
6. **The numbers block is 6 cells with a green left rule** — the candidate count, the centre split, the school count, the old-to-new date move, the census window, the late-enrolment deadline. This is what turns a calendar into a data page.
7. **Method before sources.** The formula block (mono, green left rule, `white-space:pre-wrap`) with a worked example comes before the citation list, because a checker that shows its arithmetic is the thing that earns the citation. A self-check line prints the pass count under it.
8. **FAQ as `<details>`** — five questions, closed by default, carrying the FAQPage schema.

## What not to do

- **Do not use vermilion as a general accent.** It means "this number moves" or "this deadline is close". A red heading here reads as an error.
- **Do not put a gradient or a coloured hero behind the H1.** The page is paper; the only fills are `--surface` and `--surface-2`.
- **Do not replace the serif display with the mono display.** The bank-holiday layout already owns mono-display/serif-body; this one is the other way round on purpose.
- **Do not make the day count a static string.** The H1 number, the proof strip number and every days-left cell must come from the same `days()` function, or the page contradicts itself on a later date.
- **Do not hide the gap column on mobile.** It is the column that makes the table different from every other routine page. Let the wrapper scroll instead.
- **Do not load a webfont.** The offline guarantee is part of the build; a Google Fonts link breaks the `external_requests: []` claim in `meta.json`.
- **Do not state a centre, a seat count or an eligibility rule.** Dates and arithmetic only; the footer says so.

## Reuse

This layout is the template for any **date-sheet with a moving countdown**: an ICSE or CBSE board routine, a state PSC prelims calendar, a semester exam schedule, a festival date board. The parts that transfer unchanged are the H1-with-live-number, the three-cell proof strip, the 2×2 checker panel, the computed days-left/gap columns and the formula block. The parts that must change are the two semantic accents (keep them semantic) and the second table's subject list.
