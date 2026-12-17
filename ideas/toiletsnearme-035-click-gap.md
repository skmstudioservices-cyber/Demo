# The 0.35% problem - toiletsnearme's biggest query earns 32 clicks from 9,019 impressions (Internal fix)

- **Slug:** `toiletsnearme-035-click-gap`
- **Verdict given:** WEAK (as a hub build) · **Notion score:** 38/45 · **Revival:** 7/10
- **Tier:** T4 · **Type:** Internal fix · **Window:** 30 days · **Filed:** 18 December 2026
- **Notion card:** https://app.notion.com/p/437d732a925f819088eef5af3013bc5b
- **Source:** Search Console audit, 2026-11-30 — https://search.google.com/search-console

## Where it would live

toiletsnearme city pages - 33,294 impressions and 78 clicks in the 31 Oct - 27 Nov 2026 audit. The fix belongs inside the existing city template, not on a new page.

## What it is

The site's largest query set earns almost nothing per impression: 'washroom near me' returned 9,019 impressions and 32 clicks in the 31 Oct - 27 Nov 2026 Search Console window, a 0.35% CTR. The same network's restareanearme template returns 1.53% on the same kind of query (30 Nov 2026 audit). The gap is not the title - a count-and-free/24-hour title is already live at average position 7.8. It is that the click is taken above the organic result, by a map pack and an AI answer, and the page does not answer the query shapes that survive above it: charges, opening hours at night, and 'is the nearest one actually usable'.

## How to build it

1) Export the query set for 31 Oct - 27 Nov 2026 and cluster it into map-intent and question-intent. 2) Build three non-map query shapes per city: charges ('Sulabh toilet charges'), night access ('public toilet in Delhi open at night'), and condition ('clean public toilet near X'). 3) Answer each in the first forty words with a dated figure and a source. 4) Ship the template to 12 cities and hold the rest as control. 6 hours, 2 of them the query clustering.

**Effort:** 6 hours.

## How it earns

toiletsnearme city pages, which carry the network's largest impression base (33,294 impressions, 31 Oct - 27 Nov 2026). At the restareanearme template's 1.53% CTR the same impressions are 509 clicks instead of 78.

## Pros

Cheapest possible test on the network's biggest impression base; a template copy job, not a build; the query clustering is reusable on every near-me site; measurable inside four weeks.

## Cons

Not a linkable asset - no journalist cites a snippet rewrite. It produces no hub build, which is why this run filed it here rather than in builds/. The result depends on a template change to a live site, so it cannot be proved offline.

## The fix

Stop treating it as a page and treat it as an A/B test with a control group of cities. Without a control the 1.53% comparison is a story, not evidence.

## Reuse as

A reusable snippet-shape playbook for the whole near-me cluster: the three question shapes that survive above a map pack, written once and dropped into any category.

## Revisit after

`2027-01-20`

## Keywords

washroom near me | public toilet near me | sulabh toilet charges | public toilet open at night in [city] | clean public toilet near me

## Data needed

Search Console query export for toiletsnearme, 31 Oct - 27 Nov 2026 (held); restareanearme template CTR for the same window (1.53%, 30 Nov 2026 audit); dated charge figures per municipal body for the 'charges' shape - needs collection before publishing.

## Risk

No health claims and no statements about cleanliness that cannot be dated to an inspection. Charges must carry the municipal body's own date. Nothing here touches a named individual.

## Revival score — 7/10

7 - the highest-return fix in the portfolio and it needs no new data beyond a query export already held, but it is a site change rather than a build, so it cannot become a hub artefact. Revival is for the owner's Dev queue, not for this pipeline.
