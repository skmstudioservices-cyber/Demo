# Fog season bus alternatives — the station-to-bus-board page

**Verdict given:** PARK · **Notion score:** 30/45 · **Revival score:** 5/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 60 days
**Notion card:** https://app.notion.com/426d732a925f81e689c1cf26f72cdbae

## Where it would live

busstationnearme stand pages, joined to railwaystationnearme station pages — the traveller is standing at a station whose train was just cancelled.

## What it is

For each of the 46 trains cut or trimmed for the fog season, name the nearest bus stand to the origin and destination station and the state transport operator that serves the corridor. One table, filterable by station.

## How to build it

Parse the four zonal railway notices into a train table (number, name, origin, destination, dates, status); join origin and destination to the nearest bus stand within 5 km from OpenStreetMap; add the state transport operator name only, never a timetable.

**Effort:** about 5 hours.

## How it makes money

busstationnearme stand pages route to private operator listings and ticket affiliate. Thin, because a stranded rail passenger usually buys at the counter, not online.

## Pros

- Sits on a real, dated, documented disruption (46 trains, 1 Dec 2026 to 28 Feb 2027)
- The join between station and bus stand is data the portfolio already holds in two repos

## Cons

- It is the second half of the railway fog-timetable page, not a page of its own
- State transport timetables change without notice and cannot be published safely
- No buyer: a stranded passenger books at the counter

## The fix — what would make it worth building

Do not build it standalone. Ship it as a section inside railwaystationnearme's fog timetable page, and only spin it out if 'train cancelled bus alternative' queries actually appear in Search Console.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from.

**Reusable as:** a station-to-bus-stand lookup table, reusable for any rail disruption (fog, floods, engineering block) rather than one season

**Revisit after:** 2026-12-20

## Carried from the Notion card

- **Compact keywords:** bus station near me | bus stand near me | train cancelled bus alternative | state transport bus timetable — no volume figure this run: no third-party keyword tool was queried
- **Data needed:** The 46 cancelled or trimmed trains (NDTV India, 27 Nov 2026; Amar Ujala, 28 Nov 2026); nearest bus stand per station from OpenStreetMap; state transport operator per corridor
- **Risk:** Low. Publish operator names only, never timetables you cannot verify. Every row carries its notice date.
- **Source trend:** https://ndtv.in/utility-news/1-december-to-28-february-delhi-up-to-bihar-bengal-20-trains-cancelled-and-frequency-26-others-reduced-see-the-list-12386059

## Revival score — why 5/10

5/10. The disruption is real and dated, and the station-to-bus-stand join is data the portfolio already holds in two repos. It loses five points because it is a section of a stronger page, not a page, and because a stranded rail passenger buys a ticket at the counter, not online. Build it inside the fog timetable; do not build it alone.
