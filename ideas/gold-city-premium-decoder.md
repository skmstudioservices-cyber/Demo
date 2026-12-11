# The city premium decoder — why your jeweller's rate is ₹300 a gram above Mumbai's

**Verdict given:** PARK · **Original score:** 31/45 · **Revival:** 5/10
**Tier:** T0 · **Window:** 6 days · **Type:** New niche · **Notion:** https://app.notion.com/p/433d732a925f81d89529ec143a041516

## Where it would live

NEW NICHE. No bullion or jewellery property. mapsnearme has a directory structure that could host a 'jewellers near you' block, but that category is unverified and a directory has no standing on a commodity price.

## What it is

Five Indian boards quote the same metal at different numbers on the same morning, usually ₹1,000–3,000 per 10 g apart. On 4 December 2026 the spread ran from ₹1,26,840 (ET Markets, Delhi) to ₹1,30,080 (Pricekeeda, Jaipur) — ₹3,240 on one day, ₹324 a gram. The page would decompose that spread into its three causes: the vendor's reference rate, the city association's premium, and the timestamp of the read. It is a good explainer and a bad tracker, because it needs a daily city feed that the portfolio does not have.

## How to build it

Do not build yet. It needs one row per city per vendor per timestamp in D1 before it can be a tracker; without that it is a single morning's screenshot with an expiry date. If built, 6 hours: 4 for the data entry and 2 for the page.

## Effort

6 hours.

## How it earns

None directly. Would feed the same email alert as the drawdown clock.

## Pros

- Answers a real confusion — 'why is gold cheaper in Mumbai' is a genuine household question
- The 4 December spread is already captured with four vendors and dates
- A vendor-vs-vendor table is inherently quotable and inherently linkable

## Cons

- Duplicates builds/trackers/gold-rate-near-me/, which already does the board reconciliation and is waiting for a host
- Needs a daily city feed the portfolio has no source for
- Naming jewellers in a price comparison is a reputational risk with no upside

## The fix

Fold it into the drawdown clock as a single 'where the boards disagree' block once Data Collector has the city rows. One gold page with a spread column beats two competing ones.

## As a free tool or reference table

A 'why is my jeweller's rate higher' explainer block inside the drawdown clock, plus a reference table of the three causes of a city spread.

## Revisit

2027-01-15

## Keywords

gold rate in delhi today; gold rate in mumbai today; why is gold rate different in different cities; gold rate jaipur today; gold rate noida today. Demand: 'gold rate today' was India's No.1 trending search of 2026 (Google India Year in Search 2026, published 9 Dec 2026) — a rank, not a volume; no city-level volume obtained.

## Data needed

One row per city per vendor per timestamp: Delhi, Mumbai, Chennai, Jaipur, Patna at minimum, from allindiabullion, Goodreturns, Pricekeeda, IBJA. 4 Dec 2026 sample already captured: ET Markets Delhi ₹1,26,840, Pricekeeda Jaipur ₹1,30,080, India Today Delhi ₹1,26,850 (3 Dec).

## Risk

Arithmetic only. Naming a vendor's number in a comparison row is fair comment on a published price; never imply a jeweller is cheating, and never blend two vendors in one cell.

## Source

https://economictimes.indiatimes.com/markets/commodities/news/mcx-gold-prices-fall-rs-1100/10-gram-silver-dips-rs-1700/kg-after-3-day-rally-as-fed-rate-hike-bets-loom-time-to-sell/articleshow/136313667.cms (2026-12-11)

## Revival score

5 — the question is real and the data exists in fragments, but the page duplicates a build that is already sitting in the hub waiting for a host, and it cannot become a tracker without a feed nobody has built. Build it as a block inside the winner, not as a URL.
