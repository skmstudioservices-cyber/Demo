# The ₹1,500 toll local pass — which plaza near you qualifies, and which is excluded

**Verdict given:** SHIP NOW · **Notion score:** 39/45 · **Revival score:** 8/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 20 days

*Parked this run on the tie-break, not on merit. The 2 December build run took the 39-scored NTA date ledger because it ranked first at equal score on window (45 days against this card's 20). The card stays live in the pipeline.*

## Where it would live

tollplazanearme — the site already holds the plaza pages, and the pass is issued against one named plaza, so every plaza page is a landing page for it.

## What it is

The Union government's ₹1,500-a-year local toll pass, announced 27 October 2026 and opened in the Rajmargyatra app on 1 December 2026. ₹1,500 outside municipal limits, ₹3,000 inside, for non-commercial vehicles with a valid FASTag, for a plaza within 20 km of the vehicle owner's address. It is valid at one plaza only, and it is excluded on closed-user-fee plazas and wherever a service road exists. The page is the filter: which of the plazas near me is not excluded.

## How to build it

Take the existing tollplazanearme plaza list, drop closed-user-fee plazas and any plaza with a service road, compute distance from the site's stored coordinates, and render an eligibility card per plaza. The rules block is one table with a PIB citation per row.

6 hours, mostly the plaza filter.

## How it earns

tollplazanearme plaza pages → the /plazas-near-me hub. Local-servicing ads, plus a plaza/NHAI sponsorship enquiry. No paid product yet.

## Pros

- The rule is numeric and checkable: 20 km, ₹1,500, one plaza — a calculator writes itself
- 13 crore FASTags issued (PIB, 27 Oct 2026), so the addressable audience is already tagged
- Every plaza page is a separate landing page for the same intent

## Cons

- Twenty days of life before the story is old
- NHAI decides eligibility plaza by plaza, so the page can only say "check at the plaza"
- No first-party demand evidence: no keyword tool connected, no Search Console rows pulled

## The fix

Do not write a news post. Ship the eligibility filter as a small tool on the plaza pages, and let the pass rules sit underneath as a table. The tool survives the news cycle; the post does not.

## Reuse

A "which toll pass applies to me" checker — the same shape as the NTA date checker: rules in a table, a filter over the site's own records, one computed answer.

## Keywords

toll local pass · fastag local pass apply · rajmargyatra app local pass · annual toll pass 1500 · toll plaza within 20 km of my house · concession pass toll 3000. Demand evidence: no keyword-volume tool is connected and no Search Console rows were pulled for these phrases this run — no figure printed.

## Data needed

Eligibility rules and app launch (PIB, 27 Oct 2026): ₹1,500/yr outside municipal limits, ₹3,000/yr inside; non-commercial vehicle; within 20 km; valid FASTag; one plaza only; excluded on closed-user-fee plazas and where a service road exists. App availability 1 Dec 2026, plazas 1 Nov 2026. Plaza list from the existing tollplazanearme build.

## Risk

Low. Quote PIB and date it. Never state that a named plaza offers the pass — the exclusions are decided plaza by plaza. Say "check at the plaza or in the app". No financial advice.

## Source trend

https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2329077&lang=1&reg=1

## Revisit

2026-12-10 (before the window closes), then 2027-10-27 for the first renewal cycle
