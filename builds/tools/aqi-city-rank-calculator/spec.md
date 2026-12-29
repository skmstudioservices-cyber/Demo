# Build spec — Where would your city land in the CPCB 269-city AQI table?

**Slug** `aqi-city-rank-calculator` · **Type** tools · **Target site** airqualitynearme → `/delhi-aqi-city-rank/`
**Tier** T0 · **Score** 37/45 · **Verdict** BUILD NEXT · **Built** 29 December 2026, 06:50 IST
**Publish by** 30 December 2026 · **Hard stop** 15 March 2027 (end of the winter AQI season)

---

## The one-line pitch

Delhi was the highest of 269 cities in the CPCB's 7am dataset on 28 December 2026 — 333 against Sasaram's 332. This page takes any AQI number and prints the band, the place among the nine named cities, the gap to Delhi and the points to the next cleaner band.

**The quotable statistic:** Delhi's 333 was the highest of 269 cities at 7am on 28 December 2026 — one point above Sasaram (332) and 72 above Noida (261), in the same dataset, at the same hour.

**The one sentence a journalist quotes:** "The CPCB 7am dataset put Delhi top of 269 cities at 333; the same day's 4pm bulletin put it 13th of 268 at 274 — the gap between the two numbers is the whole story."

---

## Why this page exists

Every outlet ran the 269-city list on 28 December. None of them made it answerable: nobody can type their own city's number and see where it sits. The rank is a ladder with nine named rungs and 260 unnamed ones, and the reader's own number has no place on it.

A page that takes one input and returns four numbers — band, place, gap, drop — turns a news line into a tool, and a tool is what a resident, a parent and a reporter all need at 8am on a smog morning.

**Known constraint (say it in the build note):** airqualitynearme has no measurable Search Console footprint (portfolio note, 5 December 2026). This is a build-to-earn-demand page, not a defend-the-traffic page. Publish it as a block on the Delhi city page, not as a standalone thin page.

---

## Page structure, section by section

### 1. Masthead
`airqualitynearme` · CPCB 7am city table · 28 Dec 2026. Three stamps, right-aligned: the snapshot time (07:00 IST), the source and read time (Business Standard, 08:08 IST, 28 Dec 2026), and a computed snapshot age ("N days old") so the page can never be mistaken for a live feed.

### 2. Proof strip — three cells
- **269** cities measured in the CPCB 7am dataset
- **333** Delhi, rank 1 (coloured as the 'very poor' band)
- **332** Sasaram (Bihar), rank 2

### 3. The calculator
One input: a number 0–500, with a slider and five presets (Delhi 333, Sasaram 332, Noida 261, Faridabad 208, 120 · Moderate).

Four outputs, each printed with its arithmetic:

| Output | Rule |
|---|---|
| CPCB band | Good 0–50 · Satisfactory 51–100 · Moderate 101–200 · Poor 201–300 · Very poor 301–400 · Severe 401–500 |
| Place of 10 | `place = 1 + count(named city with AQI > x)` across the nine named cities; you are the tenth row; ties share a place |
| Gap to Delhi | `delta = x − 333` |
| Drop to next band | `drop = x − (band floor − 1)`, or 0 if already in Good |

Plus one verdict sentence that changes with the sign of the delta and the band.

**Worked example, printed here so it can be checked:** x = 261 (Noida) → band **Poor** (201–300); place = 1 + 5 cities above 261 = **6 of 10**; delta = 261 − 333 = **−72**; drop = 261 − 200 = **61** points to reach Moderate; Delhi's station share in Poor = 17/59 = **28.8%**.

### 4. The 9-city ladder
Every city the 28 December report named, sorted worst first, each with a 0–500 bar in its band colour. The reader's value is slotted in live as a highlighted "your city" row. Columns: place, city (state), AQI, bar.

### 5. Delhi's own 59 stations, same 7am
A stacked bar of the 59 valid readings: Severe 6 (10.2%), Very poor 35 (59.3%), Poor 17 (28.8%), Moderate 1 (1.7%). The band matching the reader's input stays at full opacity, the rest drop to 0.28. Below it, the seven named stations: Sonia Vihar 413, Nehru Nagar 412, Sirifort 412, Vivek Vihar 411, Wazirpur 403, Jahangirpuri 402, R K Puram 400.

### 6. Method
Five numbered lines carrying the formulas above, then a live self-check line — the page asserts 24 conditions on load and prints "24 / 24 checks pass".

### 7. FAQ — four questions in the searcher's words
1. Which city had the highest AQI in India on 28 December 2026?
2. Is an AQI of 333 safe?
3. Why does Delhi read 333 in one report and 274 in another?
4. How many of Delhi's stations were in the 'severe' band?

