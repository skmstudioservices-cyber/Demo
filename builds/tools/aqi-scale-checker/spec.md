# Build spec — Two Delhies: the CPCB vs US AQI scale converter

- **Slug:** `aqi-scale-checker`
- **Build type:** `tools` (a converter — it computes)
- **Target site:** `airqualitynearme`
- **Target URL path:** `/aqi-scale-converter/`
- **Tier:** T0 breaking → T3 recurring (the page is built for the November–January smog season and refreshed every year)
- **Window:** 120 days from 3 December 2026; hard stop 2 April 2027
- **Publish by:** 2026-12-05
- **Score:** 43/45 (raised from 42 on 3 Dec 2026 as the gap widened)
- **Status:** staging — owner promotes
- **Source trend:** Livemint, 3 December 2026, 7:17 am IST — https://www.livemint.com/news/india/delhi-aqi-today-capital-wakes-up-to-hazardous-air-as-pollution-index-hits-489-most-polluted-indian-city-hits-824-11796262118961.html

## One-line pitch

One PM2.5 reading, two official indices: see what the CPCB bulletin and the US EPA table make of the same air, the gap between them, and the GRAP stage the Indian number sits in.

## Forced connection

This works because airqualitynearme already shows AQI city by city, and the first question every visitor arrives with is why their phone disagrees with the government bulletin — a question the site currently answers only by implication.

---

## Page structure, section by section

### 1. Header
Kicker `AIR QUALITY · TWO OFFICIAL SCALES`. H1 "Two readings, one air". Sub-headline carries today's pair and the split of the gap (61 of 182 points is the scale).

### 2. Proof strip (above the fold)
Two cells side by side: CPCB 307 (very poor, city figure, 6 am) and US EPA 489 (hazardous, 6:41 am, PM2.5 320 µg/m³), with "same city / same hour" between them. This is the screenshot people share. Every figure carries its time.

