# SA20 Season 5 — 34 matches, 17 January to 21 February 2027, in IST

**Verdict given:** WEAK · **Notion score:** 19/45 · **Revival score:** 3/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 78 days

## Where it would live

NO FIT. Every near-me site in the portfolio is an India OpenStreetMap extract. Not one has a South African stadium, hotel, transport stop or restaurant record, so `hotelnearme`, `restaurantsnearme` and `cafenearme` cannot cover Newlands, the Wanderers, Kingsmead, SuperSport Park, Boland Park or St George's Park.

## What it is

A viewer-time table for all 34 SA20 Season 5 matches: fixture, venue, SAST start time converted to IST, and which Indian broadcaster or streaming platform carries it.

## How to build it

Take the published fixture list from sa20.co.za, convert 13:30 and 17:30 SAST to 17:00 and 21:00 IST, and publish as a single sortable table with a JSON-LD `SportsEvent` block per match. Refresh after each playoff round.

**Effort:** about 3 hours.

## How it makes money

Nothing on the current portfolio. On a cricket site it would earn display revenue and streaming-affiliate clicks; there is no cricket site.

## Pros

- The fixtures are officially published, so there is no data risk
- 34 matches give 34 natural refresh dates across five weeks
- No Indian outlet publishes a clean IST-only table for the whole season

## Cons

- No portfolio site can host it without a false forced-connection sentence
- Indian search demand for SA20 is a fraction of IPL or the Border-Gavaskar Trophy, which is already carded
- The audience that does search arrives for scores, not for venue information

## The fix — what would make it worth building

Buy or build a cricket domain first. The page itself is cheap; the site is the cost. Until then this is a table nobody can put anywhere.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool — a fixture-to-IST converter that takes any league's schedule and returns India times. That earns the visit, and the visit earns the signup, even without a sports audience.

**Reusable as:** A timezone fixture converter for any overseas league (SA20, ILT20, BBL, PSL), reusable every season.

**Revisit after:** 2027-12-01 — a year out, when Season 6 fixtures land, or earlier if a cricket domain is acquired.

## Carried from the Notion card

- **Compact keywords:** sa20 2027 schedule ist; sa20 match time india; sa20 final 21 february 2027; where to watch sa20 in india; sa20 2027 teams and venues (demand evidence: none on file; no portfolio domain has a sports audience)
- **Data needed:** SA20 Season 5 fixtures (sa20.co.za, 23 July 2026) — opener 17 January at St George's Park, Gqeberha; Qualifier 1 16 February at Boland Park, Paarl; Eliminator 17 February and Qualifier 2 19 February at the Wanderers, Johannesburg; final 21 February at Newlands, Cape Town. ILT20 moved to 21 November – 20 December 2026 to avoid the clash (Sports Culture Network, 21 November 2026). Start times 13:30 and 17:30 SAST = 17:00 and 21:00 IST.
- **Risk line:** LOW. No named-person allegations, no controversy. The problem is fit, not safety.
- **Source trend:** https://www.sa20.co.za/news/betway-sa20-season-5-fixtures-announced
- **Notion card:** https://app.notion.com/p/42dd732a925f81ae83bdc5c4821fab1d

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
