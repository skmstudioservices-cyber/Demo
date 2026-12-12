# Felt-report page for a Jharkhand M4.2 — the 48-hour utility earthquakenearme's feed has never had

**Verdict:** PARK · **Score:** 22/45 · **Revival:** 5 · **Tier:** T0 · **Type:** Portfolio asset
**Site:** earthquakenearme
**Notion:** https://app.notion.com/p/434d732a925f810cbf77d2ad1d9323c2
**Source:** Times of India breaking-news live blog, 12 December 2026 — https://timesofindia.indiatimes.com/india/breaking-news-live-updates-december-12/liveblog/136665630.cms

## What it is

An M4.2 earthquake struck West Singhbhum, Jharkhand at 00:57 IST on 12 December 2026, at a depth of 10 km, epicentre 22.529° N, 85.657° E (National Centre for Seismology, via Times of India, 12 December 2026). earthquakenearme already runs a live M4+ feed. What it has never had is the 48-hour page that answers the one question a felt quake creates: *did I feel that, and where exactly was it.*

The page, generated from the feed:

- epicentre, depth, origin time, magnitude, with the NCS link
- nearest towns and their straight-line distance from the epicentre
- a one-click "I felt it" tally, counted by district — the only data on the page nobody else collects
- outbound USGS shakemap and NCS links

## How to build it

One template, fired by the feed, retired after 48 hours. 6 hours: template, feed hook, district lookup from the spatial vault, tally endpoint on Workers + D1. The tally is the whole idea — without it the page is a worse copy of the NCS page.

## How it earns

Nothing directly. earthquakenearme has no paid offer and should not be given one for a 48-hour page. What it earns is the habit: a site that reliably has the felt-report page is a site people open during the next event.

## Pros

- The mechanism is reusable: it fires automatically on every M4+ in a populated district, so the cost is paid once
- District-level felt counts are genuinely unowned data
- No scraping, no private data, no health or casualty content

## Cons

- Heat was two hours, and the window was already 17 hours old when the radar caught it
- earthquakenearme has no measurable Search Console footprint
- A 48-hour page has almost no link or monetisation path

## The fix

Do not build it for this event. Build the template and let it sit dormant until an M4.5+ lands within 50 km of a city above 5 lakh people, where the felt tally has something to count.

## reuse_as

A "did I feel it" tally widget that can be embedded on any earthquakenearme city page — a small free tool with a job, needing no article around it.

## revisit_after

15 January 2027 — or immediately on any M4.5+ near a large city, whichever comes first.

## Keywords

earthquake in jharkhand today · earthquake today india · 4.2 earthquake west singhbhum · did i feel an earthquake today · earthquake near me just now

Demand evidence: none. No third-party volume claimed.

## Data needed

NCS event feed (magnitude, depth, coordinates, origin time); district boundaries from global-spatial-vault; town coordinates from OSM.

## Risk

Utility only. No casualty angle, no damage estimate, no disaster framing. If an event causes deaths or damage the template does not run and earthquakenearme stays a plain feed. This event had no reported casualties, which is the only reason it is on the radar at all.

## Revival reason (5/10)

The mechanism is sound and cheap, but it only pays off on the next qualifying event, and earthquakenearme has no demand to defend. Build the template on a quiet week; do not build it for this tremor.
