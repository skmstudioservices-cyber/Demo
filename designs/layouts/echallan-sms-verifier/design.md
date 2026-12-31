# Design — "The risk ticket" (echallan-sms-verifier)

Captured 2026-12-31 from `builds/tools/echallan-sms-verifier/index.html`.
Files: `preview.html` (whole page), `theme.css` (the extracted style block), this note.

## What it is

A verification page that behaves like a printed advisory you can fill in: warm cream paper under a 24px dot grid, a 2px ink dateline band, an attributed quote box with a red left rule, then a two-column board — five radio questions on the left, a sticky result "ticket" on the right carrying a giant serif score out of 100, a band pill, a printed arithmetic line and a breakdown table. The whole page answers one question in the first forty words and proves its own arithmetic in a self-test strip.

It is deliberately not the ticket look (jee-main-2027-exam-city-travel-board): no teal, no route strip, no boarding-pass metaphor. Here the one accent is a caution red, and green / amber / red are the three verdict bands — the page is about risk, so the colour is the result.

## Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#f5f1e6` | `#12130f` | Page paper (behind a 24px dot grid) |
| `--bg-2` | `#ece6d6` | `#191b15` | Recessed blocks |
| `--surface` | `#fffdf6` | `#1a1c16` | Cards, ticket, table |
| `--surface-2` | `#f1ebdb` | `#22251c` | Arithmetic block, portal chips |
| `--ink` | `#1a1b18` | `#ece7d6` | Body text, 2px dateline band, ticket top rule |
| `--dim` | `#5c5b50` | `#9b9a89` | Labels, captions, sources |
| `--rule` | `#d9d2bd` | `#2e3026` | Hairlines, dot-grid dots |
| `--rule-2` | `#bdb49b` | `#42463a` | Panel borders, dashed dividers |
| `--green` | `#1c6647` | `#7cc49a` | Safe band, links, "consistent" verdict |
| `--green-soft` | `#dcebdd` | `#16301f` | Safe pill background |
| `--amber` | `#8a5a06` | `#e0b257` | Suspicious band, the look-alike callout |
| `--amber-soft` | `#f4e6c2` | `#2e2513` | Amber pill, callout background |
| `--red` | `#9c2517` | `#e58a72` | Kicker, section numerals, the quote rule, the fraudulent band |
| `--red-soft` | `#f5dcd3` | `#331a15` | Fraudulent pill background |

Red is the single structural accent (kicker, section numbers, the advisory quote's left rule). Green and amber are verdict-only: they never decorate.

## Type pairing

- **Display:** `"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif` — the H1 and the giant score. The score is the hero and wants a printed-numeral serif.
- **Body:** `"Segoe UI",Candara,"Gill Sans",Optima,system-ui,sans-serif` — screen-safe sans for the five steps, the case table and the FAQ.
- **Mono:** `ui-monospace,"SFMono-Regular","SF Mono",Menlo,Consolas,"Liberation Mono",monospace` — every label, weight, points figure, the arithmetic line and the self-test strip.

All three are local stacks. The page makes **zero external requests** and opens offline.

## Structure that worked

1. **Dateline band** — "SKM Studio · skmtools preview" against "Built 31 Dec 2026 · staging" over a 2px ink rule.
2. **Four-cell stat strip** under the H1 — VAAHAN / 2 portals / 1930 / 30 Dec 2026. The rule, the fix and the date travel with the number.
3. **Attributed quote box** with a 5px red left rule — the advisory's own words, sourced. The authority sits above the tool, not inside it.
4. **Board grid: questions left, sticky result ticket right.** The ticket is the shareable piece: a screenshot names the score, the band and the sum.
5. **Result as four depths of one fact:** big serif score → band pill → printed arithmetic (`25 + 25 + 25 + 15 + 10 = 100 / 100`) → per-check breakdown table with weights.
6. **Five numbered step cards** carrying the advisory's precautions as the static fix, independent of the score.
7. **Portal chips as selectable plain text** (`user-select:all`) — a reader can copy the address and type it, exactly as the advisory asks.
8. **An amber callout** for the look-alike-domain warning — the one thing a reader must not skim past.
9. **A dated case table** (7 rows, each with a date and a source) and a **collapsible FAQ** matching the FAQPage schema.
10. **A 17-assertion self-test strip** above the footer, printed in green on pass.

## What not to do

- **Do not turn the score into a gauge or a dial.** The number and the sum are the proof; a gauge adds nothing a reader can check.
- **Do not colour the question cards.** The five questions are ink on paper; colour belongs to the result only.
- **Do not soften the bands into "safe / risky".** The advisory's own words — fraudulent, suspicious, verify — are what the reader is looking for.
- **Do not add a "Check my challan now" button that calls an API.** The tool never connects to any portal; the only real check is the reader typing the official address.
- **Do not name or describe the arrested individual** in any copy or caption; the sources do not name him.
- **Do not add a countdown to the advisory date.** The advisory is a standing rule, not an event; a ticking timer turns a utility into a gimmick.
- **Do not replace the serif score with a sans.** The ticket read collapses into a generic form.

## Reuse

Best fit for: any "is this message / call / link real?" checker where a public advisory gives a short rule set — bank KYC SMS, power-bill disconnection SMS, courier-fee scams, job-offer fraud. Reusable pieces: the attributed quote box, the weighted-question → score ticket, the printed arithmetic line, the band pill system (green / amber / red) and the self-test strip.

Source build: `builds/tools/echallan-sms-verifier/index.html`
