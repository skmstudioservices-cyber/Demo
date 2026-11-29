# 6,000 new IIT seats in Robotics, Physical AI and Space — the 2027 seat map

**Verdict given:** PARK (data blocker, not a rejection) · **Original score:** 40/45 · **Revival:** 8/10
**Tier:** T1 · **Window:** 200 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/424d732a925f815891feced462a3a6b6

## Where it would live

examstatus.india-in.workers.dev — the exam tracker — with the per-institute table mirrored onto examcentrenearme's IIT centre pages, where the JEE Advanced centre queries already land.

## What it is

A 2027 seat map: which IITs open which of the new Robotics, Physical AI and Space Technology programmes, how many seats each one adds, what the eligibility is, and which entrance route (JEE Main → JEE Advanced, or a GATE-style route for the PG variants) gets a student in. It is the page a parent opens in the week the JEE Main session-1 date is announced, and again in June when the choice list has to be filled.

## How to build it

1. One row per IIT × programme × level (B.Tech / M.Tech) with the seat count, the department hosting it, and the source URL for that row.
2. A "which IIT for robotics" matcher: three questions (state preference, JEE rank band, UG or PG) returning the institutes that fit.
3. The total as a headline figure with its announcement date, and a visible "per-IIT split notified / not notified" flag on every row that is still empty.
4. A short block on what "Physical AI" means as a curriculum, sourced to the institute's own programme page, not to a news summary.

## Effort

10 hours: 6 of them collecting the per-IIT seat numbers from each institute's own 2027 admission notice, which is the blocker. The page itself is a table and a three-question filter.

## How it earns

Search "iit robotics course 2027" → the seat map → the JEE Main session-1 date and the exam-centre page for the reader's city (examcentrenearme) → counselling affiliate and study-material offers. The centre page is the money page; the seat map is what earns the link.

## Pros

- A 200-day window, so it can be built properly rather than rushed — the longest runway of any card in the Draft queue this week.
- The portfolio already owns the exam audience and the centre pages, so the forced connection needs no clause of justification.
- A per-institute table is exactly the asset a newspaper cannot maintain and a coaching institute will not publish.

## Cons

- The per-IIT split is not in the announcement; only the aggregate of about 6,000 seats is. Publishing the aggregate with an empty table would be a thin page, and filling the table from memory would be a fabrication.
- It ties at 40/45 with three other cards, and it is not the most urgent of them.
- Seat counts change between the announcement and the counselling brochure, so the table needs one refresh in May 2027.

## The fix

Do not publish the seat map until each row carries an institute URL and a date. Until then, publish the aggregate as a single "what was announced, what is still unallocated" page — honest, short, and still first in the index — and let the table fill as the institutes notify. Hand the collection to Data Collector with the six-week deadline of 2027-01-10, well before the JEE Main session-1 result.

## Keywords

iit robotics course 2027 · iit 6000 new seats · physical ai course india · iit space technology btech · jee advanced 2027 new courses · which iit for robotics · jee main 2027 session 1 exam date. Demand evidence: none from a named source this run — no Search Console property in the portfolio covers IIT programme queries, and no keyword tool was queried.

## Data needed

The aggregate announcement — about 6,000 new seats across robotics, physical AI and space technology, reported 25 November 2026 (Indian Express, link below). Per institute: programme name, level, seat count, department, and the notification date, from each IIT's own 2027 admission page. MISSING: the per-IIT split. That single missing column is why this is parked rather than built.

## Risk

Low. Education policy and admissions only, no named individual and no allegation. Two controls: never present an announced seat as an allotted seat, and never state a cut-off or a closing rank that has not been published by the counselling authority (JoSAA) — a predicted cut-off on an exam site is a compliance problem with no upside.

## Reuse as

A reusable "new programme seat map" template: swap the institutes and the year and it serves every future expansion announcement (new IITs, new IIITs, new medical colleges). The matcher is the part worth keeping.

## Revisit after

2026-12-06 — or as soon as Data Collector returns per-IIT seat numbers. If the institutes have not notified by 2027-01-10, publish the aggregate-only version and revisit at the JoSAA counselling window in June 2027.
