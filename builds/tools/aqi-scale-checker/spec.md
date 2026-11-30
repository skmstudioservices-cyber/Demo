# Build spec — Two Delhies: the CPCB vs US AQI scale converter

- **Site:** airqualitynearme (primary), bharatlive (secondary embed)
- **Concept:** "Why your phone says 464 and CPCB says 285 — the two-scale AQI converter"
- **Type:** Portfolio asset · **Tier:** T0/T4 hybrid (breaking numbers, structural question) · **Verdict:** SHIP NOW
- **Score:** 39/45 · **Window:** evergreen through the winter AQI season; refresh daily while GRAP is live
- **Money page:** air purifier CADR calculator and the air purifier running-cost board on airqualitynearme, plus city AQI pages carrying purifier affiliate

## Page structure, section by section

1. **Hero.** Headline: "Why your phone says 464 and CPCB says 285". Sub: two official scales, same air, one converter. No login, no cookies, no network calls.
2. **The converter.** One input (PM2.5 24-hour average in µg/m³) with a slider. Two output boxes: CPCB NAQI sub-index and US EPA AQI, each with its band and a colour. Below them: the point gap in plain words.
3. **GRAP stage line.** Derived from the CPCB sub-index only, because GRAP is keyed to India's NAQI, not to a US reading. Stages I–IV, with the headline restriction for each.
4. **Today's published readings table.** Five rows, each with publisher, time and scale. This is the section journalists screenshot.
5. **The formula block.** Both breakpoint tables in full, plus one worked sample with the arithmetic shown.
6. **Three things this page will not do.** Honesty block: cannot invert an index into a concentration; will not call 285 safe; will not average away the worst monitor.
7. **FAQ (schema-marked).** Seven questions, below.
8. **Internal links.** Station board, outdoor-window tool, purifier CADR calculator, purifier running-cost board, city AQI pages.

## Data table — columns and sources

| Column | Source | Cadence |
|---|---|---|
| PM2.5 concentration (µg/m³), 24-h | CPCB CAAQMS station feed, published per station | hourly |
| CPCB city mean NAQI | CPCB daily bulletin | daily |
| Worst-monitor NAQI | CPCB station feed, max of reporting stations | hourly |
| US AQI citywide | AQI.in (third-party, US EPA scale) — labelled as third party | hourly |
| GRAP stage in force | CAQM orders and PIB releases | on order |
| Breakpoints, India | CPCB National Air Quality Index technical document, PM2.5 24-h | static |
| Breakpoints, US | US EPA AQI technical assistance document, PM2.5 24-h | static |

Never print a city figure without the hour it was read. The 19:00 IST snapshot is used because it is the hour the station board reads.

## Copy blocks

- **Headline:** Why your phone says 464 and CPCB says 285
- **Subhead:** Two official scales, one city, the same morning. Enter a PM2.5 number and see both — plus the GRAP stage the Indian number actually triggers.
- **The quotable line:** *A CPCB reading of 285 is "Poor" in India and "Very Unhealthy" on the scale most phones use. Same air, two words, and only one of them makes you open a purifier.*
- **CTA:** "Check your city's worst monitor →" (station board) and "Size the purifier your room actually needs →" (CADR calculator).

## SEO

- **Title:** AQI Scale Converter | Why CPCB Says 285 and Your Phone Says 464
- **Meta description:** Two official AQI scales read the same air. Enter PM2.5 and see the CPCB and US EPA numbers, both bands, and the GRAP stage the Indian reading triggers.
- **Schema:** `WebApplication` for the converter, `FAQPage` for the seven questions, `Dataset` for the readings table with `temporalCoverage` set to the snapshot hour.
- **Crawlability:** static HTML, all content in the DOM before JavaScript runs, no client-side rendering, an `llms.txt` entry naming the breakpoint sources.

## FAQ block

1. Why does my phone show a much higher AQI than CPCB? — Different scale (US EPA vs India's NAQI), different averaging window, often a different monitor.
2. Which AQI does Google show for Delhi? — Google surfaces multiple providers; the scale is stated per card. Check which one before quoting it.
3. Is 285 a "Poor" AQI? — Yes on India's scale, where Poor is 201–300. On the US scale the same concentration reads far worse.
4. What is GRAP Stage II? — The second of four CAQM stages, triggered at NAQI 301, carrying restrictions on coal, firewood and generators.
5. Can I convert an AQI number into PM2.5? — Not reliably; an index is a band. Enter the concentration instead.
6. Why does the city average differ from my locality? — A mean of 40+ monitors hides the worst one.
7. Does this page store my input? — No. Everything runs in the browser.

## Outreach list

| Outlet / person | Why they would cite it |
|---|---|
| Down To Earth (environment desk) | Runs scale-confusion explainers every winter; needs a citable converter |
| The Hindu data team | Published the GRAP/NAQI distinction repeatedly; would link a breakpoint table |
| Factly / Boom Live | Fact-check viral AQI screenshots; need the scale line in one sentence |
| Swechha (swechha.in/now/air) | Publishes all-city CPCB snapshots; a converter is the natural companion link |
| goodairapp.com | Tracks GRAP orders; complementary, not competing |
| r/delhi, r/india weather threads | Screenshot-driven; the readings table travels |
| X accounts of AQI bot builders | A stable formula block they can reuse |

## Effort

6 hours: 2 to build the converter and readings table, 2 for the copy and FAQ, 1 for schema and llms.txt, 1 for the station-board cross-links.
