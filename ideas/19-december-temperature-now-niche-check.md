# 'Temperature now' is a top-ten Indian search with no owner in the portfolio - the weather niche check

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 2/10 · **Tier:** T1 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/43bd732a925f816386a1cdf7793e5b81
**Source trend:** https://www.trendingsoup.com/gwtrends (2026-12-19)

## Where it would live

NEW NICHE. airqualitynearme is the nearest surface and it measures air, not temperature, and has no measurable Search Console footprint.

## What it is

'temperature now' and 'temperature in my city' were in India's top ten on 19 December 2026, during the north India cold spell. The asset shape would be a city temperature board with an hourly series and the IMD departure from normal - the one column IMD's own page does not put next to the reading.

## How to build it

1) Pull IMD city observations and Open-Meteo for the comparison. 2) One row per city: now, minimum, departure from normal, checked at. 3) A 24-hour sparkline per city. 6 hours, plus a cron to keep it live.

**Effort:** 6 hours.

## How it earns

None identified. Weather has no purchase intent and no affiliate path, and Google's own card takes the click above the first organic result.

## Pros

Very large, recurring, national demand; free and reliable data; a departure-from-normal column is a real differentiator.

## Cons

No buying decision anywhere in the query set, so it fails the purchase-intent rule. The incumbents are first-party and free. It needs a live cron to stay credible, which is a permanent cost with no revenue behind it. Angle fit 1/5.

## The fix

Do not build a temperature site. If a live-data surface is ever opened, temperature is a column inside it, not a product - the flood and air-quality sites already have the cron pattern this would need.

## Reuse as

A 'how far from normal is it' row appended to the airqualitynearme city pages - one number, no new site, no cron of its own.

## Revisit after

2027-06-01

## Revival score

2/10 - 2 - a top-ten national query with no buying decision behind it, no money page and Google's own weather card above every organic result. It revives only with a hyperlocal measurement nobody else has, which needs a sensor network the portfolio does not own.

## Keywords

temperature now | temperature in my city | today temperature | minimum temperature delhi | weather today near me. Demand evidence: 'temperature now' in India's top ten on 19 Dec 2026 (Google Trends India via trendingsoup.com - third-party estimate). No volume figure obtained and no Search Console property carries a weather query set.

## Data needed

IMD station observations with timestamps, city normals for the departure calculation, and an hourly refresh job.

## Risk

Weather claims must carry an IMD timestamp. Never turn a heat or cold event into a story, and never use a weather event as traffic - that is the disaster rule.
