# The cab-strike board — Telangana's 6pm–6am shutdown of Ola, Uber and Rapido runs 24–31 December (autostandnearme, WEAK)

**Verdict:** WEAK · **Original score:** 27/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 7 days
**Notion card:** https://app.notion.com/p/440d732a925f814898f5e81c14841596
**Source trend:** https://www.amarujala.com/live/india-news/latest-and-breaking-news-today-in-hindi-live-2026-12-24 (2026-12-24)

## Where it would live

autostandnearme — the nearest auto, bike and e-rickshaw stand. It is the only site in the portfolio that answers "what do I do instead".

## What it is

Driver unions attached to Ola, Uber and Rapido in Telangana announced a night-time strike from 24 to 31 December 2026, with cab and auto services off from 6pm to 6am each night (Amar Ujala live blog, 24 December 2026). The asset is a dated table — district, start date, end date, hours off — plus the nearest stand map for the affected cities.

## How to build it

1) One table: district, from, to, hours off. 2) One banner that switches off after 31 December. 3) The nearest-stand list for the affected cities from the OSM POIs already in the repo. 4 hours.

**Effort:** 4 hours.

## How it earns

Local listing enquiries on the autostandnearme Hyderabad city page. No affiliate path — nobody buys a product next to a strike query.

## Pros

- A dated, regional event that started today and runs seven nights
- The near-me cluster already holds the fallback answer, so no new data source is needed
- The shape (strike calendar) is reusable for bank, fuel and transport strikes

## Cons

- One state, seven nights, and the story is over before the page can rank
- autostandnearme has no measured Search Console footprint on file, so demand is unproven
- A strike is news traffic, not purchase intent

## The fix

Do not build it for this strike. Build the strike-calendar template once, on the cluster's shared Astro layout, and switch it on for the next bank, fuel or transport strike that has a dated notice.

## Reuse as

A cluster-wide strike calendar widget — one table, district filter, auto-expiry — that any near-me site can switch on for a strike in its own category.

## Revisit after

2027-12-01 — before next December, and only if the strike-calendar template has shipped.

## Keywords

cab strike telangana today; ola uber strike hyderabad; is ola available tonight; auto stand near me; rapido strike december 2026. No volume evidence obtained this run — no Search Console data on autostandnearme and no third-party figure, so none is printed.

## Data needed

The union's announced dates (24–31 December 2026) and the 6pm–6am nightly window (Amar Ujala live blog, 24 December 2026); the affected districts; OSM stand POIs already in the repo.

## Risk

Attribute the strike to the unions. Never state that a service is down unless the union or the company says so. No named driver's conduct, no political framing.

## Revival score

3/10 — a clean, dated, place-based event with an obvious host, killed by a seven-night window, one state, and a property with no measured demand. Worth 3 only because the shape transfers to a reusable strike calendar.

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
