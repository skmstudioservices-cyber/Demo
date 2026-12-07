# If the repo goes to 6.00% - a prediction that came true, and the page that was written for the wrong tense

**Verdict:** WEAK · **Original score:** 39/45 · **Revival:** 4/10 · **Tier:** T1 · **Type:** Portfolio asset · **Effort:** 2h · **Window when live:** 10 days

**Where it would live:** banksnearme - the site answers 'which bank is near me', and a loan-repayment delta is the same person's next question, but the site has no calculator and no lender relationship yet.

## What it is

A grid of EMI deltas across loan size and tenure for a rate move, built from the standard amortisation formula. Verified for the 4 December 2026 decision: a 50 bps hike, 5-1 vote (The Hindu, 4 December 2026). For P Rs 40,00,000 over 20 years, 8.50% to 9.00%: EMI Rs 34,712.85 to Rs 35,988.96, +Rs 1,276 a month, +Rs 15,314 a year, +Rs 3,06,266 over 240 months. Same loan over 15 years: +Rs 1,181 a month. Over 25 years: +Rs 1,359 a month. Full grid computed for P in {20L, 30L, 40L, 50L, 75L} x n in {15, 20, 25}.

## How to build it

A 15-cell grid with the formula printed, plus one line on EBLR pass-through and one on fixed-rate borrowers. Two hours if the arithmetic is already done, which it is.

## How it earns

banksnearme to a home-loan comparison block. The lead-gen partnership that would monetise it does not exist, so the page earns nothing today except internal-link value.

## Pros

- Arithmetic only - no advice, no liability, no forecast
- The numbers are verified and reproducible
- Recurs at every MPC: the template is the asset, not the instance

## Cons

- The premise was a forecast and it has resolved - the page's hook is gone
- No lender relationship, so there is no revenue path even if the traffic arrives
- The EMI-delta shape is commoditised: every bank and every fintech already publishes a calculator
- banksnearme has a thin Search Console footprint (144 impressions on 'banks nearby' in the measured window)

## The fix

Change the tense and the owner: make it the standing 'what the last repo move did to your EMI' record on banksnearme, refreshed on each MPC date, with the formula printed so it is a record rather than a calculator. Then it is a T3 recurring page, not a T1 news response.

## Reuse as

The formula block itself, as a reusable EMI-delta widget the near-me cluster can drop into any money-adjacent city page. The grid is the artefact; the news peg was never the point.

## Why it is parked

Premise resolved. The card asked 'if the repo goes to 6.00% on 4 December'; it did, and the log already records the decision and the verified deltas. Building a prediction page after the event is the one thing a newsjack must never do.

## Revival

**4/10** — The arithmetic is sound and the numbers were verified, but the premise was a forecast and the forecast has landed: the repo did go to 6.00% by 50 bps on 4 December 2026. As a prediction page it is dead. As the EMI-delta record on banksnearme it is one template away from useful, and the next MPC date reopens it.

**Revisit after:** 2027-02-01

## Keywords

`repo rate hike emi impact`, `emi on 40 lakh home loan`, `home loan emi calculator`, `rbi mpc december 2026 date`, `rbi repo rate 6 percent`

## Data needed

Repo rate and decision date per MPC (RBI press releases); the spread a bank charges over repo for an EBLR-linked loan; the amortisation inputs P, n, r. All arithmetic, no scraped data.

## Risk

Medium. Arithmetic only, no advice. Say plainly that a 50 bps pass-through assumes an EBLR-linked loan and that a fixed-rate borrower sees nothing. Do not model which way the next MPC goes.

## Source trend

https://www.thehindu.com/business/Economy/rbi-monetary-policy-committee-raises-repo-rate-by-50-bps-to-6-per-cent/article69999999.ece (published 2026-12-04)

## Notion

https://app.notion.com/p/429d732a925f81a6a81ddac1d5bb6714

---

*Filed by Newsjack Radar on 8 December 2026. A parked idea is not a discarded idea; the record is the asset.*
