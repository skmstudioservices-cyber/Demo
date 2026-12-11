# Vande Bharat's catering opt-out - a fare-and-food table on a station finder that answers a different question (WEAK)

**Verdict given:** WEAK · **Original score:** 25/45 · **Revival:** 4/10
**Tier:** T0 · **Window:** 14 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/433d732a925f817eab4de73462c1f4fd

## Where it would live

railwaystationnearme - and the link strains. The site answers 'where is the station near me'; this asset answers 'what does my ticket include'. Same railway, different question, different intent, and the site's Search Console file shows station queries only.

## What it is

The Railways reversed its position on mandatory catering in Vande Bharat, and IRCTC said it will allow passengers to opt out of the bundled meal (India Today school-assembly round-up, 11 December 2026). The asset would be a table: train, whether catering is bundled, the amount sitting inside the fare, and whether opt-out is live yet. It is the sort of table that answers a question people ask at the booking screen, not at the platform.

## How to build it

A 60-row table scraped from IRCTC's own booking flow, dated, with a source column. 5 hours, and half of it is re-checking fares that move.

## Effort

5 hours.

## How it earns

railwaystationnearme city and station pages. A fare query does not convert to a station page, so the money path is weak even if the page ranks.

## Pros

- A confirmed policy reversal, not a rumour, with a national railway audience behind it
- Nobody has tabled the per-train bundled amount, which is the number a traveller actually wants
- Cheap to build once the fare data is read

## Cons

- Wrong fares create refund-grade complaints, so every row needs a read date and a link to IRCTC
- The audience lands on IRCTC, not on a station finder, and leaves
- No official circular confirming the opt-out mechanism was available when this was written

## The fix

Do not put it on railwaystationnearme as a fare page. If the network ever builds a rail-travel property, this is a strong first asset; on a station finder it dilutes the site's one clear answer.

## Reuse

a 'what is inside my fare' reference table for one train class, linked from station pages rather than ranked on its own

## Revisit after

2027-01-15 (after IRCTC publishes the opt-out mechanism)

## Keywords

vande bharat food optional · vande bharat catering charges · irctc opt out food · vande bharat ticket price without food. Demand evidence: none from a named source this run. railwaystationnearme's Search Console file shows station queries only - 108 impressions on 'station near me', 1 November to 2 December 2026.

## Data needed

Per train: catering bundled or not, the amount inside the fare, and whether opt-out is live. From IRCTC's booking flow and the ministry's reversal of 11 December 2026. MISSING: an official IRCTC circular with the mechanism and date.

## Risk

Fares change and a stale row is a complaint. Date every row, link to IRCTC, and never state a fare without a read date.

## Source trend

https://bestcolleges.indiatoday.in/latest-news/school-assembly-news-headlines-today-december-11-top-national-sports-and-world-news-curated-for-you-13008 (2026-12-11)
