# World AIDS Day — the ART, ICTC and PrEP centre finder for your district

**Verdict given:** WEAK · **Original score:** 23/45 · **Revival:** 4/10
**Tier:** T3 · **Window:** 30 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/428d732a925f817693d8c1653ac726c8

## Where it would live

hospitalsnearme — the district facility pages, which already hold the map and the pincode index.

## What it is

A district-level finder for the three facilities a person actually needs: an ART centre for treatment, an ICTC for a free confidential test, and a PrEP provider for prevention. Enter a pincode, get the nearest of each, with the opening hours and whether walk-ins are taken. The annual hook is 1 December: World AIDS Day 2026 coverage led with doctors asking for PrEP and long-acting lenacapavir to be added to the national programme (UPSC Gurus current-affairs wrap, 30 November 2026). The page is a locator, not an explainer.

## How to build it

Pull NACO's state-wise ART and ICTC lists, geocode each to a district and pincode, and join them to the existing hospitalsnearme district pages. Three tabs, one map, one 'nearest to me' button. Do not write a word about the medication itself.

## Effort

8 hours.

## How it earns

hospitalsnearme district pages carry ads and nothing else. There is no affiliate here that does not damage trust, and no lead-gen that should be sold. The value is return visits and the authority of being the only district-level finder.

## Pros

- Genuinely useful and almost certainly not built at district level by anyone
- hospitalsnearme already has the map, the pincode index and the district page structure
- It makes the site the reference a health reporter cites on 1 December every year

## Cons

- Health is on the sensitive-niche list and needs a level of care the other near-me sites never needed
- No machine-readable NACO list with pincode was found — without it the page is a directory of links
- No money model at all, so it competes for build hours against pages that earn

## The fix

Find the NACO dataset first. If a district-level list with pincode exists, build the three-tab finder and nothing else. If it does not, do not build a page of state-level links — park it and revisit next World AIDS Day.

## Reuse as

a public-facility finder template — the same three-tab shape works for blood banks, dialysis centres, TB centres and vaccination sites

## Keywords

art centre near me · ictc centre near me · hiv testing centre near me · where to get prep in india · prep centre near me. Demand evidence: no third-party volume figure was obtained this run — none is printed. Attention signal: the query spikes for one week a year, around 1 December.

## Data needed

NACO's state-wise ART centre list and ICTC list — nacoonline.org, not yet pulled. District and pincode for each. Opening hours and walk-in policy, which NACO does not publish. The 1 December 2026 hook is sourced: doctors calling for PrEP and lenacapavir in the national programme, UPSC Gurus, 30 Nov 2026.

## Risk

High. Facility location only. Never a diagnosis, never a drug claim, never a price for a medicine, never 'you should take PrEP'. Link to NACO and the national programme, state on the page that it is not medical advice, and attribute the lenacapavir line to the doctors who said it.

## Source trend

https://upscgurus.in/articles/current-canvas-30-november-2026/

## Revisit after

2027-11-01 — one month before the next World AIDS Day, and only if the NACO district dataset has been located by then.

## Revival score

**Re-scored 1 Jan 2027: the host repo is duplicated — hospitalsnearme and hospitalsnearme24x7 both deploy to hospitalsnearme.pages.dev and the second README still says "Tyre Shops Near Me". Pick one repo first.**
