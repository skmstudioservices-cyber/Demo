# CBI DSP LDCE 2027 — notification 16 December, exam 27 February: a departmental exam with no audience

**Verdict given:** WEAK · **Notion score:** 22/45 · **Revival score:** 1/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 90 days

## Where it would live

examstatus — the result-and-notification clock. No other site in the portfolio has standing here, and examcentrenearme would be wrong: the exam is held at very few centres for a closed cadre.

## What it is

UPSC's 2027 calendar lists the CBI (DSP) Limited Departmental Competitive Examination on 27 February 2027, with the notification due 16 December 2026 and applications closing 5 January 2027 (UPSC 2027 exam calendar, reproduced by Sarkari Job, 28 November 2026). The page would be a three-date clock: notification, last date, exam day.

## How to build it

Three rows in the existing examstatus date table, nothing more. A standalone page is about two hours: the three dates, the eligibility line ("serving CBI officers only") and a link to the UPSC calendar PDF. There is no centre data to publish, no admit-card stage and no result pattern to analyse.

**Effort:** about 2 hours.

## How it makes money

Nothing. There is no purchase-intent query, no affiliate, no lead-gen and no reason for a serving officer to click a money page. The only value is completeness of the examstatus calendar.

## Pros

- Three dated facts, all from the UPSC calendar, so it is cheap and accurate
- Fits a table that examstatus is building anyway for UPSC LDCE papers

## Cons

- The audience is a few thousand serving CBI officers — the search base cannot support a page
- A departmental exam has no coaching market, no centre search and no result-day spike worth preparing for
- Building it as a page spends crawl budget and internal links on a query that will never carry volume

## The fix — what would make it worth building

Do not build it as a page. Add it as one row to an "all UPSC 2027 exam dates" table on examstatus, which is where the traffic actually is. The row costs ten minutes; the page costs two hours and earns nothing.

## As a reusable asset

If this never becomes a page, it can still ship as a row in a reference table — the UPSC 2027 calendar is itself the reusable asset, and this exam is one line in it. That is the shape worth keeping: a dated table, refreshed once a year, not a page per exam.

**Reusable as:** one row of the UPSC 2027 exam-date table on examstatus — no tool, no converter, no checker.

**Revisit after:** 2028 — when UPSC publishes the next calendar, re-add the row if the LDCE is still listed

## Carried from the Notion card

- **Compact keywords:** cbi dsp ldce 2027; cbi dsp exam date 27 february 2027; upsc ldce 2027 calendar; cbi dsp notification 16 december. Demand evidence: no first-party row and no third-party volume figure obtained this run — none printed.
- **Data needed:** 1) UPSC 2027 exam calendar — CBI (DSP) LDCE on 27 February 2027, notification 16 December 2026, last date 5 January 2027, two-day paper (Sarkari Job reproduction, 28 November 2026). 2) Nothing else: no centre list, no vacancy count published.
- **Risk line:** Low. It is a departmental exam for serving officers; publish the dates only, no commentary on the agency, its cases or its officers.
- **Source trend:** https://www.sarkarijob.com/upsc-exam-calendar/
- **Notion card:** https://app.notion.com/p/428d732a925f8125b3e9da49ef924a4f

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
