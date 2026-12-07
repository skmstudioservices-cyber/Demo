# The thali index — ₹31.4 for a veg thali, ₹53/kg onion, and the monthly household arithmetic nobody publishes as a table

**Verdict:** PARK · **Original score:** 27/45 · **Revival:** 7/10
**Tier:** T1 Emerging · **Type:** Portfolio asset · **Window:** 12 days
**Notion card:** https://app.notion.com/p/42fd732a925f819a9f54ea4979000581

## Where it would live

`bharatlive` — the India open-data wall. It already publishes dated national numbers, so a monthly food-cost board is the same shape as what it already does. Fallback host is `skmtools` as a calculator rather than a board. It cannot go on any near-me site: a thali price does not end at an address, which is the test the near-me cluster has to pass.

## What it is

Crisil Intelligence's Roti Rice Rate for November 2026 (published 7 December 2026) put a home-cooked vegetarian thali at ₹31.4 — a 23-month high — and a non-veg thali at ₹59.9, both up 11% year-on-year and 1% month-on-month. Onion more than doubled to ₹53/kg, rice rose 13%, pulses 13%, edible oil 14%, broiler 12%.

Every outlet carried the headline. None of them publishes the twelve-row monthly table with the ingredient-level deltas that a household can hold against its own kitchen bill. That table is the asset.

## How to build it

One HTML table, no map and no calculator in v1: twelve monthly rows, six ingredient columns (onion, rice, pulses, edible oil, broiler, LPG), a YoY delta column, and a one-paragraph method note stating that the thali is a Crisil construct with fixed weights and is not official CPI.

The second version is the one worth having: a "your kitchen vs the index" input — enter what you paid for onion, rice and oil per kg, and the page prints how far your basket sits above or below the national plate. That is arithmetic, it needs no data licence, and it is the version that earns a bookmark.

## Effort

6 hours for the table and method note. 10 hours with the kitchen comparison.

## How it earns

Weakly, and that is the honest answer. `bharatlive` is a brand surface, not a money page: nobody buys a product after checking why onion costs ₹53. The route is board → brand → `skmtools` visibility audit enquiry, and that route is indirect. Display revenue on an Indian food-price table is negligible.

The adjacent business that would pay: a monthly food-cost newsletter or a rate-card style sponsorship from a grocery or quick-commerce brand, sold on the fact that the table is updated on a known date each month.

## Pros

- Public, dated, granular numbers, released on a predictable monthly schedule
- A recurring asset by construction: twelve editions a year with no new research
- The ingredient deltas are already computed by Crisil, so the build is presentation, not analysis
- 12 December gives it a second, harder news peg — the official November CPI print

## Cons

- Purchase intent 2/5. The searcher is checking a price, not buying anything
- `bharatlive` has no measurable Search Console footprint in the portfolio record
- Food-price queries are dominated by news desks on the day and dead by the week
- The thali is a construct with fixed weights; presenting it as "the cost of a meal" would be a misrepresentation

## The fix

Publish on 12 December, the day MoSPI releases November CPI, and lead with the gap: an official index against a plate-cost construct, on the same day, with both numbers sourced. A dated comparison of two measures is the one version of this page a journalist cites in a sentence, and it converts the asset from "another inflation table" into "the check on the inflation number".

## reuse_as

A "cost of your kitchen basket" calculator: fixed weights, user-entered retail prices, output as a rupee delta against the national plate. Small, self-contained, and reusable for any monthly price release — onion, LPG, milk, atta.

## revisit_after

2026-12-12 — the CPI release. If the official number lands near Crisil's 11%, build it that day. If it diverges sharply, the story is the divergence and the board is still worth 6 hours.

## Keywords

thali cost today · onion price today · why are onion prices high · veg thali cost per plate · food inflation India November 2026 · rice price 2026

Demand evidence: no Search Console impressions on file for any of these on a portfolio property. The trend signal is the news cycle, not measured search demand — treat the keyword list as unvalidated.

## Data needed

- Crisil Intelligence, Roti Rice Rate, December 2026 edition (7 Dec 2026): veg thali ₹31.4, non-veg ₹59.9, both +11% YoY / +1% MoM; onion ₹53/kg; rice +13%; pulses +13%; edible oil +14%; broiler +12%
- MoSPI CPI for November 2026, releasing 12 Dec 2026
- Twelve months of prior Roti Rice Rate editions for the monthly rows

## Risk

Low. Every figure is attributed to Crisil Intelligence with its date, and the thali is labelled a construct, not official CPI. No price forecast and no "stock up now" framing on staples — that would be advice, and the site does not give advice.

## Source trend

https://intelligence.crisil.com/en/homepage/what-we-think/all-our-thinking/reports/2026/12/roti-rice-rate-december2026.html — Crisil Intelligence, 7 December 2026
