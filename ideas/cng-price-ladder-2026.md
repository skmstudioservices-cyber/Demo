# The CNG price ladder — every hike since January, and what 1 December adds

**Verdict given:** PARK (window closed) · **Original score:** 40/45 · **Revival:** 7/10
**Tier:** T3 · **Window:** 60 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/426d732a925f81bfa2a7cdae604f515a
**Parked on:** 2026-12-05, in the run that built the consensus miss index.
**Why parked:** the card's publish-by date was 30 November 2026, five days before this run, so the "what 1 December adds" hook is already stale. The ladder itself is a T3 asset and does not rot.

## Where it would live

cngpumpsnearme (city pages: Mumbai, Delhi, Pune, Hyderabad, Lucknow), with a comparison block on petrolpumpsnearme.

## What it is

A dated ladder of every CNG retail price change in 2026, city by city and distributor by distributor, ending in the December step. Not a "CNG price today" page — a record that makes today's number legible, which is what the city pages cannot do on their own.

## How to build it

One table: city, distributor, price ₹/kg, effective date, change since previous, source, source date. A second column set for the ₹/km running cost at 25 km/kg, so the price converts into a driving number. Refresh on the 1st and 16th of each month. **Effort: 6 hours.**

## How it earns

cngpumpsnearme city page → "has your city's CNG gone up this year" → ladder → nearest pump that sells it. The money is the pump locator, not the price table: a searcher who sees his city at ₹115/kg wants the station, not the history.

## Pros

- The data already exists in the pipeline card: Vadodara ₹92.50 from 1 December, Jaipur ₹103.50, Chennai ₹101.50, Mathura ₹106, Mumbai ₹91.50, Hyderabad ₹115, Delhi/NCR ₹86.98 (Goodreturns, 1–2 December 2026; TOI Vadodara, 3 December 2026)
- Recurs twice a month, so it is a refresh asset rather than a one-off
- Mumbai's ₹5.50/kg rise in 75 days is a quotable single line

## Cons

- City prices are distributor-published and change without notice; a stale ladder is worse than no ladder
- No Search Console impressions recorded for a CNG price-history query yet, so demand is assumed
- cngpumpsnearme is not in the top of the portfolio's impression table, so the internal link is weak

## The fix

Build it as a **monthly** ladder with a visible "last verified" date per city, not a live price page. Print the source and date in every row so a reader can see which cities are a month behind.

**reuse_as:** A "CNG price per km" converter on every pump page — enter your car's km/kg and see the running cost at today's city rate.

**revisit_after:** 2027-01-01 — rebuild the ladder for the full year at the January price revision, when the "every hike since January" promise becomes true again.

## Keywords

cng price from 1 december 2026; cng price in mumbai today; cng price hike december 2026; cng rate delhi vs mumbai; cng pump near me price; cng vs petrol running cost per km. Demand evidence: no keyword tool connected and no first-party Search Console rows on file — all unverified, validate before promotion.

## Data needed

City-level CNG retail price with effective date and distributor, from Goodreturns and TOI city editions; pump counts per city from the OSM extract; vehicle efficiency assumed at 25 km/kg and stated as an assumption.

## Risk

Low. Every price is a published city rate with a date and a named distributor. Label the page a record, not a forecast.

## Source trend

https://www.livemint.com/news/india/petrol-and-diesel-prices-today-november-30-how-much-does-fuel-cost-in-delhi-mumbai-bengaluru-11796004598366.html
