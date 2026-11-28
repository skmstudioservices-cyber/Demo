# The 7 December dates are the last ones — wedding tailoring deadline calculator

**Verdict given:** PARK (queue position, not a rejection) · **Original score:** 40/45 · **Revival:** 8/10
**Tier:** T2 · **Window:** 13 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/424d732a925f81afb139d45ebeed27fd

## Where it would live

tailorshopnearme — a city page per metro that takes a wedding date and returns the last date a tailor can take the order and still deliver. Money page: the city tailor listing pages (/delhi/tailors, /lucknow/tailors) with a featured listing sold in the peak fortnight, and lead-gen per enquiry as the second route.

## What it is

A deadline calculator, not a directory. You give it your wedding date and the number of fittings you need; it gives you the last booking date, working backwards through the muhurat list and a typical turnaround. December 2026 has seven muhurats — 2, 3, 4, 5, 6, 11 and 12 December — and Kharmas runs from 16 December 2026 to 14 January 2027, so there is no vivah muhurat after 12 December (The Wedding Company, 10 Nov 2026; Times Now Navbharat, 26 Nov 2026). 12 December is the last *delivery* date, not the last booking date, and that distinction is the whole tool.

## How to build it

1. Muhurat table for the month, with the regional caveat printed on the page.
2. Turnaround model: last booking date = wedding date − (fittings × fitting gap) − tailor lead time, with both variables shown and editable.
3. City selector that swaps in a per-city lead time where one has been collected, and says "default 10 days, not city-verified" where it has not.
4. One call to action per result: the three nearest tailors that take rush orders, from the existing map.

## Effort

5 hours, of which 2 are collecting a defensible lead time per city.

## How it earns

City tailor pages → featured listing sold for the December fortnight → per-enquiry lead gen. The calculator is the reason someone lands on a city page in the last week of November rather than in October.

## Pros

- 52 lakh weddings and ₹7.50 lakh crore of spending in 21 Nov – 15 Dec 2026 (CAIT, 24 Nov 2026) — a genuinely enormous, time-boxed audience.
- The date logic is public and checkable, so the page can be specific without guessing.
- The existing tailor map means the asset is a calculator above a map, not a new build.

## Cons

- Panchang dates differ by region and by family custom, so every number needs a "confirm with your family pandit" line or the page is wrong for someone.
- The peak is 2–12 December; a page published on 1 December gets a week of it, not a month.
- Per-city tailoring lead times are not published anywhere, so half the model is a default that has to be labelled as one.

## The fix

Build it in the last week of November 2027, not in the peak fortnight — same page, one year earlier, with twelve months of collected lead times behind it. If it ships this year, ship it as the "last booking date" calculator with the default lead time clearly labelled, and sell the featured listing on the traffic it does get.

## Keywords

tailor near me for wedding lehenga · urgent blouse stitching near me · alteration tailor near me open now · lehenga stitching near me price · wedding dress alteration near me · darzi near me for wedding. Demand evidence: no GSC rows yet for tailorshopnearme (26 Oct – 25 Nov 2026); no third-party volume figure available; demand evidenced by the CAIT 52-lakh-wedding figure, 24 Nov 2026.

## Data needed

December 2026 muhurats: 2, 3, 4, 5, 6, 11, 12 (The Wedding Company, 10 Nov 2026; Times Now Navbharat, 26 Nov 2026). Kharmas 16 Dec 2026 – 14 Jan 2027. Wedding count and spend: CAIT, 24 Nov 2026. Tailor lead times by city: to be collected, not published.

## Risk

Low, but the wording matters. Print "confirm with your family pandit" and "confirm with the shop" on every page. Never promise a delivery date, and never state a muhurat as universal — say which region's panchang it comes from.

## Reuse as

A standing "will it be ready in time" calculator for any deadline-driven local service — tailoring, cake, printing, invitation cards — with the wedding version as the first vertical.

## Revisit after

2027-11-15 — three weeks before the next wedding season, with lead times already collected.
