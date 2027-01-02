# CoMaps 2026.12.27 indoor maps — the floor-level answer the near-me cluster cannot give (railwaystationnearme)

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 4/10 · **Tier:** T0 · **Window:** 14 days
**Notion card:** https://app.notion.com/p/449d732a925f81988492e98e487abecd
**Source trend:** https://news.ycombinator.com/front?day=2027-01-02 (2 Jan 2027; CoMaps release notes 2026.12.27 at comaps.app)

## Where it would live

railwaystationnearme and busstationnearme — a floor line under the existing pin on the city pages. No new site.

## What it is

An open-source maps app (CoMaps, the Organic Maps fork) shipped indoor maps on 27 December 2026 and hit the Hacker News front page on 2 January 2027 with 337 points and 98 comments. If OpenStreetMap's Indian indoor coverage is real, the near-me cluster can show a floor and a building, not just a pin — the same Overpass pipeline that builds the ~50 near-me sites already reads those tags.

## How to build it

Data Collector runs one Overpass count for India first (amenity=toilets or railway=station combined with indoor=room and level=). If the count is thin, stop there. If it is real, Dev adds a floor line to the city template. Every row says "mapped from OpenStreetMap" and carries the extract date.

**Effort:** 6 hours, only after the count.

## How it earns

railwaystationnearme city pages. Nothing direct — the indoor-toilets SHIP NOW card already owns the one indoor shape with measured demand.

## Pros

Cheap to test (one Overpass query), an existing extract pipeline, and a real open-source release with a dated Hacker News thread (337 points, 2 Jan 2027). Reusable for every indoor category.

## Cons

Overlaps the SHIP NOW 'Indoor toilets near me' card (38/45, toiletsnearme). OpenStreetMap indoor tagging in India is thin outside a handful of metros. A floor that is not mapped is a wasted row and a wrong answer.

## The fix

Do not build a page. Run the count first; if Indian stations have usable indoor tags, it becomes a section on the existing toiletsnearme indoor page, not a new asset.

## Reuse as

An 'indoor map' reference table — station, building, floor, level, OSM id, extract date — reusable as a free lookup on any city or travel site.

## Revisit after

2027-02-15

## Keywords

indoor map railway station; metro station map inside; airport terminal map india; indoor navigation near me; mall floor map. Demand evidence: no search-volume source obtained 3 Jan 2027. Sibling evidence only: Google Search Console on toiletsnearme, 5 Dec 2026 – 2 Jan 2027 — 23 indoor-shaped queries, about 100 impressions, 1 click (28 Dec 2026 audit).

## Data needed

OpenStreetMap indoor tagging coverage in India (indoor=room, level=, building:part) via Overpass, counted before anything is promised; CoMaps release notes 2026.12.27; Hacker News front page 2 Jan 2027, 337 points, 98 comments.

## Risk

Low, but never render a floor that is not mapped — show 'not mapped' instead of an empty level, and label every row with the OSM extract date.

## Revival score

4 — the idea is a data-source event, not an audience. The one indoor query shape the network has measured is already owned by the SHIP NOW 'Indoor toilets near me' card (38/45, toiletsnearme: 23 indoor-shaped queries, about 100 impressions, 1 click, 5 Dec 2026 – 2 Jan 2027). It revives only if an Overpass count shows Indian stations carry real indoor=room / level= tags. Filed 3 Jan 2027, 03:15 IST sweep.
