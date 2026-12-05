# The bus-stand canteen licence board — 13 MSRTC canteens lost their licence and nobody can say which

**Verdict given:** WEAK · **Original score:** 25/45 · **Revival:** 5/10
**Tier:** T0 · **Window:** 7 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/42dd732a925f81d396b9d3ba36a6995a

## Where it would live

busstationnearme — a place site with stand-level pages across 15 cities, but no canteen data of any kind.

## What it is

The Maharashtra FDA's 4 Dec 2026 statement counts 13 canteens at MSRTC bus stands and depots among the 65 suspended licences. The asset would be a licence-status row on each busstationnearme stand page: does this stand have a licensed canteen, and is the licence live. The number is published; the mapping is not.

## How to build it

Pull the FDA's depot-wise list (not published), or file an RTI with MSRTC for the canteen allotment register per stand. Then match stands to OSM nodes. The match is the whole job: about 30 hours, and it fails without the register.

## Effort

30 hours.

## How it earns

None measurable. busstationnearme carries no listing or affiliate path, and a food-licence row does not create one.

## Pros

- A regulator has just put a number on a category nobody maps
- Bus-stand canteens are a genuinely underserved food category in India
- The stand pages already exist, so the delivery surface is free

## Cons

- The FDA published the count, not the list — 13 is a number with no place attached
- Naming a canteen at a named stand without a per-stand source is a defamation exposure
- No money path, so the build cannot be justified on return
- MSRTC canteen allotment records are not public

## The fix — what would make it worth building

Do not build a licence board. Build the RTI first: one request to MSRTC for the depot-wise canteen allotment register. If it returns a usable list, the page builds itself in a day. Until then this is a note about a missing dataset, not a page.

## As a reusable asset

**Reusable as:** A standing RTI template — 'the canteen allotment register request' — reusable for every state transport corporation canteen question.

**Revisit after:** 2027-06-05

## Keywords

MSRTC bus stand canteen; bus stand food stall licence; ST bus stand canteen near me

## Data needed

The 13 MSRTC canteen suspensions are counted in the FDA statement of 4 Dec 2026 but not listed by stand. No per-stand canteen data exists in OSM, on msrtc.maharashtra.gov.in, or in the mapsnearme directory.

## Risk

Naming a canteen at a named stand without a per-stand source is a defamation exposure with no upside. The FDA itself did not name them.

## Source trend

https://www.uniindia.com/west-india/food-maha-fda-raids/267024 (2026-12-04)
