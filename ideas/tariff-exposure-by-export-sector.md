# Tariff exposure by export sector - the landed-cost delta for textiles, gems, shrimp and chemicals

**Verdict given:** PARK · **Notion score:** 29/45 · **Revival score:** 6/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 57 days

## Where it would live

NEW NICHE. It is a trade-data table; the portfolio's nearest surfaces (digipincode, examstatus, the near-me cluster) have no trade standing at all. It belongs beside the calculator or nowhere.

## What it is

Eight export sectors, each with its US-bound value for the last available six months and the landed-cost swing at 17% and 25% on a representative shipment. The table is the screenshot a trade journalist takes; the calculator is where the reader lands.

## How to build it

Pull commodity-wise export values to the US by HS chapter from the Ministry of Commerce / DGCI&S monthly release, map eight chapters to sector names, and run each through the calculator's formula on a stated representative shipment size. 10-14 hours once the numbers are in hand, plus a day of reconciliation.

**Effort:** about 14 hours.

## How it makes money

No direct money. It is the journalist-facing asset that earns the link, and every row links into the calculator, which is the money page. The broker directory upsell sits under the sector table.

## Pros

- A per-sector table is exactly the artefact a business desk screenshots, and nobody has published one with the landed-cost arithmetic attached
- It makes the calculator's abstract rate concrete for a reader who does not know his own FOB value
- It is refreshable every month from the same release, so it outlives the January 2027 decision

## Cons

- It cannot ship until the Data Collector pulls and reconciles the commodity table - the calculator would otherwise quote a sector number with no source
- Sector-level export values get read as forecasts of lost trade, which they are not
- Eight rows is thin as a page on its own; it needs the calculator to be worth a visit
- The rate itself may move at the 25 January 2027 hearing, forcing a recompute of every row

## The fix - what would make it worth building

Build it after the final determination, when the rate stops moving. Until then, publish nothing: a sector table with a rate that changes is a table that has to be rebuilt twice.

## As a reusable asset

**Reusable as:** A reusable 'exposure table' component - sector, US-bound value, duty at rate A and rate B, delta per unit - that ports to any duty or levy story where the portfolio has trade data.

**Revisit after:** 2027-02-01 - after the hearing and the final determination, with the January 2027 export release in hand

## Revival score: 6/10

Reason: The single most citable artefact in this story, and it needs a Data Collector pull plus a rate that has stopped moving. 6 because the window is real and the data is public; not higher because the calculator must ship first for the table to have somewhere to hand off to.

## Carried from the Notion card

- **Compact keywords:** us tariff impact indian textile exporters; gems jewellery us tariff 25 percent; shrimp export duty us india; sector wise tariff exposure india us. Demand evidence: none on file - the query set is inferred from the news cycle, and no Search Console property covers it.
- **Data needed:** Ministry of Commerce / DGCI&S commodity-wise exports to the US by HS chapter, latest monthly release (Apr-Oct 2026 available at time of writing); GJEPC gem and jewellery figure of $3,607 mn, +14.87% y/y, Apr-Oct 2026 (as recorded in the pipeline card, 27 November 2026 - re-verify against a primary release); Jefferies estimate of electronics plus pharmaceuticals at about 43% of India's US exports (reported in The Hindu, 26 November 2026).
- **Risk:** Every row must be labelled an exposure estimate on last year's trade value, never a prediction of lost exports, with the source month named. No sector figure without its release date.
- **Source trend:** https://www.federalregister.gov/documents/2026/12/03/2026-24550/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301 (2026-12-03)
- **Notion card:** https://app.notion.com/p/42dd732a925f8124b247c2dee66b0375
