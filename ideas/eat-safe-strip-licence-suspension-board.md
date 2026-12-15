# The eat-safe strip — which restaurants near you lost their licence this month (restaurantsnearme)

**Verdict:** WEAK · **Original score:** 38/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 14 days

**Notion card:** https://app.notion.com/p/42dd732a925f81a9a3efcddd9da69fe4

**Source trend:** https://www.thehindu.com/news/national/maharashtra/maharashtra-fda-suspends-licences-of-29-food-establishments-seizes-stock-worth-625-crore/article71805306.ece (2026-12-12)

## Where it would live

restaurantsnearme.

## What it is

Four state food-safety drives in five days: Maharashtra FDA suspended 65 licences by 10-12 December 2026 (The Hindu, 12 Dec 2026 — 29 on 10 Dec, 15 of them in Mumbai, 66 inspections, ₹6.25 crore of stock seized), Telangana TG SAFE suspended 10 on the NH-65 corridor on 9 December and said it would share the list with Swiggy and Zomato (The Hindu, 9 Dec 2026), Pune division suspended 10 on 12 December, and Delhi suspended 2 with 3 show-cause notices across 37 inspected (The Hindu and Indian Express, 13 Dec 2026). The strip puts each regulator-published action on a map beside the OSM venue record.

## How to build it

10 hours, and that is the optimistic number: the build is trivial, the verification is not. Every row must be matched to the regulator's own order and to the right OSM venue, and a wrong match is defamation against a named business.

**Effort:** 10 hours

## How it earns

restaurantsnearme Mumbai city pages, which already carry the network's best CTR template (1.53% on restareanearme, 30 Nov 2026 audit). Strip -> city page -> listing enquiry and dining affiliate.

## Pros

Highest purchase intent in the run: 'is this restaurant hygienic' is a decision, not a curiosity. Regulator-published, so the facts are on the record. The city-page template that would carry it is the network's best performer.

## Cons

This is a list of named businesses accused of something by a regulator. A single mismatched row — a franchise, a similarly named outlet, a licence that was restored — is a defamation claim against a small business, and the page has no lawyer behind it. The lists are spread across four state departments, none of which publishes a stable machine-readable file, so the data cannot be refreshed by cron.

## The fix

Invert it. Publish the lookup, not the accusation: a free 'FSSAI licence number checker' that takes a number the reader already has and returns the licence's status from FoSCoS. Same intent, same site, no named business accused by us.

## What it becomes

**reuse_as:** A free FSSAI licence-number checker. It answers the same question, is impossible to defame anyone with, and needs no state-by-state scraping.

**Revisit after:** never

## Keywords

restaurant hygiene rating near me; FSSAI licence check restaurant; is this restaurant hygienic; restaurant licence suspended Mumbai; FSSAI number check online; recently sealed restaurant near me — no volume figure obtained

## Data needed

Per row: venue name, locality, licence number, action date, action type, OSM venue match, delivery-platform status. Maharashtra FDA actions 10-12 Dec 2026; Telangana TG SAFE 9 Dec 2026; Pune division 12 Dec 2026; Delhi Food Safety Department 13 Dec 2026. Live status only from FSSAI FoSCoS.

## Risk

Regulator-published actions only, each dated and sourced, with a right-of-reply line. The Maharashtra list includes celebrity-linked restaurants — report the order, never the celebrity. No illness or adulteration claim beyond what the department published. A wrong row is defamation.

## Why this revival score

Killed as a page, kept as a tool. A list of named businesses accused by a regulator, assembled by hand from four state PDFs, is a legal exposure with no refresh path. The FSSAI checker in the fix line is the same traffic with none of the exposure.
