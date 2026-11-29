# Nine MLFF corridors, nine rest stops — the barrier-less highway planner

**Verdict given:** BUILD NEXT · **Original score:** 32/45 · **Revival:** 6/10
**Tier:** T2 · **Window:** 120 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/426d732a925f817cbbc5f6d4a158ed48

## Where it would live

restareanearme — NHAI wayside amenities and highway rest stops, which is exactly what this planner needs.

## What it is

Pick an MLFF plaza, get the rest areas, food courts and fuel within a set distance on that corridor, with the drive time between them.

## How to build it

Join the nine plaza coordinates (NHAI TIS) to the OpenStreetMap rest-area extract already in global-spatial-vault; compute distances; render as a corridor page per plaza with a map. Reuse the existing Leaflet pattern from restareanearme.

## Effort

8 hours.

## How it earns

restareanearme wayside amenity pages -> food and hotel listings, fuel-card affiliate. Sponsorship of a corridor page is the better sale.

## Pros

- The spatial data already exists in the portfolio
- Barrier-less plazas are where drivers are least likely to stop, so the rest stop has to be planned, not discovered
- A corridor page is a standing asset long after the news dies

## Cons

- OSM rest-area coverage is patchy on the Tamil Nadu corridors
- The link between a toll rule and a rest stop is real but not what the searcher typed
- Needs a data pass to be better than a map search

## The fix

Drop the penalty hook from the page itself and sell it as 'rest stops on NH-48 between Delhi and Jaipur, with the barrier-less plazas marked'. The plaza data is context, not the pitch.

## Keywords

rest area near me · highway rest stop india · nhai wayside amenities · food court on expressway · rest area on [highway]

## Data needed

NHAI wayside amenity list; the nine MLFF plaza locations and go-live dates (PIB, 23 November 2026); plaza-to-amenity distance computed from OpenStreetMap.

## Risk

Low. Do not rate food or safety at named outlets.

## If it ships as a tool instead

a corridor rest-stop guide with the barrier-less plazas marked — a standing spatial asset

## Revisit

2026-12-20 (build after the toll cluster ships)

## Source trend

https://indianexpress.com/article/business/number-plate-tampering-five-times-toll-penalty-10981291/

_Parked 29 November 2026 during the MLFF penalty build, which shipped as `builds/tools/mlff-penalty-calculator/`._
