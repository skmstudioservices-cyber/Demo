# Delhi's December AQI ledger, 2015-2026 — build spec

**Concept:** Delhi's December AQI ledger, 2015-2026 — how many "moderate or better" days each December actually had
**Site:** airqualitynearme
**Verdict:** SHIP NOW · **Score 38/45** · **Tier T0** · **Window 7 days**
**Built:** 9 December 2026 · **Data cut-off:** 8 December 2026, CPCB 24-hour average

---

## 1. The one-line pitch a journalist can quote

"Delhi's 8 December AQI of 130 was the cleanest December day since CPCB records begin in 2015 — and in three of the last five Decembers the city did not record a single moderate day at all."

## 2. Why this page exists

On 8 December 2026 Delhi's 24-hour average AQI settled at 130 (CPCB, via PTI, 8 December 2026). Every national outlet reported it as "cleanest December air in 11 years". Not one of them published the table that makes the claim checkable: how many December days in each year since 2015 were moderate or better, and what the month's lowest reading was.

That table is the asset. It is small, dated, sourced, and it is the exact object a reporter, a school, a municipal councillor or a parent needs in order to say "this is unusual" without guessing.

## 3. The quotable statistic and its arithmetic

- 8 December 2026: 24-hour average AQI **130**, band "moderate" (101-200).
- Previous lowest December reading on record: **139, on 28 December 2024** (PTI, 8 December 2026).
- Improvement: **139 − 130 = 9 points**, about **6.5%** lower than the previous record low.
- Stations reporting on 8 December: **58**. Of these, **43 moderate**, **13 satisfactory**, **2 poor**. Check: 43 + 13 + 2 = 58.
- The day before, 7 December: **194** (moderate), down from **344** on 6 December. Drop: **344 − 194 = 150 points** in 24 hours.
- December "moderate" day counts from CPCB records as reported by The Indian Express (8 December 2026): **2021 = 0, 2023 = 0, 2025 = 0, 2024 = 8**.
- December 2026 to date: **2 moderate days** (7 and 8 December) out of **9 December days elapsed** at the time of writing.

The honest caveat, which belongs in the page: this is a **weather-driven clean-out, not an emissions cut**. Sunil Dahiya of Envirocatalysts, quoted by Hindustan Times on 9 December 2026: PM2.5 fell from about 180 µg/m³ on Sunday to about 60 on Monday, because a dry north-westerly air mass kept the night air mixed instead of letting it settle under an inversion.

## 4. Page structure, section by section

1. **H1 + the answer in the first 40 words.** "Delhi's air on 8 December 2026 was the cleanest December day since records begin in 2015 — AQI 130, against a previous December low of 139 on 28 December 2024." Then the band and what it means.
2. **The 11-year ledger table.** One row per December, 2015-2026. Columns below. Every cell either has a source or says "not published — Data Collector".
3. **The wind, not the policy.** Three numbers: 14.1 km/h mean wind at Delhi Airport on 7 December (highest for the first eight days of December in 11 years, per meteorologist Navdeep Dahiya, quoted by HT 9 December 2026); ventilation index 17,500 m²/s on 7 December falling to 7,000 on 8 December; PM2.5 180 → 60 µg/m³.
4. **The six days that undo it.** AQEWS forecast, as reported by Business Standard on 8 December 2026: poor from 9 to 11 December and poor through the following six days; ventilation index 7,500 m²/s on 9 December falling to 4,500 on 10 and 11 December. The stated rule: below 6,000 m²/s with wind under 10 kmph is unfavourable for dispersion.
5. **The interactive band checker.** Type any AQI, get the CPCB band and the threshold arithmetic. This is the shareable object.
6. **What to do with a moderate day** — three actions, no health advice: the band, the forecast, and the CADR sizing calculator for a purifier.
7. **FAQ block** (see draft).
8. **Sources block**, one line per outlet with date.

## 5. The data table — columns and where each number comes from

| Column | Source | Status |
|---|---|---|
| Year | 2015-2026 | fixed |
| December lowest 24-hr AQI | CPCB daily bulletin, via PTI 8 Dec 2026 for 2015-2024 baselines | **partial** — only 2024 (139) and 2026 (130) are published |
| Date of that low | same | partial |
| Count of "moderate or better" December days | CPCB, via The Indian Express 8 Dec 2026 | **partial** — 2021=0, 2023=0, 2024=8, 2025=0 published; 2015-2020 and 2022 missing |
| Days in month with data | CPCB | **not published** — Data Collector |
| Peak December AQI that year | CPCB | **not published** — Data Collector |
| Mean December AQI | CPCB | **not published** — Data Collector |

