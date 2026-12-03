# District lodge supply gap — how many beds each Khelo host town actually has

- **Verdict:** PARK · **Original score:** 33/45 · **Revival:** 5/10
- **Tier:** T2 · **Window:** 20 days · **Revisit:** 8 December 2026 (or 1 November 2027 for the next edition)
- **Site:** hotelnearme
- **Notion:** https://app.notion.com/p/42bd732a925f8179ac56ee233da7d25e
- **Source trend:** Sports Authority of Telangana venue list — https://kheloquiz.telangana.gov.in/schedule

## What it is

A count of accommodation tagged in OpenStreetMap within 5 km of each of the five district venues, set against the athlete and official load per district — the honest answer to "are there enough beds in Khammam".

## Where it would live

`hotelnearme` → `/khelo-india-2026/supply/`, and as a strip on each town page.

## How to build it

Overpass query for `tourism=hotel|guest_house|hostel` within 5 km of each venue coordinate, dedupe, manual spot-check of 20 records per town. 8 hours, most of it the spot-check.

## How it earns

Indirectly. It is the credibility block that makes the town pages linkable — "the town has 11 tagged lodges for 16 judo events" is a sentence a journalist will use.

## Pros

- The number nobody has published, and the one that makes the booking urgency real.
- Reusable every year, for every district event.

## Cons

- OSM coverage of district lodges is thin and uneven; a low count may mean "not mapped", not "not there".
- Room counts are almost never tagged, so "beds" is not derivable — only "properties".

## The fix

Publish it as **properties tagged in OSM**, with the OSM pull date, and say plainly that unmapped lodges exist. Never convert it to a beds number.

## Reuse as

A **facility-density checker**: count of any OSM facility type within a radius of a point — toilets, ATMs, chemists. The engine is the same and it is reusable across the whole near-me portfolio.

## Keywords

hotels in khammam near bus stand · lodges in karimnagar · hotels in nizamabad telangana · where to stay in mahabubnagar

## Data needed

OSM accommodation POIs per host town (with pull date), venue coordinates, athlete and official counts per district from SATS.

## Risk

Medium. A wrong count reads as a factual claim about named businesses. Label it OSM-derived, dated, and explicitly incomplete.
