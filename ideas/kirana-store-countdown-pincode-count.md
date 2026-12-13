# 18.5 lakh kirana stores gone by 2030-31 — the pincode-level general-store count (mapsnearme)

**Verdict:** PARK · **Original score:** 27/45 · **Revival:** 5/10 · **Tier:** T4 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/435d732a925f81ffa911cfd787f97b0c
**Source trend:** https://redcopilot.certifiedkarma.com/r/india/

## Where it would live

mapsnearme, as a 'general store near me' listing layer. mapsnearme is the portfolio's JustDial-style business directory, so a shop category belongs there; forcing it onto a near-me facility site would break the 'where is the nearest X' template.

## What it is

A retailers' association says quick commerce will shut 18.5 lakh kirana stores by 2030-31 (r/india, 9 December 2026, 1,278 upvotes, reporting the association's claim). The number is a forecast with no denominator: nobody publishes how many general stores exist in a given pincode today. The page supplies the denominator - stores per lakh population by district, and the count of districts where the nearest general store is more than a kilometre away - then sets the association's forecast against the measured count.

## How to build it

1) Pull OSM shop=convenience and shop=general extracts per state. 2) Add JustDial category counts per district. 3) Divide by Census 2011 district population for the per-lakh ratio. 4) Publish the district board with the collection date and the method in three lines. 10 hours, most of it cleaning OSM category tags.

**Effort:** 10 hours.

## How it earns

mapsnearme listing pages and shop-owner listing enquiries. The district board is the link magnet that feeds the paid listings; the board itself earns nothing.

## Pros

- The story is being repeated without a denominator, which is the gap a directory fills
- OSM and JustDial supply the count for free
- The district table compounds: it can be refreshed quarterly and re-pitched each time the forecast is repeated

## Cons

- The 18.5 lakh figure is an association forecast, not a measured count, so the headline cannot be repeated as fact
- OSM coverage of kirana shops in small towns is patchy, so the per-lakh ratio would understate rural districts
- No measured search demand on file for 'kirana store near me'

## The fix

Do not lead with the 18.5 lakh number. Lead with the measured count and put the forecast in one attributed sentence beside it. Publish the method and the OSM extraction date, so the table survives being wrong about any single district.

## Reuse as

A free 'general store near me' filter with an open-now toggle - the listing magnet for the paid directory rather than a page of its own.

## Revisit after

2027-06-01

## Keywords

kirana store near me (no measured volume obtained) | general store near me (none obtained) | kirana shops closing quick commerce (none obtained) | grocery store near me (none obtained) | local kirana shop list (none obtained). No third-party volume figure obtained this run.

## Data needed

OSM shop=convenience and shop=general extracts by district; JustDial kirana category counts; Census 2011 district population for the per-lakh ratio; the retailers' association statement of 9 Dec 2026 as reported, for the 18.5 lakh forecast.

## Risk

Medium. The 18.5 lakh number is an association forecast and must be attributed as one. No claim about any named retailer's conduct, and never imply a specific shop has closed without a source.

## Revival score

5/10 — 5 - the count is cheap and the story keeps returning, but the headline number is a forecast and OSM understates small-town shops, so it earns links rather than money. It becomes a 7 if a quarterly retail refresh starts on mapsnearme.
