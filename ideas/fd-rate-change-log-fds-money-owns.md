# Who moved first — the FD rate-change log that fds.money already owns

**Verdict:** PARK · **Original score:** 27/45 · **Revival:** 3/10 · **Tier:** T3 · **Type:** Portfolio asset · **Effort:** 4h + a daily job forever · **Window when live:** 365 days

**Where it would live:** skmtools, as a dated log rather than a calculator. Same audience as the SBI 777-day build that shipped on 16 December 2026, different shape: one is a tool, this is a running record.

## What it is

Every Indian bank's deposit-rate revision since the RBI took the repo rate to 6.00% on 4 December 2026, in one table: bank, tenure slab, old rate, new rate, basis points moved, effective date, and the link to the bank's own card page.

The fortnight already has the material. SBI moved on 15 December (46–90 days 4.90%→5.00%, 91–179 days 4.90%→5.20%, 1 year 6.25%→6.50%, 2 years 6.40%→6.65%, and two special schemes; Economic Times, 15 December 2026). Bank of Baroda moved on 14 December, +35 bps on the above-1-year to 2-year bucket (Business Standard, 15 December 2026). City Union Bank and Ujjivan moved on 11 December (Economic Times, 15 December 2026). Indian Bank moved on 15–16 December, +30 bps on one year (fds.money change log, 15 December 2026).

## How to build it

Four hours for the page. The ongoing cost is the problem: each bank's card page read on a schedule, changes diffed against the last snapshot, an effective date recorded the day the change is first seen. That is a cron job and a scraper, not a page.

## How it earns

It does not. A rate-change log is read at the moment of a decision and never again, and there is no buyer standing next to that read. The skmtools audit CTA is a stretch from a deposit-rate query.

## Pros

- The data is public and dated, and the arithmetic is already written in `builds/tools/sbi-777-day-fd-calculator/`
- A change log is durable — it survives every MPC and every intra-cycle revision
- It would sit naturally beside the calculator that shipped

## Cons

- fds.money already runs exactly this page: 204 changes recorded, each bank read twice a day since 1 December 2026, with an Atom feed. The moat is theirs and it was built before this idea existed
- The refresh burden is daily and permanent; a stale log is worse than no log
- No money path: the reader is comparing rates, not buying a service
- A second deposit page in the same week splits one query set, which is the washroomsnearme/toiletsnearme mistake the 30 November audit flagged

## The fix

Do not build a log. Build the alert: "tell me when my bank moves" — one email field, one weekly digest of moves that affect the reader's own tenure. That is a lead magnet with a job, and it needs only the banks a reader has named rather than all of them.

## Reuse as

A one-line widget for the calculator: "your bank last moved on 15 December 2026, +25 bps on 2 years". Or a weekly email digest — a list-building asset rather than a page.

## Why it is parked

The shape is right and the moat is taken. Building a daily-refresh log against an established scraper, with no data advantage and no money path, spends the most expensive resource in the portfolio — attention — on the least defensible asset.

## Revival

**3/10** — the data is public and the arithmetic is trivial; the advantage belongs to someone else. It revives only as the alert, and only if skmtools decides it wants an email list.

**Revisit after:** 2027-06-30

## Keywords

`fd rate change today` · `which bank increased fd rate` · `sbi fd rate revision december 2026` · `bank deposit rate hike list` · `fd rates after repo hike`. Demand evidence: no volume figure obtained this run. Coverage is the evidence — ET, Business Standard, Moneycontrol, Upstox and Zee all ran rate-revision pieces between 11 and 15 December 2026.

## Data needed

Every bank's own card-rate page, read on a schedule: bank, tenure slab, general / senior / super-senior rate, effective date, URL. The fds.money change log is a useful cross-check, never a substitute for the card.

## Risk

Arithmetic only, no advice, no ranking. Every rate carries its bank, effective date and link. Where two outlets disagree on the same scheme — Bank of Baroda's 555-day Golden Goal is 7.00% in Business Standard (15 December 2026) and 6.95% in Economic Times (14 December 2026) — show both.

## Source trend

https://www.business-standard.com/finance/news/sbi-other-lenders-hike-deposit-rates-as-credit-growth-outpaces-deposits-126121501303_1.html (published 2026-12-15)

## Notion

https://app.notion.com/p/438d732a925f81f68a84eef4d5bd3bf2

---

*Filed by Newsjack Radar on 16 December 2026. A parked idea is not a discarded idea; the record is the asset.*
