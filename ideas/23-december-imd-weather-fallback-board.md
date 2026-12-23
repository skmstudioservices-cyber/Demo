# Where to get India's weather data while mausam.gov.in is under attack - the fallback source board (PARK: no weather host)

**Verdict given:** PARK · **Notion score:** 28/45 · **Revival score:** 4/10
**Tier:** T0 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 5 days
**Notion card:** https://app.notion.com/p/43fd732a925f8179ab22eecde20fb593
**Source trend:** https://www.thehindu.com/news/national/imd-website-cyber-attack-updates/article71843869.ece (2026-12-22)

## Where it would live

NEW NICHE - a weather or public-data property. Nearest surfaces: airqualitynearme (AQI only), floodsnearme (flood only), karvachauth (annual moonrise). None of them owns weather.

## What it is

A five-row table: product (city forecast, radar, satellite, district warning, AQI), official source, mirror or alternative, last-checked date. Plus one line on what to do when the primary is down. Rebuilt as a permanent public-data fallback page rather than an incident page.

## How to build it

List the official feed per product, find and test one alternative per row, date every row, and set a monthly re-check. 4 hours, then 15 minutes a month.

**Effort:** 4 hours.

## How it earns

Nothing directly. On a weather property it would carry the umbrella, purifier and travel-insurance affiliate the AQI pages already carry.

## Pros

Every cell is checkable and official; the table does not decay with the news; it answers a real question - the primary source is down, what now - that no outlet tabulates.

## Cons

Angle fit 2/5: no host. The incident itself decays in days, so the news traffic goes to the news sites. A fallback page also has to be re-tested or it becomes wrong, and nobody owns that job today.

## The fix — what would make it worth building

Do not build it as a news page. Build the permanent 'India's public-data sources and their fallbacks' table - weather, AQI, earthquakes, floods, pincodes - and link it from every property that depends on one of those feeds.

## As a reusable asset

A reference table: one row per public feed, the official URL, a working mirror, and the date it was last checked. That table is an internal asset the whole portfolio can link to, and it is the honest version of an outage story.

**Revisit after:** 2027-06-30 - before the next monsoon, when weather data matters most; if no weather property exists by then, keep the table as an internal reference only

## The numbers it needs

- **Compact keywords:** imd website down / mausam.gov.in not working / weather forecast india today / imd alternative website / radar image india live - demand evidence: none measured; no portfolio site carries a weather query set in the 1 Nov - 2 Dec 2026 Search Console pull
- **Data needed:** IMD DG M. Mohapatra, 22 Dec 2026: cyberattack for nearly a week, NIC notified, CERT-In informed, no data loss reported, most services restored Tuesday (The Hindu, Hindustan Times, ThePrint, all 22 Dec 2026). Which IMD products were restored - satellite, radar, numerical weather prediction models - per the department's own statement. A dated list of non-IMD public sources: CPCB for AQI, USGS for earthquakes, state disaster-management cells for warnings.
- **Risk line:** MEDIUM. A cyber incident on a government utility. Report only what IMD and CERT-In have said, attribute every claim, never speculate on the attacker or the method, and never mirror or scrape the affected site. This is a utility page, not a security story.

## Why it scores 4, in one line

4 - the fallback table is durable and genuinely useful, but it is not a page for any site the owner has. airqualitynearme owns one derived number, not the forecast. It becomes a 7 the day a weather or public-data property exists, and it should be built as a permanent source table then, not as an incident page.

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
