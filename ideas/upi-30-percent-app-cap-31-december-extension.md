# UPI's 30% app cap expires on 31 December - the extension nobody has notified

**Verdict given:** WEAK · **Notion score:** 24/45 · **Revival score:** 3/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 25 days

## Where it would live

NEW NICHE - a payments or personal-finance site. Nothing in the portfolio stands on payments policy: the near-me cluster answers place questions, digipincode answers paperwork, and skmtools answers arithmetic. Angle fit 1/5.

## What it is

The NPCI framework caps any single third-party UPI app at 30% of total network volume, measured on a rolling three-month basis, and the enforcement mechanism is onboarding: an app that crosses the cap must stop adding new customers while existing users keep paying. The current deadline is 31 December 2026, the third since the cap was introduced in November 2020. Medianama reported on 3 December 2026, citing a Business Standard report of 30 November, that NPCI is likely to extend it again because the MDR on P2M payments was itself deferred on 13 October 2026 and never given a new date. PhonePe and Google Pay are both still individually above 30%.

## How to build it

A tracker page with one table: monthly UPI volume by TPAP, a computed rolling three-month share, and the days left on the cap. About 5 hours once the NPCI monthly data is in a sheet.

**Effort:** about 5 hours.

## How it makes money

None. A payments-policy tracker monetises through a finance site's affiliate stack, which this portfolio does not have.

## Pros

- NPCI publishes monthly product statistics, so the table is buildable from one source
- A rolling-share chart is genuinely useful and nobody in the Indian press keeps one current
- If the cap is ever enforced, the page becomes news overnight

## Cons

- No host site, and no plausible one inside the current portfolio
- NPCI has not made a final decision, so the headline is a report of a report
- The deadline has moved twice already; a countdown on a deadline that keeps moving ages badly

## The fix — what would make it worth building

Park it behind a payments or personal-finance site. If one is ever bought or built, this becomes its first evergreen tracker, not a news page.

## As a reusable asset

A rolling three-month UPI share table, refreshed monthly - the kind of reference table a finance site links to from every payments story.

**Revisit after:** 2027-03-31

## Carried from the Notion card

- **Compact keywords:** upi 30 percent market share cap · phonepe google pay upi cap · upi market share deadline december 2026 · npci upi cap extension - demand evidence: no keyword tool run this session. The story is a Business Standard report relayed by Medianama on 3 Dec 2026; urgency is low because the cap has been extended twice before.
- **Data needed:** NPCI monthly UPI volumes by TPAP over a rolling three months · the cap formula (30% of total volume, rolling 3-month) · MDR status and the 13 Oct 2026 deferral · any notified extension date.
- **Risk line:** Low legally - this is published policy. The accuracy risk is real: say 'reported', not 'confirmed', because NPCI has made no final decision (Medianama, 3 Dec 2026).
- **Source trend:** https://www.medianama.com/2026/12/223-npci-may-extend-upi-market-share-cap-deadline/ (2026-12-03)
- **Notion card:** https://app.notion.com/p/42ed732a925f81faad18ccf1dffe84df

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
