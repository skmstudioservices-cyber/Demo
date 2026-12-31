# Delhi's fog-and-AQI morning board — the two numbers a commuter checks before leaving (airqualitynearme, PARK)

**Verdict:** PARK · **Original score:** 37/45 · **Revival:** 7/10 · **Tier:** T0 · **Window:** 3 days
**Notion card:** https://app.notion.com/p/43ed732a925f8149a120fe02200fd69b
**Source trend:** https://ibcglobaltimes.com/ (2026-12-22)

## Where it would live

airqualitynearme — flagged with no measurable Search Console footprint in the 30 November 2026 audit.

## What it is

One screen with AQI, the IMD fog or cold-wave alert level and airport visibility, reduced to a single leave-by time per city.

## How to build it

Reuse the CPCB feed already in the repo, add the IMD district nowcast and airport METAR visibility, compute a leave-by time, render one card per city. 6 hours.

**Effort:** 6 hours.

## How it earns

Purifier and mask affiliate on the existing city pages. A board adds sessions, not a new money path.

## Pros

The two numbers genuinely decide a commute and both are public. The build is short because the AQI feed already exists.

## Cons

Angle fit 3/5 — a near-me site can claim 'the air where you are' but not the fog forecast, which is an IMD district product. No measured demand. Recurs every winter morning, so a card per event is noise.

## The fix

Do not build a fog page. Build the two-number header into the existing city template and measure it for four weeks before writing content around it.

## Reuse as

A two-number status strip on the existing airqualitynearme city pages: current AQI, current alert, one line. No new URL.

## Revisit after

2027-11-15

## Keywords

delhi aqi today | delhi fog today | visibility delhi airport today | delhi fog alert today | trains delayed today fog. Demand evidence: "कोहरा" #1 Google Trends India search, 200,000+ searches, 24 December 2026 (Google Trends via TrendArchive — third-party estimate); "delhi-ncr fog alert december 24" also trending. No Search Console data on airqualitynearme.

## Data needed

CPCB station AQI per city (feed in repo); IMD district nowcast for fog and cold wave; airport visibility from METAR. 24 December 2026: Delhi average AQI 367 with 23 stations above 400 (Aaj Tak); IGI visibility 100 m, flights cancelled and delayed (Indian Express live blog); 67 trains 1 min to 11 hours late (Aaj Tak); IMD red alert for dense fog over Delhi-NCR.

## Risk

No brand-safety exposure. Health framing is the risk: a number plus the official alert level, never a recommendation.

## Refreshed 26 December 2026 — the sixth day and the rain that may end it

Delhi's air stayed 'Very Poor' for a sixth consecutive day on 25 December (24-hour average 344) and the 26 December morning read 319 at 6 am and 311 at 9 am (ABP Live, 26 Dec 2026; Hindustan Times, 26 Dec 2026). Stations in 'severe' at 1 am: Sonia Vihar 428, Wazirpur 411, Jahangirpuri 407, Vivek Vihar 404 (Business Standard, 26 Dec 2026, 09:49 IST). IMD has a yellow alert for light to moderate rain with thunderstorms to Sunday 27 December; the forecast AQI eases to 304 by early Sunday and to 'Poor' across 27-28 December, then worsens again on 28 December on unfavourable weather (Indian Express, 25 Dec 2026, 21:32 IST). IITM's AIRWISE-Delhi page read 'Very Poor — GRAP 2' at 14:00 IST.

Revival held at 7. The evidence keeps arriving; the blocker has not moved — airqualitynearme has no measured Search Console footprint, so the asset is still a two-number status strip on the existing city pages.

## 1 January 2027 update

IMD issued an orange alert for very dense fog in Haryana, Punjab, Chandigarh and Delhi for 1 January, with a 4-6 degree fall in minimum temperature over eastern India and a fresh western disturbance due to bring rain and snow to the hills (Akashvani morning bulletin, 31 Dec 2026; ABP Live, 31 Dec 2026). The alert is the trigger the board was built for; the blocker is unchanged — airqualitynearme has no measurable Search Console footprint. Notion score moved 37 to 26 and the verdict to WEAK on the 1 Jan 2027 sweep, on the footprint fact rather than the weather.
