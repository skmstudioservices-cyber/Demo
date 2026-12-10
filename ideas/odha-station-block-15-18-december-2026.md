# Odha station block, 15-18 December - the Simhastha yard work, the trains it takes out, and the station you board at instead (PARK)

**Verdict given:** PARK · **Notion score:** 30/45 · **Revival score:** 6/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 8 days

## Where it would live

**railwaystationnearme** - the station pages for Odha, Nashik Road, Devlali and Igatpuri already exist, and a cancelled train turns into a 'which station do I board at' question, which is exactly what a station page answers.

## What it is

Central Railway's Nashik division has yard work at Odha station, and several trains are reported affected between 15 and 18 December 2026 - the item appeared in India's Google Trends list for 'सिंहस्थ' on 10 December 2026 (third-party estimate, trendoday.com, 10 Dec 2026). The asset is a dated disruption notice carried on three station pages: the affected train list with the circular number, the diversion or short-termination, and the nearest working boarding point.

## How to build it

Fetch the CR Nashik division press note, transcribe the train table, and publish it as a dated block on the Odha, Nashik Road and Devlali station pages. About 3 hours, most of it transcription and checking train numbers against the circular.

**Effort:** about 3 hours.

## How it makes money

railwaystationnearme station pages - the disruption notice is the reason to land on the station page, and the page carries the nearby-hotel and taxi blocks. No new money page needed.

## Pros

- The station pages already exist, so this is a publish job, not a build
- Deterministic content: a train list either matches the circular or it does not
- The same block template works for every division's every block - a reusable component
- Pilgrim traffic to Nashik is high-intent and local

## Cons

- Demand is small: the trend entry was in the 200+ band, not a mass query
- The window is 8 days and closes the day the block starts
- The official circular is not in hand, and a train list built from a news summary strands pilgrims
- Two existing Simhastha cards (the 21-month Kumbh board and the Godavari stay board) already cover the event, so this is a satellite, not a new property

## The fix — what would make it worth building

Publish only against the CR circular. If it has not arrived by 14 December, kill the page rather than publish a list from secondary sources - a wrong cancellation notice is worse than no notice.

## As a reusable asset

What this becomes instead of a page: A dated disruption-notice block any station page can carry: circular number, affected trains, alternative boarding point, expiry date. One component, every division, every block.

**Reusable as:** A dated disruption-notice block any station page can carry: circular number, affected trains, alternative boarding point, expiry date. One component, every division, every block.

**Revisit after:** 2026-12-14

## Revival score

**6/10** — 6 - the concept is sound and the template is reusable, but the score is held down by a demand band of 200+ and a window that shuts on 15 December. Build it only if the CR circular lands before 14 December; otherwise let it go and keep the component idea.

## Carried from the Notion card

- **Compact keywords:** odha station train cancelled (no volume obtained); nashik trains 15 to 18 december (no volume obtained); simhastha train diversion (no volume obtained); trains cancelled nashik december 2026 (no volume obtained). Demand evidence: the Google Trends India entry for 'सिंहस्थ' on 10 December 2026, 200+ band (third-party estimate, trendoday.com, 10 Dec 2026). No keyword tool was run.
- **Money page:** railwaystationnearme station pages - the disruption notice is the reason to land on the station page, and the page carries the nearby-hotel and taxi blocks. No new money page needed.
- **Data needed:** Central Railway / CR Nashik division press note listing affected trains, 15-18 December 2026; station coordinates and platform data from OSM for Odha, Nashik Road, Devlati and Igatpuri.
- **Risk:** None material, but accuracy is everything: publish only the official train list with its circular number and date, never an inferred cancellation.
- **Source trend:** https://trendoday.com/google-trends (2026-12-10)
- **Notion:** https://app.notion.com/p/432d732a925f8101a510f0720a3c7bda
