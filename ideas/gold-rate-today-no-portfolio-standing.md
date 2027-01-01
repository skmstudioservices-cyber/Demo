# Gold rate today — the 2M-search query no site in the portfolio can answer

**Verdict given:** WEAK · **Original score:** 20/45 · **Revival:** 6/10
**Tier:** T3 · **Window:** 60 days · **Type:** New niche · **Notion:** https://app.notion.com/p/428d732a925f81678de9f6f823107e0f

## Where it would live

NEW NICHE — a precious-metals rate site. Nothing in the 85-repo portfolio has standing on bullion pricing, and no near-me map page can host a rate table with any authority.

## What it is

A per-city gold rate board for 22 and 24 carat, timestamped, with a 30-day change column and a jewellery-making-charge calculator. The board is the habit; the calculator is the reason to bookmark.

## How to build it

Two feeds (MCX reference and IBJA), a D1 table keyed on city and date, 20 city pages, and a visible 'last refreshed' clock on every page. Reuse the design tokens from the LPG calculator build. Do not hand-enter rates — a stale rate is worse than no page.

## Effort

40 hours.

## How it earns

Jeweller lead-gen and ads. The intent is a purchase within days, so a city jeweller listing is worth far more than an ad impression. A wedding-season sponsored board is the natural upsell.

## Pros

- 'gold rate today' peaked at 2M+ searches in a day in India in November 2026 — the largest query of the month that touches nothing we own
- A daily-habit query, which is the rarest kind
- A rate board plus a making-charge calculator is a genuinely useful pair

## Cons

- Needs a new domain, a new data pipeline and an intraday refresh — none of it shared with the near-me network
- Goodreturns, Moneycontrol and every bank already run the board, and they have the feeds
- No link between this asset and the 60 near-me sites that would otherwise send it traffic

## The fix

Do not build it as a portfolio asset. If a metals domain is ever registered, build the making-charge calculator first and the rate board second — the calculator is the differentiator and the board is the commodity.

## Reuse

a per-gram converter widget — a free tool that earns the visit even before a city rate table exists

## Revisit after

2027-06-01 (only if a metals domain is registered; the query recurs every wedding season but the site does not exist)

## Keywords

gold rate today (Google Trends India, peak 2M+ daily searches, 18 Nov 2026, via pastcharts.com third-party tracker of Google Trends) · gold rate today 22 carat · silver rate today · gold price in delhi · gold rate in mumbai

## Data needed

MCX gold and silver reference rates; IBJA benchmark; city-wise jeweller boards; a 30-day history series. MISSING: an intraday feed. Without a timestamped feed the page cannot ship, and no free source was verified this run.

## Risk

Financial. Rates move intraday, so every figure needs a source and a timestamp. No investment advice, no wedding-season price predictions, no 'best time to buy' framing.

## Source trend

https://pastcharts.com/trends/IN/2026-11/

## Refresh — 23 December 2026

Google released India's Year in Search 2026 on 21 December. "Gold rate today" is the country's number one trending search of the year; "Silver rate today" is sixth. Full top ten: Gold rate today, Indian Premier League, Women's Premier League, FIFA World Cup, NPCI, Silver rate today, T20 World Cup, 67, Google Gemini, Claude (WION, 21 Dec 2026).

Read it correctly: Google ranks growth in interest, not total volume, so this is a rank and not a search count. It still settles the demand question this record was parked behind.

The blocker has not moved. A gold board needs a dated, licensed, per-city rate feed; every incumbent either scrapes a jewellers' association rate or buys one. A stale rate is worse than no page.

Two further cards on this story were merged into the canonical pipeline card (Gold rate near me — jeweller board comparison) on 12 and 23 December 2026. This record is the library's single entry for it.

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*

## Revival score

5 - raised from the earlier reading because Google's own year-end list now puts 'Gold rate today' first in India for 2026. The demand question is settled; the blocker is a dated per-city rate feed. It becomes an 8 the day that feed exists. **Re-scored 1 Jan 2027: a gold build now exists in the hub (builds/tools/gold-true-cost, gold-rate-today, gold-chain-true-cost, all Dec 2026) and the NEW NICHE argument is live — the fix has moved from impossible to a domain decision.**
