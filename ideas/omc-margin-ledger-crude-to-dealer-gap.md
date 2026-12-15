# The refiners' per-litre margin ledger — what IOC, BPCL and HPCL keep when crude falls 6% (petrolpumpsnearme)

> **Promoted 15 December 2026.** This idea was built: see `builds/tools/petrol-price-cut-threshold/` and https://skm-lab.pages.dev/builds/tools/petrol-price-cut-threshold/ . The build took the sharper half of the idea — the per-dollar translation and the ₹1-a-litre threshold — and dropped the quarterly-results comparison. The record below is kept unchanged as the reasoning trail.


**Verdict:** PARK · **Original score:** 33/45 · **Revival:** 6/10 · **Tier:** T0 · **Window:** 14 days

**Notion card:** https://app.notion.com/p/434d732a925f81dab3eedbd29c76a299

**Source trend:** https://www.business-standard.com/world-news/oil-falls-to-lowest-level-since-august-amid-us-economy-slowdown-concerns-126121200050_1.html (2026-12-12)

## Where it would live

petrolpumpsnearme city pages, with mapsnearme as the listing fallback. The page belongs beside the pass-through clock, because it answers the question the clock deliberately refuses to: who keeps the difference when the input falls and the pump price does not.

## What it is

Brent fell 6.0% to $84.77 on 11 December 2026 (Reuters via Business Standard, 12 Dec 2026) and no Indian pump price moved on 12 December (All India News Network, 12 Dec 2026). The page prices the gap between the crude input cost per litre and the price the oil companies charge dealers — both computable from public numbers — and sets it against each refiner's reported marketing margin from its quarterly results.

## How to build it

One page, three columns per month for six months: crude cost per litre (computed from the monthly Brent average and the FBIL rate), price charged to dealers per litre (PPAC build-up), and the gap. Then the same gap against reported marketing margin per barrel from the IOC, BPCL and HPCL calls. 8 hours, one table, no calculator.

**Effort:** 8 hours.

## How it earns

petrolpumpsnearme city pages to mapsnearme paid pump listing to the skmtools audit. Weak direct monetisation; the value is authority and links on the portfolio's most commercial fuel surface.

## Pros

- Every input is published monthly by PPAC and quarterly by the three listed refiners
- The gap is the question every driver actually asks and no consumer outlet tabulates
- It gives the pass-through clock a follow-up that does not depend on the next crude move

## Cons

- Credible only after Q3 FY27 results land in the second half of January 2027
- Characterising the gap as profit invites a legal letter from a listed company
- PPAC's build-up is a monthly snapshot, so the table is coarser than the daily story

## The fix

Do not build it on estimates. Wait for Q3 FY27 results, then publish one table with every figure attributed to a filing or a PPAC release, and no adjectives.

## Reuse as

a 'crude in, dealer price out' gap table that refreshes monthly — the reference page the whole fuel cluster links to

## Revisit

**2027-01-15** — revival 6/10. 6 — the arithmetic and the sources are ready, and the only missing ingredient is a quarter of results that arrives in five weeks. It becomes a 9 on 15 January 2027 and a 3 if the refiners stop publishing per-barrel margins.

## Keywords

oil marketing company margin per litre | why petrol price not falling | IOC BPCL HPCL marketing margin | petrol price build-up India | dealer price vs retail price petrol. Demand: no Search Console property in the portfolio covers fuel margin queries (portfolio.md, 5 Dec 2026); no third-party volume obtained, so none is quoted.

## Data needed

PPAC monthly price build-up for six months; Q3 FY27 marketing margin per barrel from IOC, BPCL and HPCL results (late Jan 2027); monthly Brent averages for the same window.

## Risk

Defamation and market-abuse exposure if the margin is called profiteering. Report published figures only, attribute any criticism to a named critic, never imply collusion.
