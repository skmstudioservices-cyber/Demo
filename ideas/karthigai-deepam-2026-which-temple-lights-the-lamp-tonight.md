# Karthigai Deepam 2026 — which temple lights the lamp tonight

**Verdict given:** WEAK · **Notion score:** 21/45 · **Revival score:** 3/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 1 day

## Where it would live

templesnearme — the only site in the portfolio with a temple-by-city index.

## What it is

A festival-night page: which temples in a city light the Karthigai Deepam, at what time, and how to get there.

## How to build it

Pull the panchang timing per city, list the major temples from the existing OSM layer, add a "lamp lighting time" column and a map. Effort: about 4 hours, most of it timing data.

**Effort:** about 4 hours.

## How it makes money

Almost nothing. Temples are free to enter; the only route is ads on a one-night traffic spike.

## Pros

- The portfolio already has the temple inventory
- A true annual repeat, so a build once runs every November

## Cons

- One-day window; by the time the page ranks the festival is over
- The 2026 news is a Supreme Court contempt matter over a disputed ritual at one temple — the exact kind of religious dispute the brand-safety list excludes

## The fix — what would make it worth building

Build it as a **panchang-timing template**, not a news page: a generator that takes any festival date and produces city-wise timings for templesnearme. The news hook stays out of it entirely. Then it becomes the Karva Chauth play applied to temples.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from.

**Reusable as:** a festival-timing generator for templesnearme, one template serving every lamp festival

**Revisit after:** 2027-11-15 (next Karthigai Deepam)

## Carried from the Notion card

- **Compact keywords:** karthigai deepam 2026 date | karthigai deepam timing | deepam near me. Demand evidence: none collected — the Google Trends IN list on 27 Nov 2026 did not carry the query.
- **Data needed:** the Supreme Court direction that the lamp be lit at the Deepathoon pillar on 28 Nov 2026 (The Hindu, 27 Nov 2026); per-city festival timings need a panchang source.
- **Risk line:** HIGH. The 2026 story is a contempt matter over a disputed temple ritual. Religious dispute is on the brand-safety list; do not build on it. Risk score 2/5.
- **Source trend:** https://www.thehindu.com/news/top-news-of-the-day-union-cabinet-clears-delimitation-bill-supreme-court-orders-karthigai-lamp-to-be-lit-on-deepathoon-at-thirupparankundram-on-november-28-and-more/article71750622.ece
- **Notion card:** https://app.notion.com/425d732a925f811ca77bf467b9d88c7d

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
