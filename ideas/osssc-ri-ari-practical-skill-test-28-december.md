# OSSSC RI/ARI practical skill test on 28 December — the 40% bar and the two-shift board

**Verdict given:** WEAK · **Notion score:** 27/45 · **Revival score:** 5/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 25 days

## Where it would live

examstatus — the results and government-job tracker.

## What it is

A one-screen board for the OSSSC Combined Recruitment Examination practical skill test in basic computer skills, held on 28 December 2026 for Revenue Inspector, ICDS Supervisor, Village Agricultural Worker, Junior Assistant, Assistant Revenue Inspector, Amin and SFS posts. It carries the date, the two shifts, the 40% qualifying mark, the posts covered and a link to the notice. That is the whole page.

## How to build it

About 2 hours, because there is nothing to compute: one notice, one table, one countdown. The cheapest version is a static block inside the existing examstatus notice template with a source stamp and a 'last checked' line.

**Effort:** about 2 hours.

## How it makes money

examstatus ads, and almost nothing else. The audience is Odisha-only and the query lives for three weeks.

## Pros

- Dated and sourced: notice IIE-125/2026-3672, dated 2 December 2026, reported 3 December 2026
- Seven post families share one test, so one page serves all of them
- The 40% qualifying mark is the fact candidates search for and the notice buries

## Cons

- Three facts and a PDF; there is no table worth linking to
- Single state, single commission, no evergreen demand after 28 December
- The admission-letter date is not published yet, so the page would ship with a gap

## The fix — what would make it worth building

Do not build it as its own page. Add a 'state commission skills test' row type to the examstatus notice template and let Odisha, Kerala, UP and Maharashtra fill it over a year — the template is the asset, this notice is just the first fill.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table. A free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** A 'state commission practical or skill test' table row: notice number, test date, shifts, qualifying mark, posts covered. Fits the same component the CBT centre board uses.

**Revisit after:** 2026-12-20 — build only if the admission letter date has been published and the notice template exists

**Why that revival score:** Cheap, dated and correct, but worth nothing on its own. Revival rises to 7 the moment a state-notice template exists to receive it.

## Carried from the Notion card

- **Compact keywords:** osssc ri ari skill test date; osssc practical skill test 28 december; osssc cre computer skill test admit card; osssc ri ari 40 percent qualifying
- **Data needed:** Notice IIE-125/2026-3672 (2 Dec 2026): test date 28 Dec, two shifts, 40% qualifying for all categories, posts covered, admission letter upload date
- **Risk line:** Low. One state, one official notice. The admission letter date is unpublished — do not invent one.
- **Source trend:** https://testbook.com/news/odisha-ri-ari-practical-skill-test-2026/
- **Notion card:** https://app.notion.com/p/42bd732a925f8138b3b4e9eb2083da66

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
