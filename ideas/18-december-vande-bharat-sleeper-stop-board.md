# The stop board — every halt on the three Vande Bharat Sleeper routes, one row per night (railwaystationnearme)

**Verdict:** BUILD NEXT · **Scored this run, not built** · **Original score:** 33/45 · **Revival:** 7/10 · **Tier:** T1 · **Window:** 180 days
**Notion card:** none of its own — sibling of https://app.notion.com/p/42dd732a925f8150a74edbe92c0b22e6, which is now in build as `builds/tools/vande-bharat-sleeper-premium/`
**Source trend:** https://english.mathrubhumi.com/news/india/vande-bharat-sleeper-trains-occupancy-passenger-demand-2026-aw17i8ly (2026-12-08)

## Where it would live

railwaystationnearme, as a table page plus a block on each of the nine station pages that the Bengaluru–Mumbai service actually calls at — SMVT Bengaluru, Anantapur, Guntakal, Raichur, Yadgir, Kalaburagi, Solapur, Pune, Kalyan, CSMT.

## What it is

The card's own first idea, before the berth maths took over: one table per service with train number, stops, arrival and departure, days of run, and a link to the station page. The stop lists are what make the load factor possible — a berth freed at Kalaburagi is resold to Mumbai — so the board is the evidence layer under the calculator that shipped today.

## How to build it

1) Pull the three services' stop lists and running days from NTES, one row per halt. 2) Join each halt to the existing station page by name and coordinates; nine of the ten already exist. 3) Mark the halts where a berth is most likely to free up (the short-hop stations) — that is the join nobody else has. 4) Regenerate monthly, because timings were already revised once, on 10 December 2026 (Livemint). Four hours once the join is written.

**Effort:** 4 hours.

## How it earns

railwaystationnearme station pages, then nearby stay listings for the awkward-arrival halts. Same shape that produced the Saryu–Kamala Express card at 42/45.

## Pros

It is the only part of this story that lands on the portfolio's actual money page — a station page — rather than on a calculator. The join between "which halt" and "where to sleep" is a purchase decision, not a curiosity. Every number is already public and the template exists.

## Cons

A stop list is commodity data: IRCTC, NTES and four aggregators publish it, and none of them link to a station page. The differentiator is only the "where a berth frees up" column and the station join, which is one good idea on top of a table anybody can copy. railwaystationnearme's measured footprint is small ("station near me" 108 impressions, "nearest railway station from my location" 55, 1 Nov – 2 Dec 2026), so this is a link-and-authority build.

## The fix

Ship it as a column inside the calculator page rather than as its own page — the halt table with a "berths most likely to free here" flag. A standalone stop-list page would compete with NTES and lose; the same table under the berth maths has a reason to exist.

## Reuse as

A station-page block: "trains that call here tonight, and which of them release berths at this stop". It works for every long-distance train, not just the three Vande Bharat Sleeper services, and it turns 50 station pages into pages with a reason to be refreshed.

## Revisit after

2027-01-20 — five more rakes enter service in the next few months (Economic Times, 17 December 2026), and their stop lists are the second wave of the same page. Build it then, in one pass, for eight services.

## Revival reason

7/10 — the join is real and the money page is real, but the data is commodity and the site's measured demand is thin. It is worth four hours the week the new rakes are notified, not before, because every stop list will change again.

## Keywords

vande bharat sleeper stops; vande bharat sleeper train timings; mumbai to bengaluru vande bharat stops; banaras to delhi vande bharat sleeper; vande bharat sleeper kalaburagi to mumbai. Demand evidence: none measured on railwaystationnearme for these queries; the site's Search Console window (1 Nov – 2 Dec 2026) shows only "station near me" and "nearest railway station from my location". No third-party volume figure claimed.

## Data needed

1) Stop lists, arrival and departure, and running days for 27651/27652 and the other five services, from NTES. 2) The station rows already in railwaystationnearme's OSM extract, joined by name and coordinates. 3) The stop-by-stop IRCTC fare ladder (Indian Express, 5 December 2026) to flag short hops. 4) The next five services' routes, once notified.

## Risk

Low. Timings change without notice — every row needs a "checked on" date and a link to NTES. Do not publish a running-day pattern from a secondary site without checking it against NTES, and never present a stop list as a booking or availability promise.
