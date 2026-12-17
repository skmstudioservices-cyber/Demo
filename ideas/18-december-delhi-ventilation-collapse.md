# Delhi's 20 December collapse - mixing depth 700 m, ventilation index 3,000 (airqualitynearme)

**Verdict:** WEAK · **Original score:** 27/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 6 days
**Notion card:** https://app.notion.com/p/439d732a925f81919dfcd416c16cc339
**Source trend:** https://theprint.in/india/delhis-aqi-enters-very-poor-category-at-322-2-stations-record-severe-air-quality/3129502/

## Where it would live

airqualitynearme city pages, as a three-day forecast block rather than a new page.

## What it is

Delhi's AQI climbed for four straight days - 183 on 14 December, 210 on 15, 287 on 16, 322 on 17 - and two stations hit severe. The mechanism is forecast, not observed: IMD's early-warning system put the maximum mixing depth at 1,350 m on 17 December, falling to 1,050 m on 18, 900 m on 19 and 700 m on 20, with the ventilation index dropping from 9,000 to 3,000 square metres per second over the same run.

## How to build it

1) Pull the IMD Air Quality Early Warning System mixing depth and ventilation index for the next three days. 2) Pull CPCB station-level AQI by hour. 3) Show both, never average them. 4) One block, injected into the city pages. 3 hours.

**Effort:** 3 hours.

## How it earns

airqualitynearme city pages carry purifier and mask affiliate - unproven, the site has no measurable Search Console footprint.

## Pros

The ventilation index is the number nobody publishes in a readable form; the forecast-to-AQI join is genuinely explanatory; zero data cost.

## Cons

The pipeline already carries 'The ventilation index board' (30/45) and 'Six numbers for one Delhi morning' (36/45). This is the same asset with a fresher date, and a third copy splits the audience.

## The fix

Do not build. Push the 20 December mixing-depth and ventilation-index numbers into the existing ventilation-index card as its first live test.

## Reuse as

A three-day 'why will tomorrow's air be worse' strip on every city page: mixing depth, ventilation index, and the direction of travel. Small and permanent.

## Revisit after

2027-10-15

## Keywords

delhi aqi today | delhi aqi tomorrow | grap stage 3 delhi | air quality near me. No volume evidence: the host site has no measurable Search Console footprint.

## Data needed

CPCB station-level AQI by hour; IMD Air Quality Early Warning System mixing depth and ventilation index forecasts; CAQM GRAP stage notices.

## Risk

Two trackers disagree by design - CPCB read 322 while AQI.in read 462 on the same morning. Print both, name both, never average them. No health advice.
