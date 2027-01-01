# The gold drawdown clock — how much a sovereign has lost since the 2026 peak, city by city

> **Built 12 December 2026** — the concept stopped being parked. Hub build: https://skm-lab.pages.dev/builds/trackers/gold-drawdown-clock/ · design frozen at `designs/layouts/gold-drawdown-clock/`. This record stays in the library as the reasoning that led to the build, not as a live alternative. The city table is the one block still missing; it is routed to Data Collector and the page ships without it rather than with half-filled rows.

**Verdict given:** BUILD NEXT · **Original score:** 39/45 · **Revival:** 10/10 (raised from 7 on 12 Dec 2026, when it was built)
**Tier:** T0 · **Window:** 7 days · **Type:** New niche · **Notion:** https://app.notion.com/p/429d732a925f81e998ecd03cf34459c2

## Where it would live

NO FIT. There is no gold, bullion or jewellery property in the portfolio. The nearest is mapsnearme, a business directory, which has no standing on a commodity price.

## What it is

Gold fell 3%+ on 10 December 2026, its biggest single-day fall since September, and spot silver fell 6.6%, its steepest one-day drop since May, as a hawkish US Fed (25 bps to 4.00-4.25% on 9 December, 12-0) and a stronger dollar hit bullion (NDTV Profit live blog, 11 December 2026, 08:43 IST, citing Bullion.co.in). India 24K went from ₹1,34,206 to ₹1,30,823 per 10g between the 9 and 10 December readings, and to ₹1,28,470 on 11 December; silver 999 fell ₹7,800 per kg in one day (allindiabullion.com daily table, read 11 December 2026). The asset is the rupee value of that fall on a real order size, by city and by karat.

## How to build it

Read the peak from a dated source, then one static table with six city rows and three columns (24K, 22K, silver). Two hours of data entry and one hour of page build. The hard part is not the build, it is that the numbers move daily and the page is stale the next morning.

## Effort

4 hours.

## How it earns

None. No bullion property, no affiliate route, no lead buyer. The page would earn whatever the host site's ad rate is, which today is zero because the host site does not exist.

## Pros

- The story is real and dated: gold fell for a third straight month and November was its steepest fall since 2016 (Rediff/PTI, 1 Dec 2026)
- The demand signal is visible — 'india gold price drop' entered Google Trends IN in the 5k+ band on 1 Dec 2026
- The table is quotable in one sentence, which is what a link needs

## Cons

- No host site and no money page — a page with nowhere to live
- The outlets disagree on the same day: retail 24K ₹1,24,930 (Hindu BusinessLine) against a Delhi trader quote of ₹1,28,700 (Rediff/PTI), both 1 Dec 2026
- Gold-rate content is the most saturated query in Indian personal finance; Goodreturns, Economic Times and every jeweller already publish it daily

## The fix

Do not build it as a new URL. Fold the six-city drawdown table into the table on the existing 'Gold rate today — the 2M-search query no site in the portfolio can answer' card, so there is one gold page with the drawdown column added, not two competing ones. Revisit only if a bullion or jewellery property is ever registered.

## As a free tool or reference table

A drawdown column inside the existing gold card's city table, and a one-line 'gold is down X% from its peak' stat in the bharatlive-style board.

## Revisit

2026-12-19 — hard stop for the trend hook. The tracker itself survives it: the drawdown number is worth publishing on any day gold sits below its peak.

## Keywords

gold rate today; gold price fall today; silver rate today; gold rate 22 carat today; gold rate tomorrow prediction. Demand evidence: 'gold rate today' was India's No.1 trending search of 2026 and 'silver rate today' No.6 (Google India Year in Search 2026, published 9 December 2026). Google publishes a rank, not a volume; no volume figure is printed.

## Data needed

9, 10 and 11 December 2026 closes for 24K/22K/18K per 10g and silver 999 per kg, city by city, each with the vendor it came from (allindiabullion.com; NDTV Profit citing Bullion.co.in; IBJA via rozbhav.in). Spot gold and silver moves and the MCX settlement prices for 10 December. Peak-to-date drawdown from the 16 October 2026 high of ₹1,46,514 (IBJA). **Resolved at build:** the year peak used is ₹1,75,340 per 10 g on 29 January 2026 (Mint, 6 Dec 2026, which calls the fall from it about 28% — 27.81% by subtraction). The ₹1,46,514 IBJA figure is a different vendor's series and a local high, not the year peak; the two are never mixed in one cell.

## Risk

Medium. Two outlets quote different retail prices for the same day, so every figure needs its own source name and timestamp or the page is simply wrong. No buy, sell or 'is this the bottom' framing — that is investment advice.

## Source

https://economictimes.indiatimes.com/markets/commodities/news/mcx-gold-prices-fall-rs-1100/10-gram-silver-dips-rs-1700/kg-after-3-day-rally-as-fed-rate-hike-bets-loom-time-to-sell/articleshow/136313667.cms (2026-12-11)

## Revival score

9 - built 12 December 2026. The fall on 10 December gave the drawdown a live news hook and the query is India's No.1 trending search of the year. Raised from 7 because the build turned the static city table into a browser-computed number, which removes the staleness that was the main objection. **Re-scored 1 Jan 2027: a gold build now exists in the hub (builds/tools/gold-true-cost, gold-rate-today, gold-chain-true-cost, all Dec 2026) and the NEW NICHE argument is live — the fix has moved from impossible to a domain decision.**