### 8. Sources
Numbered, full URLs, publication dates and times. No health advice anywhere on the page.

---

## Data table

### A. CPCB 7am dataset, 28 December 2026 — the nine named cities

| # | City | State | AQI 7am | CPCB band | Place |
|---|---|---|---|---|---|
| 1 | Delhi | Delhi | 333 | Very poor | 1 |
| 2 | Sasaram | Bihar | 332 | Very poor | 2 |
| 3 | Charkhi Dadri | Haryana | 325 | Very poor | 3 |
| 4 | Gopalganj | Bihar | 324 | Very poor | 4 |
| 5 | Gurugram | Haryana | 315 | Very poor | 5 |
| 6 | Noida | Uttar Pradesh | 261 | Poor | 6 |
| 7 | Ghaziabad | Uttar Pradesh | 222 | Poor | 7 |
| 8 | Greater Noida | Uttar Pradesh | 211 | Poor | 8 |
| 9 | Faridabad | Haryana | 208 | Poor | 9 |

Source for all nine rows and for the 269-city count: Business Standard, "Parts of Delhi receive rain, air quality remains very poor at AQI 333", published 07:58 IST, updated 08:08 IST, 28 December 2026 — https://www.business-standard.com/india-news/delhi-sees-rain-but-air-remains-very-poor-aqi-at-333-pm2-5-persists-126122800080_1.html

### B. Delhi's 59 stations, 7am 28 December 2026

| Band | Stations | Share of 59 |
|---|---|---|
| Severe (401–500) | 6 | 10.2% |
| Very poor (301–400) | 35 | 59.3% |
| Poor (201–300) | 17 | 28.8% |
| Moderate (101–200) | 1 | 1.7% |
| **Total** | **59** | **100%** |

Named stations: Sonia Vihar 413, Nehru Nagar 412, Sirifort 412, Vivek Vihar 411, Wazirpur 403, Jahangirpuri 402, R K Puram 400. Source: Business Standard, 28 December 2026, 08:08 IST (same article).

### C. Context rows (method and FAQ only, not in the calculator)

| Fact | Number | Source | Date |
|---|---|---|---|
| Delhi AQI, same hour, previous day | 312 at 7am, 27 Dec | Business Standard | 28 Dec 2026 |
| Delhi hourly AQI, 28 Dec | 336 at 7am; 334 at 8am | Hindustan Times Delhi pollution dashboard | 28 Dec 2026 |
| Delhi, CPCB daily bulletin (4pm) | 274, 'Poor', 13th worst of 268 cities | Hindustan Times Delhi pollution dashboard | 28 Dec 2026 |
| Top of the 4pm bulletin | Sasaram 377; Charkhi Dadri 307; Baran 293; Gopalganj 292; Supaul 292 | Hindustan Times | 28 Dec 2026 |
| Non-local share of Delhi's estimated pollution | 35%; Delhi transport 14.8%; Delhi industry 6.3% (AIRWISE-Delhi) | Business Standard | 28 Dec 2026 |
| GRAP stage bands | Stage II 'Very poor' = Delhi AQI 301–400 | CAQM GRAP, revision 29.09.2026 | 29 Sep 2026 |
| Delhi, 5am the next morning | 179–189, 'Moderate' (third-party CPCB-feed aggregators); 142 points down over three days | aqi-india.com, aqi247.com, Dainik Jagran | 29 Dec 2026, 05:00 IST |

**Two dataset counts, do not merge them:** the 7am dataset had **269** cities; the 4pm daily bulletin had **268**. The page names both and says which is which.

---

## Copy blocks

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome)**
`highest AQI city in India today | See your city's place in the CPCB 269-city table`

**H1**
Delhi was the worst of 269 cities at 7am. Where would yours have landed?

**Subhead**
One number in, four numbers out: the CPCB band, your place in the 9-city named table, the gap to Delhi's 333, and the points you would have to shed to reach the next cleaner band.

**The quotable line**
> Delhi's 333 was the highest of 269 cities at 7am on 28 December 2026 — one point above Sasaram and 72 above Noida, in the same dataset, at the same hour.

**Call to action (end of page, above the affiliate block)**
"Check your own city's number →" (routes to the airqualitynearme Delhi and NCR city pages)

**Meta description (155 characters)**
`Type your city's AQI: the CPCB band, your place in the 269-city 7am table of 28 Dec 2026, the gap to Delhi's 333 and the points to the next band.`

---

## Schema markup

