# Midnight mass near me - the Christmas Eve service timings board (churchesnearme)

**Verdict:** PARK · **Original score:** 24/45 · **Revival:** 5/10 · **Tier:** T3 · **Window:** 11 days
**Notion card:** https://app.notion.com/p/436d732a925f8148b66fc7dff56cc3f3
**Source trend:** https://timesofindia.indiatimes.com/india/breaking-news-live-updates-december-14/liveblog/136708196.cms (2026-12-14)

## Where it would live

churchesnearme - it is literally the church locator, and the query ends in a place, which is the only test the near-me cluster has to pass.

## What it is

Every December the same query appears: midnight mass timings on 24 December, parish by parish. No central feed exists - timings live on parish noticeboards, diocesan sites and Facebook pages. The page is a city-by-city table of parish, Christmas Eve mass time, and a link to the parish's own announcement, published on 1 December and taken down on 26 December.

## How to build it

1) Pick the ten cities where churchesnearme already has pages. 2) Phone or read each parish's own notice - about 12 parishes per city. 3) One row per parish: name, area, mass time, source link. 4) Publish 1 December, archive 26 December. 20 hours, almost all of it collection. (20 hours.)

## How it earns

churchesnearme city pages, which otherwise have no seasonal spike at all. Search Console shows 13 impressions for 'nearby churches' in the 1 Nov - 2 Dec 2026 window (portfolio, 5 December 2026).

## Pros

- The template already exists - it is the same table as any near-me facility page
- Repeats every year, and the parish list does not change much
- No competitor keeps timings at city scale

## Cons

- Timings are not machine-readable - 120 phone calls, not a scrape
- Zero reuse until the following December
- 11 days is not enough time for a first build

## The fix

Start collecting in October, publish on 1 December, and reuse the same parish list for Easter and for the 25 December midnight service. The build is a calendar problem, not a data problem.

## reuse_as

A standing 'service timings this week' column on every churchesnearme city page - mass times, confession times, Sunday schedule - fed by the same parish list collected once a year.

## revisit_after

2027-12-01 - the collection must start 2027-10-01 for a December 2027 publish.

## Keywords

midnight mass near me (no GSC data) | christmas mass timings 2026 (none) | church near me christmas (none) | christmas eve service near me (none)

## Data needed

Parish name, area, Christmas Eve mass time and the parish's own announcement link, per city - collected by phone or from the parish notice, never inferred

## Risk

LOW. Publish only timings a parish has itself announced, with the source link. No denominational commentary, no comparison between churches.

## Revival score

5/10. The site fit is the best of any concept in this run, but the data is 120 phone calls and the window closes on 24 December. Move the collection to October and it becomes a 7.
