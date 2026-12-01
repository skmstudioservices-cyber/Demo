# The live AQI map — 59 pins that redraw every hour

**Verdict given:** PARK · **Original score:** 34/45 · **Revival:** 9/10
**Tier:** T0 · **Window:** 120 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/427d732a925f81bdaab2c6997ffd41d2

## Where it would live

airqualitynearme — the city page, as a map panel above the station table. The map is a layer, not a page.

## What it is

A Leaflet map of the 59 Delhi-NCR monitors, each pin coloured by its current CPCB band, with a popup carrying the AQI, the dominant pollutant and the band advisory. Refreshed hourly from CPCB's continuous feed. The table stays the accessible fallback underneath.

## How to build it

Reuse the coordinates and the map component already in the repo (airqualitynearme renders city AQI on a map today). Add a small Worker cron that pulls CPCB, writes the station rows to D1, and stamps last_updated. Do not draw a heat map — 59 pins with band colours is honest, a smooth surface would be interpolation pretending to be measurement.

## Effort

9 hours.

## How it earns

Same money page as the board — the city page, with mask and purifier affiliate below the map. A map raises time-on-page, which raises the ad impression count.

## Pros

- The map is what a reader expects from 'aqi near me', so it converts attention into dwell time
- Coordinates and the map component already exist in the repo, so the marginal cost is the feed, not the front end

## Cons

- A live map with no freshness cron becomes a lie within a day
- Pins on a map are worse than a table for anyone reading on a phone in a hurry — the table must stay
- Leaflet adds an external tile request, which breaks the offline-first property the board was built on

## The fix

Ship the table build first (done 30 Nov 2026), prove it holds impressions, then add the map as a panel on the same page rather than as its own URL. Keep the table as the default view on small screens and let the map be opt-in, so the page never depends on tiles to work.

## Keywords

delhi aqi map · aqi near me map · delhi pollution map live · aqi station map delhi · chandni chowk aqi today. Demand evidence: no keyword tool was queried this run and Search Console was not pulled for airqualitynearme — no volume figure is printed.

## Data needed

Station coordinates for all 59 monitors (CPCB publishes the station list; the repo's existing map data may already carry them). Hourly AQI per station from CPCB's continuous feed. Pull timestamp per row. MISSING: a confirmed hourly pull path and a D1 write, which is the whole blocker.

## Risk

Low. Same rules as the board: CPCB band wording only, no medical claim, no statement that a named colony is unsafe, every pin carries its own reading time.

## Reuse as

the map panel pattern for every near-me property in the portfolio — pins coloured by a published index, table underneath

## Revisit after

2026-12-05 — Delhi AQI season is live and the delhi-aqi-station-board build already proves the data is collectable. This is now a build, not a park.

## Source trend

https://economictimes.indiatimes.com/news/new-updates/delhi-aqi-today-air-quality-deteriorates-to-very-poor-category-with-two-stations-recording-above-400-check-area-wise-readings-delhi-ncr-city-aqi-and-weather-forecast/articleshow/136258285.cms

_Re-scored 1 December 2026: revival 8 → 9. Delhi AQI season is live and the delhi-aqi-station-board build already proves the data is collectable. This is now a build, not a park._
