# The 99-service wall chart — a printable one-page reference table

**Verdict:** PARK · **Original score:** 28/45 · **Revival:** 6/10
**Tier:** T0 · **Window:** 365 days · **Type:** Portfolio asset
**Notion card:** https://app.notion.com/p/437d732a925f81ecac42cdea476b8064
**Source trend:** [Delhi government sets delivery deadline for 99 public services — Indian Express, 15 Dec 2026](https://indianexpress.com/article/cities/delhi/delhi-government-delivery-deadline-99-public-services-11006022/)

## Where it would live

`rationcardofficernearme`, at `/delhi/99-services/` — a printable A4 reference table, linked from every Delhi city page.

## What it is

One sheet, 99 rows: department, service name, notified time limit in days, designated officer, appellate authority. The notification of 14 December 2026, set in type and made printable. Not an explainer — a wall chart someone pins above a counter.

## How to build it

1. Wait for the IT department to publish the notification's schedule (the 99 rows with limits and officers).
2. Transcribe all 99 rows into a single JSON file in the page. 3 hours of data entry, verified row by row against the schedule.
3. A print stylesheet: A4 landscape, 8pt rows, department groups with a rule between them.
4. No computation. This is the reference half of the deadline clock, and should ship as a second tab on the same page rather than its own URL.

**Effort:** 4 hours after the data exists. **Cannot start before the data exists.**

## How it earns

- Email capture: "send me the chart when the schedule publishes" is the single strongest capture offer on the site.
- Links: a printable government-services chart is the kind of thing a CSC operator, an NGO help desk and a municipal office link to.
- Internal: it makes the deadline clock the entry point and the chart the depth, which raises time on page across both.

## Pros

- Zero editorial risk: it is transcription.
- Genuinely useful to a person who files applications for others all day.
- The only version of the 99 that a citizen can hold.

## Cons

- The 93 missing day-counts are the entire product, and they are missing.
- A 99-row table is not a page anyone reads on a phone.
- Once three sites republish the schedule, the chart is a commodity.

## The fix

Publish the day the schedule is gazetted, not before. Set a check for the Delhi Gazette and the IT department's notification page; the build is a day's work once the rows exist.

## Reuse as

A free reference table plus a print button — the reference half of the deadline clock. Also a one-page PDF handout for NGO service centres, which is a distribution channel rather than a page.

## Keywords

`delhi 99 services list` · `delhi time bound services list pdf` · `delhi right to service act 2026 services list` · `delhi service time limit chart`

## Data needed

All 99 rows. Source: IT department notification, 14 December 2026. Only six day-counts are in press reporting (Indian Express 15 Dec 2026; Hindustan Times 14 Dec 2026; The Statesman 14 Dec 2026).

## Risk

Low. Pure transcription of a public notification. The risk is fabrication, not defamation — no row may be inferred from a department count.

## Revisit after

**15 January 2027**, or immediately if the schedule is gazetted sooner.

**Revival reason (6):** the asset is certain to be wanted and costs four hours, but it is blocked on a document nobody controls. Six, not nine, because there is no way to force the trigger.
