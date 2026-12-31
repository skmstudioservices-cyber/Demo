# Build spec — Cold wave checker (NEW NICHE: coldwavenearme)

**Concept:** Cold wave near me — the district alert board
**Site:** NEW NICHE (three name candidates below) · **Path:** `/` and `/checker/` · **Tier:** T3 recurring · **Score:** 38/45 · **Verdict:** PARK → building now because the window is open
**Window:** publish by 5 January 2027 · hard stop 28 February 2027 · revisit next season 15 November 2027
**Prototype:** `index.html` in this folder (self-contained, no external requests)
**Notion card:** https://app.notion.com/426d732a925f81da9bbefcdbcf8a5456

---

## The one-line pitch

Delhi's coldest morning of the season was a cold wave at two stations and not at the third — this page runs IMD's own four tests on your station's number and prints the arithmetic.

## Why this page, and why on this site

The query that trended was the Hindi one — "शीत लहर" (seet lahar) was running in India on 18 December 2026, and "cold wave" hit 10,000+ searches with a +600% break on 26 December 2026 (Trendomap Google Trends IN, 26 December 2026 — third-party estimate). Every result a searcher lands on is a weather app or a news story. Nobody publishes the **test**.

The forced-connection sentence: **this works because no site in the portfolio owns a temperature criterion, and a cold wave is the one weather question an Indian reader can settle with their own arithmetic.**

This is a NEW NICHE card. Three name candidates, all to be **checked at a registrar — none is assumed available**:

| Name | Extension | Why |
|---|---|---|
| `coldwavenearme` | `.in` | Clearest match to the query; identical to the naming pattern of the 45 near-me sites |
| `sheetlaharnearme` | `.in` | Hindi-first, broader seasonal reach — the phrase that actually trended |
| `coldalert` | `.in` | Short, tool-shaped, survives a year with no cold wave |

Register `coldwavenearme.in` first: the query is in English, the near-me naming pattern is already understood by the network's readers, and the domain says what the page does before the reader opens it.

**Fallback if no domain is registered in time:** the same page ships as an embeddable widget on the existing hazard sites — airqualitynearme (15 cities, live) and floodsnearme — and as a card on SKM Studio. The calculator does not need a domain.

## Page structure, section by section

1. **Dateline band** — a 2px ink rule across the top carrying two facts: the reading date (30 December 2026) and the words "IMD criteria, not a forecast". The second half is the disclaimer doing structural work — a reader who quotes the page cannot misquote it.
2. **Hero** — kicker, H1 "Delhi's coldest morning was a cold wave at two stations and not at the third", and a 1-sentence lede naming the four tests and the declaration rule. No image.
3. **Four-cell stat strip** — 2 of 5 stations; 2.8 °C Palam; −1.6 °C Safdarjung's departure; 2 days before IMD declares. Each cell is one number plus a mono caption. This answers "is this page for me" before the reader reaches an input.
4. **The checker** — six inputs and one verdict ticket, side by side.
   - Input: terrain (plains / hilly / coastal) — the three IMD threshold sets.
   - Input: minimum temperature today (°C).
   - Input: normal minimum for this date at this station (°C).
   - Input: maximum temperature today (°C) — optional, Cold Day test only.
   - Input: normal maximum (°C) — optional.
   - Input: stations in the sub-division meeting the criterion (1 / 2 / 3 / 4+).
   - Input: consecutive days the criterion has been met (1 / 2 / 3+).
   - Five one-tap presets: the 30 December 2026 readings for Palam, Ridge, Aya Nagar, Safdarjung, Lodhi Road.
   - Output: the verdict (No cold wave / Cold Day / Cold Wave / Severe Cold Wave / Severe Cold Day).
   - Output: the matching IMD warning level as a pill (Green / Yellow / Orange / Red), labelled a reading aid.
   - Output: a four-row pass/fail grid — tests A, B, C, D.
   - Output: a live arithmetic panel that substitutes the reader's own numbers.
   - Output: the declaration line — the 2-station, 2-consecutive-day rule, resolved against the two dropdowns.
