# Delhi's fog-and-AQI morning board — the two numbers a commuter checks before leaving (airqualitynearme, PARK)

**Verdict:** PARK · **Original score:** 27/45 · **Revival:** 4/10 · **Tier:** T0/T3 · **Window:** 3 days
**Notion card:** https://app.notion.com/p/43ed732a925f8149a120fe02200fd69b
**Source trend:** https://ibcglobaltimes.com/ (2026-12-22)

## Where it would live

airqualitynearme — which is the problem. The 30 November 2026 audit found no measurable Search Console footprint for the property, so a board here is a build without demand evidence.

## What it is

One screen with two numbers and a leave-by time: the city's current AQI, the fog or cold-wave alert level from IMD, and the visibility figure at the nearest airport. On 22 December 2026 north India was under an orange alert for dense fog (UP, Bihar), Delhi's air was in the "very poor" band, and "शीत लहर" (cold wave) was trending in India at 200+ searches — IBC Global Times and Google Trends via Trends24, both 22 December 2026.

## How to build it

1) Pull AQI from the CPCB feed the site already reads. 2) Pull the IMD district nowcast for fog and cold wave. 3) Compute a single leave-by time from the airport visibility trend. 4) One card per city, no prose. 6 hours, two feeds already in the repo.

**Effort:** 6 hours.

## How it earns

Purifier and mask affiliate on the city pages, which is the existing airqualitynearme model. A board adds sessions, not a new money path.

## Pros

The two numbers genuinely decide a commute, and both are public. The build is short because the AQI feed already exists.

## Cons

Angle fit 3/5 — a near-me site can claim "the air where you are", but not the fog forecast, which is a district-level IMD product. No measured demand on the property. The story repeats every winter morning, so a card per event is noise, not a pipeline.

## The fix

Do not build a fog page. Build the two-number header into the existing city template — AQI plus alert level, one line — and measure it for four weeks before writing any content around it. If impressions move, then build the leave-by clock.

## Reuse as

A two-number status strip on the existing airqualitynearme city pages: current AQI, current alert, one line of advice. No new URL, no new content, no new brand promise.

## Revisit after

2027-11-15 — before next winter's fog season, and only if the airqualitynearme impression base has moved off zero.

## Revival reason

4/10. The data is public and the build is a day, but the host has no measurable demand and the event recurs daily, which makes it a template change rather than an asset. Worth reviving only as the two-number header, and only after the property shows impressions.

## Keywords

delhi aqi today; delhi fog today; visibility delhi airport today; cold wave alert today; is it safe to drive to delhi today. Demand evidence: "शीत लहर" at 200+ India searches on 22 December 2026 (Google Trends via Trends24, 22 December 2026 — third-party estimate). No Search Console data for any of these on airqualitynearme.

## Data needed

CPCB station AQI per city (feed already in the repo), IMD district nowcast for fog and cold wave, airport visibility from the METAR the site can read. Three sources, all public, all dated at fetch time.

## Risk

No brand-safety exposure. The risk is health framing: an AQI board that tells people whether to go outside is close to health advice, and must stay a number plus the official alert level, never a recommendation.

## Notion

Newsjack Pipeline — created 22 December 2026, Status Draft, Assignee Big Boss.
