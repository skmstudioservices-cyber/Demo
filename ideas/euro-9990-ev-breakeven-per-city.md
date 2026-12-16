# The €9,990 EV — when does an EV undercut your petrol car in your city (EVchargersnearme)

**Verdict given:** PARK · **Notion score:** 27/45 · **Revival score:** 6/10
**Tier:** T1 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 45 days
**Notion card:** https://app.notion.com/p/438d732a925f8178bd54c171112d2728
**Source trend:** https://news.ycombinator.com/item?id=50914441 (2026-12-16)

## Where it would live

EVchargersnearme, as the running-cost block on each city page. The site already answers 'where do I charge'; this answers 'is it worth it', which is the question that precedes the search.

## What it is

Fiat priced an EV at €9,990 (autonext.co via Hacker News, 16 December 2026 09:57 UTC, 88 points, 146 comments). There is no India launch date and no Indian price, so the hook is European and decays in a week. The durable asset is the arithmetic: per-km running cost by city — state electricity tariff against city petrol price — and the annual kilometres at which an EV beats the three best-selling petrol cars.

## How to build it

1) State-wise domestic electricity tariff from each discom's current tariff order. 2) Petrol price by city, which the portfolio already holds. 3) Rs/km for the three cheapest Indian EVs against the three best-selling petrol cars. 4) Break-even km/year per city. 6 hours.

**Effort:** 6 hours.

## How it earns

EVchargersnearme city pages, routed to the charger locator. Charging-network and home-charger affiliate is the natural slot once the cost page proves it earns visits.

## Pros

- Arithmetic only, so the risk is close to zero
- The site exists and the input data is mostly already in the portfolio
- Break-even kilometres is a genuinely useful number that no Indian site publishes per city

## Cons

- The trigger is a European price with no India date, so the news hook is gone in a week
- Search Console records no measurable impressions for EVchargersnearme, so there is no demand to route
- Tariff orders change and a stale per-unit figure makes the whole table wrong

## The fix — what would make it worth building

Drop the Fiat hook. Publish the break-even table as a standing reference with the tariff-order date in the title, and refresh it the moment a sub-₹10 lakh EV launches or a state EV subsidy is notified.

## As a reusable asset

A free calculator: 'EV or petrol — the kilometres where it flips' — city, annual km and car price in, break-even out. The strongest single tool for the charger network.

**Revisit after:** 2027-04-01

## The numbers it needs

- **Compact keywords:** ev vs petrol cost per km india | cheapest ev in india 2027 | ev running cost calculator | electric car charging cost per unit | ev charger near me. Search Console: EVchargersnearme carries no measured impressions on file.
- **Data needed:** Per-unit domestic electricity tariff by state, from each discom's current tariff order with its date. Petrol price by city (already in the portfolio). Rs/km for the three cheapest Indian EVs and the three best-selling petrol cars, from manufacturer spec sheets. The €9,990 Fiat price is a hook, not a data point, and has no India launch date.
- **Risk line:** LOW. Arithmetic only. No claim that any EV will launch in India at any price, and no prediction of a subsidy. Per-unit electricity carries the state and the tariff-order date.

## Why it scores 6, in one line

6/10 — the arithmetic is right and the site exists, which is more than most parked ideas can say. It waits on a dated Indian trigger (a sub-₹10 lakh launch or a state EV subsidy) and on EVchargersnearme showing any search demand at all.

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
