# The stayed-results register — every Indian exam result a court has frozen, and the next hearing date

**Verdict given:** PARK · **Notion score:** 39/45 (parent card) · **Revival:** 6/10
**Tier:** T1 · **Type:** Portfolio asset · **Effort:** 9h · **Window when live:** evergreen, refreshed on each order

**Where it would live:** examstatus — `/delayed-results/`. It is the one property in the portfolio whose entire job is to answer "is this result out yet", and a court freeze is the hardest possible version of that question.

## What it is

A single table of Indian recruitment and entrance results that are currently frozen by a court order: the exam, the body that runs it, the date of the order, the bench, the next listed hearing, and what is allowed to happen in the meantime (exams yes, results no, in the UPPSC case of 7 December 2026).

The UPPSC stay built on 10 December 2026 is the proof the shape is needed, and it is also the reason the shape should be a register rather than a page. One frozen result is a news page. Six frozen results in one table is a reference an exam journalist cites and a coaching institute checks every morning.

## How to build it

1. One row per frozen result: exam name, conducting body, order date, bench, next hearing, status of the process.
2. A "today" banner: how many results are frozen, and the nearest hearing date.
3. A per-row date checker reusing the arithmetic from the UPPSC build — time weight 70, court gate 30 — with the anchors read from the row, not hard-coded.
4. A last-checked stamp per row, because a stale register is worse than none.
5. A weekly cron on examstatus's existing Workers + D1 stack that re-reads the row dates and flags any hearing date that has passed without an update.

Nine hours, most of it the first six rows.

## How it earns

examstatus result pages, then the alert list. Click path: register row → that exam's result page → "alert me when an official notice appears" → job-alert list. The register is the top of a funnel the site already owns; it does not need a new money page.

## Pros

- Every row is a dated public order, so nothing has to be modelled or defended
- It is the only page shape in the portfolio that gets *more* valuable when the news is bad
- Coaching institutes would check it daily, which is the audience that pays for an alert
- The UPPSC build already contains the checker; this reuses it with anchors from a table

## Cons

- Court reporting on six live matters is six brand-safety exposures, not one
- Several of the freezes are reservation disputes, which the brand-safety list treats as communal and political controversy
- The rows decay: a hearing date passes and the register is wrong until someone updates it
- examstatus has zero query impressions in the 1 Nov – 2 Dec 2026 Search Console window, so there is no traffic to defend yet

## The fix

Include only rows where the order is purely procedural and the dispute is not about reservation, religion or caste. Where the underlying dispute is sensitive, publish the date and the order and nothing else — no category numbers, no merits, no framing. If a row cannot be written that way, it does not go in the register.

## Reuse as

A free "is my result frozen?" checker any coaching site can embed, plus a one-line widget — "3 UPPSC results frozen · next hearing 15 Dec" — for the examstatus homepage.

## Why it is parked

Wrong window, not wrong idea. Building a register on the day of the first row means writing it from one case and generalising, which is how registers end up wrong. Build it after the 15 December hearing, when the UPPSC row has a second dated entry and the shape has been tested once.

## Revival

**6/10** — The register is the natural second page after today's build and the only one in the portfolio that compounds. It is held at 6 because the traffic is not there yet and because six court rows is six chances to get a legal fact wrong. Re-score to 8 on 16 December if the UPPSC hearing produces a clean procedural order.

**Revisit after:** 2027-01-15

## Keywords

`uppsc result stayed high court`, `which exam results are stayed`, `bpsc result court stay`, `exam result frozen court order`, `next hearing date uppsc result`

Demand evidence: none on file. No Search Console property serves this query set and no third-party volume figure was obtained, so none is printed.

## Data needed

Per row: exam, conducting body, order date, bench, next listed hearing, what the order permits. From each High Court's own cause list and the reports that carry the order. Never from an aggregator.

## Risk

Medium to high. Every row is a live court matter. Report the procedural order only, attribute it to the bench and to the report that carried it, publish no view on the merits, and exclude any matter whose dispute is communal, caste or religious in character.

## Source trend

The Hindu, 7 December 2026 — https://www.thehindu.com/news/national/uttar-pradesh/allahabad-high-court-stays-single-bench-orders-cancelling-three-uppsc-recruitment-results/article71787197.ece

## Notion

https://app.notion.com/p/431d732a925f811bb6c1e22afd735d0b (the UPPSC card this register generalises)
