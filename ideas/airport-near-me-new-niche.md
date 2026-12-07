# Airport near me — the one near-me category the portfolio does not own

**Verdict given:** PARK · **Notion score:** 26/45 · **Revival score:** 5/10
**Tier:** T1 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 60 days

## Where it would live

NEW NICHE — airportnearme.pages.dev. The near-me cluster has stations, bus stands, auto stands and EV chargers, but no airport, despite 'airport near me' being the same shape of query.

## What it is

Guwahati's new hub-and-spoke operation to 14 international destinations (7 December 2026) is the hook that makes an airport page timely, but the durable asset is the category page: nearest airport, terminal, distance and the ground-transport option from any Indian city.

## How to build it

OSM aeroway=aerodrome extract plus terminal and IATA joins, on the existing Astro template. About 3 days, most of it the IATA and terminal mapping.

**Effort:** about 24 hours.

## How it makes money

Airport transfer and cab affiliate, airport-hotel affiliate, and the same listing enquiries the rest of the cluster sells.

## Pros

- Same template, same data spine, same refresh job as 50 existing sites
- High commercial intent: a person searching this is about to book a transfer
- Adds a category the cluster's internal linking is missing

## Cons

- Airports are a solved, well-covered query — Wikipedia, the AAI site and every OTA rank
- Only ~100 Indian airports, so the page count is small next to 7,600 toilets
- Nothing in the current Search Console data shows demand for it

## The fix — what would make it worth building

Do not build a generic airport site. Build the transfer page: 'how to get from <city> to <airport> at 4 am', where the competitor set is thin and the affiliate is a cab booking. The airport itself is the anchor, not the product.

## As a reusable asset

**Reusable as:** A 100-row airport reference table (IATA, city, terminal count, ground transport) that the cab and hotel affiliates can sit on.

**Revisit after:** 2027-02-01

## Why this revival score

5/10. The category is right and the template exists, but the query is dominated by solved sources. Only the transfer page has a reason to exist.

## Carried from the Notion card

- **Compact keywords:** airport near me; nearest airport to my location; how to reach airport from city; airport taxi near me. **Demand evidence:** no keyword tool was run for this concept, so no volume figure is claimed.
- **Money page:** Airport transfer and cab affiliate, airport-hotel affiliate, and the same listing enquiries the rest of the cluster sells.
- **Data needed:** OSM aerodrome extract; IATA codes; terminal counts; distance from city centre; the ground-transport options and their first-service times.
- **Risk:** Low. Do not publish live flight status without a feed, and do not imply a taxi partner you do not have.
- **Source trend:** https://newsonair.gov.in/bulletins-detail-category/morning-news/ (2026-12-07)
- **Notion:** https://app.notion.com/p/42fd732a925f8149b380d2798bb83b9d
