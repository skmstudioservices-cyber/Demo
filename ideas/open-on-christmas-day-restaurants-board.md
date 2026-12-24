# Open on Christmas Day - the 25 December opening-hours board for restaurants, bakeries and sweet shops near you (restaurantsnearme)

**Verdict:** PARK · **Original score:** 30/45 · **Revival:** 6/10 · **Tier:** T3 · **Window:** 1 days
**Notion card:** https://app.notion.com/p/440d732a925f8118af12e3692a7e79a5
**Source trend:** https://trends.google.co.in/trending (24 December 2026)

## Where it would live

restaurantsnearme, with bakerynearme and sweetsshopnearme as siblings. Not a duplicate of the atmsnearme cash map - same shape, different category.

## What it is

Show only POIs whose OSM opening_hours include a 25 December clause or a public-holiday (PH) rule, each row labelled 'listed hours - confirm by phone', with an explicit 'hours not listed' empty state. Never claim a business is closed.

## How to build it

One OSM query for opening_hours containing Dec 25 or PH across the 15 served cities; city template; a call-ahead line and an empty state. First run a coverage check: what share of city POIs carry any opening_hours value at all.

## Effort

4 hours.

## How it earns

restaurantsnearme city pages - listing enquiries and local lead-gen; the board sits above the same city pages that carry them.

## Pros

'christmas 2026' sat at 20L+ searches on Google Trends India on 24 December 2026 (Google Trends IN, 24 Dec 2026, third-party estimate). 'What is open today' is a same-day decision query and the data already sits in the portfolio's OSM spine.

## Cons

Window is one day. OSM opening_hours coverage for small Indian restaurants is patchy and rarely carries holiday exceptions, so tonight's build would be a thin, unverified list. Angle fit 4/5.

## The fix

Build it in the week of 18 December 2027 and run the coverage check first: if fewer than 20% of city POIs carry an opening_hours value, kill the board and put the hours into the ATM and parking boards instead.

## reuse_as

A 'holiday hours' toggle on the existing near-me search - one filter usable on all 50 sites instead of one page for one day.

## Revisit after

2027-12-01

## Keywords

restaurants open on christmas near me | is anything open on christmas day | bakery open on 25 december | shops open on christmas day near me | christmas day opening hours near me - no per-query volume obtained

## Data needed

OpenStreetMap opening_hours for restaurants, bakeries and sweet shops across the 15 served cities, read 24 Dec 2026; share of POIs with any opening_hours value; share with a holiday exception; Google Trends IN 'christmas 2026' 20L+ searches, 24 Dec 2026.

## Risk

Never state that a business is closed. Every row reads 'listed hours, confirm by phone' and the page says the data is OpenStreetMap's and dated.

## Source trend

https://trends.google.co.in/trending · 24 December 2026

## Revival score — 6/10

6 - the query is real and the shape is already endorsed one category over: the sibling card 'The Christmas Day cash map' (atmsnearme, 33/45) is the same filter. What blocks it is the calendar and the data, not the idea - a one-day window and OSM opening_hours that almost never carry a holiday exception. Build it in the week of 18 December 2027, after a coverage check.
