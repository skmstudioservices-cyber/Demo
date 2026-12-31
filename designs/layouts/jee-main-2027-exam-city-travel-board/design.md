# Design — "Tear-off ticket" (jee-main-2027-exam-city-travel-board)

Captured 2026-12-31 from `builds/tools/jee-main-2027-exam-city-travel-board/index.html`.
Files: `preview.html` (whole page), `theme.css` (the extracted style block), this note.

## What it is

A ticket you would keep: warm paper, a dotted dot-grid background, a 2px ink rule under a three-cell dateline band, and one result panel styled like a boarding pass — route strip with a dotted connector, a giant serif leave-by time, a band pill and a printed arithmetic block. It is a calculator page, so the look is built around one number: the clock time the reader must leave. The credibility device is the six-step sum printed under the result.

It is deliberately not the Gazette look (afcat-2027-submission-clock): no navy band, no gilt, no countdown strip. This one is paper-teal with amber and rose only as band colours.

## Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#f4f1e8` | `#101513` | Page paper (behind a 22px dot grid) |
| `--bg-2` | `#eae6d9` | `#161d1a` | Recessed blocks: math panel, zebra rows |
| `--surface` | `#fffdf6` | `#181f1c` | Cards, ticket, table |
| `--surface-2` | `#f0ecdf` | `#1f2825` | Table header, self-test strip |
| `--ink` | `#17201e` | `#e9e6d8` | Body text, 2px top rule on the ticket |
| `--dim` | `#5d6a66` | `#93a09b` | Labels, captions, sources |
| `--rule` | `#d8d2c0` | `#2a332f` | Hairlines, dot-grid dots |
| `--rule-2` | `#bcb49f` | `#3d4a45` | Panel borders, dashed connectors |
| `--teal` | `#0e5b57` | `#79c4bb` | Primary accent: kicker, section numbers, links, local band |
| `--teal-soft` | `#dcebe8` | `#15302d` | Local-band pill, selection |
| `--amber` | `#8f5e0c` | `#dcae5e` | Same-day-long band, caution verdict |
| `--amber-soft` | `#f3e6c9` | `#2c2516` | Amber pill background |
| `--rose` | `#9c2f1c` | `#e08a70` | Overnight band, "leave the night before" verdict |
| `--rose-soft` | `#f5ded4` | `#33201a` | Rose pill background |

Teal is the one accent; amber and rose appear only on the band pill and the left-ruled verdict line, because they are a result, not a decoration.

## Type pairing

- **Display:** `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` — old-style serif for the H1 and the big leave-by clock. The clock is the page's hero and it needs a face that reads like a printed ticket.
- **Body:** `"Segoe UI",Candara,"Gill Sans",Optima,system-ui,sans-serif` — screen-safe sans for the long FAQ and source list.
- **Mono:** `ui-monospace,"SFMono-Regular","SF Mono",Menlo,Consolas,"Liberation Mono",monospace` — every label, number, date, table figure and the arithmetic block.

All three are local font stacks. The page makes **zero external requests**, which is why it opens offline.

## Structure that worked

1. **Dateline band** — three cells (scheme · slip date · built date) over a 2px ink rule. Tells the reader the date of every claim in one line.
2. **Four-cell stamp strip** under the H1 — the registered count, the six exam days, the admit-card date, the first exam day. Each cell carries its own source line in the label, so the source travels with the number.
3. **Board grid: inputs left (320px), result ticket right.** The ticket's route strip (`Patna ····· 250.46 km ····· Ranchi`) is the shareable piece: a screenshot of it names both cities and the distance.
4. **Result as four depths of the same fact:** big serif clock → band pill → left-ruled verdict sentence → printed six-step arithmetic. The reader can stop at any depth.
5. **Assumptions inside `<details>`**, not in the main flow. Four editable weights (road factor, speed, buffer, report-before) with a caption saying they are assumptions, not NTA rules.
6. **A real HTML table recomputed on every input change** — the ten nearest cities with distance, road km, travel time and band.
7. **"Says / does not say" two-column block** — the most linkable content for an exam-news story, in one screen.
8. **82-city coordinate table inside a collapsed `<details>`** — long reference data without hurting the scroll.
9. **Numbered sources (01–09) each with a date and a link**; a 16-assertion self-test strip above the footer.

## What not to do

- **Do not add a countdown timer or an animated clock.** The leave-by time is a fixed computation; a ticking clock turns it into a gimmick.
- **Do not use teal on the band pill for all three bands.** The amber/rose pills are the only colour-coded thing on the page; flattening them loses the "book a bed" signal.
- **Do not put the verdict line in the accent colour.** It is ink with a coloured left rule; colour belongs to the rule only.
- **Do not widen the ticket to full width.** The 320px input column next to it is what makes it read as a form → result.
- **Do not state a centre address or a shift allotment.** The data does not exist until the admit card (13 Jan 2027).
- **Do not add a gauge, chart or map.** The distance is a number and a band; anything else is decoration.
- **Do not replace the serif clock with a sans.** The whole ticket read collapses and it becomes a generic utility page.

## Reuse

Best fit for: any "how far / how long / what time must I leave" query with two named places and a dated event — exam centres, test cities, vaccination camps, document centres, station-to-venue pages. Reusable pieces: the route strip, the four-depth result ticket, and the printed arithmetic block.

Source build: `builds/tools/jee-main-2027-exam-city-travel-board/index.html`
