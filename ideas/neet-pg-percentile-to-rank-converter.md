# NEET-PG percentile-to-rank converter (examstatus)

**Verdict:** WEAK · **Original score:** 28/45 · **Revival:** 4/10 · **Tier:** T4 (structural)
**Status:** Parked — scored inside the 2 January 2027 build run
**Notion card:** not created — a derivative of the 2 Jan 2027 NEET-PG cut-off card, scored and dropped in the same run
**Source trend:** NBEMS notice of 31 December 2026, natboard.edu.in (the percentile cut that made the question loud)

## Where it would live

examstatus — `/neet-pg-percentile-to-rank/`, a converter that turns a percentile into a rank and back.

## What it is

Two boxes: a percentile in, a rank out; a rank in, a percentile out. The classic exam-tool shape, and the one every NEET-PG candidate searches for the week after a percentile cut.

## How to build it

Fit a percentile-to-rank curve from the published result statistics, print the fit and its error, and label it an estimate. **8 hours** if the data exists.

## How it earns

examstatus rank pages → the converter → the college-prediction money page. The strongest internal-link shape in the cluster.

## Pros

- Evergreen, no expiry, and the query shape is proven on the engineering side of the same audience.
- A converter is the cheapest page to keep alive for a decade.

## Cons

- **NBEMS does not publish a percentile-to-rank table** for NEET-PG 2026. Without the total candidate count and the percentile distribution there is nothing to fit.
- The 31 December 2026 notice itself publishes only three (percentile, marks) pairs per category — enough for a marks-per-percentile-point ratio, not for a rank curve.
- Publishing a fitted curve on an exam page, in the week candidates are making registration decisions, is exactly the kind of invented number this portfolio does not ship.

## The fix

Do not build. Ask the Data Collector whether NBEMS has published the 2026 score card statistics (total candidates, percentile distribution) in the result notification or an RTI reply. If a real distribution appears, build the converter and label the method. Until then, the marks-per-percentile-point ratio inside the cut-off gap checker is the honest version of the same question.

## reuse_as

A free "what does my percentile mean in marks" reference table — percentile | marks out of 720 | category | source | read date — built only from published (percentile, marks) pairs, which is what the 31 December 2026 notice gives.

## revisit_after

2027-06-01 — after the 2027 cycle result notification, in case NBEMS publishes the distribution.

## Keywords

neet pg percentile to rank; neet pg 2026 rank for 40 percentile; neet pg percentile calculator; neet pg rank predictor; neet pg 226 marks rank

## Data needed

Total NEET-PG 2026 candidates, the score distribution or percentile distribution, and the published (percentile, marks) pairs from the 31 December 2026 notice. Two of the three do not exist publicly.

## Risk

Medium. A fitted rank curve presented as fact would mislead candidates at the moment they register. Anything built here must print its method and its error.
