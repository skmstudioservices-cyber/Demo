# Delhi AQI park-walk board — which park is breathable today

**Verdict given:** PARK · **Original score:** 30/45 · **Revival:** 5/10
**Tier:** T1 · **Window:** 5 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/42ad732a925f814e815cedeb557a0387
**Parked on:** 2026-12-03, in the 00:04 IST radar run.

## Where it would live

parksnearme — a park finder with zero Search Console impressions, joined to airqualitynearme, which has a live AQI feed and also zero impressions.

## What it is

Delhi's 24-hour AQI was 290 on 2 December 2026 with 26 CPCB stations in 'very poor' (News24, 2 Dec 2026), and the whole city asks the same question: where can I walk. The portfolio owns both halves — a park map and an AQI feed — and has never joined them. The asset is one table: park, locality, nearest CPCB station, that station's live AQI, and the distance between them.

## How to build it

Join each OSM park polygon to its nearest CPCB monitoring station (haversine), pull the station's live AQI, render one row per park with the station name and distance beside the number. Six hours, and almost all of it is the join.

**Effort:** 6 hours.

## How it earns

parksnearme city pages. No offer exists behind them yet, which is the second reason this is parked.

## Pros

- Both datasets already exist in the portfolio — this is a join, not a new product
- The question is asked by an enormous audience on exactly these days
- The station-and-distance caveat makes it more honest than any competitor page

## Cons

- parksnearme returned no Search Console rows at all for 1 Oct – 30 Nov 2026, so there is no audience to serve
- The nearest station can be 4 km from the park, and saying so undercuts the promise
- The window is five days and the join is not a five-day job

## The fix

Wait for parksnearme to have any impressions at all, then build it as a single 'cleanest park near me today' table in November, ahead of the season rather than during it.

**reuse_as:** A one-line 'air at the nearest station' block on every parksnearme city page, fed by the same AQI feed.

**revisit_after:** 2027-11-01 — a month before next winter, and only if parksnearme has impressions by then

**Revival reason:** Revival 5: the join is cheap and both datasets exist, but there is no audience until parksnearme ranks for anything, and the honest version carries a caveat that weakens the pitch.

## Keywords

park near me · best park in delhi for morning walk · walking park near me open now · park with clean air near me. Demand evidence: none. parksnearme returned no Search Console rows for 1 Oct – 30 Nov 2026 and no keyword tool was connected for this card.

## Data needed

Park polygons and opening hours from OSM (already in the repo); CPCB station list with coordinates; live station AQI. The join key is distance from park centroid to station.

## Risk

Health adjacency: never imply a park has 'safe air'. Show the nearest station's number and its distance from the park, and say the number belongs to the station, not the park.

## Source trend

https://ews.tropmet.res.in/
