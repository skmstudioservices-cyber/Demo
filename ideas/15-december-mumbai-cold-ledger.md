# Mumbai's 16.2C morning - the December cold ledger (airqualitynearme)

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 3/10 · **Tier:** T3 · **Window:** 40 days
**Notion card:** https://app.notion.com/p/436d732a925f81a0b25dce7cde3ff92c
**Source trend:** https://www.anyflix.ai/gtrends/in (2026-12-14)

## Where it would live

airqualitynearme, which the 5 December 2026 portfolio flags as having no measurable Search Console footprint. It cannot carry a traffic asset today.

## What it is

A city-by-city December minimum-temperature ledger, refreshed daily, paired with the AQI the same city is already showing. Mumbai at 16.2C, Delhi's cold-wave guidance, and the gap between the two.

## How to build it

1) IMD minimum temperatures for 15 cities. 2) Join to the AQI the site already holds. 3) Daily refresh via cron. 4) One page per city only if the national page ranks.

**Effort:** 6 hours.

## How it earns

airqualitynearme city pages carry purifier and mask affiliate. With no measurable impressions, that money is theoretical.

## Pros

- The site already holds a live AQI feed and a city template, so the join is cheap.
- Cold-morning queries are seasonal and repeat every year.

## Cons

- The 16.2C figure this run came from a trending-search mirror, which is not a publishable source.
- The existing Delhi AQI card already carries the December cold story with an IMD number attached - a second, weaker cold card splits the same traffic.
- airqualitynearme has no measurable Search Console footprint, so a new page there starts from nothing.

## The fix

Do not build a second cold card. Fold the city minimum temperature into the existing Delhi AQI card as one column, sourced to IMD, and revisit the standalone ledger in November 2027 if the site has impressions by then.

## Reuse

**reuse_as:** One extra column on the existing AQI city pages - minimum temperature beside AQI - rather than a new page.

**revisit_after:** 2027-11-15

## Keywords

mumbai temperature today | delhi minimum temperature today | cold wave india december 2026 | aqi and temperature today [city]

## Data needed

IMD daily minimum temperatures for the 15 cities the site covers. The 16.2C Mumbai figure needs IMD confirmation - the only source this run was a trending-search mirror (anyflix, 14 Dec 2026).

## Risk

Weather claims need IMD, not a trending mirror. No health advice. Do not turn a cold snap into a story about deaths or the vulnerable - the brand-safety list rules that out.

## Revival score

**3/10** — 3: the data route is IMD and free, so the idea is not dead, but the host has no impressions and the story is already told on another card. Only worth revisiting if airqualitynearme finds an audience.
