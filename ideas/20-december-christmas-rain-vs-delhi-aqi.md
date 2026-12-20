# Christmas rain against Delhi's air - the rain-vs-AQI join for the last five Decembers (airqualitynearme)

**Verdict:** PARK · **Original score:** 26/45 · **Revival:** 4/10 · **Tier:** T1 · **Window:** 10 days
**Notion card:** https://app.notion.com/p/43cd732a925f810195d3c3af1a24b58f
**Source trend:** https://www.business-standard.com/india-news/india-news-delhi-air-quality-index-aqi-286-poor-fog-cold-weather-december-20-126122000053_1.html (2026-12-20)

## Where it would live

airqualitynearme, on the Delhi NCR city page. The site exists and runs a CPCB feed, but it is one of the flagged properties with no measurable footprint - do not plan traffic-led work here until a 90-day window shows impressions.

## What it is

Delhi woke to 286 AQI at 7 am on 20 December 2026, with 26 of 53 CPCB stations above 300 and Punjabi Bagh at 395, and the Air Quality Early Warning System forecast very poor for Monday and Tuesday. Two western disturbances are then due - one from the night of 22 December, another around Christmas - with light rain possible on 25 December. The page answers one question: when rain is forecast, what did rain actually do to Delhi's AQI on the same date in the last five Decembers? It pairs the IMD rainfall record with the CPCB daily average for the same days and prints the delta, then puts the current forecast beside the historical average for that week.

## How to build it

1) Pull CPCB station-level and city daily AQI for Delhi for 1-31 December, 2021-2026. 2) Pull IMD daily rainfall for the Safdarjung station for the same window (Open-Meteo archive is the fallback, labelled as model data, not IMD). 3) Match rain days to the next-day AQI change, print median delta and the count of days rain made it worse (inversion trapping). 4) One chart, one table, one forecast strip at the top. 5) No advice copy.

**Effort:** 9 hours.

## How it earns

airqualitynearme city pages, purifier and mask affiliate. Weakest link in the portfolio: zero measurable impressions, so there is no proven click path and the affiliate revenue is speculative.

## Pros

The join nobody has published; the story recurs every December and every fog season; CPCB and IMD are free and dated; a rain-vs-AQI table is quotable in one line.

## Cons

Host site has no traffic; five years of station-level CPCB history is fiddly to assemble; the answer may be 'rain does not reliably clean Delhi's air', which weakens the headline; health-adjacent copy needs care.

## The fix

Ship it as a widget inside the existing Delhi city page rather than a new page, using only the current week's forecast plus three previous Decembers, and re-score after the site earns its first 100 impressions.

## Reuse as

A one-screen 'will rain clear the air' widget on the Delhi and Noida city pages, embedded above the station table - earns the visit without needing a page of its own.

## Revisit after

2027-11-15

## Keywords

`delhi aqi tomorrow`, `will it rain in delhi on christmas`, `delhi aqi monday`, `air purifier for 300 aqi`, `aqi near me`

## Data needed

CPCB daily and station AQI for Delhi, December 2021-2026; IMD Safdarjung daily rainfall for the same dates; AQEWS forecast for 20-25 December 2026; IMD western disturbance dates (21 Dec and around 25 Dec 2026).

## Risk

Health-adjacent. Publish the CPCB number and the IMD forecast, never advice. No 'stay indoors' instruction, no purifier recommendation inside the copy, no claim that rain cleans air. No photographs of patients or hospitals.
