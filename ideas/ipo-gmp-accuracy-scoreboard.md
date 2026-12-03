# IPO GMP accuracy scoreboard — did the grey market call the listing right in 2026?

**Verdict given:** WEAK · **Notion score:** 22/45 · **Revival score:** 3/10
**Tier:** T4 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 30 days

## Where it would live

NEW NICHE — no owned property touches markets. banksnearme is a directory and the RBI/EMI cards are policy-money pages with no IPO audience.

## What it is

Every 2026 mainboard IPO, its grey-market premium on the last bidding day, and what it actually listed at, with the mean absolute error of the whole set. The pitch is one sentence: SEBI told investors on 23 November not to trust the GMP; this is the evidence.

## How to build it

About 14 hours of build on top of a data collection job that has no shortcut — GMP trackers publish today's number only, so the historical pairs must be captured daily from the day the project starts. Roughly four weeks of capture before the page is worth publishing.

**Effort:** about 14 hours.

## How it makes money

Broker-referral affiliate is the only clean money and it is thin; the realistic version is one sponsorship slot or a data licence to a fintech. Do not run this as an ads page.

## Pros

- The regulator handed the niche its thesis on 23 November 2026
- Nobody publishes a GMP-vs-listing error table — the asset is genuinely uncrowded
- The data compounds: every month of capture makes the table harder to copy

## Cons

- SEBI's advisory asks publishers to stop reproducing GMP, so the core column may be a compliance problem rather than a data one
- No audience in the portfolio and no obvious buyer
- An existing card (December 2026 IPO calendar) already owns the IPO story and carries the same advisory

## The fix — what would make it worth building

Drop the GMP column entirely and publish 'price band vs actual listing close' for every 2026 mainboard IPO. It keeps the accuracy story, needs no grey-market data, and carries no regulatory risk.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. That is worth more than a dead card: a free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** A 'predicted vs actual' scoreboard component — the same table shape works for AQI forecasts, election polls, exam cut-off predictions and cricket projections

**Revisit after:** 2027-01-15 — only if the band-vs-listing version is chosen; the GMP version should not come back

## Carried from the Notion card

- **Compact keywords:** ipo gmp today · is ipo gmp reliable · gmp full form in ipo · matangi rubber ipo listing price · sebi gmp advisory 2026 · gmp accuracy tracker
- **Data needed:** Daily GMP snapshots per IPO (ipomarket.in publishes only the current day, so capture must start from scratch); actual listing close from NSE/BSE; SEBI advisory of 23 Nov 2026 (PR No. 75/2026); Matangi Rubber worked example — band ₹163–172, closed 3 Dec 2026 at 218.21x, GMP +₹40 (+23.26%), listing 8 Dec 2026
- **Risk line:** Medium-to-high. GMP is unofficial and SEBI does not recognise it, and the 23 Nov 2026 advisory goes further and asks publishers to stop. No buy/sell recommendation, no 'expected listing gain' framing, never a prediction tool.
- **Source trend:** https://www.ipomarket.in/gmp
- **Notion card:** https://app.notion.com/p/42bd732a925f811db000eab1c6f3b237

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
