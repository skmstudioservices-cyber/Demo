# Build spec — Which GRAP stage is Delhi actually in?

**Slug** `grap-stage-gap` · **Type** tracker · **Target site** airqualitynearme → `/delhi-grap-stage/`
**Tier** T0 · **Score** 36/45 · **Verdict** SHIP NOW · **Built** 7 December 2026, 09:10 IST
**Publish by** 7 December 2026 (today) · **Hard stop** 28 February 2027 (end of the GRAP season)

---

## The one-line pitch

Delhi's city average this morning says GRAP Stage I. The order in force says Stage II. This board keeps the two numbers side by side, station by station, so the answer to "what stage are we in" stops depending on which page you opened.

**The quotable statistic:** 14 of Delhi's 57 working monitors were in 'Very Poor' on the morning of 7 December 2026 while the city average sat at 277 in 'Poor' — one stage apart, on the same morning, in the same city.

---

## Why this is not just another AQI page

Every outlet publishes the daily AQI number. Almost none publishes the GRAP stage that number triggers next to the stage actually in force. The gap between them is the story, and it is invisible on both official pages: CPCB gives you 277, DPCC's post gives you "Stage II", and the IITM forecast page labelled the same morning "Poor – GRAP 1".

A board that holds both, and scores the gap, is the page a journalist quotes when they write "Delhi's air improved to 'Poor' today but Stage II restrictions remain".

---

## Page structure, section by section

### 1. Masthead
`airqualitynearme` · GRAP stage board · readings timestamp. Right-aligned: the exact read time (07:00 IST) and the read date, so the page can never be mistaken for a live feed.

### 2. Hero — the two numbers
Two panes, side by side on desktop, stacked on mobile.

- **Left:** CPCB city average **277**, band 'Poor', the line "implies Stage I". Sub-line carries the day-on-day move (−52 against Sunday 07:00) and the PM2.5 lead-pollutant count (52 of 57).
- **Right:** the order in force, **Stage II**, DPCC's own range for it (301–400), restated 6 December 2026.

### 3. The gap bar
One sentence of interpretation and one line of method. This is the block that gets screenshotted.

> Gap: one stage. The number released this morning would put Delhi in Stage I. The order still in force is Stage II. Nothing in either announcement says when the downgrade happens.

### 4. The calculator
An AQI input plus slider (0–500). Outputs four rows and a verdict sentence:

| Output | Rule |
|---|---|
| CPCB category | 0–50 Good, 51–100 Satisfactory, 101–200 Moderate, 201–300 Poor, 301–400 Very Poor, 401–450 Severe, 451+ Severe Plus |
| Stage the band triggers | 0 for ≤200, 1 for 201–300, 2 for 301–400, 3 for 401–450, 4 for 451+ |
| Stage in force today | fixed at 2, sourced and dated on the page |
| Gap | stage in force − stage implied |

The verdict sentence changes with the sign of the gap, because the two directions mean different things: a positive gap is the ordinary lag on the way down; a negative gap means restrictions are behind the air and the next review will tighten them.

**Worked example, printed in the spec so it can be checked:** AQI 277 → band 'Poor' → stage 1. Stage in force 2. Gap = 2 − 1 = **+1**. Enter 382 (Sirifort) → 'Very Poor' → stage 2 → gap 2 − 2 = **0**. Enter 186 (Burari) → 'Moderate' → stage 0 → gap **+2**.

### 5. Station table
Every station named in the 7 December morning report, with its AQI, its band, the stage its band implies, and its distance from the city average. Sorted worst first. 21 rows shown; the source lists 14 'Very Poor', 40 'Poor' and 3 'Moderate' across 57 working monitors, and the page says so rather than implying the 21 rows are the whole city.

### 6. The four stages
DPCC's own ranges and what each stage switches on. The Stage II row is the one that answers the search "what are GRAP 2 restrictions" — it names higher parking fees, staggered office timings, stricter construction dust rules and electric heaters for support staff.

### 7. Method
Four cards: the number, the order, the mapping, the gap. Then a numbered source list with full URLs and timestamps.

### 8. FAQ
Four questions, each phrased the way a person types it:
1. Is GRAP Stage II still in force in Delhi today?
2. Why does the AQI say 277 but the rules say 'Very Poor'?
3. Does Stage II mean higher parking charges?
4. Which part of Delhi is worst this morning?

---