### 3. Converter panel
- Pollutant toggle: PM2.5 / PM10 (both breakpoint tables are public; PM10 is what the "dust not smoke" question needs).
- Number input, 0–600, step 0.1.
- Slider, 0–500.
- Four presets: 60 (CPCB's own standard), 120 (top of Poor), 250 (floor of Severe), 320 (Delhi, 3 Dec 6:41 am).
- Twin band strips on a shared 0–500 µg/m³ axis with a moving marker — the visual argument that the band boundaries sit in different places.
- Two result cards, each printing its own arithmetic line.
- Gap line, signed, with the crossover explanation.
- GRAP line: stage implied by the CPCB value, plus the CAQM caveat.

### 4. "Why the two numbers differ"
The crossover section: below ~81 µg/m³ US reads higher; 81–282 CPCB reads higher; above ~282 US pulls ahead. This is the paragraph journalists will lift.

### 5. Breakpoint table
Both tables side by side for the selected pollutant, with the current reading's band highlighted.

### 6. Method
Formula written out, weights stated, CPCB truncation noted, "not a health verdict" line.

### 7. FAQ (5 questions)
Phone vs bulletin; is US AQI wrong for India; which number to quote; does GRAP start automatically; why PM10 is higher than PM2.5.

### 8. Sources footer
Six numbered sources with dates and links.

---

## Data table (columns and where each number comes from)

| Column | What it holds | Source | Cadence |
|---|---|---|---|
| `observed_at` | timestamp with IST offset | CPCB / AQI.in as reported | hourly |
| `city` | city name | CPCB CAAQMS feed | static list |
| `cpcb_city_mean` | CPCB's own city average AQI | CPCB daily bulletin | daily, afternoon |
| `cpcb_worst_monitor` | worst monitor AQI + station name | CPCB station feed | hourly |
| `cpcb_band` | Good / Satisfactory / Moderate / Poor / Very poor / Severe | derived | — |
| `us_aqi` | US EPA AQI, labelled third party | AQI.in via Livemint | hourly |
| `pm25` | µg/m³, 24-h average | CPCB station feed / AQI.in | hourly |
| `pm10` | µg/m³, 24-h average | CPCB station feed / AQI.in | hourly |
| `grap_stage` | stage in force, if any | CAQM orders, via PIB | on order |
| `source_url` | link to the article or bulletin | — | — |

**Static rows shipped with the prototype (all 3 December 2026 unless stated):**

| Time | Figure | Value | Source |
|---|---|---|---|
| 6:00 am | CPCB city AQI | 307 | Hindustan Times, 3 Dec 2026 |
| 4:00 pm 2 Dec | CPCB city AQI | 293 | Hindustan Times, 3 Dec 2026 |
| 1 Dec | CPCB daily bulletin | 284 | Hindustan Times, 3 Dec 2026 |
| 6:41 am | US AQI (AQI.in) | 489 | Livemint, 3 Dec 2026 |
| 6:41 am | PM2.5 / PM10 | 320 / 447 µg/m³ | Livemint, 3 Dec 2026 |
| 12:00 pm | CPCB worst monitor (Sirifort) / city mean | 394 / 311 | Swechha, 3 Dec 2026 |
| 11:00 am | GRAP stage in force | II | IITM AIRWISE-Delhi, 3 Dec 2026 |

---

## Copy blocks

**Headline:** Two readings, one air

**Sub-headline:** Two dashboards, one city, one hour. On the morning of 3 December 2026 AQI.in showed Delhi at 489 on the US scale (PM2.5 320 µg/m³); the CPCB bulletin showed 307. Convert that same 320 through both tables and you get 489 and 428 — so 61 of the 182 points are the scale, and the rest is what each figure averages.

**The quotable line:** *The same air reads 489 on the US scale and 428 on India's — and at 120 µg/m³ the direction reverses, with India's index 104 points ahead.*

**Call to action (primary):** Enter your PM2.5 reading → see both indices, both bands, and the GRAP stage.
**Call to action (secondary, below the converter):** "Check your city's reading on the airqualitynearme city pages."

**Proof line for outreach emails:** "We reproduced AQI.in's published 489 from its published 320 µg/m³ using the EPA table in force since May 2024 — the pre-2024 table gives 369."

---

## SEO

**Title (formula `Target Keyword | Benefit`):**
`CPCB vs US AQI: why your phone says 489 and CPCB says 307 | Converter`

**Meta description (154 chars):**
`One PM2.5 reading, two official indices. Convert µg/m³ to the CPCB national AQI and the US EPA AQI, see the gap, and find the GRAP stage.`

**H1:** Two readings, one air

**Compact keywords (from the Notion card, with demand evidence):**

| Keyword | Intent | Demand evidence |
|---|---|---|
| cpcb aqi vs us aqi | comparison, high intent | no volume source obtained; the query shape is screenshot-driven (card note, 2 Dec 2026) |
| aqi scale difference | comparison | same |
| why is my aqi 464 | diagnosis, screenshot-driven | card note, 2 Dec 2026 |
| aqi 285 meaning | band lookup | same |
| aqi 455 meaning | band lookup | new variant, 3 Dec 2026 |
| delhi aqi today live | news, high volume | same |
| aqi near me | local, routes to city pages | same |

No search-volume figure is printed here because none was obtained from a named source this run. Do not invent one.

**Schema (JSON-LD, three blocks):**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "CPCB vs US AQI scale converter",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "description": "Converts a PM2.5 or PM10 concentration into India's CPCB national AQI and the US EPA AQI, and states the GRAP stage the Indian value sits in."
    },
    {
      "@type": "Dataset",
      "name": "CPCB and US EPA PM2.5 / PM10 breakpoint tables",
      "creator": [
        { "@type": "Organization", "name": "Central Pollution Control Board, India" },
        { "@type": "Organization", "name": "US Environmental Protection Agency" }
      ],
      "datePublished": "2024-05-06",
      "license": "https://www.epa.gov/air-quality/aqi-breakpoints"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Why does my phone show a higher AQI than the CPCB bulletin?",
          "acceptedAnswer": { "@type": "Answer", "text": "Most apps report the US EPA index. At 320 µg/m³ of PM2.5 the US index reads 489 and India's CPCB index reads 428." } },
        { "@type": "Question", "name": "Is the US AQI wrong for India?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. It is a linear interpolation over a table built for American concentrations, revised on 6 May 2024. India's table was set in 2014 for Indian conditions." } },
        { "@type": "Question", "name": "Does a GRAP stage start automatically at AQI 301?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. Stages begin at 201, 301, 401 and above 450, but a stage is in force only when CAQM's GRAP sub-committee orders it." } },
        { "@type": "Question", "name": "Which AQI number should I quote?",
          "acceptedAnswer": { "@type": "Answer", "text": "Quote the one whose scale you name. Delhi's CPCB AQI and Delhi's US AQI are different numbers for the same air." } }
      ]
    }
  ]
}
```

---

## Internal links (money pages)

| Anchor | Destination | Why |
|---|---|---|
| "air purifier sizing calculator" | `/air-purifier-cadr/` | the buyer arrives asking "which purifier for AQI 400" |
| "purifier running cost" | `/purifier-running-cost/` | second-step intent, high conversion |
| "Delhi's station-by-station board" | `/delhi-aqi-station-board/` | keeps the visitor on site when they want their own locality |
| "why PM10 is higher than PM2.5" | `/pm25-pm10-ratio/` (build pending, card 429d732a…) | the dust-vs-smoke question |
| "your city's AQI page" | `/city/<slug>/` | 15 city pages, each carrying purifier affiliate |

---

## Named outreach list

| Who | Why they would care | The ask |
|---|---|---|
| **Factly** (fact-check desk) | they debunk AQI screenshots every winter; a citable converter ends the argument | "here is a permanent link that converts any reading" |
| **Down To Earth** (environment desk) | covers CPCB methodology critically; the 61-vs-121 split of the gap is a fresh angle | data note + embeddable table |
| **Swechha** (`swechha.in/now/air`) | already publishes worst-monitor vs city-mean; the scale question is the missing piece | reciprocal link, they cite the crossover |
| **AQI.in** | their number is the one being converted; being the reference for "what does 489 mean" helps them too | "we reproduce your 489 from your 320 — here is the table" |
| **r/delhi, r/india** winter air threads | screenshot-driven, high engagement, low effort | post the converter as a comment answer, not a link drop |
| **The News Mill / IPB News** | both published the 307-vs-308 hour-by-hour detail on 3 Dec | offer the converter as the explainer link |
| **goodairapp / local air-quality bloggers** | small sites that get the same "why is my number different" question | free embed of the breakpoint table with attribution |

---

## Promotion path

1. Rebuild in airqualitynearme's own stack and design — this hub file is the specification, not the production artefact.
2. Take title, meta and the three schema blocks from this spec.
3. Wire the live pair of readings at the top from the CPCB feed and a labelled third-party US-scale source; keep the static 3 Dec pair as the fallback when the feed is down.
4. Add `/aqi-scale-converter/` to the sitemap and link it from every city page.
5. Keep the crossover paragraph. It is the only thing on the page nobody else has.

## Risk line

Health topic. Present bands and government thresholds; never advise a person. Do not call any reading safe. Name the scale on every figure. GRAP restrictions are attributed to CAQM orders, never asserted as status. AQI.in figures are labelled third party.
