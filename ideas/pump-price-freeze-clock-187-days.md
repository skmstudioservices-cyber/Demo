# 187 days at the same price — the pump freeze clock

**Verdict given:** PARK · **Notion score:** 28/45 · **Revival score:** 5/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 5 days

## Where it would live

petrolpumpsnearme owns the price-today query set, but an existing card already tracks the Brent-to-pump gap, so this is a narrower version of a page that exists.

## What it is

Delhi petrol has been Rs 102.12 and diesel Rs 95.20 since 25 May 2026, through the 1 December 2026 revision (India.com, 1 Dec 2026). On the same day Brent traded at $92.15 (ET Hindi, 1 Dec 2026) and the Centre cut the windfall tax on diesel exports to Rs 8 a litre from Rs 14 and on ATF to Rs 7.50 from Rs 12.50, with petrol's export duty staying at nil (BusinessLine, 1 Dec 2026). The page would count the days and explain why an export levy does not reach the pump.

## How to build it

Two hours: a day counter from 25 May 2026, a two-row duty table, and one paragraph on the export-versus-retail distinction.

**Effort:** about 2 hours.

## How it makes money

Weak. The reader learns the price is frozen and has no reason to click a pump page; display only.

## Pros

- Every number is official, dated and checkable in one notification
- The day counter is a number no outlet maintains
- Two-hour build, so a failure costs almost nothing

## Cons

- A live card already covers the Brent-to-pump gap with a better number
- Five-day window; the fortnightly revision on 15 December resets the story
- The honest answer at the pump is 'nothing changed', which converts nobody

## The fix — what would make it worth building

Do not build a news page. Rebuild it as a permanent /price-history/ page on petrolpumpsnearme — a dated table of every revision since the freeze began — so the asset survives the next revision instead of dying with it.

## As a reusable asset

**Reusable as:** a permanent /price-history/ reference table of every revision since May 2026, refreshed fortnightly

**Revisit after:** 2027-01-15

## Carried from the Notion card

- **Compact keywords:** petrol price today delhi | why is petrol price not changing | petrol price last changed | diesel price today — no volume figure sourced this run.
- **Data needed:** Delhi petrol Rs 102.12, diesel Rs 95.20, unchanged since 25 May 2026 (India.com, 1 Dec 2026; Goodreturns, 1 Dec 2026). Brent $92.15 on 1 Dec 2026 (ET Hindi, 1 Dec 2026). Diesel export SAED Rs 14 to Rs 8, ATF Rs 12.50 to Rs 7.50, petrol export duty nil, for the fortnight from 1 Dec 2026 (BusinessLine, 1 Dec 2026).
- **Risk line:** Never forecast a revision. State only that the OMCs have held the price and that an export levy does not reach the pump.
- **Source trend:** https://www.goodreturns.in/news/petrol-prices-diesel-prices-today-december-1-fuel-prices-fall-after-windfall-tax-cut-in-diesel-atf-1550631.html
- **Notion card:** https://app.notion.com/429d732a925f8113b252cd6b362445e0

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
