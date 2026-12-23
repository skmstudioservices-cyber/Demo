# Microsoft's 1.4 billion building footprints — the coverage check the near-me spine has never run against its own OSM data (Internal fix, mapsnearme)

**Verdict:** PARK · **Original score:** 30/45 · **Revival:** 6/10 · **Tier:** T4 · **Window:** 90 days
**Notion card:** https://app.notion.com/p/43fd732a925f8181b300cca59a776f49
**Source trend:** https://hotsnr.com/front?day=2026-12-23 (2026-12-23)

## Where it would live

Internal - the near-me maps cluster: mapsnearme, toiletsnearme, atmsnearme, petrolpumpsnearme and the rest of the OSM-derived spine.

## What it is

For 15 cities, join the near-me facility datasets to Microsoft's GlobalMLBuildingFootprints release and to the OSM building layer the sites already run on. Three counts per city: buildings in Microsoft's layer and not in OSM, facilities that sit on no building at all, and facilities more than 200 m from the nearest mapped building (the strongest signal of a bad coordinate). Publish nothing; write the numbers into the audit format.

## How to build it

1) Download the India tiles of the building-footprints release. 2) Spatial-join against the existing facility JSON per city. 3) Three counts per city, plus a list of the worst 20 coordinates for manual check. 4) Write it into the 30 November audit format. Five hours, mostly download and join.

**Effort:** 5 hours.

## How it earns

None directly. It protects the near-me cluster's ranking: a facility with a coordinate 3 km off is a bounce, and the cluster's whole moat is freshness and breadth of facility data.

## Pros

A free, open, authoritative coverage oracle for the one asset the portfolio actually owns. It finds missing facilities before a competitor's map does, and the fix is a data patch, not a redesign.

## Cons

No reader types 'building footprint coverage'. Microsoft's layer is building outlines, not facilities, so a gap does not prove a missing toilet - it only flags where to look. Download and join cost real compute.

## The fix

Run it once as an audit, not as a product. If the gap is large in a specific city, fix that city's extract and re-run; do not build a public coverage page.

## Reuse as

A one-off QA script that becomes the standing pre-audit check for every new near-me site: does this dataset sit on real buildings, in the right place?

## Revisit after

2027-02-15 - after the January portfolio audit, when the near-me data refresh is already scheduled.

## Keywords

building footprint data india | openstreetmap building coverage india | mapsnearme data source | open building dataset india. No volume figure claimed: no named volume source obtained on 23 December 2026.

## Data needed

Microsoft GlobalMLBuildingFootprints (1.4 billion footprints, announced 23 Dec 2026); the OSM building extract per city; the near-me facility JSON already deployed. The three counts are computed, not sourced.

## Risk

Low. Open dataset, no personal data. Do not publish a building-level join that could identify a residence, and keep the output at city level.
