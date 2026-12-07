# The CNG price ladder - 14 city rates, a second hike in a month, and a 30 November window that closed

**Verdict:** PARK · **Original score:** 40/45 · **Revival:** 6/10 · **Tier:** T3 · **Type:** Portfolio asset · **Effort:** 6h · **Window when live:** 60 days

**Where it would live:** cngpumpsnearme - the city pages already answer 'where is the nearest pump'; the ladder answers 'what will it cost me there', which is the same searcher one step earlier.

## What it is

City gas distributors publish a notified CNG rate per kg and revise it on their own schedule, so the honest asset is a ladder, not a forecast: one row per city, the current rate, the date it changed, the previous rate, and the delta. The card's 3 December 2026 refresh carries the shape: Vadodara Rs 92.50/kg from 1 December, the second hike in a month, +Rs 3.50 since 1 November, attributed to a cut in domestic gas allocation and costlier RLNG (Times of India, Vadodara, 3 December 2026); Jaipur Rs 103.50 after a third Torrent Gas hike in two months; Chennai Rs 101.50; Mathura Rs 106; Mumbai Rs 91.50; Hyderabad Rs 115; Delhi/NCR Rs 86.98 (Goodreturns, 1-2 December 2026). MMR: +Rs 5.50/kg in 75 days across 529 CNG stations and about 13.5 lakh CNG vehicles (speaks.co.in citing Times of India, 2 December 2026).

## How to build it

One table of 14 cities with rate, previous rate, change date, distributor and source URL, plus a per-km running-cost block against petrol at the same city's pump price. Static HTML, no feed. 5-6 hours including verification against each distributor's own page.

## How it earns

cngpumpsnearme city pages (Mumbai, Delhi, Pune, Hyderabad, Lucknow) and the petrolpumpsnearme comparison page. Click path: 'what will CNG cost tomorrow' to 'the pump nearest me that sells it' to a city page with the pump list. Listing enquiries on the city pages are the only revenue today; a pump-owner featured slot is the upgrade.

## Pros

- Every number is a published city rate with a date and a named distributor - nothing to model, nothing to defend
- The searcher is one step from a purchase decision: fuel is bought weekly, not read about
- T3 recurring: the ladder refreshes itself as long as distributors keep revising
- Cheap: one static table, no feed, no API, no maintenance contract

## Cons

- The 30 November due date passed and the ladder was not built, so the news peg is gone
- A rate table goes stale in weeks; without a refresh owner it becomes a liability, not an asset
- No first-party demand evidence was pulled for cngpumpsnearme this run
- CNG rates are city-distributor-specific and several publish only in local notices, so verification cost per city is high

## The fix

Build it as a standing page with a visible 'rates checked on' stamp, not as a news response. Two columns do the work: the rate today and the date it last changed. Add a one-line method note saying which distributor publishes each city's rate, so a reader can check any row in a minute.

## Reuse as

A per-kg-to-per-km cost comparator: enter a city, a daily distance and the local petrol price, get CNG vs petrol monthly spend. That version never expires and feeds the same city pages.

## Why it is parked

Window closed, not merit. Due 30 November 2026 and still unbuilt on 8 December. The news peg is a 1 December revision that has already been reported everywhere; the ladder is worth building as a standing page, not as a response to a week-old hike.

## Revival

**6/10** — The concept is the best-shaped asset in the fuel cluster - a ladder of notified city rates with the hike history behind each one - and it lost nothing by missing its date. It lost only the news peg. Re-score to 8 the moment a city revises, because the page then leads the story instead of following it.

**Revisit after:** 2027-01-01

## Keywords

`cng price in mumbai today`, `cng price hike december 2026`, `cng rate delhi vs mumbai`, `cng vs petrol running cost per km`, `cng pump near me price`

## Data needed

Per city: notified CNG rate per kg, effective date, previous rate, distributor name, source URL. From each city gas distributor's own notice and the daily fuel-price round-ups (Goodreturns, 1-2 December 2026; Times of India Vadodara, 3 December 2026). Petrol price per city for the comparison block. All figures unverified for any date after 3 December 2026.

## Risk

Low. Every price is a published city rate with a date and a named distributor. Label the page a record, not a forecast, and never predict tomorrow's number.

## Source trend

https://timesofindia.indiatimes.com/city/vadodara/cng-price-rises-again-by-rs-3-50-in-vadodara/articleshow/136170000.cms (published 2026-11-30)

## Notion

https://app.notion.com/p/426d732a925f81bfa2a7cdae604f515a

---

*Filed by Newsjack Radar on 8 December 2026. A parked idea is not a discarded idea; the record is the asset.*