**Data Collector job, 2-3 hours:** pull CPCB's daily AQI bulletin archive (cpcb.nic.in, "AQI bulletin" per day) for December 2015-2025, one row per day, Delhi city average. Fill the nine missing year rows. Until then the page publishes only the cells it can source and marks the rest as pending — a table with visible holes is honest; a table with invented cells is not.

## 6. Copy blocks

- **H1:** Delhi's December air, 2015 to 2026: every year's cleanest December day
- **Subhead:** On 8 December 2026 the city recorded AQI 130 — the lowest December reading since CPCB records begin in 2015. Here is the table behind that claim, and the six days that reverse it.
- **Quotable line (put in a callout, one sentence):** "In three of the last five Decembers — 2021, 2023 and 2025 — Delhi did not record a single day at moderate AQI or better."
- **CTA:** Check today's AQI in your city, then size a purifier for the room you actually sit in.

## 7. SEO

- **Title:** `Delhi AQI December 2026 | Cleanest December Air in 11 Years, by Year`
- **Meta description:** `Delhi recorded AQI 130 on 8 December 2026, the lowest December reading since 2015. The full year-by-year December table, the wind numbers behind it, and the six-day reversal forecast.`
- **Schema:** `Dataset` on the ledger table (name, temporalCoverage 2015/2026, spatialCoverage Delhi, creator CPCB, datePublished 2026-12-09), plus `FAQPage` on the FAQ block, plus `WebPage` with `dateModified`.

## 8. Internal links

- airqualitynearme Delhi city page (the money page) — anchor "Delhi AQI today"
- airqualitynearme Mumbai / Kolkata / Bengaluru city pages — anchor "AQI in your city"
- The CADR sizing calculator — anchor "size a purifier for your room"
- The November AQI index (already In build) — anchor "Delhi's November air, month by month"

## 9. Outreach list

| Who | Why they would care | Angle |
|---|---|---|
| Hindustan Times Delhi desk (Saloni Bhatia) | wrote the 9 December piece with the 11-year claim and no table | the table that makes the claim checkable |
| PTI Delhi bureau | broke the 130 figure on 8 December | a reusable year-by-year reference |
| The Indian Express Delhi desk | already published the 2021/2023/2025 zero-moderate-days figure | complete the series back to 2015 |
| Down To Earth | environment desk, runs data-led pieces | the weather-versus-emissions distinction in numbers |
| Envirocatalysts / Sunil Dahiya | source of the PM2.5 180→60 figure | a public ledger to point at |
| r/delhi | the exact audience that argues about AQI every December | "here is every December since 2015" |
| Delhi school WhatsApp groups / parent forums | school-air-quality decisions | one table, one band, one forecast |

## 10. AI visibility plan

- One quotable statistic in the first 40 words: AQI 130 on 8 December 2026, previous low 139 on 28 December 2024.
- A method paragraph stating: 24-hour average, CPCB daily bulletin, Delhi city average across 58 reporting stations, band thresholds as CPCB defines them.
- The table in real HTML `<table>` with `<caption>` and `<th scope>`, not an image.
- `Dataset` schema with `temporalCoverage` and `creator`, so an answer engine can attribute the series rather than the page.
- A plain-text `llms.txt` line on airqualitynearme pointing at this page as the December AQI reference.

## 11. Distribution

- On-site page on airqualitynearme, linked from the Delhi city page.
- One 60-second vertical cut: "AQI 130 — what that number actually means" using the band checker.
- Reddit answer in r/delhi on any "why is the air clean today" thread, linking the ledger, not the homepage.
- Newsletter line to the skmtools list: the band checker as a free tool.
- Outreach email to the three Delhi desks above, sent 9 December while the story is 24 hours old.

## 12. Risk

No health advice. The page states bands, thresholds and forecasts; it does not tell anyone whether to go outside, whether a mask works, or whether a purifier is medically necessary. The "cleanest in 11 years" claim is attributed to CPCB's bulletin as reported by PTI on 8 December 2026, and the page says plainly that CPCB's own archive is the primary source and is being filled in. The forecast is attributed to AQEWS via Business Standard, with the date, and labelled a forecast.
