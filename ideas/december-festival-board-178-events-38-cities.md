# December festival board — 178 dated events across 38 cities, and no site to host it

**Verdict given:** WEAK · **Notion score:** 26/45 · **Revival score:** 6/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 26 days

## Where it would live

mapsnearme, as an events layer beside the business directory. No other site in the portfolio has a city-plus-venue shape.

## What it is

One dated table of everything on in India this month — 178 events, 126 with confirmed dates, 38 cities, from Hornbill in Kohima (1-10 December) to the Kolkata International Film Festival (16-23 December) — each with a venue, a map pin and a ticket link.

## How to build it

Scrape the aggregator, verify each confirmed date against the event's own page, geocode the venues, and publish one page per city plus a national board. Effort: about 10 hours for the first month, 3 hours a month after that if the template holds.

**Effort:** about 10 hours.

## How it makes money

Weak. A directory listing is sold to businesses, not to festival-goers; hotel affiliate is the only realistic route and the intent is low.

## Pros

- The data is already aggregated and dated; the work is verification, not discovery
- "Events near me this weekend" is a query shape the portfolio has never owned
- The template is monthly, so month two costs a third of month one

## Cons

- No events vertical on the directory, and the audience arrives to browse, not to buy
- Every city's own media already publishes this list
- The verification burden is the whole job: one wrong date and the page is worthless

## The fix — what would make it worth building

Ship it as a **calendar feed**, not a page: one ICS URL per city that anyone can subscribe to, plus a weekly email. A calendar is a returning asset — the visitor comes back every week — where a December page dies on 1 January. Build it in November 2027 with a full year of template behind it.

## As a reusable asset

An ICS generator for city events is the same generator as the school-holiday calendar and the exam-date calendar already parked in this library. Build it once, point it at three datasets.

**Reusable as:** a per-city ICS events calendar and weekly email

**Revisit after:** 2027-11-15 (next December cycle, built as a calendar from day one)

## Carried from the Notion card

- **Compact keywords:** events near me this weekend | Hornbill Festival 2026 dates | India Bike Week 2026 Panchgani | Serendipity Arts Festival Goa dates | things to do in December near me. Demand evidence: none collected — no named source with a volume was found on 2 Dec 2026.
- **Data needed:** the December 2026 calendar (178 events, 126 confirmed, 38 cities, published 30 Nov 2026); venue coordinates from OSM.
- **Risk line:** Low. Festival content is safe; the risk is accuracy and staleness. Risk 4/5.
- **Source trend:** https://indiawhatson.com/articles/india-in-december-2026/
- **Notion card:** https://app.notion.com/p/42ad732a925f81eaa8ffc7a867ad3402

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
