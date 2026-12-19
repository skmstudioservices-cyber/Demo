# Rs 1 lakh crore of 28-day money on 21 December - the RBI's VRR calendar nobody reads, and the 18 January reversal (WEAK: no audience)

**Verdict:** WEAK · **Original score:** 23/45 · **Revival:** 2/10 · **Tier:** T2 · **Window:** 30 days · **Effort:** 4h
**Notion card:** https://app.notion.com/p/43bd732a925f8168a64ff21d1efc5629
**Source trend:** https://padmindia.com/india-today (2026-12-19)

## Where it would live

Nowhere. No portfolio site serves a treasury desk, a bond trader or a liquidity analyst. Sibling record in this library: 18-december-liquidity-hole-explainer.

## What it is

RBI press release 2026-2027/1746, dated 18 December 2026, notifies a 28-day Variable Rate Repo auction for Rs 1,00,000 crore on Monday 21 December 2026, window 09:30-10:00, with reversal on Monday 18 January 2027. Confirmed with the release number and date on padmindia.com's India Today page on 19 December 2026.

## How to build it

1) Pull the RBI press releases for the month. 2) One table: date | instrument | notified amount | tenor | reversal date | press release number. 3) A cron that appends each new release. 4 hours.

## How it earns

None. No portfolio site has a markets audience or a treasury buyer.

## Pros

Free, dated, numeric and self-updating from a single public source. A clean table of RBI operations is a genuine reference asset for a narrow professional audience.

## Cons

Zero audience fit. A commuter looking for a petrol pump does not want a repo auction. The sibling liquidity explainer already covers the same ground for the same audience.

## The fix

Do not build it as a page. If a markets surface is ever opened, this is a shape that fills itself and costs nothing to keep - revive it then, and fold it into the liquidity explainer rather than standing alone.

## Reuse as

A standing RBI liquidity-operations table - date, instrument, amount, tenor, reversal - embedded in a markets reference page.

## Revisit after

2027-01-18

## Keywords

rbi vrr auction december 2026 | variable rate repo 21 december | rbi liquidity injection | vrr reversal date. No named volume source obtained this run; no figure printed.

## Data needed

RBI press release 2026-2027/1746, 18 Dec 2026: Rs 1,00,000 crore, 28-day tenor, 21 Dec 2026 auction 09:30-10:00, reversal 18 Jan 2027. Confirmed on padmindia.com, 19 Dec 2026.

## Risk

Low brand risk, zero audience fit. Any published version must quote the press release number and date and must not interpret what the injection implies for rates - that is a forecast, not a record.

## Revival score

2/10 — 2 - genuinely numeric and genuinely dated, which is why it reached a card, but invisible to every audience the portfolio serves. It revives only if a markets surface is opened, and the sibling liquidity explainer already covers the concept.
