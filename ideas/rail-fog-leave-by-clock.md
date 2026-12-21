# The rail version of the fog leave-by clock - and why it should not be built (railwaystationnearme)

**Verdict:** WEAK · **Original score:** 21/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 5 days
**Notion card:** parent card, the fog leave-by clock — https://app.notion.com/p/437d732a925f813683d0cbf68f8beca5
**Source trend:** https://www.businesstoday.in/india/story/fog-blankets-north-india-snow-covers-hills-imd-warns-of-flight-rail-disruptions-till-dec-25-574555-2026-12-20 (20 December 2026)

## Where it would live

railwaystationnearme — but it should not, because that site already carries `builds/tools/fog-train-risk-clock` and `builds/tools/fog-timetable-board`, both staged, both aimed at the same morning.

## What it is

The obvious sibling of the road clock: type your train number and departure, get a leave-by time for the station, with the fog buffer applied to the drive to the platform rather than the drive to the destination. The numbers behind it are real — 42 trains were running late at 08:00 on 17 December 2026 (CNBC TV18, 17 Dec 2026), and more than 50 by 11:00 (The Daily Jagran, 17 Dec 2026).

## How to build it

1) Reuse the road clock's speed cap for the journey *to* the station. 2) Add the train's own delay risk from the corridor it runs on. 3) Return one leave-by time. 4) Do not touch the train's own timetable — that is the other build's job.

## Effort

3 hours, because 80% of the code already exists in `builds/tools/fog-leave-by-clock/index.html`.

## How it earns

Nothing that the two existing train builds do not already earn. The same station pages, the same money page.

## Pros

Cheap. The journey-to-the-station leg is genuinely under-served: nobody tells a passenger how much earlier to leave for a station in fog.

## Cons

Three fog pages on one site, aimed at the same morning, competing for the same query. The existing `fog-train-risk-clock` already answers "will my train be late"; a third page splits the query set instead of owning it — the exact failure the 30 November audit found in washroomsnearme against toiletsnearme (0.05% CTR against 0.76% on the same query set). Angle fit 2/5.

## The fix

Do not build a page. Add one sentence and one computed field to the existing `fog-train-risk-clock`: the drive-to-station leg, using this build's speed cap. One field, no new URL.

## reuse_as

A shared `fogCap(visibility)` function, exported from this build and imported by any future fog page, so every fog asset on the portfolio computes the same way. That is the reusable thing here — the function, not the page.

## Revisit after

never — the concept is a duplicate of two staged builds on the same site, and the reusable part (the speed cap) already ships inside `builds/tools/fog-leave-by-clock/`.

## Keywords

train late today fog | fog train delay today | how early to leave for station in fog | train running late delhi fog. No volume figure claimed: no named volume source obtained on 22 December 2026.

## Data needed

None new. The 42-trains-late figure at 08:00 on 17 December 2026 (CNBC TV18) and 50-plus by 11:00 (The Daily Jagran) are context only.

## Risk

Low. No accident framing, no claim that a train will run or not run, and no reworded IMD forecast.

## Source trend

https://www.businesstoday.in/india/story/fog-blankets-north-india-snow-covers-hills-imd-warns-of-flight-rail-disruptions-till-dec-25-574555-2026-12-20 · 20 December 2026
