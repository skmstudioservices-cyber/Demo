# The fog timetable — 46 trains cut from 1 December and the ones only trimmed

**Verdict given:** PARK · **Original score:** 42/45 · **Revival:** 4/10
**Tier:** T2 · **Window:** 90 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/426d732a925f818fb99ff6f59227d491
**Parked on:** 2026-11-30, in the run that built the wedding tailoring deadline calculator.

## Where it would live

railwaystationnearme — station pages, with the zone-wise cancellation table on the homepage

## What it is

Three railway zones published winter-fog cancellations effective 1 December 2026: Northern Railway 58 trains (25 Delhi division), Northeast Frontier 155 trips of 8 express trains, East Central 20 trains, all running to 2 March 2027. The page is a searchable table of the cancellations plus the alternatives — nearest station, bus stand, hotel — for the traveller whose train is on it.

## How to build it

One table, three zone tabs, a 'is my train on it' search box and an NTES/139 confirm line under every row. The shape already exists in builds/tools/fog-train-risk-clock/, so the marginal cost is a data refresh, not a build. **Effort: 4 hours.**

## How it earns

railwaystationnearme station pages -> hotels near the station, autostand and busstand alternatives. Click path: 'train cancelled tomorrow' -> the table -> nearest station -> stay or road alternative.

## Pros

- Highest-scoring Draft card in the pipeline at 42/45
- Three zones published notices in the same 48 hours, so the table is genuinely complete
- The site already ranks on station queries and the risk-clock build is the shell

## Cons

- A fog-train-risk-clock build already shipped on 29 November from the same story (25 local trains cancelled, Jagran)
- Two trackers of one phenomenon on one site split the ranking signal
- Notices change weekly, so the table needs a refresh owner for twelve weeks

## The fix

Do not build a second tracker. Add the 58 / 20 / 155 zone table to the existing fog-train-risk-clock build, move this card to In build against that file, and close it as a data refresh. If the existing build is promoted first, this card is the refresh ticket.

**reuse_as:** A free 'is my train cancelled' checker with the three-zone table baked in — the same data as a widget on every station page.

**revisit_after:** 2026-12-02 — when the first week of notices is out and the zone lists can be reconciled against the shipped build.

## Keywords

fog train cancellation list 2026; train cancelled tomorrow northern railway; 155 trains cancelled december; is my train cancelled 1 december; fog timetable delhi division; train status 139

## Data needed

Zone-wise notices effective 1 Dec 2026 to 2 Mar 2027: Northern Railway 58 trains (25 Delhi division) — Navbharat Times, 29 Nov 2026; NFR 155 trips of 8 express trains, 1 Dec–2 Mar — Akashvani/AIR, 30 Nov 2026; East Central Railway 20 trains — ET Now, 29 Nov 2026. Plus IMD dense-fog warnings and NTES running status per train.

## Risk

Railway notices change. Every page must say 'confirm on NTES or 139 before travel' and carry the notice date. Never state that a train will run.

## Source trend

https://navbharattimes.indiatimes.com/metro/delhi/other-news/northern-railway-cancels-58-trains-from-dec-1-2026-to-feb-282027-over-winter-fog-25-delhi-division-passenger-services-halted/articleshow/136258756.cms
