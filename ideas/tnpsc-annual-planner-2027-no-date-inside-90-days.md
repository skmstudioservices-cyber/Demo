# TNPSC 2027 planner — seven exams, seven notification dates, none inside 90 days (examstatus)

**Verdict given:** PARK · **Notion score:** 24/45 · **Revival score:** 5/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 117 days

## Where it would live

examstatus, the only portfolio site that already publishes dated state-commission calendars. It is the right host and a weak one: examstatus has zero query impressions in the 1 Nov – 2 Dec 2026 Search Console window, so this is a build with no demand yet rather than a site defending demand.

## What it is

TNPSC released its annual planner for 2027 on 8 December 2026 (Careers360 and DT Next, 8 December 2026). Seven examinations, each with a notification date and an exam commencement date:

| Exam | Notification | Exam begins |
|---|---|---|
| Combined Technical Services (Diploma/ITI) | 5 Apr 2027 | 20 Jun 2027 |
| Assistant Public Prosecutor Grade-II (Prelim) | 20 May 2027 | 8 Aug 2027 |
| CTS (Non-Interview Posts) | 21 Jun 2027 | 5 Sep 2027 |
| Group I Services (Prelim) | 14 Jul 2027 | 3 Oct 2027 |
| CTS (Interview Posts) | 18 Aug 2027 | 6 Nov 2027 |
| Group IV Services | 22 Sep 2027 | 11 Dec 2027 |
| Group II and IIA (Prelim) | 20 Oct 2027 | 8 Jan 2028 |

Not one of those dates falls inside the 90-day window that ended 9 March 2027, which is the whole reason this is parked rather than built.

## How to build it

1. Transcribe the seven rows from the planner PDF into a JSON file.
2. Render one table sorted by notification date, with a countdown that flips on its own.
3. Add a this-year-vs-last-year column from TNPSC's 2026 planner.
4. Email capture on the next notification.

**Effort:** about 5 hours, most of it transcribing and checking the PDF against the press coverage.

## How it makes money

Indirectly. examstatus earns on notification, cutoff and result pages; the planner is the top of that funnel and the email list is the asset. No ads and no affiliate on the planner itself.

## Pros

- Every date comes from the commission's own PDF, so there is nothing to get wrong
- The table repeats every year with a new PDF, so it becomes a T3 page after the first build
- Same build as the MPESB 2027 calendar card already in the pipeline — one template, two states
- Demand for 'tnpsc group 1 notification 2027' starts about six weeks before the notification, which is a known and plannable date

## Cons

- No date inside 90 days, so there is no window to build against this quarter
- examstatus has no measurable Search Console footprint at all
- TNPSC says the planner may be revised, so every date needs a tentative label
- Vacancy counts — the number people actually search for — are not in the planner

## The fix — what would make it worth building

Build in the last week of February 2027, three to four weeks before the 5 April notification, and lead with the countdown rather than the table. Do it as the second page on the MPESB 2027 template, not as a new build.

## As a reusable asset

**Reusable as:** A seven-row dated table any Indian state-commission page can embed, plus a countdown widget that reuses the examstatus date clock.

**Revisit after:** 2027-02-20

## Carried from the Notion card

- **Compact keywords:** tnpsc annual planner 2027; tnpsc group 1 notification 2027; tnpsc group 4 exam date 2027; tnpsc group 2 exam date; tnpsc 2027 exam calendar pdf. No first-party rows and no third-party volume figure obtained this run — none printed.
- **Data needed:** 1) The seven notification and exam-commencement dates from the TNPSC annual planner 2027 PDF on tnpsc.gov.in, released 8 December 2026. 2) Each exam's post count, which TNPSC says comes only with the individual notification. 3) Last year's TNPSC cycle dates for the comparison column. MISSING: vacancy counts.
- **Risk line:** Pure calendar data from the commission's own PDF. Mark every date tentative — TNPSC says the planner may be revised. No eligibility, syllabus or coaching advice. Never print a date the commission has not published.
- **Source trend:** https://news.careers360.com/tnpsc-annual-planner-2027-out-tnpsc-gov-in-group-1-2-4-technical-services-exam-dates-notification-recruitment-updates (2026-12-08)
- **Notion card:** https://app.notion.com/p/431d732a925f81f1a5dfda61a44c3751


---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