`WebApplication` for the calculator, `FAQPage` for the four questions, `Dataset` for the snapshot, and `BreadcrumbList`. Suggested JSON-LD (drop into the Astro head):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "CPCB 269-city AQI rank calculator",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "url": "https://airqualitynearme.pages.dev/delhi-aqi-city-rank/",
      "description": "Enter an AQI value to get the CPCB band, the place among the nine cities named in the CPCB 7am dataset of 28 December 2026, the gap to Delhi's 333, and the points to the next cleaner band.",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" }
    },
    {
      "@type": "Dataset",
      "name": "CPCB 7am city AQI table, 28 December 2026 (nine named cities)",
      "datePublished": "2026-12-28",
      "creator": { "@type": "Organization", "name": "Central Pollution Control Board" },
      "isBasedOn": "https://www.business-standard.com/india-news/delhi-sees-rain-but-air-remains-very-poor-aqi-at-333-pm2-5-persists-126122800080_1.html",
      "temporalCoverage": "2026-12-28T07:00:00+05:30"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Which city had the highest AQI in India on 28 December 2026?", "acceptedAnswer": { "@type": "Answer", "text": "Delhi, at 333 in CPCB's 7am dataset of 269 cities. Sasaram in Bihar followed at 332 and Charkhi Dadri in Haryana at 325." } },
        { "@type": "Question", "name": "Why does Delhi read 333 in one report and 274 in another?", "acceptedAnswer": { "@type": "Answer", "text": "Different datasets. 333 was the 7am hourly figure; the daily bulletin published at 4pm that day put Delhi at 274, 13th worst of 268 cities." } },
        { "@type": "Question", "name": "How many of Delhi's stations were in the severe band at 7am on 28 December 2026?", "acceptedAnswer": { "@type": "Answer", "text": "Six of the 59 stations with valid readings: Sonia Vihar 413, Nehru Nagar 412, Sirifort 412, Vivek Vihar 411, Wazirpur 403 and Jahangirpuri 402." } }
      ]
    }
  ]
}
```

---

## Internal links (money pages first)

1. **airqualitynearme Delhi city page** — `/delhi/` — the money page (purifier and mask affiliate). The calculator sits above the affiliate blocks.
2. airqualitynearme NCR city pages — `/noida/`, `/ghaziabad/`, `/gurugram/`, `/faridabad/`, `/greater-noida/` — the same calculator with the city's own number pre-loaded.
3. airqualitynearme Gurugram page — `/gurugram/` — Gurugram was the only NCR city in the 'very poor' band at 7am (315).
4. `aqi-scale-checker` build (CPCB vs US EPA converter) — the natural "what does this number mean" follow-on.
5. `delhi-aqi-station-board` build — the station-level companion.
6. `grap-stage-gap` build — the GRAP stage board, for "what stage are we in" queries.

**Money layer.** Click path: search → Delhi city page → calculator → the affiliate block below the method section → purifier or mask listing. Free, not gated: the number is the product and the affiliate click is the conversion. Two adjacent paid ideas for the same audience: (a) a monthly "Delhi AQI rank history" report for schools and RWAs; (b) a school-run alert by email (the 6am number, band and place) as a paid newsletter tier. Follow-ups that keep the page alive after the snapshot decays: a daily auto-refresh of the same ladder from the CPCB feed, a year-on-year "was this morning worse than the same date last year" page, and a per-station rank page for Delhi's 59 monitors.

---

## Named outreach list

| Who | Why they would care |
|---|---|
| Business Standard (byline: Barkha Mathur, the 28 Dec 333 article) | Their 08:08 IST piece is the source; the calculator makes their own number usable and quotable |
| Hindustan Times, "The Air We Breathe" Delhi pollution dashboard | They already publish a 24-hour Delhi chart; a rank calculator is the missing companion and they ran the 268-city 4pm table |
| Indian Express Delhi desk | Ran the December smog run daily; wants a citable tool for the next "Delhi worst in the world" story |
| Down To Earth | Air-quality desk; links to tools that hold a dated table |
| The Wire Science | Publishes explainers on how the CPCB index is computed; a page that prints its own arithmetic fits |
| Scroll.in | Delhi beat, morning air stories |
| r/delhi and r/india (Delhi air quality threads) | Where the "is 333 bad" question is actually typed |
| IITM AIRWISE-Delhi (ews.tropmet.res.in) | They publish the forecast; the page cites their 35% non-local finding and could link back |
| Delhi RWA and parents' WhatsApp groups (via the Delhi page) | The 6am band is what they forward before the school run |
| Delhi-based air-quality X/Twitter accounts | Share the daily number; a rank line is more shareable than a number |

No outreach to CAQM or CPCB; no health claims; no named individual's conduct.

---

## Risk line

No health advice anywhere. Every band is CPCB's own definition, quoted. The snapshot is dated and timed to the minute and labelled as one morning's reading — a city rank moves hourly and the page says so. Never state a named bank-style claim about any person. The two CPCB dataset counts (269 at 7am, 268 at 4pm) are kept apart and attributed.
