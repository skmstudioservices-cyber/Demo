# The airport-to-station transfer index — twelve Indian cities, one number each

**Verdict:** PARK · **Original score:** 32/45 · **Revival:** 6/10
**Tier:** T4 structural · **Where it would live:** railwaystationnearme (a reference table at `/airport-to-station/`)
**Source trend:** SpiceJet's grounding through 31 December 2026 — https://indianexpress.com/article/business/aviation/spicejet-cancels-all-flights-till-end-of-year-as-trouble-mounts-11006723/ (15 Dec 2026)

## What it is

For each of the twelve cities where a grounded flight most often has to become a train, one row: the airport, the nearest major station, the road distance between them, the realistic transfer time at 6am and at 6pm, and whether a metro or a suburban line already does the job. The reader's question is not "which station" but "can I make the transfer in time, and what does it cost".

## Why it was parked, not built

The build that shipped this run (the rail recovery calculator) takes the airport-to-station leg as a number the reader types. That is honest. A published index would be a claim about real road times in twelve cities, and no source in hand on this run supports a per-city minute figure. Guessing one would be the exact failure the calculator is designed to avoid.

## How to build it

1. Pull the airport and station coordinates from the spatial vault (OpenStreetMap extracts already in `global-spatial-vault`).
2. Compute great-circle distance, then apply a road factor of 1.25–1.4 per city — and publish the factor as an assumption, per city, not as a measured time.
3. Where a metro line exists (Delhi Airport Express, Bengaluru's airport bus corridors, Chennai's suburban line), cite the operator's own page with a date.
4. Show the number as a band, never a single minute.

**Effort:** 8 hours (4 data, 3 page, 1 verification). **Window:** none — structural.

## How it earns

It is a reference table that earns links from travel forums and from any article about airport transfers. It feeds the same money page as the calculator: the station page, then the outbound booking link.

## Pros

- Structural, so it never expires; refresh yearly.
- The data spine already exists in the spatial vault, so the cost is assembly, not collection.
- Answers the one question the calculator deliberately does not.

## Cons

- Road times are contested by nature; a single wrong row discredits the table.
- Low purchase intent on its own — it is a link asset, not a converter.

## The fix

Publish bands with the road factor printed, not point estimates. Label every row "modelled from OpenStreetMap distance × 1.3, not measured", and date the extract.

**reuse_as:** a free reference table on railwaystationnearme, embedded inside the city pages rather than as a standalone page.
**Revisit after:** 15 February 2027, once a spatial-vault extract newer than 1 December 2026 is available.
**Keywords:** airport to railway station / how to get from airport to station / nearest railway station to airport — no volume figure obtained this run; no keyword tool connected.
**Data needed:** OSM coordinates for 12 airports and their nearest major stations; metro/suburban line existence from operator pages with dates.
**Risk:** LOW. Modelling must be labelled as modelling. No safety or timetable claims.
