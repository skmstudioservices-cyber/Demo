# Indoor toilets near me — the floor and the level inside malls, metro concourses and airport terminals (toiletsnearme)

**Verdict:** PARK · **Original score:** 38/45 · **Revival:** 9/10 · **Tier:** T1 · **Window:** 45 days
**Notion card:** https://app.notion.com/p/449d732a925f81f69057f72d9eeaff3e
**Source trend:** https://news.ycombinator.com/front?day=2027-01-02 (2027-01-02)

## Where it would live

toiletsnearme — the city pages get a new indoor section; listing enquiries from mall, metro and airport facility operators.

## What it is

Each toiletsnearme city page gains an 'indoor' section: amenity=toilets combined with indoor=room, level= and building:part from OpenStreetMap, matched to existing POI ids, one row per facility with its floor and its building.

## How to build it

Data Collector runs a fresh Overpass extract of the indoor tags for India and matches it to existing POI ids; Dev adds the section to the city template. 6 hours. Every row says 'mapped from OpenStreetMap' and carries the extract date.

**Effort:** 6 hours.

## How it earns

toiletsnearme city pages — a new indoor section on each city page; listing enquiries from mall, metro and airport facility operators.

## Pros

Verified demand from the network's own Search Console ('railway station bathroom' 8 impressions, 1 click, 12.50% CTR, pos 7.4; 'washroom in railway station' 20 impressions, pos 8.5), a 45-day window and an existing Overpass pipeline. Scored +1 link magnet under the non-map query shape rule.

## Cons

Depends on OpenStreetMap tag coverage, which is thin in smaller cities; a row with no floor tag is a wasted row. Cannot claim a facility is open, free or clean without the tag or the operator's own page.

## The fix

Ship the section only in cities where the extract returns enough rows to fill it; never pad a city page with an empty table.

## Reuse as

An 'indoor public toilets' reference table — facility, floor, level, building, OSM id, extract date — reusable as a free lookup on any city or travel site.

## Revisit after

2027-01-06

## Keywords

indoor toilets near me | washroom in metro station near me | metro toilet near me | washroom in railway station | railway station bathroom | toilet inside mall | airport washroom. Demand evidence: Google Search Console, toiletsnearme.pages.dev, 5 Dec 2026 – 2 Jan 2027 — 'washroom in railway station' 20 impressions pos 8.5; 'washroom in metro station near me' 17 / 7.3; 'metro toilet near me' 15 / 8.3; 'metro washroom near me' 13 / 8.4; 'railway station bathroom' 8 impressions, 1 click, 12.50% CTR, pos 7.4; 'railway station washroom' 7 / 9.6. 23 indoor-shaped queries, about 100 impressions and 1 click in the window. VERIFIED.

## Data needed

OpenStreetMap indoor tags through the network's existing Overpass pipeline: amenity=toilets combined with indoor=room, level=, location=indoor and building:part, filtered to India and matched to existing POI ids. Trigger: CoMaps release 2026.12.27 shipped indoor maps (comaps.app, Hacker News front page 2 Jan 2027, 275 points). GSC figures from toiletsnearme.pages.dev, 5 Dec 2026 – 2 Jan 2027. Site context: toiletsnearme 177 clicks / 66,899 impressions / 0.26% CTR / pos 7.0 in the 28 Dec 2026 audit.

## Risk

Low. Say 'mapped from OpenStreetMap' on every row and date the extract. Never claim a facility is open, free or clean without the OSM tag or the operator's own page saying so. No health advice. Never print an address the extract does not carry.
