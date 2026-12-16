# The 16 December sector-damage board — who lost what in the 922-point fall (NEW NICHE: Indian markets)

**Verdict given:** WEAK · **Notion score:** 25/45 · **Revival score:** 2/10
**Tier:** T0 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 2 days
**Notion card:** https://app.notion.com/p/438d732a925f8188a33bf8d4cf1f97b0
**Source trend:** https://www.moneycontrol.com/news/business/markets/stock-market-live-updates-nifty50-share-price-sensex-share-price-crude-fii-gift-nifty-rupee-latest-updates-16-12-2026-alpha-liveblog-14104840.html (2026-12-16)

## Where it would live

No home. The portfolio has no markets property: digipincode owns pincodes, examstatus owns results, airqualitynearme owns air, skmtools sells a visibility audit. Forcing a Sensex board onto any of them breaks the template.

## What it is

On 16 December 2026 the Sensex fell 922.59 points (-1.09%) to 83,537.32 and the Nifty 233.90 points (-0.90%) to 25,666.70. PSU banks were the worst sector at -3.7% to -3.8%, IT lost 2.7%, and fourteen of sixteen sectors closed red. The rupee ended at 92.09, India VIX at 14.58, and FIIs had bought Rs 1,068 crore while DIIs sold Rs 2,476 crore in the previous session (Moneycontrol and The Hindu BusinessLine, 16 December 2026). The asset would be a one-day board: index, sector, percentage move, the rupee, VIX and flows, with one attributed line on the driver.

## How to build it

4 hours. One table, one cron, six rows of index data and sixteen sector rows. The arithmetic is trivial; the timestamps are the discipline.

**Effort:** 4 hours.

## How it earns

None in the portfolio. A markets board needs a broker affiliate or a data subscription, and neither exists here.

## Pros

- A single vivid number (-922.59) with an official close behind it
- Sector-level detail that the headline coverage skips
- The shape repeats every session, so a board compounds

## Cons

- Angle fit 1/5 — no markets surface anywhere in the portfolio
- Two-day window; the numbers are stale before a page could rank
- Purchase intent 2/5 — a reader of a crash board buys nothing
- Market-direction attribution is a journalist's reading, not a measurement, so every 'why' needs a named source

## The fix — what would make it worth building

Do not build it as a news page. The arithmetic survives as a skmtools calculator: 'what did this week do to my SIP' — units, NAV dates and the index close in, the rupee change out. That needs no markets site at all.

## As a reusable asset

A small free tool on skmtools: 'what did the market do to my SIP this week' — monthly SIP amount, start date and index close in, current value and the drawdown out. No market site required.

**Revisit after:** 2027-06-30

## The numbers it needs

- **Compact keywords:** why is the market falling today | sensex 922 points fall reason | psu bank index fall today | nifty it index fall december 16 | sensex close today. No Search Console evidence on file — the portfolio has no markets property.
- **Data needed:** Sensex 83,537.32 (-922.59, -1.09%), Nifty 25,666.70 (-233.90, -0.90%), PSU Bank index -3.7% to -3.8%, Nifty IT -2.7%, rupee 92.09, India VIX 14.58, FII +Rs 1,068 cr and DII -Rs 2,476 cr on 15 Dec — Moneycontrol and The Hindu BusinessLine, both 16 December 2026, all at the 16:00 IST close.
- **Risk line:** LOW legally, HIGH editorially. No stock tips, no 'buy the dip'. Every index number carries the 16:00 IST timestamp, and every market-direction claim is attributed to the outlet that made it.

## Why it scores 2, in one line

2/10 — the numbers are clean and the shape repeats daily, but there is no markets property and a crash board has no buyer. It revives only as a skmtools SIP-impact calculator, which is a different idea.

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
