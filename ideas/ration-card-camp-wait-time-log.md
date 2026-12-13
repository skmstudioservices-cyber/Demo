# Camp-day wait times, crowd-reported — a rumour board on a government service

**Verdict:** WEAK · **Score:** 24/45 · **Revival:** 2 · **Tier:** T3 · **Type:** Portfolio asset
**Site:** rationcardofficernearme, if anywhere
**Notion:** https://app.notion.com/p/435d732a925f81bca0e2de7385b2e8e8
**Source:** https://tamil.asianetnews.com/gallery/tamilnadu/tamil-nadu-ration-card-camp-services-second-saturday-n7ppv0b (2026-12-12)

## What it is

Readers report how long they waited at their camp, by office and by month. The page shows a median wait per office, a trend across camps, and a 'go early' recommendation. The hook is real: a three-hour window for 1,19,813 cards per Chennai zone means queues are the whole experience.

## Why it was parked this run

No sample in month one, and a thin sample is worse than no table; Self-reported waits about a named government office are unverifiable claims about that office; Attracts complaints rather than answers; moderation load with no revenue behind it; rationcardofficernearme has no measured traffic to seed reports from.

## How to build it

Six hours for the form and the aggregate view. The hours are not the problem; the sample is. In the first month the table would be one or two reports per office, and a median of two is not a median.

## How it earns

None directly. It would add return visits to the office pages, which is a listing argument, not a revenue line.

## Pros

- The queue is the thing people actually talk about after a camp
- Cheap to build once the office list exists
- Monthly cadence means the data refreshes itself if the audience is there

## Cons

- No sample in month one, and a thin sample is worse than no table
- Self-reported waits about a named government office are unverifiable claims about that office
- Attracts complaints rather than answers; moderation load with no revenue behind it
- rationcardofficernearme has no measured traffic to seed reports from

## The fix

Do not publish per-office medians. If it is built at all, publish a single state-level line — 'of N reports this camp, the median wait was M minutes' — with N always visible, and no office-level ranking until an office has at least 30 reports in a month. That threshold is the whole design.

## reuse_as

A one-question camp-day feedback widget on the office pages ('how long did you wait?'), feeding an internal service-quality note rather than a public leaderboard. Value to the owner, not to the reader.

## Revisit after

2027-06-30

## Keywords

ration card camp waiting time | ration office queue chennai | ration card camp how long. No volume figure obtained; no tool queried for this set.

## Data needed

Reader submissions: office, date, arrival time, service completed, wait in minutes. Needs a threshold rule and a moderation policy before launch.

## Risk

Medium. Named offices plus unverified complaints is a defamation surface, and a public wait-time ranking would read as an accusation against specific officials. Brand safety also rules out turning a public service into a complaint forum.

## Revival score

2 - the underlying observation is sound and the build is cheap, but there is no seed audience, no sample, and the only interesting version ranks named government offices. Kept as a widget idea, not a page.
