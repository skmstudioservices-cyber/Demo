# The daily FII, DII and rupee flow ledger for Indian retail (NEW NICHE, PARK)

**Verdict:** PARK · **Original score:** 29/45 · **Revival:** 3/10 · **Tier:** T1 · **Window:** 180 days
**Notion card:** https://app.notion.com/p/43ed732a925f819a9fb4cbbbca007811
**Source trend:** https://www.moneycontrol.com/news/business/markets/stock-market-live-updates-nifty50-share-price-sensex-share-price-crude-fii-gift-nifty-rupee-latest-updates-22-12-2026-alpha-liveblog-14108814.html (22 December 2026)

## Where it would live

Nowhere in the current portfolio. This is a new-niche proposal: a standalone daily-flow site, or a section bolted onto a market domain the owner does not yet have.

## What it is

On 22 December 2026 the Sensex fell as much as 666 points to 82,612 and the Nifty slipped below 25,400, with foreign investors net sellers of Rs 9,429.67 crore on 21 December against domestic institutions buying Rs 7,654.64 crore. The rupee opened at 92.43 to the dollar and Brent traded above $90. Every outlet published the same four numbers inside a live blog.

The idea: one page, refreshed every evening, with exactly those four numbers and nothing else — FII cash, DII cash, rupee close, Brent close — plus a 30-day running total. No calls, no targets, no commentary. A ledger, not a view.

## How to build it

A scraper of exchange provisional data plus a 6pm refresh, one static page, one email digest. About 3 days to first publish, then an operations job that never ends.

## How it earns

A broker affiliate on the digest plus a paid daily email. Neither exists today; both would need building before the page has a buyer.

## Pros

The data is published free and daily by the exchanges, so the spine costs nothing. The query 'why is the market falling today' is asked every red day and is not going away. And a four-column ledger is a genuinely linkable shape — a journalist can cite a number without opening the page.

## Cons

No site in the portfolio has any standing in market queries: the forced-connection test fails outright, and angle fit scores 1/5. The page competes with Moneycontrol, NDTV Profit, Trendlyne and a dozen others who publish the same numbers within minutes. And the real blocker is not code — provisional FII figures are revised the next morning, so a daily ledger needs a human or a reliable job at 6pm every single day, forever.

## The fix

Do not build the daily page. Build the 30-day running total instead — a single static table that updates weekly and answers 'how much have FIIs sold this month', which nobody keeps in one place and which does not break if one evening is missed. A weekly table is a reference asset; a daily feed is a job.

## Reuse as

A weekly institutional-flow reference table, embeddable as a widget on any finance page, with a one-line method note naming the exchange source and the revision caveat.

## Revisit after

never — with the reason recorded: the portfolio owns no finance domain, and a daily ledger is an operations commitment rather than a build. If the owner ever buys a markets site, reopen it; until then this is a page with no host.

## Keywords

fii dii data today | fii selling december 2026 | rupee vs dollar today | why is the market falling today. No volume claim: no named volume source was obtained on 22 December 2026, and no site in the portfolio ranks for a market query.

## Data needed

NSE and BSE provisional FII/DII cash and F&O figures, the RBI reference rate, Brent front-month close and India VIX — daily, with the revision caveat. The 21 December 2026 provisional figures were FII -Rs 9,429.67 crore and DII +Rs 7,654.64 crore; the rupee closed at 92.38 and opened at 92.43 on 22 December 2026.

## Risk

Financial content carries the tightest rules in the brand-safety file: no advice, no calls, no targets, no price predictions. Every number dated and attributed to the exchange. Arithmetic and a ledger only. Do not turn a red day into a story about any named company or official.