## Copy blocks

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome)**
`GRAP stage in Delhi today | Is it Stage I or Stage II — checked against the 7am AQI`

**Meta description (155 chars)**
`Delhi's AQI was 277 at 7am — Stage I by the number. Stage II is still in force by order. Both, station by station, with the stage each reading triggers.`

**H1**
`Delhi's average says Stage I. The order says Stage II.`

**Dek**
`Both are official. The CPCB city average at 7am was 277 — the 'Poor' band, which maps to GRAP Stage I. But the GRAP Stage II invoked on 2 November is still in force across Delhi-NCR.`

**Quotable line (for the outreach email and the schema description)**
`Fourteen of Delhi's 57 working monitors were in 'Very Poor' this morning while the city average sat in 'Poor' — one GRAP stage apart, in the same city, at the same hour.`

**CTA**
`Get the 7am reading and the stage in force, every morning, for your city.`

---

## Schema markup

`Dataset` with `temporalCoverage: 2026-12-07`, `spatialCoverage: Delhi`, `variableMeasured: Air Quality Index`, and a `citation` array of the five sources. Plus `FAQPage` on the four questions, and `BreadcrumbList`. Do not mark up a live reading as `Event` — it is a measurement, not an occurrence.

---

## Internal links to money pages

- → airqualitynearme city pages for the other 14 cities (the board's own parent)
- → `carparkingnearme` Delhi pages (Stage II raises parking fees — the one Stage II measure with a direct commercial page in the portfolio)
- → `parksnearme` (the "is it safe to run outside" query)
- → `hospitalsnearme` (only as a neutral facility link, never with health advice)

---

## Named outreach list

| Who | Why they would care |
|---|---|
| Delhi bureau reporters at The Hindu, Indian Express, Hindustan Times | They write the daily AQI story and the "stage stays" line; a two-number board is a ready graphic |
| Down To Earth | Environmental desk covers CAQM process, not just numbers |
| Carbon Copy | Climate newsletter that explains policy mechanics |
| Respirer Living Sciences / Urban Emissions blogs | AQI data specialists who link to good data pages |
| r/delhi and r/india weekly air-quality threads | Where the "is it stage 1 or 2" question is actually asked |
| Delhi NGO comms (CSE, Chintan) | They publish the stage explainer every winter and cite numbers |

Send the link with the one quotable line and the two numbers. No attachment, no PDF.

---

## Data table and sources

| Field | Value | Source | Date/time |
|---|---|---|---|
| Delhi city average AQI | 277 | CPCB via ABP Live | 7 Dec 2026, 07:00 IST |
| Day-on-day change | −52 | ABP Live | 7 Dec 2026, 08:36 IST |
| Monitors working | 57 of 59 | ABP Live | 7 Dec 2026 |
| PM2.5 lead pollutant at | 52 of 57 | ABP Live | 7 Dec 2026 |
| Stations 'Very Poor' | 14 | ABP Live / The New Smill | 7 Dec 2026 |
| Stations 'Poor' / 'Moderate' | 40 / 3 | The New Smill | 7 Dec 2026 |
| Highest station | Sirifort 382 | ABP Live | 7 Dec 2026 |
| Lowest stations | Burari 186, Lodhi Road 191, IGI T3 194 | ABP Live | 7 Dec 2026 |
| Stage in force | II | DPCC post | 6 Dec 2026, 19:26 IST |
| Stage ranges | I 201–300, II 301–400, III 401–450, IV 451+ | DPCC | 6 Dec 2026 |
| Stage II first invoked | daily average 324 | CAQM press release | 2 Nov 2026 |
| Forecast page label | "Poor – GRAP 1" | IITM EWS | 7 Dec 2026, 08:00 IST |
| Non-BS6 ban window | 1 Nov 2026 – 31 Jan 2027 | The Hindu | 4 Nov 2026 |

**Refresh routine:** one fetch of the CPCB daily bulletin and one of the DPCC/CAQM posts each morning at 07:30 IST. Update the two hero numbers, the station table and the gap. Never auto-publish a stage change — the stage changes by order, and the order is a document, not a feed.

---

## Risk line

Air quality is a public-health-adjacent topic. This page states measured numbers and published orders only. It gives no health advice, recommends no mask or purifier by brand, and never characterises the government's response as a failure. Attribute every stage claim to DPCC or CAQM by name and date. If CPCB and DPCC disagree, print both and say who said what.
