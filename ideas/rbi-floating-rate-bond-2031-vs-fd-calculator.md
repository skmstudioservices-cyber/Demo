# RBI Floating Rate Bond 2031 vs an FD — the break-even calculator

**Slug:** `rbi-floating-rate-bond-2031-vs-fd-calculator`  
**Verdict given:** PARK · **Original score:** 26/45 · **Revival score:** 6/10  
**Tier:** T2 · **Window:** 365 days · **Status in pipeline:** Draft  
**Notion card:** https://app.notion.com/p/42dd732a925f8194becaddf39d1c8418

## Where it would live

skmtools — the free browser calculators that print their own arithmetic. SKM-Studio is the brand surface and can host the same tool under its tools page.

## What it is

A bond whose coupon resets twice a year against an FD whose rate is fixed for the whole term. The calculator takes the live tranche's coupon, the FD rate on offer and the amount, and prints the break-even FD rate, the yearly interest under each, and the post-tax difference over the full seven years. 'rbi floating rate bond 2031' entered India's Google Trends list on 5 December 2026 with a 200 peak band, which is small but real.

## How to build it

Two inputs, one comparison table, one method paragraph naming the reset rule and the tax treatment. 4 hours. The coupon must be read from the RBI press release for the live tranche on the day it opens, never carried over from a previous tranche.

**Effort:** 4 hours.

## How it earns

skmtools free calculator → email capture → business visibility audit enquiry. No deposit-taking affiliate: a bond-versus-FD comparison is financial advice, and the portfolio does not give it.

## Pros

- Pure arithmetic with a published rulebook — the safest shape of financial content there is
- A real seasonal trigger: RBI opens a new tranche periodically, and the page gets a fresh coupon each time
- The floating-versus-fixed question recurs for every saver, not just this bond

## Cons

- Wrong window today: the demand blip is 200-band and the calculator cannot be built honestly without the current coupon
- Financial-adjacent, so every sentence needs a guardrail; the page can never say 'better than an FD'
- skmtools has no measured search demand of its own yet, so traffic has to be earned, not inherited

## The fix

Build it the week the next tranche opens, with the coupon read from the RBI release that morning. Revisit 15 January 2027. If no tranche opens before then, push the date rather than guessing a rate.

## Reuse as

A generic 'floating vs fixed' comparison shell that ports to repo-linked home loans and to floating-rate corporate deposits.

**Revisit after:** 2027-01-15

## Keywords

rbi floating rate bond 2031 · floating rate bond vs fd · rbi bond interest rate · is rbi floating rate bond good · floating rate savings bond 2031 calculator. Demand evidence: 'rbi floating rate bond 2031' entered India's Google Trends list on 5 Dec 2026 with a 200 peak band (TrendArchive, 5 Dec 2026). A third-party trend band, not a monthly volume.

## Data needed

1) The current coupon and reset rule from the RBI press release for the live tranche. 2) Minimum and maximum investment. 3) Tax treatment of the interest, with the source. 4) The FD rate being compared, read from a named bank on a stated date. 5) The maturity date of the 2031 tranche.

## Risk

Financial. Arithmetic and dated sources only; no verdict, no projection, no recommendation, no claim about any bank's product being better. Every input labelled with the date it was read.

## Source trend

https://trendarchive.org/archive.php?date=2026-12-05&geo=IN

---

*Filed 5 December 2026 by Newsjack Radar. A parked idea is not a discarded one.*
