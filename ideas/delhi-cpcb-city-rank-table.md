# Delhi is the worst of 269 cities at 7am — the CPCB city-rank table (airqualitynearme)

**Verdict:** PARK · **Original score:** 37/45 · **Revival:** 5/10 · **Tier:** T0 · **Window:** 5 days
**Notion card:** https://app.notion.com/p/444d732a925f8164ab59ebd5df699c6d
**Source trend:** https://www.business-standard.com/india-news/delhi-sees-rain-but-air-remains-very-poor-aqi-at-333-pm2-5-persists-126122800080_1.html (2026-12-28)

## Where it would live

airqualitynearme — the Delhi city page (purifier and mask affiliate).

## What it is

Pull the CPCB 7am IST city table (269 rows), sort, show the top 20 plus the reader's own city, and print the snapshot time and CPCB's own band definitions. One ranked row above the fold on the Delhi page.

## How to build it

Data Collector pulls the CPCB 7am city table and the 59 Delhi station rows with timestamps; Design adds one ranked row above the existing Delhi page. 2 hours once the table is in hand.

## Effort

2 hours.

## How it earns

airqualitynearme Delhi city page — purifier and mask affiliate. The 269-city rank row sits above the fold, above the affiliate blocks.

## Pros

The numbers are official, dated and already public: Delhi 333 against Sasaram's 332, Charkhi Dadri 325, Gopalganj 324, Gurugram 315, Noida 261 (Business Standard 08:08 IST, 28 Dec 2026). A rank column is the cheapest new thing to add to a page that already holds the data.

## Cons

The rank moves hourly, so the page is wrong by lunchtime unless it is re-pulled daily. No Search Console impressions on airqualitynearme to build on. Every national outlet ran the same 269-city list on 28 Dec, so the uncrowded score is low.

## The fix

Do not build it as a page. Build it as a daily morning row inside the Delhi city page template, refreshed by the same cron that already pulls the AQI feed, with the snapshot time printed.

## reuse_as

A dated reference table — the top 20 of the CPCB 7am city table, with the snapshot time — which is the version a journalist lifts on a smog morning.

## Revisit after

2027-10-15

## Keywords

highest aqi city in india today | delhi aqi 333 meaning | most polluted city in india today | aqi 333 safe or not | delhi aqi vs noida today. No volume figure claimed: no named volume source obtained.

## Data needed

CPCB 7am IST dataset 28 Dec 2026: 269 cities; Delhi 333; Sasaram 332; Charkhi Dadri 325; Gopalganj 324; Gurugram 315; Noida 261; Ghaziabad 222; Greater Noida 211; Faridabad 208. Delhi's 59 stations: 6 severe, 35 very poor, 17 poor, 1 moderate; Sonia Vihar 413, Nehru Nagar 412, Sirifort 412, Vivek Vihar 411, Wazirpur 403, Jahangirpuri 402, R K Puram 400. GRAP Stage II in force (CAQM). Sources: Business Standard 08:08 IST and Hindustan Times 08:17 IST, 28 Dec 2026.

## Risk

No health advice. Print the snapshot time (7am IST, 28 Dec 2026) and CPCB's own band definitions; a city rank moves hourly, so label it as one morning's snapshot.

## Why it was parked on 28 December 2026

5 — right shape, wrong half-life. A city-rank row is a two-hour job on the existing Delhi page and the CPCB 7am table is public, but the snapshot is dead by evening and airqualitynearme still has no measurable Search Console footprint (portfolio note, 5 Dec 2026), so there is no demand to defend and no rank to keep. Passed over on 28 Dec 2026 because the UP Ayushman card board scored the same 37 with a 21-day window against this card's 5 days.

## Built

Built 29 December 2026 as `builds/tools/aqi-city-rank-calculator/` — a rank calculator (CPCB band, place of ten among the nine named cities, gap to Delhi's 333, drop to the next band, Delhi's 59-station band share). Staging URL: https://skm-lab.pages.dev/builds/tools/aqi-city-rank-calculator/ · design frozen at `designs/layouts/aqi-city-rank-calculator/`. The Notion card was still Draft with a 30 December 2026 publish-by, so it was the highest-scored live Draft card this run.
