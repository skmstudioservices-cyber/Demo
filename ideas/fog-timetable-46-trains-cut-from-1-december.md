# The fog timetable — 46 trains cut from 1 December and the ones only trimmed

**Verdict given:** PARK (deferred one cycle, not weak) · **Original score:** 39/45 · **Revival:** 9/10
**Tier:** T2 · **Window:** 92 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/426d732a925f818fb99ff6f59227d491

## Where it would live

railwaystationnearme — the station pages, with the cancellation board sitting above the "hotels near the station" and "bus stand alternative" blocks.

## What it is

A two-column cancellation board for the winter fog timetable running 1 December 2026 to 28 February 2027. Column one: trains fully cancelled. Column two: trains only trimmed — short-terminated or rescheduled. The two must never be merged into one list, because a traveller needs to know which one they are looking at: a cancelled train means rebook, a trimmed train means a different arrival station.

## How to build it

1. Pull each zone's own cancellation notice and record it with its own date. Do not aggregate from news copy.
2. Two tables, two schemas: `TrainCancelled` and `TrainTrimmed`, both with train number, name, origin, destination, from-date, to-date, notice URL.
3. Station pages join on station code so a reader landing on "railway station near me" sees only the trains touching that station.
4. Every row carries "confirm on NTES or 139 before travel" and the notice date.

## Effort

6 hours, most of it data entry and source verification rather than code.

## How it earns

railwaystationnearme station pages → hotels near the station, autostand and busstand alternatives. Click path: "train cancelled tomorrow" → the cancellation table → nearest station → a stay or a road alternative.

## Pros

- Score of 39 and a window that runs to the end of February, so it is not a race.
- The demand is enormous and seasonal, and it repeats every winter — this is a T3 asset wearing a T2 coat.
- A traveller with a cancelled train is minutes away from booking a room or a bus. That is real purchase intent.

## Cons

- The blocker is data, not build: the 46-train national count came from zone notices of 26 November 2026 and the Delhi division's 25 cancellations from 28 November 2026, and neither list is on the card in full.
- Notices change mid-season. A stale board is worse than no board.
- The page cannot state that a train will run, only that a notice says it will not.

## The fix

Do not build it from news copy. Send it to Data Collector first for a single pass over the zone notices — Northern, Eastern, East Central, North Eastern, Northeast Frontier — with each notice's own URL and date, and get the train numbers as structured rows. Then it is a two-table build in a day. This is why it lost the tie-break to the AQI calculator, which needed no new data at all.

## Keywords

train cancelled tomorrow · fog train cancellation list · railway station near me · train running status · winter train cancellation december 2026. No third-party volume figure sourced.

## Data needed

Two columns that must not be merged: fully cancelled, and trimmed. Delhi division alone accounts for 25 cancellations running 1 December 2026 to 28 February 2027 (Webdunia, 28 November 2026); the national count was 46 from 1 December (zone notices, 26 November 2026). Source each zone notice with its own date.

## Risk

Low, but perishable. Every page must say "confirm on NTES or 139 before travel" and carry the notice date. Never state a train will run.

## Reuse as

A permanent "winter fog timetable" reference table, refreshed every November — the same asset each year with the dates moved.

## Revisit after

2026-12-08 — Window opened 1 December and the fog-train-risk-clock build is sitting in the hub at publish_by 1 Dec. Promote, do not re-argue.

_Re-scored 1 December 2026: revival 9 → 9. Window opened 1 December and the fog-train-risk-clock build is sitting in the hub at publish_by 1 Dec. Promote, do not re-argue._
