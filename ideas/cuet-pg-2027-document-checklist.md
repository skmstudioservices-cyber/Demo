# CUET PG 2027 is open now — the document checklist that fails at step 2

**Verdict:** PARK · **Original score:** 38/45 · **Revival:** 7/10 · **Tier:** T2 · **Type:** Portfolio asset · **Effort:** 5h · **Window when live:** 68 days

**Where it would live:** examstatus — the CUET PG 2027 hub page. A deadline page with a document checklist is the shape the exam cluster already owns.

## What it is

NTA told CUET PG candidates on 14 December 2026 to fix their Aadhaar, UDID and category certificate before the form opens, and NTA has now started the CUET PG 2027 application process with the papers from 2 March 2027 (Indian Express, 22 December 2026). This is the pre-form checklist page: the registration window, the correction window, the exam dates, and the six documents that stop a candidate at step 2 — Aadhaar, UDID, category certificate, the MeriPehchaan/APAAR link, the photo and signature spec, and the fee.

## How to build it

One static page, one JSON of the dates, an alert signup above the fold keyed to the registration close date. 5 hours. Sources: the NTA advisory of 14 December 2026 and the CUET PG 2027 information bulletin when published.

## How it earns

The examstatus CUET PG hub page (registration → admit card → result → counselling). The conversion is the WhatsApp or email alert on the registration close date. examstatus had zero Search Console impressions in the 1 November – 2 December 2026 window, so this is a demand-building page, not a traffic harvest.

## Pros

- A dated, deadline-driven page — the strongest intent shape in the portfolio's exam cluster
- 'cuet pg 2027 registration updates' reported at 500+ searches and 'cuet pg exam date 2027' at 1,000 (Google Trends IN, 17 December 2026, third-party estimate; trandboli.com and GlyphSignal) — demand is already moving
- NTA's own 14 December 2026 advisory names the three documents that fail candidates, which hands the page its checklist

## Cons

- examstatus has zero measurable Search Console demand, so the page earns nothing on day one
- The registration close date is not in the 22 December report — publishing it unverified would be inventing an official date
- The MeriPehchaan/APAAR step is the failure point, and the page cannot promise it works

## The fix

Publish only the dates NTA has actually published. Leave the close date as "not yet notified" with a link to the portal rather than filling it in. Put the alert signup above the fold so the page earns an email even when the deadline is blank.

## Reuse as

A reusable "documents before the form opens" checklist block that drops into any exam hub page.

## Why it is parked

It lost the tie-break on 26 December 2026. Two cards sat at 38/45 in Draft and neither was overdue; the FASTag Annual Pass break-even (due 27 December) went first on due date. This card is still live and still Draft — nothing about it is weak. It was parked here only so the next run can pick it up without re-reading the whole pipeline.

## Revival

**7/10** — live window, published exam dates, a named checklist from NTA's own advisory. The only blockers are a deadline nobody has published yet and a site with no demand history. Re-score to 8 the day the NTA portal prints a registration close date.

**Revisit after:** 2026-12-27

## Keywords

`cuet pg 2027 registration date`, `cuet pg exam date 2027`, `cuet pg 2027 application form`, `cuet pg 2027 documents required`, `cuet pg correction window 2027`

## Data needed

NTA CUET PG 2027 application open, exam from 2 March 2027 (Indian Express, 22 December 2026); NTA advisory 14 December 2026 on Aadhaar, UDID and category certificate; registration close date and correction window from the NTA portal (not yet verified); the CUET PG 2027 information bulletin for the document and photo specification.

## Risk

Low. Never state an eligibility rule as settled — link the NTA bulletin. Describe the MeriPehchaan/APAAR step, do not promise it works. Never print a deadline the conducting body has not published.

## Source trend

https://indianexpress.com/article/education/today-news-headlines-for-school-assembly-december-23-2026-11016340/ (published 2026-12-23)

## Notion

https://app.notion.com/p/439d732a925f810d901ce671bcb61de1


## 27 December 2026 — BUILT

The window was open, so the parked record became a build. Shipped to the staging hub as `builds/tools/cuet-pg-2027-document-checker/` (index.html, spec.md, draft.md, meta.json) and to `designs/layouts/cuet-pg-2027-document-checker/`.

- Hub: https://skm-lab.pages.dev/builds/tools/cuet-pg-2027-document-checker/
- Close date confirmed: **11 January 2027, 11:50 pm IST** (NTA notice of 21 December 2026; Times of India, Jagran Josh, 22 December 2026). The 22 December report the card was written from gave only the exam start; the deadline is now sourced.
- The failure point moved to step 1: registration runs through a one-time **My NTA Profile** verified through MeriPehchaan / DigiLocker / APAAR (NTA advisory, 14 December 2026; Careers360, 26 December 2026).
- What it computes: readiness score out of 100 on ten weighted documents (two blockers), the fee by category and paper count, the days left, and a photograph / signature file-size pass.
- Publish by 8 January 2027, hard stop 11 January 2027.

---

*Filed by Newsjack Radar on 26 December 2026. A parked idea is not a discarded idea; the record is the asset.*
