# The 31 December close — is 2026 a positive year for the Nifty, and the 2025 close nobody has put next to it (skmtools)

**Verdict:** PARK · **Original score:** 24/45 · **Revival:** 3/10 · **Tier:** T2 · **Window:** 10 days
**Notion card:** https://app.notion.com/p/43dd732a925f81b896aec761220ad8a4
**Source trend:** https://www.livemint.com/market/stock-market-news/indian-stock-market-sensex-nifty-snap-2-week-winning-streak-as-crude-prices-rise-can-2026-returns-turn-positive-11797601340414.html (2026-12-18)

## Where it would live

skmtools - and it is the wrong site for it. A free tool that prints the year's return is on-brand for 'a number, not an essay', but there is no money page behind a market return.

## What it is

Two numbers and one subtraction. Nifty 50 and Sensex closing level on 31 December 2025 from the NSE/BSE bhavcopy, the live level, the percentage change, and the points still needed to finish the year positive. Livemint reported on 18 December 2026 that both indices were just over 1.5% away from positive territory for the year; DD News put the 21 December close at Sensex 83,277.82 and Nifty 25,562.55. The board prints the gap in points, not a forecast.

## How to build it

1) Pull the 31 December 2025 closes from the exchange bhavcopy and cite the file. 2) Wire the live level. 3) Print return, points to positive, and days left in the year. 3 hours.

**Effort:** 3 hours.

## How it earns

None. skmtools' money page is a visibility audit; a Nifty return board does not route to it.

## Pros

Cheap, exact, self-verifying arithmetic from two published closes. It repeats every December and the frame survives the year.

## Cons

Zero purchase intent, no money page, and it reads as market commentary on a site that sells audits. The 2025 close has to be pulled from the exchange file before anything can be computed, so it cannot ship today.

## The fix

Do not put it on skmtools. Keep the shape for a markets property, or ship it as a one-line stat inside an existing year-end page rather than a page of its own.

## Reuse as

A free one-screen tool: 'how far is the Nifty from a positive year, in points and in days'. Reusable every December with one number changed.

## Revisit after

2027-12-01 - one month before the next year-end, when the same query returns; do not build it in 2026.

## Revival reason

3 - the arithmetic is trivial and the query is real every December, but the page routes to nothing: skmtools sells audits, not market data, and a market-return board has no offer behind it. Parked rather than killed because the shape (two published closes, one computed percentage) is reusable the moment a markets property exists.

## Keywords

nifty 2026 return; sensex yearly return 2026; will nifty end 2026 positive; nifty points to positive year (no demand evidence obtained)

## Data needed

Nifty 50 and Sensex close on 31 December 2025 (NSE/BSE bhavcopy, cited by file); live level and date (DD News 21 December 2026: Sensex 83,277.82, Nifty 25,562.55); Livemint 18 December 2026 for the 'just over 1.5% away' framing.

## Risk

Market commentary reads as advice. Publish only the two closes and the computed percentage, add no forecast and no 'what to buy'.
