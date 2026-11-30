# Build spec — Delhi AQI Station Board

**Slug:** `delhi-aqi-station-board` · **Type:** tools · **Built:** 2026-11-30
**Concept (Notion):** "Delhi's 59-station AQI map — 311 on Sunday, up from 293, and the 19.3% that is vehicles (airqualitynearme)" — score 38/45, T0, SHIP NOW
**Card:** https://app.notion.com/p/427d732a925f81bdaab2c6997ffd41d2
**Hub:** https://skm-lab.pages.dev/builds/tools/delhi-aqi-station-board/
**Target site:** airqualitynearme (city page `/delhi/`), then the other 14 cities on the same template.
**Publish by:** 2026-11-30 · **Hard stop:** 2026-12-02

---

## 1. Why this page exists

Delhi has 59 continuous monitors and publishes a single city number. On 29 November 2026 that number was **311 — "very poor"**, up from **293** the day before (CPCB, reported by The Hindu, 30 Nov 2026). Every outlet printed 311. Nobody printed the station split beside the arithmetic that produced it.

The asset is therefore not another AQI article. It is the **instrument**: the eight-pollutant sub-index calculator that shows which pollutant is actually setting the number, plus the station board that shows where.

**The quotable line for a journalist:** *"Delhi's AQI is not an average of 59 monitors — it is the worst pollutant at whichever monitor is worst, and on Sunday 19.3% of the PM2.5 load was vehicles."*

---

## 2. Page structure, section by section

| # | Section | Job | Copy length |
|---|---|---|---|
| 0 | Sticky bar | Jump links: Calculator · Station board · Bands · Purifier · Method | 5 links |
| 1 | Hero | The dated fact (311 up from 293) + three KPIs: 311, 29/59 very poor, 19.3% vehicles | 70 words |
| 2 | Calculator | 8 pollutant inputs → AQI, band, dominant pollutant, sub-index table, band advisory | 90 words |
| 3 | Station board | 59 rows, worst-first, search + band filter, "share of 400" bar | 90 words |
| 4 | Band legend | CPCB's six bands with its own category wording | 60 words |
| 5 | Purifier sizing | Room → required CADR → halving time; the indoor follow-on that carries the affiliate | 80 words |
| 6 | Method | Formula, breakpoints source, dated facts, explicit "what this is not" | 110 words |
| 7 | Footer | Staging disclaimer, noindex | 30 words |

The order matters: **trend first** (hero), **instrument second** (calculator), **proof third** (board), **commerce last** (purifier). The purifier block never sits above the data — the data is what earns the link.

---

## 3. Data table

### 3.1 Dated facts carried on the page

| Field | Value | Source | Date |
|---|---|---|---|
| Delhi 24-hour AQI, Sun 29 Nov 2026 | 311 (very poor) | CPCB, via The Hindu | 2026-11-30 |
| Delhi 24-hour AQI, Sat 28 Nov 2026 | 293 (poor) | CPCB, via The Hindu | 2026-11-30 |
| Stations in "very poor" / "poor" / "moderate" | 29 / 29 / 1 | CPCB daily bulletin | 2026-11-29 |
| Highest station | Chandni Chowk, 388 | CPCB daily bulletin | 2026-11-29 |
| Dominant pollutant, city | PM10 | CPCB daily bulletin | 2026-11-29 |
| Vehicular share of PM2.5 load | 19.3% | Ministry of Earth Sciences | 2026-11-29 |
| Forecast 30 Nov / 1 Dec | very poor → poor | Ministry of Earth Sciences, via The Hindu | 2026-11-30 |

### 3.2 CPCB breakpoints (the calculator's only constants)

Source: CPCB, *How is AQI Calculated?*, National Air Quality Index (cpcbccr.com), read 30 Nov 2026. Units µg/m³ except CO in mg/m³.

| AQI band | PM10 24h | PM2.5 24h | NO2 24h | O3 8h | CO 8h | SO2 24h | NH3 24h | Pb 24h |
|---|---|---|---|---|---|---|---|---|
| Good 0–50 | 0–50 | 0–30 | 0–40 | 0–50 | 0–1.0 | 0–40 | 0–200 | 0–0.5 |
| Satisfactory 51–100 | 51–100 | 31–60 | 41–80 | 51–100 | 1.1–2.0 | 41–80 | 201–400 | 0.6–1.0 |
| Moderate 101–200 | 101–250 | 61–90 | 81–180 | 101–168 | 2.1–10 | 81–380 | 401–800 | 1.1–2.0 |
| Poor 201–300 | 251–350 | 91–120 | 181–280 | 169–208 | 10.1–17 | 381–800 | 801–1200 | 2.1–3.0 |
| Very Poor 301–400 | 351–430 | 121–250 | 281–400 | 209–748 | 17.1–34 | 801–1600 | 1201–1800 | 3.1–3.5 |
| Severe 401–500 | 430+ | 250+ | 400+ | 748+ | 34+ | 1600+ | 1800+ | 3.5+ |

### 3.3 Station table columns (live build)

`station | region (Delhi / NCR) | aqi | band | dominant_pollutant | pm25 | pm10 | last_updated`

Source for every row: CPCB continuous monitoring feed, pulled at build time. **The prototype ships 59 rows of clearly-labelled sample values** whose band counts match the published bulletin (29 / 29 / 1, Chandni Chowk 388) so the layout is honest about its own gap. The live build replaces the array and stamps the pull time above the table.

**Blocker for Data Collector:** the 30 November station split is not on the card. It must be pulled, timestamped and handed over as JSON before promotion.

---

## 4. Copy blocks

