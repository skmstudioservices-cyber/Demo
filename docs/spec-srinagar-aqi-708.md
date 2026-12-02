# Build spec — "What does AQI 708 mean?" (airqualitynearme)

**Concept:** The 708 explained — Srinagar's AQI is past the end of the scale
**Site:** airqualitynearme · **Tier:** T0 · **Window:** 6 days (snow arrives 4–5 Dec)
**Verdict:** BUILD NEXT · **Score:** 35/45 · **Effort:** 5 hours

## Why this page wins

Every winter, Indian cities print AQI numbers above 500, which is the top of the published US EPA table. Nobody explains where the extra points come from. The arithmetic is checkable, reproducible, and the same slope reproduces three separate published figures from 1 December 2026. That is a quotable statistic with a method paragraph — the two things AI answers and journalists both lift.

## Page structure, section by section

1. **Hero — the number and the sum.** H1: "What does AQI 708 mean? The Srinagar reading, decoded." Under it, the two-line formula: `AQI = 500 + (430 − 325.4) × 1.992 = 708.4`. One sentence: 325.4 µg/m³ is the last PM2.5 breakpoint; above it, apps extend the final slope.
2. **Same day, same city.** Six-row metric block: PM2.5 430, PM10 559, AQI from PM2.5 708, AQI from PM10 639, MLA-quoted 1014 (at PM2.5 584), 22 flights cancelled / 5 diverted.
3. **The converter (the asset).** Two inputs (PM2.5, PM10), output = the higher sub-index, with the arithmetic printed under the result and a comparison table against the day's published readings. Free, no gate, works offline.
4. **The scale table.** Six EPA bands plus an "off the table" row showing the +1.99 per µg/m³ continuation. State plainly that India's CPCB index uses different, lower banding — that is the second reason two screens disagree.
5. **Why the flights stopped.** AQI does not ground aircraft; visibility does. Table of minima: 1,000 m with ILS, 1,600–1,700 m without. Srinagar's ILS returned on 1 December after being out since April — and 22 flights were still cancelled.
6. **The disputed reading.** J&K PCB's figures are lower than the private trackers'. Both published. The page explains the arithmetic and does not adjudicate.
7. **What changes it.** Snow over the higher reaches 4–5 Dec and 7–8 Dec (Met Centre Srinagar). AQI collapses within a day of precipitation; say so, or the page looks broken by 6 December.
8. **Method paragraph.** Every source, dated. The extrapolation labelled as this page's arithmetic, with the three-figure reproduction test.
9. **FAQ block** (schema `FAQPage`).
10. **Internal links.** Delhi AQI board, the two-scale AQI converter card, the air purifier CADR calculator, the AQI-vehicle-share page, city pages for Srinagar/Jammu/Leh (to be created).

## Data table (columns and sources)

| Column | Source | Date |
|---|---|---|
| PM2.5 / PM10 / AQI 708, Srinagar | The Hindu, 1 Dec 2026 | 2026-12-01 |
| AQI 1014 at PM2.5 584 (MLA quote, attributed) | The Hindu / News9live, 1 Dec 2026 | 2026-12-01 |
| 39 of 60 movements, 22 cancelled, 5 diverted, airline split | KNO, 1 Dec 2026; Greater Kashmir, 2 Dec 2026 | 2026-12-01/02 |
| ILS 1,000 m vs 1,600–1,700 m | Greater Kashmir (AAI official), 2 Dec 2026 | 2026-12-02 |
| Snow 4–5 Dec, 7–8 Dec | Met Centre Srinagar via The Hindu | 2026-12-01 |
| EPA breakpoints | US EPA AQI technical assistance document, 2018 tables | n/a |

## Copy blocks

- **SEO title:** `AQI 708 Meaning: How Srinagar Hit 708 and Why the Scale Stops at 500 | Air Quality Near Me`
- **Meta description:** `Srinagar's AQI read 708 on 1 December 2026. The published scale stops at 500 — here is the exact arithmetic that produces 708, 1014 and 639 from the same day's PM2.5 and PM10.`
- **Quotable line:** "An AQI above 500 is not a different scale. It is the last published breakpoint, extended by 1.99 index points per microgram."
- **CTA:** "Check your own city's AQI — and what the number would be on the other scale."

## Schema

`WebPage` + `Dataset` (the breakpoint table) + `FAQPage` (six questions: what does AQI 708 mean; is 708 possible; why does my app show 708 and CPCB 285; does AQI cancel flights; what is the highest AQI ever recorded in India; when will Srinagar's air clear). Add `dateModified` and `citation` to the two primary sources.

## Outreach list

| Who | Why they would cite it |
|---|---|
| Greater Kashmir, Kashmir Observer | They have the flight counts but no arithmetic; this page gives the number a meaning. |
| The Hindu (J&K bureau) | The piece they published raised the 708/1014 gap and left it unexplained. |
| Down To Earth, Mongabay India | Environment desks need the scale explanation every winter. |
| Delhi-based AQI accounts on X (e.g. air-quality trackers) | They post 600+ numbers daily with no scale note. |
| r/kashmir, r/india weekly air-quality threads | The converter answers the recurring "why is this number different" reply. |
| Weather-app community forums | The "why does my app show 1000+" question recurs each winter. |

## Money layer

Click path: hero → converter → "your city's board" → city page → purifier CADR calculator → affiliate (purifier, mask) and mapsnearme listing upsell. Free with no gate: the converter is the link magnet, and gating it kills the citation. Email capture on "alert me when my city crosses 300".