5. **The five Delhi stations, 30 December 2026** — a real table, six columns, a verdict tag per row, recomputed on load from the same function the calculator uses.
6. **What the four colours mean** — IMD's four levels with the action each one asks for, quoted from the SOP.
7. **FAQ** — six `<details>` questions.
8. **Sources** — ten numbered, dated rows with full URLs, and a self-test strip that prints how many of its own assertions passed.

## The data table (columns and sources)

| Column | Value on 30 Dec 2026 | Source | Date |
|---|---|---|---|
| Palam minimum | 2.8 °C (city's lowest this season) | The Hindu; Times of India | 30 Dec 2026 |
| Safdarjung minimum | 5.2 °C (season's lowest minimum) | The Hindu; Times of India | 30 Dec 2026 |
| Ridge minimum | 3.4 °C | The Hindu; Times of India | 30 Dec 2026 |
| Aya Nagar minimum | 4.8 °C | The Hindu; Times of India | 30 Dec 2026 |
| Lodhi Road minimum | 5.3 °C | The Hindu; Times of India | 30 Dec 2026 |
| Safdarjung normal minimum, 27–31 Dec | 6.8 °C | IMD Daily Weather Report & Forecast Bulletin, New Delhi | issued 18 Dec 2026 |
| Safdarjung normal maximum, 27–31 Dec | 20.4 °C | IMD Daily Weather Report & Forecast Bulletin, New Delhi | issued 18 Dec 2026 |
| Cold wave criteria (departure and actual minimum) | −4.5 to −6.4 °C; −6.5 °C or less; ≤4 °C; ≤2 °C | IMD FAQ on Cold Wave; IMD SOP §7.3.2 | accessed 31 Dec 2026 |
| Hilly-region threshold | minimum 0 °C or less | IMD FAQ on Cold Wave | accessed 31 Dec 2026 |
| Coastal-station criterion | departure −4.5 °C or less and minimum 15 °C or less | IMD FAQ on Cold Wave | accessed 31 Dec 2026 |
| Cold Day / Severe Cold Day | maximum departure −4.5 to −6.4 °C / below −6.5 °C | IMD FAQ on Cold Wave | accessed 31 Dec 2026 |
| Declaration rule | 2 stations in a sub-division, 2 consecutive days, declared on the second day | IMD FAQ on Cold Wave | accessed 31 Dec 2026 |
| Warning levels 1–4 | Green / Yellow / Orange / Red | IMD SOP, March 2021, Table 10.6 | March 2021 |
| Delhi AQI on the same morning | 213 "poor"; 29 of 59 stations poor; Jahangirpuri 320 | Hindustan Times | 30 Dec 2026 |
| Fog warning for 31 Dec | IMD orange alert, very dense fog, Delhi / Haryana / Punjab | Akashvani News | 31 Dec 2026 |
| Search demand | "cold wave" 10,000+ searches, +600%, from 26 Dec | Trendomap (Google Trends IN) — third-party estimate | 26 Dec 2026 |

**Not fetched this run, and shown as "not fetched" rather than guessed:** the normal minimum for Palam, Ridge, Aya Nagar and Lodhi Road. Their verdicts therefore rest on the actual-minimum test alone, which needs no normal. Data Collector: pull the four normals from the IMD New Delhi bulletin's station pages before the page is promoted.

## Copy blocks

**Headline (H1):** Delhi's coldest morning was a cold wave at two stations and not at the third.

**Subhead:** IMD decides a cold wave with four tests and a declaration rule. Enter one station's minimum and its normal for the date — this page runs the tests, names the one you met, and prints the arithmetic.

**The quotable line (for a journalist to lift whole):**
> On 30 December 2026, Safdarjung recorded its lowest minimum of the season, 5.2 °C — and by IMD's own criteria it was not a cold wave, because the departure from the 6.8 °C normal was only −1.6 °C. Two kilometres away at Palam, 2.8 °C cleared the 4 °C actual-minimum line.

**Secondary quotable line:**
> A cold wave is declared when at least two stations in a meteorological sub-division meet the criterion on two consecutive days. One cold station is not a cold wave.

**Call to action (primary):** Check your station → /checker/ (the calculator sits above the fold on this page; the CTA is for the district page, which carries the reading).
**Call to action (secondary):** Get the alert when your district meets a criterion → email capture, one mail per alert, no daily digest.

## SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Cold Wave Near Me — Check IMD's Cold Wave Criteria` (47 characters)

**Meta description (152 characters):**
`Enter your station's minimum and its normal. This page runs IMD's cold wave tests — departure, actual minimum, cold day — and prints the arithmetic.`

**H1:** Delhi's coldest morning was a cold wave at two stations and not at the third.
**URL:** `/checker/` on the new niche domain; `/cold-wave-checker/` if it ships on SKM Studio.
**Canonical:** the checker page itself; the five station rows are not separate URLs — they are rows, not pages.

**Schema — `FAQPage` (the six questions), plus `WebApplication` for the checker:**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Cold wave checker",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "isAccessibleForFree": true,
      "description": "Applies India Meteorological Department's published cold wave criteria to one station's minimum temperature and its normal for the date, and prints the arithmetic.",
      "featureList": [
        "Departure-from-normal cold wave test",
        "Actual-minimum cold wave test, plains stations",
        "Coastal-station criterion",
        "Cold Day and Severe Cold Day test",
        "The 2-station, 2-consecutive-day declaration rule"
      ],
      "citation": "India Meteorological Department, FAQ on Cold Wave, https://mausam.imd.gov.in/pdfs/heatcolduser/faq.pdf"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is a 5.2 °C morning in Delhi a cold wave?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not at Safdarjung. On 30 December 2026 the minimum there was 5.2 °C against a normal of 6.8 °C for 27–31 December, a departure of −1.6 °C, short of the −4.5 °C the departure test needs. The actual-minimum test needs 4 °C or lower on the plains. The same morning was a cold wave at Palam (2.8 °C) and Ridge (3.4 °C)."
          }
        },
        {
          "@type": "Question",
          "name": "What are IMD's cold wave criteria?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cold wave is considered when the minimum temperature is 10 °C or less on the plains and 0 °C or less in hilly regions. By departure from normal, −4.5 °C to −6.4 °C is a cold wave and −6.5 °C or less is a severe cold wave. By actual minimum temperature, for plain stations only, 4 °C or lower is a cold wave and 2 °C or lower is a severe cold wave."
          }
        },
        {
          "@type": "Question",
          "name": "When does IMD declare a cold wave?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "When the criteria are met at least at two stations in a meteorological sub-division for at least two consecutive days. It is declared on the second day."
          }
        },
        {
          "@type": "Question",
          "name": "What is a Cold Day?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Cold Day uses the maximum temperature. With the minimum at 10 °C or less on the plains, a maximum-temperature departure of −4.5 °C to −6.4 °C is a Cold Day and below −6.5 °C is a Severe Cold Day."
          }
        },
        {
          "@type": "Question",
          "name": "What does a coastal station need for a cold wave?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "When the departure of the minimum temperature is −4.5 °C or less and the actual minimum is 15 °C or less. IMD's documents define no separate severe category for coastal stations."
          }
        },
        {
          "@type": "Question",
          "name": "Does this page issue a weather warning?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. It is an arithmetic check of IMD's published criteria against a number you type in. For the warning itself, read your station's bulletin on mausam.imd.gov.in."
          }
        }
      ]
    }
  ]
}
```

## Internal links (and where each one goes)

| From | To | Anchor |
|---|---|---|
| Checker result block, on a Red pill | the new niche's district page `/district/<slug>/` | "your district's alert" |
| Checker, under the colour table | airqualitynearme city page for the reader's city | "the AQI on the same morning" |
| Checker, footer | floodsnearme | "the other live hazard board" |
| Every district page | the checker | "run the test yourself" |
| Every district page | the email capture | "alert me when my district meets a criterion" |
| Widget embed (reuse path) | the 45 near-me pages | "cold wave alert for this district" |

Money pages: the district page's heater / blanket affiliate block, and the email alert list. Neither is a page the reader is pushed to from the checker itself — the checker earns the citation, the district page earns the click.

## Named outreach list

| Who | Why they would care | What to send them |
|---|---|---|
| **The Hindu — Delhi desk** | Their 30 December 2026 report carried all five station readings; the page turns their own numbers into a test | The quotable line plus the Safdarjung arithmetic |
| **Hindustan Times — Delhi weather** | Same morning's AQI and station copy; runs seasonal explainers | The four-colour table and the "why Safdarjung was not a cold wave" line |
| **Times of India — Delhi** | Reported the station readings on the same morning | The Palam 2.8 / Ridge 3.4 arithmetic |
| **Skymet Weather (blog + X)** | A private forecaster that publishes explainers; a criteria checker is a link they can cite without competing | The criteria table and the declaration rule |
| **Down To Earth — environment desk** | Covers IMD criteria and hazard-warning quality | The gap between a station reading and a sub-division declaration |
| **Factly / BOOM Live** | Fact-check desks answer "is it a cold wave?" every December | The calculator as the tool they link from a verdict |
| **Scroll.in — science** | Runs explainers on how official definitions work | The four-test structure |
| **r/delhi, r/india** | The readers arguing about whether 5.2 °C counts | One post: the table, the arithmetic, no self-promotion beyond the link |
| **Mongabay India** | Covers district-level hazard data | The district page, once Data Collector has the IMD feed |

**Do not pitch:** IMD itself, or any government body. The page cites them; it does not ask them for anything.

## AI visibility plan

- **The one quotable statistic:** "Safdarjung's 5.2 °C on 30 December 2026 was its lowest minimum of the season and still not a cold wave — the departure from the 6.8 °C normal was −1.6 °C."
- **The method paragraph** writes itself from the reader's own inputs (the arithmetic panel), so a quoting model cannot disagree with the page.
- **The table** is a real `<table>` with a `<caption>` and dated column headers — the shape a retrieval model extracts.
- **Schema:** FAQPage plus WebApplication, above.
- **Crawlable structure:** static HTML, no client-side rendering for the text, no external requests, no font CDN. Add `llms.txt` to the new niche domain listing the checker, the criteria and the source PDFs.
- **What the site needs:** a page per district once Data Collector has the IMD district warning feed; until then the single checker page carries the whole site.

## Money layer

- **Click path:** search → checker → verdict → "your district's alert" → district page → heater / blanket affiliate block.
- **Gating:** the checker is free, ungated, no email wall. The district alert is free; the email capture sits beside it ("one mail per alert, no daily digest"). Gating an arithmetic check destroys the citation, which is the point of the page.
- **Affiliate placement:** below the verdict, never above it. A room-heater comparison block earns its place in the ten minutes after a Red pill, not before.
- **Two adjacent businesses:** (1) a paid `coldwavenearme` district data feed for schools and event organisers; (2) a seasonal newsletter that fires only on declared cold waves, sold as a sponsorship to heater and blanket brands.
- **Two follow-ups that keep the page alive:** an annual refresh every November with the season's first declared cold wave; a sister page for the **heat wave** criteria, which use the same four-test shape and the same source documents.

## What not to do

- Do not state a district is on alert without the IMD bulletin. The page checks a number the reader types; it does not forecast.
- Do not use death counts, hospital figures or imagery of the cold. Brand safety: disaster-adjacent, public-safety utility only.
- Do not present the colour pill as an IMD alert. IMD assigns colour from likelihood and impact (SOP, March 2021), not from a criterion.
- Do not print a normal you have not fetched. Four stations on the board say "not fetched" on purpose.
- Do not give medical advice about cold exposure.
- Do not claim a domain is available. Check at a registrar.
