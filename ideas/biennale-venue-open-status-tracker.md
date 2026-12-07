# Biennale venue open-status tracker - how many of the 22 are open today

**Verdict given:** PARK · **Original score:** 33/45 · **Revival:** 7/10
**Tier:** T2 · **Window:** 104 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/42fd732a925f81ee8faeccaa2da5b53a

## Where it would live

mapsnearme, as the live header on `/india-biennale-2026-venues/` - one running number above the venue table.

## What it is

Of the 22 announced venues, eight carry a "Coming Soon" marker on the official venues page as of 7 December 2026, three of which are inside the 22 (National Museum, National Gallery of Modern Art, Lalit Kala Akademi). And the booking page states that Purana Qila, the anchor venue, is unavailable to visitors on 7 December 2026 for the inauguration. So the announced count, the open count and today's open count are three different numbers, and only the first is widely reported.

## How to build it

A tracker that holds one running number - venues open today of 22 - and a dated change log under it. Needs a daily diff of the official venues page, which currently has no change feed and no per-venue dates.

## Effort

10 hours, most of it the diff job rather than the page.

## How it earns

It is the reason to return to the page after the launch spike. No direct money page; it defends the page's impressions for 108 days.

## Pros

- The gap between 22 announced and 19 listed open is a real, checkable fact
- A running number is the cheapest thing to keep fresh
- The 7 December Purana Qila closure proves the status does change

## Cons

- The official page publishes no change feed, so the tracker's source is a scrape
- A wrong "closed" answer wastes a family's trip
- The three "coming soon" venues may open without any announcement the diff can catch

## The fix

Revisit only if a Firecrawl job can diff the official venues page daily, or if the page starts publishing dated notices. Until then the board's single-date venue check is the honest version of the same idea.

## Keywords

india biennale venues open / purana qila closed 7 december / biennale venue timings - demand evidence: the closure notice is on the official booking page (read 7 December 2026); the 9 am-10 pm hours are from India Today, 3 December 2026. No keyword tool run this session.

## Data needed

A daily diff of the official venues page status markers, the booking-page notice block, and per-venue exhibition hours.

## Risk

Medium. A wrong status has a direct cost to the reader. Every status must quote the official page and the time it was read.

## Reuse as

A status column with a "last checked" stamp, plus one running number above the table.

## Revisit after

2027-12-15 - the next season, by which time either the official site will publish dated notices or the diff job will be worth building.

## Revival reason

Revival 7 - the underlying fact is strong and changes during the run, but the source has no feed, so the build waits on the scraping job rather than on the page.

## Source trend

https://indiabiennale.culture.gov.in/venues (read 2026-12-07)
