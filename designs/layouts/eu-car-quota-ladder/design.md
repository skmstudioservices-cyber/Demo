# Design — Bond paper and gold rule

**Slug:** `eu-car-quota-ladder` · **Captured:** 17 December 2026
**Source build:** `builds/tools/eu-car-quota-ladder/index.html`
**Live:** https://skm-lab.pages.dev/builds/tools/eu-car-quota-ladder/
**Preview:** `designs/layouts/eu-car-quota-ladder/preview.html`

A cool bond-paper sheet on a faint technical grid: the look of a customs schedule a broker would print, not a consumer calculator. The page is a document that happens to compute.

---

## Palette

| Token | Light | Dark | What it is for |
|---|---|---|---|
| `--paper` | `#eef2f6` | `#0d1720` | Page ground; the 28px two-axis rule grid is drawn on it at 4.5% ink |
| `--sheet` | `#fbfcfe` | `#131f2b` | Every card, panel and table body |
| `--sheet-2` | `#e5ebf2` | `#182634` | Table headers, zebra rows, panel title bars |
| `--sheet-3` | `#d5dfe9` | `#20303f` | Row hover |
| `--ink` | `#0f1f2e` | `#e8eef4` | Body text and the 2px masthead rule |
| `--ink-2` | `#23384b` | `#cdd9e4` | Secondary prose, italic H1 fragment |
| `--dim` | `#5b6d7e` | `#94a6b6` | Labels, captions, table sub-text |
| `--faint` | `#8698a8` | `#6f8393` | KPI labels, byline, hints |
| `--rule` / `--rule-2` | `#cbd6e1` / `#aebdcc` | `#25384a` / `#32485c` | Hairlines and input borders |
| `--navy` | `#14283c` | `#cfe0ee` | The primary data colour: duty bars, the selected segment button |
| `--gold` | `#9a7418` | `#d9a94a` | The one accent: section bullets, the selected year, the "no slot" stamp |
| `--ox` | `#8c2f39` | `#e0858c` | Out-of-quota: the landed-outside KPI, the "Short" stamp |
| `--green` | `#1d6b4c` | `#5fbf95` | In-quota success: the "Fits" stamp, the in-quota figure |

Three accents, three meanings, no fourth colour. Gold is attention, oxblood is the penalty, green is the safe side.

## Type

- **Display and body:** `"Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Times New Roman",serif` — an old-style serif that reads as a printed schedule. No webfont, so the page opens offline with the same voice.
- **Data, labels, stamps:** `ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace` with `font-variant-numeric: tabular-nums` everywhere a rupee or a rate appears.
- **Scale:** H1 `clamp(30px,4.6vw,52px)` at 1.06 line-height; dek `clamp(17px,1.6vw,20px)`; body 17px/1.6; section labels 11.5px at 0.2em tracking; KPI figures `clamp(22px,3.4vw,38px)`, hero KPI `clamp(30px,5vw,50px)`.

**Rule that held:** serif for everything a human wrote, mono for everything a machine computed. The reader can tell which is which without reading.

## Structure that worked

1. **Strip → masthead → verdict box.** The 11px uppercase strip carries the staging status and the build date. The masthead puts both quota numbers in the dek so the disagreement is visible before the reader decides to care. The verdict box answers the query in ~90 words. All three fit above the fold on a 375px screen.
2. **Section numbers with a gold square.** `01 · The two numbers` through `06 · Sources` gives the page a spine and makes it skimmable. The gold 7×7px square is the only ornament, and it repeats.
3. **Asymmetric calculator: 380px input column against a fluid result column.** Inputs stay a narrow, form-like sheet; results get the width because they carry numbers. Collapses to one column at 900px.
4. **Hero KPI first, then three supporting KPIs.** The quota premium is the number the page exists for; it gets `--kpi--hero`, a 4px navy left edge and double the type size. The other three are equal and small. The 3-across grid collapses at 640px.
5. **The fit line is a stamp, not a sentence.** A rotated 1.5px-bordered `Fits` / `Short` / `No slot` stamp in the accent's colour, then the arithmetic in prose. It reads as a customs officer's mark.
6. **The arithmetic table sits directly under the KPIs** and reprints every substitution: CIF, rate, rupee CIF, derived GST slab, AIDC trigger, duty, IGST base, IGST, pool. The `tfoot` row is the landed cost with a 2px ink rule above it.
7. **Ten-bar CSS ladder.** Each year is a track with a navy fill; the selected year's fill turns gold. No chart library, no SVG, no external request — just `width: x%` on a span.
8. **The ladder table repeats the same story in rupees** for readers who want to copy a row: total pool, band share, duty, landed in, landed out, saving.
9. **Assumptions before FAQ.** The six limits of the model are stated as a flat `--sheet-2` block, not a collapsible, because they are the reason to trust the numbers.
10. **Sources last, footer last.** The footer reprints the whole worked example in prose so a reader can reproduce every rupee without touching the tool.

## What not to do

- **Do not put the calculator above the reconciliation.** The page's value is the argument, not the widget; a tool with no stated premise is just a form.
- **Do not add a fourth accent** for "warning" or "note". The assumptions block and the disclaimers are prose in `--ink-2`; adding amber-on-amber kills the gold's meaning.
- **Do not use a webfont here.** The whole point is a document that opens from a USB stick. Adding a CDN serif would have been the only external request on the page.
- **Do not let the input column grow past 380px.** At 420px the numeric inputs start competing with the results for attention and the form reads as the main event.
- **Do not show a confidence percentage or a probability** next to the quota fit. The split between importers is not public; a percentage would be invented. The stamp says "Fits" against a pool you supplied, nothing more.
- **Do not tint the KPI cards.** Only the left edge and the figure colour carry meaning; tinted backgrounds made the three supporting numbers look equally important in the first pass.
- **Do not animate the bars on load.** A one-shot `width` transition on input change is enough; a staggered reveal made a legal schedule feel like a dashboard.

## Reuse

This layout is the one to reach for when a page must **compare two numbers that should agree and do not** — a disputed quota, a rate that two regulators publish differently, a price with two credible sources. The pattern: reconciliation table first, computed consequence second, assumptions third, sources fourth. Copy the palette and the serif/mono split wholesale; swap the gold for the domain's accent and keep oxblood strictly for the penalty case.