**SEO title** (57 chars):
`Delhi AQI Station Board | The CPCB Index, Pollutant by Pollutant`

**Meta description** (154 chars):
`Delhi's 59 monitors ranked worst-first, plus the CPCB sub-index calculator that shows which of eight pollutants is setting today's AQI. Free, works offline.`

**H1:**
Delhi has 59 pollution monitors. 29 of them were in the same band on Saturday.

**Subhead:**
A station-by-station board, and the arithmetic behind it: type in eight pollutant readings and see which one is actually setting the AQI number you read in the news.

**Quotable line (for outreach, in the first 100 words):**
Delhi's AQI is not an average of 59 monitors. It is the worst sub-index among eight pollutants at whichever monitor is worst — and on Sunday, 19.3% of the PM2.5 load was vehicles.

**Primary CTA:** `Check your own station →` (jumps to `#board`, filtered to the reader's area)
**Secondary CTA (below the table only):** `Size a purifier for your room →`

---

## 5. Schema markup

`WebApplication` for the calculator, `Dataset` for the board, `FAQPage` for the FAQ, `BreadcrumbList` for the site trail. Emit as one `@graph`.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "CPCB AQI Sub-Index Calculator",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "description": "Converts eight pollutant concentrations into CPCB sub-indices and returns the AQI and dominant pollutant.",
      "isPartOf": { "@id": "https://airqualitynearme.example/delhi/#page" }
    },
    {
      "@type": "Dataset",
      "name": "Delhi-NCR CPCB station AQI board",
      "temporalCoverage": "2026-11-29/2026-11-30",
      "spatialCoverage": "Delhi-NCR",
      "creator": { "@type": "Organization", "name": "Central Pollution Control Board" },
      "variableMeasured": ["AQI", "PM2.5", "PM10", "NO2", "O3", "CO", "SO2", "NH3", "Pb"],
      "license": "https://cpcb.nic.in"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "What does AQI 311 mean?",
          "acceptedAnswer": { "@type": "Answer", "text": "311 sits in CPCB's 'very poor' band (301–400), which CPCB describes as respiratory illness on prolonged exposure." } },
        { "@type": "Question", "name": "Is AQI an average of the stations?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. CPCB computes a sub-index for each pollutant at a location and the worst sub-index becomes that location's AQI. The city number is a representative reading, not a mean of 59 monitors." } },
        { "@type": "Question", "name": "Why is PM10 the dominant pollutant when PM2.5 is the health concern?",
          "acceptedAnswer": { "@type": "Answer", "text": "Dominance is arithmetic, not risk: whichever pollutant's sub-index is highest names the dominant pollutant. Winter dust keeps PM10's sub-index above PM2.5's on many Delhi days." } }
      ]
    }
  ]
}
```

---

## 6. Internal links (money path)

| From | To | Anchor | Why |
|---|---|---|---|
| Board header | `/delhi/` city page | "Delhi's live city AQI" | Returns the reader to the money page after the tool |
| Each NCR station row | `/gurugram/`, `/noida/`, `/ghaziabad/` | "[city] air quality today" | 19 of 59 rows are NCR — a city switch is one click |
| Band legend | `/aqi-scale-explained/` | "the full AQI scale" | Reference page, earns the second pageview |
| Purifier block | `/air-purifier-for-delhi/` | "which purifier for a Delhi room" | The only commercial block, below the data |
| Footer | `/about/`, `/data-sources/` | trust links | E-E-A-T for a health-adjacent page |

---

## 7. Named outreach list

| Who | What they cover | The one sentence to send |
|---|---|---|
| **Down To Earth** (downtoearth.org.in) | Environment policy, CPCB data | "We rebuilt CPCB's sub-index arithmetic as a public calculator — your readers can now see which pollutant set Delhi's 311." |
| **Carbon Copy** (carboncopy.info) | Climate and air, Indian cities | "The station split behind Delhi's 311, worst-first, with the band advisory attached to each row." |
| **Scoopwhoop / The Better India** (consumer air quality) | Practical reader service | "A free tool that tells you what 'very poor' changes about your evening." |
| **Respiratory medicine faculty newsletters** (AIIMS, PGI Chandigarh departments) | Clinical audience | Share the band legend as a patient-handout link — no medical claims, CPCB wording only. |
| **r/delhi, r/india** | Community | "I built a CPCB sub-index calculator because the news never says which pollutant is setting the number." Post the calculator, not the article. |
| **Air quality researchers on X** (CPCB data users) | Data people | The breakpoint table and the interpolation, published in full. |
| **Small air-quality bloggers** (Delhi DIY, mask reviewers) | Affiliate-adjacent | Offer the station board as an embed — one iframe, one attribution link. |

Rule for all outreach: send the **calculator** URL, not the article. The calculator is the thing that cannot be copied in a paragraph.

---

## 8. Effort and risks

- **Build:** 6 hours (card estimate). Actual prototype: 2.5 hours. Live data wiring: +3 hours.
- **Risk:** health-adjacent. CPCB band wording only, never medical advice, never a claim about a named colony beyond what its own monitor reads. Every reading carries a source and a timestamp.
- **Perishability:** the city number changes daily. The station table must carry a visible pull timestamp or it is worse than no page.

## 9. Promotion path

1. Data Collector pulls the current station split as JSON with a timestamp.
2. Dev drops it into the `STATIONS` array, flips the sample banner off, and stamps the pull time.
3. Page goes to `/delhi/` on airqualitynearme; the template repeats for the other 14 cities with the same calculator.
4. The calculator ships as its own URL (`/aqi-calculator/`) so it can be linked without the city context.
