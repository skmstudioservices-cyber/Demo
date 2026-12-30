# Build spec — Delhi's 2026 air in one table (the 226-day year)

- **Slug:** `delhi-2026-air-year-report-card`
- **Type:** `tools` (a report-card table plus a calculator that prints its own arithmetic)
- **Concept (Notion card):** The 226-day year — Delhi's 2026 air in one table, 187 against 200 and 209 (airqualitynearme)
- **Notion card:** https://app.notion.com/p/446d732a925f81ea8104d9e6a4678e85
- **Score / verdict:** 37 / 45 · BUILD NEXT · T1 · window 20 days
- **Built:** 2026-12-31 · **Publish by:** 2027-01-06 · **Hard stop:** 2027-01-19
- **Target site:** airqualitynearme → `/delhi/2026-report-card/`
- **Source trend:** https://www.hindustantimes.com/cities/delhi-news/delhi-records-226-clean-air-days-in-2026-annual-average-aqi-improves-to-187-govt-101798569835863.html (PTI via Hindustan Times, 30 December 2026, 00:13 IST)
- **Prototype:** `index.html` (self-contained, zero external requests, `noindex, nofollow`)

---

## 1. Why this page exists

The Delhi government's statement of 29 December 2026 put two numbers on the record for the first time: **226 clean air days in 2026** and an **average annual AQI of 187**, against 200 in 2025 and 209 in 2024 (PTI via Hindustan Times, 30 December 2026; NDTV, 30 December 2026).

Two days later the same story is still moving, and the two official counts in it do not agree — because they are not the same measure. The Delhi government counts **226 clean days over the full year**; CAQM's press release of 30 November 2026 counts **220 days at AQI 200 or below across January–November**, with an eleven-month average of **179**.

The page is the report card that holds both, says which body said what, and then does the arithmetic the headlines skip: what a clean day is worth as a share of the year, and what reaching an average of 170 would actually require.

**Forced connection:** airqualitynearme already runs the Delhi city page and the station board, so it can credibly own the annual air-quality report card for Delhi — and route the reader to today's station reading, where the purifier and mask affiliate sits.

---

## 2. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 0 | Top band | `airqualitynearme · Delhi · 2026 air report card` left, `Updated 31 December 2026` right, 1px rule | the stamp, before any headline |
| 1 | H1 + subhead | "**226 clean days**" — the number in the H1; subhead carries the 187 against 200 and 209, attributed to the Delhi government statement of 29 December 2026 | the answer in the first line, attributed |
| 2 | Four cells | 226 clean days · 187 annual average · 61.9 % of the year · 139 days not clean | the four numbers a reader needs before anything else, with the arithmetic in the label |
| 3 | Section 01 — the five-year table | CAQM January–November series 2022–2026: average AQI, days ≤200, days >200, days >400; a five-bar ribbon scaled to 201 | the comparable series, same eleven months each year |
| 4 | Section 02 — the two counts | 226 (Delhi govt, full year) against 220 (CAQM, Jan–Nov) side by side, plus the Delhi government's own 2024/2025/2026 annual table and a caveat box | the thing the headlines conflate; the credibility block |
| 5 | Section 03 — the calculator | six inputs (days, clean days, average AQI, target, days improved, points per day) → eight outputs, each printing its own formula | the link magnet and the reason to bookmark |
| 6 | Section 04 — the enforcement ledger | 10,059 notices and challans, ₹2.96 crore penalties, 6.45 lakh vehicle challans, 5,304 overage vehicles impounded, 780 inspections in 24 hours | the second half of the 29 December statement, in a dated table |
| 7 | Section 05 — sources | four numbered sources with dates and URLs, plus a 16-assertion self-test strip | the citation list and the checkable arithmetic |
| 8 | Footer | what the page is not (not a CPCB, CAQM or Delhi government page; no health advice; no "safe air" claim) + the next link | brand-safety line and the money path |

---

## 3. The data table (columns and sources)

### 3.1 The five-year series — CAQM, January to November

| Year | Jan–Nov avg AQI | Days ≤ 200 | Days > 200 | Days > 400 | Source |
|---|---|---|---|---|---|
| 2026 | 179 | 220 | 114 | 2 | CAQM press release, 30 Nov 2026 |
| 2025 | 187 | 200 | 134 | 3 | CAQM press release, 30 Nov 2026 |
| 2024 | 201 | 201 | 134 | 11 | CAQM press release, 30 Nov 2026 |
| 2023 | 190 | 206 | 128 | 12 | CAQM press release, 30 Nov 2026 |
| 2022 | 199 | 160 | 174 | 4 | CAQM press release, 30 Nov 2026 |

Also in the release: November 2026 monthly average **299**, against 354 in November 2025, 374 in November 2024, 373 in 2023, 321 in 2022 (CAQM, 30 November 2026).

### 3.2 The Delhi government's annual figures — statement of 29 December 2026

| Measure | 2026 | 2025 | 2024 | Source |
|---|---|---|---|---|
| Average annual AQI | 187 | 200 | 209 | Delhi govt statement, 29 Dec 2026 (PTI via HT, 30 Dec 2026) |
| AQI on 29 December | 172 | 401 | 225 | same |
| Clean air days | 226 | not stated | not stated | same |
| Anand Vihar AQI on 29 December | 113 | — | — | same |

