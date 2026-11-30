# PUCC at the pump — the Delhi fuel-check checker (petrolpumpsnearme)

**Verdict given:** PARK · **Original score:** 38/45 · **Revival:** 7/10
**Tier:** T2 · **Window:** 180 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/428d732a925f81069c21cbffdc41cd70
**Parked on:** 2026-12-01, in the run that built the AI Search Visibility Check. Not built because a 40/45 card on a 365-day window was taken first, and this card's own blocker — a captcha-free status lookup — was still open. The card's due date is 8 December 2026, so it is still live.

## Where it would live

petrolpumpsnearme → `/delhi/` city page, with the checker as a second path to a PUCC centre list.

## What it is

Delhi sells fuel only to vehicles carrying a valid Pollution Under Control Certificate, checked at around 500 ANPR-equipped pumps from 1 October 2026 (Indian Express, 28 September 2026). The page takes a certificate issue date and vehicle class, returns the validity window, days remaining and the nearest PUCC centre — the question a Delhi driver types on the forecourt.

## How to build it

Two halves. The buildable half is a validity clock: issue date plus vehicle class in, expiry date and days left out, with the Delhi Transport fee band printed beside the result. The blocked half is a live status lookup, which needs a captcha-free path to the Delhi PUCC e-portal or the VAHAN public search. **Effort: 6 hours** for the clock, +8 for the lookup if a path is confirmed.

## How it earns

petrolpumpsnearme `/delhi/` → "is my PUCC valid" → validity clock → nearest PUCC centre → pump lead capture plus display. A driver with an expiring certificate is one pump visit away from a fee.

## Pros

- The rule is dated and enforced, so the demand is not speculative
- Pump coordinates already exist in the repo from the OSM extract
- A validity countdown needs no third-party API and cannot break

## Cons

- The status lookup is the valuable half and it is blocked
- A countdown without a live lookup may read as half a tool
- Vehicle-class validity rules must be read from the Transport Department, not recalled

## The fix

Ship the validity clock with the rule and its date printed above the result, and drop the lookup rather than promise it. If a captcha-free path appears later, add it as a second input.

**reuse_as:** A generic certificate-expiry clock for any document with a fixed validity — fitness certificate, insurance, fire NOC.

**revisit_after:** 2027-01-15 — re-check whether a captcha-free PUCC status path exists before the winter enforcement push.

## Keywords

pucc check online by vehicle number; pucc status check delhi; pollution certificate validity check; pucc near me; petrol pump pucc check; pucc charges delhi. Demand evidence: no first-party Search Console pull for petrolpumpsnearme this run and no third-party volume figure obtained — no number printed. The signal is the dated rule above.

## Data needed

The rule and its dates (Indian Express, 28 Sep 2026: year-round PUCC at pumps, ANPR enforcement from 1 Oct, ~500 pumps); PUCC validity by vehicle class (Delhi Transport fee schedule, to be read); pump names and coordinates (OSM extract already in the repo). **MISSING:** a confirmed no-captcha path to the status lookup — this is the blocker.

## Risk

Never state that a named pump refused fuel, and never publish an enforcement rate. Publish the rule, the date and the check. No claim that a vehicle is illegal — only the certificate's stated validity.

## Source trend

https://indianexpress.com/article/cities/delhi/delhi-winter-pollution-plan-construction-ban-wfh-parking-fee-10897500/
