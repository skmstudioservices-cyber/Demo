# November 2026's air-quality ledger — 293 on 28 November and the first 'very poor' run since 14 November

**Verdict given:** PARK · **Original score:** 39/45 · **Revival:** 3/10
**Tier:** T1 · **Window:** 3 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/425d732a925f8176bbd4f4c8ef1e85d2
**Parked on:** 2026-11-30, in the run that built the wedding tailoring deadline calculator.

## Where it would live

airqualitynearme

## What it is

A month-in-review of Delhi's AQI: 14 Nov 367, 25 Nov 220, 26 Nov 224, 27 Nov 226, 28 Nov 293 — up 67 points in a day, the worst since 14 November, with 29 of 59 CPCB stations 'very poor' and Chandni Chowk at 388. The page is the November series charted, with the source apportionment split (vehicles 27.1%, biomass 22.9%, waste burning 18.5%).

## How to build it

One chart, one table, one paragraph of method. The data is already in the card; the build is a chart component and a refresh rule. **Effort: 3 hours.**

## How it earns

November comparison page -> city AQI pages -> purifier affiliate + city alert newsletter.

## Pros

- The series is already collected and dated
- Cheap to build from the existing AQI station board

## Cons

- Three-day window and the due date is today — the month is over
- Two AQI builds shipped this week already (delhi-aqi-station-board on 30 Nov, delhi-outdoor-window earlier), so a third page on the same series splits the signal
- Month-in-review pages decay the moment the month turns

## The fix

Fold the November series into delhi-aqi-station-board as a 'month so far' strip instead of standing up a separate page. The chart is worth keeping; the page is not.

**reuse_as:** A reusable 'month in AQI' chart component for every city AQI page — the component survives, the page does not.

**revisit_after:** 2026-12-15 — by then the December series is the story and the November one is a chart, not a page.

## Keywords

delhi aqi today; aqi near me; delhi aqi forecast tomorrow; delhi november aqi 2026; grap 3 delhi today

## Data needed

Delhi 24-hour AQI 293 on 28 Nov 2026, up 67 from 226 on 27 Nov, worst since 14 Nov (367); 29 of 59 CPCB stations 'very poor'; Chandni Chowk 388; PM10 dominant; source apportionment vehicles 27.1%, biomass 22.9%, waste burning 18.5% (The Hindu, 29 Nov 2026; Indian Express, 29 Nov 2026; CPCB bulletin). Series: 14 Nov 367, 25 Nov 220, 26 Nov 224, 27 Nov 226, 28 Nov 293.

## Risk

Health topic. Publish the CPCB category and the official advisory, never a medical instruction, and never present one station's reading as the city's number without saying so.

## Source trend

https://timesofindia.indiatimes.com/city/delhi/breathing-easy-el-nio-curbs-spare-city-its-usual-nov-choke/articleshow/136170892.cms