### 3.3 The enforcement ledger — same statement

| Measure | Period | Figure |
|---|---|---|
| Notices and challans for pollution violations | since 1 Oct 2026 | 10,059 |
| Cumulative penalties | since 1 Oct 2026 | ₹2.96 crore |
| Vehicle challans | 2026 to 29 Dec | 6.45 lakh |
| Overage vehicles impounded | 2026 to 29 Dec | 5,304 |
| Inspections in the 24 hours to 29 December | 28–29 Dec 2026 | 780 |

### 3.4 CPCB AQI bands (as restated by The Hindu, 30 November 2026)

| AQI | Band |
|---|---|
| 0–50 | good |
| 51–100 | satisfactory |
| 101–200 | moderate |
| 201–300 | poor |
| 301–400 | very poor |
| 401–500 | severe |

CAQM's categories map onto these: "Good to Moderate" = daily average AQI ≤ 200; "Poor to Severe+" = > 200; "Severe to Severe+" = > 400.

### 3.5 The arithmetic the page computes

- `clean_share` = clean days ÷ days in the year → 226 ÷ 365 = **61.92 %**
- `days_not_clean` = days − clean days → 365 − 226 = **139**
- `point_days` = average AQI × days → 187 × 365 = **68,255**
- `target_point_days` = target × days → 170 × 365 = **62,050**
- `gap` = (average − target) × days → (187 − 170) × 365 = **6,205** (9.09 % of the year's total)
- `per_day` = average − target → **17.0** AQI points
- `days_at_100` = gap ÷ 100 → **62.05** days
- `what_if_average` = average − (days improved × points per day) ÷ days → 187 − 2,000 ÷ 365 = **181.52**

**Weights:** one clean day = 1 ÷ 365 = **0.274** percentage points of the year; one AQI point of the annual average = **365** point-days; one improved day at 100 points = 100 ÷ 365 = **0.274** AQI points off the annual average.

**Sample run:** days 365, clean 226, average 187, target 170 → share **61.92 %**, 139 days not clean, **68,255** point-days, 62,050 allowed at 170, **6,205** to cut (9.09 %), **17.0** points a day, **62.05** days at 100 points each; with 20 days improved by 100 points the average falls to **181.52** (−5.48). 16 of 16 self-test assertions pass.

---

## 4. Copy blocks

**H1:** 226 clean days
**Subhead (H1 strap):** Delhi's 2026 air, in one table — and the arithmetic behind 187

**Dek:** The Delhi government said on 29 December 2026 that Delhi recorded 226 clean air days in 2026 and that the year's average AQI fell to 187, from 200 in 2025 and 209 in 2024. Both are government statements, attributed. Below: the five-year table, the two clean-day counts that are not the same number, and a calculator for what a target would take.

**The quotable line (one sentence a journalist can lift):**
> Delhi's 2026 average AQI of 187 is the Delhi government's own figure and it sits beside a different official count — CAQM's 220 days at AQI 200 or below for January–November — because one is a full-year clean-day count and the other is an eleven-month threshold count.

**Second quotable line:**
> At an annual average of 187, Delhi would have to shed 6,205 AQI point-days — 17 points a day, or 62 days improved by 100 points each — to finish a year at 170.

**Call to action (in-page):** Set your own target in the calculator → then check today's reading.
**CTA to the money page:** "Today's Delhi AQI by station →" (airqualitynearme Delhi city page).

---

## 5. SEO

- **Target keyword:** delhi aqi 2026 average
- **SEO title** (`Target Keyword | Benefit or Searcher's Outcome`): **Delhi AQI 2026 average | 226 clean days and 187, in one table**
- **Meta description (154 chars):** Delhi recorded 226 clean air days in 2026 and an average AQI of 187, the Delhi government said on 29 December 2026. The table, the two counts, and the calculator.
- **Slug:** `/delhi/2026-report-card/`
- **H1:** 226 clean days
- **Secondary keywords:** delhi clean air days 2026 · delhi aqi 2025 vs 2026 · delhi aqi today · delhi pollution level today
- **Demand evidence:** none measurable. airqualitynearme has **no measurable Search Console footprint** (portfolio audit, 30 Nov 2026; the site is flagged in the 5 Dec 2026 portfolio note), and **no third-party volume figure was obtained on 30 Dec 2026 — so none is printed**. Plan the page as a link and affiliate asset, not a traffic-led one.

### Schema (JSON-LD, to sit in `<head>`)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "What was Delhi's average AQI in 2026?",
          "acceptedAnswer": { "@type": "Answer", "text": "The Delhi government said on 29 December 2026 that Delhi's average annual Air Quality Index for 2026 was 187, against 200 in 2025 and 209 in 2024. CAQM's press release of 30 November 2026 put the January-to-November 2026 average at 179, against 187 for the same eleven months of 2025. Both are official statements covering different periods." } },
        { "@type": "Question", "name": "How many clean air days did Delhi have in 2026?",
          "acceptedAnswer": { "@type": "Answer", "text": "The Delhi government said on 29 December 2026 that Delhi recorded 226 clean air days in 2026. CAQM separately reported 220 days at AQI 200 or below for January to November 2026. The two counts are not the same measure: one covers the full year on the Delhi government's clean-day definition, the other covers eleven months at a 200-or-below threshold." } },
        { "@type": "Question", "name": "Was Delhi's air better in 2026 than in 2025?",
          "acceptedAnswer": { "@type": "Answer", "text": "On both official series, yes. The Delhi government's annual average fell from 200 in 2025 to 187 in 2026. CAQM's January-to-November average fell from 187 to 179, and days at AQI 200 or below rose from 200 to 220, with days above 200 down from 134 to 114 and days above 400 down from 3 to 2." } },
        { "@type": "Question", "name": "What would Delhi need to average 170?",
          "acceptedAnswer": { "@type": "Answer", "text": "At a 365-day year and a 187 average, the year carries 68,255 AQI point-days. A 170 average allows 62,050, so the year would have to shed 6,205 point-days — 17 AQI points a day, or about 62 days each improved by 100 points." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "airqualitynearme", "item": "https://airqualitynearme.pages.dev/" },
        { "@type": "ListItem", "position": 2, "name": "Delhi", "item": "https://airqualitynearme.pages.dev/delhi/" },
        { "@type": "ListItem", "position": 3, "name": "Delhi 2026 air report card", "item": "https://airqualitynearme.pages.dev/delhi/2026-report-card/" }
      ]
    }
  ]
}
```

---

## 6. Internal links (and the money path)

| Link | Where it sits | Why |
|---|---|---|
| airqualitynearme Delhi city page — today's AQI by station | footer CTA, calculator verdict | the money page: the station board routes to the purifier and mask affiliate |
| `delhi-aqi-station-board` (Demo build) | section 01 footer | the 59-monitor board behind "today's Delhi AQI" |
| `aqi-city-rank-calculator` (Demo build) | section 01 | Delhi was the worst of 269 cities at 7am — the ranking companion |
| `aqi-scale-checker` (Demo build) | section 02 band table | the CPCB band lookup |
| `air-purifier-cadr` (Demo build) | section 03 footer | the purifier affiliate tool the traffic feeds |
| Delhi December AQI ledger (spec at `builds/delhi-december-aqi-ledger-spec.md`) | section 01 | the December-only view — link to it, do not repeat it |

Click path: report card → calculator → "today's Delhi AQI by station" → airqualitynearme Delhi city page → purifier / mask affiliate block.

---

## 7. Named outreach list

| Who | Why they would cite it | What to send |
|---|---|---|
| **PTI Delhi desk** | broke the 29 December 2026 statement this page is built on | the two-count explainer: 226 (full year, Delhi govt) vs 220 (Jan–Nov, CAQM) |
| **Hindustan Times Delhi** | published the 226 / 187 story on 30 December 2026 | the five-year CAQM table as an embeddable block |
| **NDTV Delhi** | carried the same statement on 30 December 2026 | the "one clean day = 0.274 percentage points" line |
| **The Hindu Delhi desk** | publishes the CPCB band definitions and CAQM coverage | the band table plus the day-count series |
| **CAQM / Delhi government press office** | the primary sources; cite only, do not pitch | n/a — attribution only |
| **Down To Earth, Mongabay India** | environment desks that cover air-quality data | the point-days calculator: 6,205 point-days to 170 |
| **r/delhi, r/india** | "was Delhi's air better this year" threads in the first week of January | the table, not the link |
| **Data journalism newsletters (India Data Portal, How India Lives)** | pick up public-data tables | the CSV-ready five-year series with sources |

---

## 8. Risk line

Low brand safety, moderate accuracy. **Both the 226 and the 187 are the Delhi government's claims, not a CPCB-published annual figure** — attribute them to the statement of 29 December 2026. **226 and CAQM's 220 are not the same measure** (full year vs January–November; clean days vs days at AQI ≤ 200) and must never be added or equated. **179 and 187 cover different periods** — 179 is January–November, 187 is the full year. No health advice, no "safe air" claim, no claim that the 2026 number is final (the statement says "so far this year", to 29 December). Every figure carries the body that issued it and its date.

---

## 9. Handoff

- **Data Collector:** pull the full text of the Delhi government statement and the CAQM press release of 30 November 2026 into the source file before publish; confirm the 226 is a full-year-to-29-December count; add the CPCB annual 2026 average when CPCB publishes it.
- **Design:** done in `designs/layouts/delhi-2026-air-year-report-card/` — the almanac page, frozen.
- **Dev:** publish at `airqualitynearme.pages.dev/delhi/2026-report-card/` in the site's Astro stack, add the FAQPage + BreadcrumbList JSON-LD from section 5, add to the sitemap, link from `/delhi/` and from the station board. Drop `noindex` only at that point.
- **Writer:** draft is publish-ready (`draft.md`) with the FAQ block.
- **Refresh cadence (T3):** re-check on 31 December 2027 and when CPCB publishes the annual 2026 average; the annual figure may be revised.
