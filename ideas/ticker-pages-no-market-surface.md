# Ticker pages — Swiggy, SpiceJet, Trident, Bharat Forge and Monomark all trending, and no market surface in the portfolio (NEW NICHE)

**Verdict given:** WEAK · **Notion score:** 22/45 · **Revival score:** 2/10
**Tier:** T0 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 1 day

## Where it would live

Nowhere in the portfolio. This is a new-niche proposal, and the honest answer is that it should probably stay one.

## What it is

Five share-price queries trended in India in the same hour on 9 December 2026 — swiggy share price, spicejet share price, trident share price, bharat forge share price, monomark engineering share price — alongside बोनस शेयर at a 1K+ band and "jp morgan denies data leak" (in.trend-calendar.com, 11:45 IST 9 Dec 2026; stanrunge.dev Google Trends IN, 9 Dec 2026). The asset would be one page per ticker: last close, 52-week range, the last corporate action, and the one dated reason it is trending today.

## How to build it

Daily close and 52-week range from the free NSE/BSE bhavcopy, the corporate action from the exchange filing, and a hand-written reason line. A once-daily refresh is enough — the searcher wants context, not a chart. 3 hours for the template, then 20 minutes a day.

**Effort:** about 3 hours for v1, plus a daily refresh.

## How it makes money

Broker affiliate. That is a regulated, crowded and low-trust field, and the owner has no markets brand to sell it from.

## Pros

- The demand is real and recurring: five tickers at once is not noise
- The data is free, official and daily, so the build is cheap
- Bonus-share and corporate-action explainers are evergreen long-tail

## Cons

- Groww, Moneycontrol, Trendlyne and Screener already own every one of these queries, with live data and a brand
- The forced-connection sentence needs a clause of justification — that is the test failing
- A new domain in markets has to out-rank brokers on their own query set
- Price pages edge into investment advice, which is a sensitive niche

## The fix — what would make it worth building

Do not build tickers. If a markets surface is ever wanted, the only defensible angle is the one the brokers do badly: **a dated corporate-action ledger** — every bonus, split and record date this month, with the ex-date and the arithmetic of what it does to your holding. That is a reference table, not a price page, and it does not need live data.

## As a reusable asset

**Reusable as:** a monthly corporate-action reference table (bonus, split, record date, ex-date) — no live feed, no advice, one page refreshed once a month.

**Revisit after:** 2027-03-31, and only if a markets domain actually starts. Otherwise never — the query set belongs to brokers.

## Carried from the Notion card

- **Compact keywords:** swiggy share price; spicejet share price; bharat forge share price; trident share price; monomark engineering share price; bonus share meaning. Demand evidence: five ticker queries plus बोनस शेयर (1K+ band) on India's Google Trends, 9 Dec 2026 11:45 IST (in.trend-calendar.com) — a third-party trend reading, not a volume estimate.
- **Data needed:** daily close and 52-week range from NSE/BSE bhavcopy (free, daily); corporate-action date and bonus ratio from the exchange filing; the news item driving the search, with its publication date. No live feed needed for v1.
- **Risk line:** price pages edge into investment advice. Publish the number and its date only. No target prices, no buy or sell view — SEBI-regulated territory.
- **Source trend:** https://in.trend-calendar.com/ (2026-12-09)
- **Notion card:** https://app.notion.com/p/431d732a925f81749efbd8c45b8617b4

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
