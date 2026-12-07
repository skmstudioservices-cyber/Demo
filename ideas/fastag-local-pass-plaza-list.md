# FASTag Local Pass - which 20 km plazas qualify, and the list nobody has published

**Verdict:** PARK · **Original score:** 39/45 · **Revival:** 6/10 · **Tier:** T2 · **Type:** Portfolio asset · **Effort:** 12h · **Window when live:** 5 days

**Where it would live:** tollplazanearme - a plaza page is exactly where this question is asked, and the site has the coordinate spine to compute a 20 km ring. The blocker is data, not fit.

## What it is

NHAI's Local Pass gives residents near a fee plaza a concessional rate - Rs 1,500 or Rs 3,000 depending on whether the plaza falls inside a municipal boundary - for unlimited trips within 20 km of that plaza (PIB, 27 October 2026). The page answers one question per plaza: does my address qualify, and at which band. That needs the plaza master list with coordinates, a municipal-boundary polygon per plaza, and the 20 km ring computed from the plaza's own point.

## How to build it

Join three datasets: NHAI plaza master list (name, lat/long, classification), municipal boundary polygons, and the OSM road network for a service-road exclusion flag. Then one page per plaza with a distance test and a band verdict. 10-12 hours, most of it the boundary join.

## How it earns

The plaza page on tollplazanearme: the searcher lands on their own plaza, gets the eligibility verdict and the Rs 1,500 vs Rs 3,000 answer, then a CTA to mapsnearme listings for highway-side services (dhaba, puncture, rest stop). Cross-sell to petrolpumpsnearme and restareanearme on the same corridor.

## Pros

- A published government rule with two rupee figures - no interpretation, no advice
- Every answer is a computation on a coordinate, which is the portfolio's core skill
- One page per plaza scales to every corridor the cluster already covers

## Cons

- tollplazanearme has zero Search Console rows for 26 August - 24 November 2026: greenfield, no demand evidence
- The NHAI plaza master list is not in hand; without it the page cannot be built at all
- Municipal boundaries are messy and change; a wrong boundary flips a reader's band
- Five-day window, and the rule went live on 1 December 2026

## The fix

Do not build the page until the plaza list exists. Get the list, then publish one plaza before publishing all of them - a single correct answer on the busiest corridor proves the join and gives the template something to copy.

## Reuse as

A 'distance to the nearest toll plaza' checker, which is useful with or without the pass rule and needs no boundary polygons. That version ships in a day.

## Why it is parked

Blocked on data, and the window has closed. The rule went live 1 December 2026; the page cannot be built until the NHAI plaza master list and the municipal boundary join exist, which is a Data Collector task, not a five-day build.

## Revival

**6/10** — The rule is published and permanent; only the plaza list is missing, and that is a data job, not an idea problem. Re-score to 8 when the NHAI plaza master list is in hand, because the page then answers a question with a postcode and a rupee figure.

**Revisit after:** 2027-01-15

## Keywords

`fastag local pass apply online`, `concessional local pass rs 1500`, `toll plaza near me annual pass`, `rajmargyatra app local pass`, `toll plaza within 20 km of my address`

## Data needed

NHAI fee plaza master list with lat/long and name (NHAI / Rajmargyatra); municipal-boundary polygon per plaza (Survey of India, state municipal boundaries); the 20 km radius computed from each plaza's coordinates; a service-road exclusion flag from the OSM road network; the closed-user-fee expressway flag from NHAI's plaza classification; rule parameters from PIB PRID 2329077, 27 October 2026.

## Risk

Low brand-safety risk - an official PIB consumer-service rule. Two traps: never claim the pass is available at a named plaza without the NHAI list confirming it, and never imply Rs 1,500 is permanent, since rates are revisable annually effective 1 April. No political framing.

## Source trend

https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2329077&lang=1&reg=1 (published 2026-10-27)

## Notion

https://app.notion.com/p/424d732a925f81e78dffe380963e87ae

---

*Filed by Newsjack Radar on 8 December 2026. A parked idea is not a discarded idea; the record is the asset.*
