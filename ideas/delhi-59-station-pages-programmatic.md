# One page per monitor — 59 station pages nobody else keeps current

**Verdict given:** PARK · **Original score:** 31/45 · **Revival:** 7/10
**Tier:** T0 · **Window:** 150 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/427d732a925f81bdaab2c6997ffd41d2

## Where it would live

airqualitynearme — as /delhi/<station-slug>/ under the city page. The board links down to each one.

## What it is

A page per CPCB monitor: today's AQI, the band, the dominant pollutant, a 30-day sparkline, the nearest landmark, and 'other monitors within 5 km'. The query is the station name plus 'aqi' — a long tail of 59 names that no outlet maintains.

## How to build it

Generate from the same D1 rows the board reads. One template, 59 rows, an internal link from every board row. Sparkline as inline SVG from 30 stored daily values. Do not write unique prose per station — the data is the page.

## Effort

7 hours.

## How it earns

Ads on 59 low-competition pages that each carry local intent; the board feeds them internal links, and each page links back to the city money page.

## Pros

- 59 pages of genuinely differentiated data for one template's effort
- Station-name queries have almost no competition and clear local intent
- Every page strengthens the board and the city page through internal links

## Cons

- 59 thin pages is exactly the shape that reads as doorway spam if the data is stale
- Needs 30 days of stored history before the sparkline is real
- Some station names are ambiguous (two 'Sector 62' style names across cities)

## The fix

Wait for 30 days of stored daily values, then generate. Ship them with a hard freshness stamp on every page and noindex any station that has not reported in 48 hours — a station page showing a three-week-old number is worse than no page.

## Keywords

anand vihar aqi · chandni chowk aqi today · ito delhi aqi · mundka aqi · wazirpur aqi · dwarka sector 8 aqi. Demand evidence: none from a named source this run — no keyword tool queried, Search Console not pulled.

## Data needed

Per station: current AQI, band, dominant pollutant, 30 daily values for the sparkline, coordinates, and a last-reported timestamp. All from CPCB's feed; the 30-day history has to start being stored now or the sparkline waits.

## Risk

Low, with one rule: a page about a monitor must never imply the surrounding colony is unsafe. Report the reading and CPCB's band wording; no neighbourhood characterisation.

## Reuse as

the programmatic station-page template for all 15 cities once the feed is wired

## Revisit after

2026-12-20 — 30 days after the feed starts storing history, whichever comes later

## Source trend

https://economictimes.indiatimes.com/news/new-updates/delhi-aqi-today-air-quality-deteriorates-to-very-poor-category-with-two-stations-recording-above-400-check-area-wise-readings-delhi-ncr-city-aqi-and-weather-forecast/articleshow/136258285.cms
