# Super TET 3 December — the one-day centre board

**Verdict given:** PARK · **Original score:** 28/45 · **Revival:** 4/10
**Tier:** T0 · **Window:** 1 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/42ad732a925f81fead1ff035e870d0d7
**Parked on:** 2026-12-03, in the 00:04 IST radar run.

## Where it would live

examcentrenearme — built for exactly this query shape, but running on sample data rather than a real centre list.

## What it is

The UP Super TET written examination was held on 3 December 2026, and on exam morning the only query that matters is 'where is my centre and how long does it take to reach'. examcentrenearme is built for that question but holds sample data, so it cannot answer it.

## How to build it

Needs the published UPESSC centre list per exam, district-wise counts, and a reach-time estimate from the candidate's city. The build is trivial; the data is the whole job and it is per-exam.

**Effort:** 4 hours.

## How it earns

examcentrenearme. No offer behind it, because the site is not yet a real dataset.

## Pros

- The query shape is one the site was designed for
- Exam-day reach-time is genuinely under-served by every coaching site
- The template is reusable across every teacher-exam cycle

## Cons

- Window 1 day — the exam is today, so anything built now serves a past event
- The real centre list is not in the repo and must be gathered per exam
- A teacher-exam centre index card and a TG TET centre board already exist, so a Super TET card risks duplicating a shape that is already carded

## The fix

Do not build Super TET. Build the template once, on TG TET (3–15 January 2027), where a card already exists, and let it carry every subsequent teacher exam.

**reuse_as:** The centre-board template itself — exam name, date, district, centre count, reach time — reused for every TET and state exam.

**revisit_after:** 2027-01-03 — when the TG TET board goes live, to check the template against a real centre list

**Revival reason:** Revival 4: the shape is good and reusable, but this specific exam has passed and the reusable version is already carded as TG TET.

## Keywords

super tet exam centre · super tet 2026 exam date · exam centre near me · up assistant teacher exam centre. Demand evidence: none — examcentrenearme returned no Search Console rows for 1 Oct – 30 Nov 2026 and runs on sample data.

## Data needed

The published centre list for Super TET (UPESSC), district-wise counts, and the exam-day timing. None of it is in the repo.

## Risk

Exam logistics only. No prediction, no coaching, no cut-off speculation. A wrong centre is a missed exam — every row needs the official source and its date.

## Source trend

https://www.shikshasphere.com/exams/calendar
