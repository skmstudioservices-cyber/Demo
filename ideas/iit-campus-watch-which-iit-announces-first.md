# IIT campus watch — which IIT announces the 6,000 new seats first

**Verdict:** PARK · **Original score:** 33/45 · **Revival:** 6/10 · **Tier:** T1 · **Window:** 210 days
**Site:** examstatus · **Build:** 6 hours once triggered · **Revisit:** 10 January 2027
**Notion:** https://app.notion.com/p/429d732a925f816486a0d994ff9376e0

## Where it would live

`examstatus` → `/iit-6000-seats-campus-board/`, or as a table inside the built seat-ladder page if fewer than six IITs ever announce.

## What it is

A single board, one row per IIT, that answers the question the 24 November 2026 announcement left open: **which campus gets the seats?**

Columns: IIT · programme · level · seats · announcement date · source link. Above the table, a running total — "X of the 6,000 seats have a named campus" — which is the number a journalist can quote and a student can act on.

## How to build it

1. Copy the shell from `builds/tools/iit-6000-seat-ladder` and the Bulletin theme from `designs/layouts/iit-6000-seat-ladder`.
2. Replace the ladder chart with the campus table; keep the stat strip and the four-source freshness stamp.
3. Add the running total as a computed cell: sum of announced seats ÷ 6,000.
4. Wire each row to the institute's own announcement page, never to an aggregator.
5. Refresh on the JoSAA 2027 seat matrix (expected June 2027), which converts every row into official numbers.

## Effort

6 hours, because the calculator, the design and the copy already exist. The only new work is the table and the verification discipline.

## How it earns

- It becomes the link target for every "which IIT is offering robotics" story between January and June 2027 — the exact question the built page cannot answer today.
- Feeds the examstatus JEE tracker, which is the money page.
- The running total is a social-friendly number that updates itself.

## Pros

- Reuses a built model and a frozen design; near-zero design risk.
- The only page on the internet that will hold the campus list in one place when it starts filling.
- Directly answers the gap the current page has to admit to.

## Cons

- Zero campuses are named as of 1 December 2026, so the page would be an empty table today.
- Every row needs primary-source verification on the institute's own site; aggregators get this wrong first.
- If the foundation releases all campuses in one PDF, the board is a single-day build with no ongoing life.

## The fix

Park until a trigger, then build in a day: **the first institute-level announcement, or the JoSAA 2027 seat matrix.** Whichever comes first. Until then the seat-ladder page already says "host IITs not announced", which is the honest answer.

## Keywords

`which iit is offering robotics` · `iit robotics campus 2027` · `iit space technology which iit` · `iit new courses 2027 campus` · `iit 6000 seats institute wise`.

Demand evidence: none obtained this run — no keyword tool is connected and examstatus has no first-party Search Console rows in the audit window. All unverified; validate in Search Console after publish.

## Data needed

1. Institute-wise seat and programme announcements, from each IIT's own news page.
2. JoSAA 2027 seat matrix — josaa.admissions.nic.in, expected around June 2027.
3. The Mehta Family Foundation statement page, for any update to the split.

## Risk

Low. Never state a campus is confirmed unless that IIT's own site says so. Attribute every campus claim to the institute. No cutoff or rank prediction, ever.

## reuse_as

If fewer than six IITs ever announce, this becomes a campus table inside the seat-ladder page rather than a standalone tracker.

## Source trend

The Indian Express, 24 November 2026 — https://indianexpress.com/article/education/mehta-family-foundation-iits-6000-seats-robotics-physical-ai-space-technology-2027-jee-main-advanced-10976380/

Context for the gap: India Today, 28 November 2026, confirms institute-wise distribution is still being decided with the participating IITs.
