# The CNG price ladder — every hike since January, and what 1 December adds (cngpumpsnearme)

**Verdict given:** PARK · **Original score:** 39/45 · **Revival:** 5/10
**Tier:** T3 · **Window:** 60 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/426d732a925f81bfa2a7cdae604f515a
**Parked on:** 2026-12-01, in the run that built the AI Search Visibility Check. The card's publish-by date was 30 November 2026, so the 1 December revision it was written around has already happened.

## Where it would live

cngpumpsnearme → `/price-history/`, linked from the Mumbai, Delhi, Pune, Hyderabad and Lucknow city pages.

## What it is

A single table of the 2026 CNG ladder — eight hikes across the year as of 30 November 2026 — with a per-city sparkline and a "what a hike costs a 40 km/day driver" line. The hook is the ladder, not the number: a driver wants to know whether the rate is being raised repeatedly, not what it is today.

## How to build it

Transcribe the revision notices into a dated CSV, render as a table with a sparkline per city, and add the one-line calculator `monthly_cost = (km_per_day / km_per_kg) × price × 30`. **Effort: 4 hours** if the series can be assembled; the whole job is the series.

## How it earns

cngpumpsnearme city pages → price ladder → nearest pump map → pump lead capture. A driver searching a price is one pump visit from a conversion.

## Pros

- The highest-scoring of the three cards parked this run, and the site already owns the pump data
- A revision ladder is a reference asset that motoring blogs link to
- The calculator is trivial, so the cost is all data

## Cons

- Written for a 1 December revision that has passed; a "this month's hike" page is now a "last month's" page
- The full revision series is not in the repo and must be assembled from notices and news archives
- Price pages age fast and need a monthly touch

## The fix

Do not rebuild it for December. Build `/price-history/` as a permanent ladder that appends each revision, so it never depends on a single date again, and let the city pages carry today's price.

**reuse_as:** A monthly-revision tracker template for any administered price — LPG, milk, bus fare, water tariff.

**revisit_after:** 2027-01-01 — build the ladder as a permanent page ahead of the January revision.

## Keywords

cng price from 1 december 2026; cng price in mumbai today; cng price hike december 2026; cng rate delhi vs mumbai; cng pump near me price; lpg cylinder price december 2026; cng vs petrol running cost per km. Demand evidence: no keyword tool was connected for this card and no Search Console pull was made — every phrase is unverified and should be validated in Search Console before promotion.

## Data needed

The 2026 ladder as of 30 Nov 2026: eight hikes, including Delhi +₹3.89 on 29 Aug to ₹86.98, Mumbai +₹1.50 on 15 Nov to ₹91.50, and Hyderabad at ₹115 on 22 Nov. The Livemint city table of 30 November 2026 is the daily series; cross-check each step against the IGL and MGL revision notices. **MISSING:** the complete Jan–Nov series with a dated notice per city.

## Risk

Low. Every price is a published city rate with a date and a named distributor. Label the page a record, not a forecast — do not predict the next revision, and never attribute a hike to a named company's motive.

## Source trend

https://www.livemint.com/news/india/petrol-and-diesel-prices-today-november-30-how-much-does-fuel-cost-in-delhi-mumbai-bengaluru-11796004598366.html
