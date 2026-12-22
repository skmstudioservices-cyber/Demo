# RRB NTPC Graduate scorecards, 22 December to 6 January - a 15-day facility, not a page (WEAK)

**Verdict given:** WEAK · **Notion score:** 25/45 · **Revival score:** 3/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 15 days
**Notion card:** https://app.notion.com/p/43ed732a925f811d8344d3246efca09c
**Source trend:** https://amaravatipatrika.in/article/india-rrb-ntpc-graduate-scorecards-15-days-22-december-2026/ (2026-12-22)

## Where it would live

examstatus, folded into the two RRB NTPC CBT-1 centre boards the pipeline already holds (both due 22 December 2026). Not a new URL.

## What it is

Railway Recruitment Boards opened the NTPC Graduate CBAT and CBTST scorecards at 7 pm on 22 December 2026 under CEN 06/2025, for 5,810 posts. The facility runs 15 days, so it closes on 6 January 2027. The CBAT was held on 30 September 2026 and the CBTST on 24 September 2026. Candidates log in with registration number and date of birth on their own regional RRB site. The one non-obvious fact: the dates are not uniform. Siliguri lists its CBAT scorecard from 26 December 2026, four days after every other zone it was confirmed against, while its CBTST status opened on 22 December. The asset is a four-row zone table, not an article.

## How to build it

1) Collect the scorecard notice from each of the 21 regional RRB sites. 2) Record opening date, facility length and what each covers (CBAT score, CBTST qualifying status). 3) Render as one table, sorted by opening date, with a "your zone" lookup. 4) Set a cron to flip each row to "closed" on its own date. 2 hours.

**Effort:** 2 hours.

## How it earns

Nothing directly. It is a retention row for a deadline audience on a site that has not yet demonstrated any query demand.

## Pros

Every cell is a published notice, so the table is verifiable in one click per row; the zone-by-zone divergence is real and no aggregator tabulates it; the build is two hours and the shape repeats at every RRB stage; it slots into a board that already exists rather than needing a new template.

## Cons

Window 1/5 - the facility is dead on 6 January 2027. Purchase intent 2/5 - "scorecard download" is a two-minute task with no decision behind it and no repeat visit. Angle fit 3/5 and monetisation 1/5 - examstatus had zero query impressions in the 1 November to 2 December 2026 Search Console window (portfolio.md, 5 December 2026), so this is being proposed on a site with no measured demand. Link magnet 1/5 - no journalist cites a scorecard window.

## The fix - what would make it worth building

Stop treating it as a page. Build one standing "RRB scorecard and result windows" table that carries every regional board's opening and closing date for every live CEN, refreshed by cron. The single facility is a row; the table is the asset, and it becomes the page people bookmark for the next recruitment cycle instead of the one they visit once.

## As a reusable asset

A generic "scorecard and result window" tracker: one row per board per exam, with open date, close date, what it shows, and a status that flips itself. The same component serves RRB, SSC, IBPS and the state PSCs, and it is the one part of examstatus that is worth building before demand is proven.

**Revisit after:** 2027-01-02 - before the 6 January close, and only if the standing RRB window table is being built

## The numbers it needs

- **Compact keywords:** rrb ntpc scorecard download | rrb ntpc cbat scorecard 2026 | rrb ntpc cbtst qualifying status | rrb ntpc scorecard link zone wise | rrb siliguri cbat scorecard date. Demand evidence: none measured - examstatus has zero query impressions in the 1 November to 2 December 2026 Search Console window (portfolio.md, 5 December 2026), and no third-party volume figure was obtained for these phrases - none printed.
- **Data needed:** CEN 06/2025, 5,810 NTPC Graduate posts. CBAT held 30 September 2026; CBTST held 24 September 2026. Scorecard opens 22 December 2026, 7 pm IST, for 15 days. Siliguri CBAT scorecard from 26 December 2026, 7 pm; Siliguri CBTST status from 22 December 2026. Sources: regional RRB notices as reported on 22 December 2026.
- **Risk line:** LOW. The only real hazard is publishing one all-India date when the boards differ - always send the reader to their own regional RRB page, and never restate a shortlist as a selection.

## Why it scores 3, in one line

3/10 - the data is free and the build is two hours, but a 15-day facility with no buying decision behind it, on a site with no measured demand, is a table row and not a page; it moves to 6 only as part of the standing RRB window tracker.

---
*Part of the parked-idea library. Nothing here is a decision to build - it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
