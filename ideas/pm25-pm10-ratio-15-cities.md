# PM2.5 and PM10 disagree — the dust-versus-smoke reading for 15 cities

**Verdict given:** BUILD NEXT · **Notion score:** 30/45 · **Revival score:** 7/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Killed · **Window when proposed:** 14 days

## Where it would live

airqualitynearme, the same host as the Delhi ratio board. It already publishes both pollutants for 15 cities on one screen, so the ratio is arithmetic on data it already holds.

## What it is

Delhi on the morning of 1 December 2026 read PM2.5 of 274 µg/m³ against PM10 of 384 µg/m³ — a 110 µg/m³ gap that points to dust rather than combustion (Livemint, 1 Dec 2026). This card proposed the 15-city version of that reading, adding wind speed so the ratio could be paired with dispersion. It was created in the same run as the Delhi board and killed as a duplicate: the two proposed the same asset at two scopes, and the Delhi board ships first.

## How to build it

Four hours for the 15-city table once the Delhi board's ratio function exists — it is the same function with a city loop and a wind column.

**Effort:** about 4 hours.

## How it makes money

airqualitynearme city pages, the air purifier CADR sizing calculator, and a filter-class affiliate slot — a dust-heavy reading needs a different filter from a smoke-heavy one.

## Pros

- The inputs are already in the feed, so the build is a loop and a column, not a dataset
- It gives the CADR calculator its missing filter-class input
- Fifteen cities means fifteen sets of long-tail queries from one function
- The ratio is a genuinely novel framing — competitors publish a single AQI number

## Cons

- It is the same idea as the Delhi board, so shipping both at once splits the same query set
- The ratio is an indicator of source mix, not of exposure, and that distinction is easy to lose on a city page
- Health-adjacent content needs care on every one of 15 pages

## The fix — what would make it worth building

Ship it as phase two of the Delhi board, not as a separate card. Same function, a city loop, one extra wind column — and link each city page back to the Delhi board's method paragraph so there is one explanation, not sixteen.

## As a reusable asset

The city loop behind the Delhi ratio board — one function, fifteen pages, plus the filter-class input the CADR calculator is missing.

## Revisit

9 December 2026 — one week after the Delhi board is due, when phase two can be built from the same function.

## Detail

- **Keywords:** pm10 vs pm2.5 difference | delhi pm10 384 | what is pm10 | dust pollution delhi today | pm2.5 pm10 ratio — no volume figure sourced this run
- **Data needed:** Hourly PM2.5 and PM10 per city from Open-Meteo CAMS / CPCB CAAQMS; ratio computed; CPCB breakpoints for the band; wind speed from the same feed.
- **Risk:** Health-adjacent. Publish the ratio and the CPCB band, never a safety verdict, and never a claim that a purifier prevents illness. Attribute every number with its timestamp.
- **Source trend:** https://www.livemint.com/news/india/delhi-air-pollution-today-aqi-hits-399-on-december-1-as-capital-wakes-up-to-smoky-haze-11796092972316.html
- **Notion card:** https://app.notion.com/p/429d732a925f81518abdfba419502cc2

## Revisit after

2026-12-09 — Revival 7. High, because it is not really a discarded idea — it is the second phase of a SHIP NOW card. Build it a week after the Delhi board, from the same function.
