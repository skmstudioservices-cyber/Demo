# Did the AQI forecast get it right? — the weekly forecast-accuracy scoreboard

**Verdict given:** PARK · **Original score:** 30/45 · **Revival:** 6/10
**Tier:** T3 · **Window:** 90 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/42bd732a925f818ba8d4f79569ead300

## Where it would live

airqualitynearme — `/aqi-forecast-scoreboard/`, linked from the scale converter and every city page.

## What it is

A weekly board that scores Delhi's own air-quality forecast against what the monitors actually recorded: did the AIRWISE-Delhi bulletin call the band right, and by how many points was it off? One row per forecast day, a rolling 30-day mean error, and a list of the worst misses.

## How to build it

Archive one AIRWISE-Delhi bulletin a day (band + forecast value) and pair it with the same day's CPCB city mean from the daily bulletin. Once 30 days exist, the page is a table and one mean. The archive is the whole build; the page is an afternoon.

## Effort

2 hours of page work, after 30 days of collection at about 5 minutes a day.

## How it earns

Indirect. The page is a link magnet for environment desks and a reason to return during smog season. It routes to the city AQI pages and the purifier board on high-accuracy weeks, which is a weak path.

## Pros

- Nobody in the Indian AQI space keeps a forecast track record; the page would be the only one
- The quotable line ("the forecast was off by 68 points on average this month") is a number only this page would hold
- It repeats every winter, which makes it a T3 asset rather than a one-off

## Cons

- The data does not exist yet: no downloadable archive of EWS bulletins, so the first 30 days are pure collection
- A forecast-accuracy board invites "the government got it wrong" framing on a health topic, which is a brand-safety edge
- The audience that wants it is journalists and researchers, not buyers

## The fix

Let Data Collector run a daily capture of the EWS bulletin for 30 days, then build the board from the archive in January 2027. Do not start the page with an empty table — a scoreboard with no rows is worse than no scoreboard.

## Keywords

delhi aqi forecast accuracy · air quality early warning system delhi · aqi prediction vs actual · did delhi aqi forecast come true. Demand evidence: no volume figure sourced this run — none is printed. The query shape is inferred from the 3 December 2026 forecast-miss reporting (IPB News), not from a keyword tool.

## Data needed

One archived AIRWISE-Delhi (ews.tropmet.res.in) bulletin per day with its forecast band and value; the same-day CPCB city mean from the daily bulletin; a 30-day rolling window. Neither archive is published as a downloadable series.

## Risk

Health topic. Report forecast error, never blame a person or an agency for an outcome. Attribute every bulletin to IITM / Ministry of Earth Sciences. Never claim a forecast failure caused harm.

## Reuse as

A "how good is the forecast" block inside the city AQI pages, and a standing weekly card on the station board.

## Revisit after

2027-01-15 — build it from a 30-day archive; if the archive was never started, roll to 2027-11-15 and start it two months before the season.

## Source trend

https://ipbnews.in/delhi-aqi-today-307-very-poor-3-december/
