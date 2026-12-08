# The rest-stop spacing gap map — operational amenity centres against the 40–60 km policy, corridor by corridor (restareanearme)

**Verdict given:** PARK · **Notion score:** 30/45 · **Revival score:** 6/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 90 days
**Notion card:** https://app.notion.com/p/430d732a925f8162a38bfaf817d9a2e3

## Where it would live

restareanearme, as a reference table at `/gap-map/`, linked from every corridor page and from the year-end rest-stop planner. It is the natural companion to the planner: the planner tells you the km mark where you will want a stop; this tells you whether the corridor has anything at that mark.

## What it is

NHAI's design intent is a wayside amenity centre every 40–60 km on national highways and expressways, developed on PPP mode. India has 510 sites awarded to November 2025 and **110 operational** against 700-plus planned (PIB, 30 December 2025), with the operational count at 134 by June 2026 (Patrika, 25 June 2026), and completion targeted for FY2028-29 (PIB, 2 April 2025). The asset is that national average broken into ten corridors: operational count, awarded count, and the longest unserved run in kilometres on each.

## How to build it

1. Pull the state-wise annexure of awarded vs operational WSAs from the Rajya Sabha reply of 2 April 2025 (unstarred question 3617), mirrored on data.gov.in.
2. Get geocoded operational sites — the NHLML site list if it is published, an RTI if it is not.
3. Assign each site to a corridor, then compute the longest gap between consecutive operational sites on that corridor, in km.
4. Render one table, ten rows, plus a one-paragraph method note. 8 hours, of which 5 are the data pull.

## How it makes money

Indirectly. It is a linkable reference table, not a purchase page: the value is a citation from a highways or motoring publication and the internal links down to corridor pages, where the affiliate (fuel, hotel, EV charging) and the mapsnearme listing enquiry actually sit.

## Pros

- The national numbers are official, dated and already quotable; the corridor cut does not exist anywhere
- Every row is a fact a journalist can check against PIB
- It never expires: refresh quarterly, re-date, done
- It makes the rest-stop planner's central claim checkable instead of rhetorical

## Cons

- Without the geocoded site list it is an essay about a national average, and ETAuto and Patrika already published that essay in May and June 2026
- "Unserved corridor" is a claim about a government programme; a wrong row is a correction request, not a typo
- No purchase intent of its own, so it needs the planner and the corridor pages to carry the traffic
- Ten corridors is a lot of hand-mapping for a table that may earn two links

## The fix — what would make it worth building

Get the geocoded list. If Data Collector can pull the annexure and either the NHLML site list or an RTI response by 15 February 2027, build it as a table. If only the annexure arrives, build a **state-level** version instead — 28 rows, no corridor mapping, still unpublished as a table — and keep the corridor version parked.

## reuse_as

A standing reference table inside the rest-stop planner's FAQ: "how many amenity centres are actually open, and where". Four numbers, one date, updated each quarter. That version costs 1 hour and needs no new data.

## revisit_after

**2027-02-15.** Reason: the corridor layer depends on a data pull that has not happened, and the national numbers will be stale by then anyway (FY2026-27 WSA update expected). Not a kill — the idea is sound and the data is public; it is parked behind a data task, not behind a judgement.

## Keywords

- rest area near me — 1,502 impressions / 22 clicks / position 4.9 (Search Console, restareanearme.pages.dev, 1 Nov – 2 Dec 2026, first-party)
- wayside amenity list — no measured demand, direction only
- nhai wayside amenities list — no measured demand, direction only
- rest stop every 40 km — no measured demand, direction only
- highway amenity gap — no measured demand, direction only

## Data needed

| Number | Source | Date |
|---|---|---|
| 700+ planned, 510 awarded, 110 operational, 40–60 km spacing | MoRTH Year End Review 2025, PIB PRID 2209837 | 30 Dec 2025 |
| 501 awarded, 94 operational, completion FY2028-29 | PIB PRID 2117704 | 2 Apr 2025 |
| 134 operational | Patrika, quoting NHAI/NHLML | 25 Jun 2026 |
| ~146,000 km national highways; lay-byes every 75 km | ETAuto, citing the Supreme Court direction | 20 May 2026 |
| State-wise awarded vs operational counts | Rajya Sabha unstarred Q3617, on data.gov.in | 2 Apr 2025 |
| Site coordinates | NHLML site list, or RTI | not published |

## Risk

Low. Every count is official or reported with a date. The page must not claim an amenity is open, safe or staffed without a last-checked date, and must name the programme (NHAI/NHLML, PPP mode) rather than imply a contractor failed. Corrections get a dated note, not a silent edit.

## Source trend

NDTV Profit, 3 December 2026 — December hotel bookings up 30–40% year on year, with drive-to destinations leading. https://www.ndtvprofit.com/business/a-december-to-remember-for-hotel-industry-bookings-jump-30-40-profit-exclusive-12412767
