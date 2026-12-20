# RRB PO prelims score card 2026 — the clock, not the cut-off table

> **Revived and built — 21 December 2026.** The fix line above was applied and the idea shipped as `builds/tools/rrb-po-final-merit-calculator/` (hub: https://skm-lab.pages.dev/builds/tools/rrb-po-final-merit-calculator/). Two things moved after this record was written: the mains date (20 December 2026) passed, so a days-to-mains clock counts nothing, and the state/category cut-off rows still do not exist in the IBPS scorecard PDF, so the gap calculator stayed off the page exactly as the fix line said. What shipped instead is the arithmetic the notification does support and no site in the cluster publishes — the 80:20 exchange rate: F = 0.40M + 0.20I, so one mains mark is worth two interview marks. **Revival score raised 7 → 9** (built, live on the staging hub, awaiting promotion). The cut-off transcription is still owed by Data Collector.

**Verdict given:** SHIP NOW · **Notion score:** 38/45 · **Revival score:** 7/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 7 days

## Where it would live

examstatus — `/ibps-rrb-po-prelims-scorecard-2026/`, feeding the existing CRP RRB-XV result page and the examcentrenearme city pages for the 20 December mains.

## What it is

One dated table of the four dates that matter this week: scorecard and prelims cut-off released 18 December 2026, mains on 20 December 2026, score display closes 25 December 2026, and what a candidate can still do after each one. Plus a score-gap calculator: your prelims marks against the cut-off for your state and category, once IBPS publishes it.

## How to build it

1) Pull the four dates and the 4,256 Officer Scale-I vacancies across 28 RRBs from the IBPS CRP updates page and the 18 December 2026 coverage (Times of India Education, Economic Times, Jagran Josh). 2) Take every cut-off row from the IBPS scorecard PDF, state and category, and label nothing as official that is not in that PDF. 3) Build the clock: days to mains, days to score-display close, and a single line on what closes when. 4) The gap calculator is one subtraction — marks minus the published cut-off for the selected state and category — and it must refuse to compute while the row is marked "not yet published".

**Effort:** about 4 hours, of which half is transcription from the PDF.

## How it makes money

examstatus result and cut-off pages carry the session; the money is the examcentrenearme city page for the mains centre, and the standard exam-day affiliate (travel, stationery, admit-card printing). No paid product.

## Pros

- The dates are confirmed and dated by the conducting body, not a coaching site
- Mains is on 20 December, so the page has a live audience for six days
- A gap calculator is a real computation and nobody in the cluster has one
- Feeds two existing properties at once

## Cons

- Window is seven days; by 25 December the score-display close takes the traffic with it
- The state and category cut-off table that every coaching site reposted carries its own note that the figures are yet to be released — republishing it would be the one mistake that destroys the page
- No centre search, so the near-me cluster gains nothing
- examstatus has zero measured query impressions in the 1 November – 2 December 2026 Search Console window

## The fix — what would make it worth building

Build the clock and the PDF transcription, and hold the gap calculator until the state and category rows exist in the IBPS PDF. Ship it as a dated page that says "score card out, cut-offs in the PDF, mains in two days" rather than as a cut-off table, and re-stamp it daily until 25 December.

## As a reusable asset

The four-row clock is a component, not a page: release date, exam date, display-close date, what closes when. It works for every IBPS, SSC and state PSC result the portfolio will cover.

**Reusable as:** A "result clock" card — four dated rows and a countdown, dropped into any examstatus page

**Revisit after:** 2027-01-20 — the next CRP cycle, when the same four rows come back with new dates

## Carried from the Notion card

- **Compact keywords:** ibps rrb po prelims score card 2026 (Google Trends India, 5,000+ band, 18 Dec 2026, read via glyphsignal.com — third-party estimate) · ibps rrb po cut off 2026 state wise (no volume source) · rrb officer scale 1 cut off (no volume source) · ibps rrb po mains admit card 2026 (no volume source) · rrb po scorecard download link (no volume source)
- **Data needed:** scorecard and cut-off release 18 Dec 2026; prelims 21–22 Nov 2026; result 11 Dec 2026; mains 20 Dec 2026; 4,256 Officer Scale-I vacancies across 28 RRBs, CRP RRBs-XV (Times of India Education, 18 Dec 2026; Economic Times, 18 Dec 2026; Jagran Josh, 18 Dec 2026). State and category cut-offs must come from the IBPS scorecard PDF only.
- **Risk line:** A wrong cut-off destroys the page's only asset. Every row from the IBPS PDF, any coaching-site table labelled unofficial, and never an expected cut-off presented as a qualifying mark.
- **Source trend:** https://www.ibps.in/index.php/crp-updates/
- **Notion card:** https://app.notion.com/p/434d732a925f815d8958e158ab80f40e

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
