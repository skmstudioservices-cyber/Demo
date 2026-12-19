# West Bengal Madhyamik and HS 2027 — the timetable is approved, the centre is not

**Verdict:** PARK · **Score:** 38/45 · **Revival:** 8 · **Tier:** T2 · **Type:** Portfolio asset
**Site:** examstatus (primary), examcentrenearme (centre pages)
**Notion:** https://app.notion.com/p/428d732a925f81aab42beda92d5a1bc8
**Source:** Indian Express, *West Bengal Madhyamik, HS board exams likely to be deferred by 2 weeks* — https://indianexpress.com/article/education/west-bengal-madhyama-hs-board-exams-likely-to-be-deferred-by-2-weeks-10970934/

## What it is

The West Bengal boards approved the 2027 routine on 3 December 2026: Madhyamik from 2 to 16 March, HS from 19 March to 12 April. Two dates, about 20 lakh candidates, and no page in the portfolio that holds them.

The page would be a study-day budget rather than a countdown: days from today to the first paper, minus Sundays and the notified holidays, and the number of usable days per subject once the paper gaps are laid out. A countdown is a widget; a study-day budget is a decision aid.

## Why it was parked this run

Not a window problem — a data problem. The 3 December approval gives the outer dates, not the day-wise subject routine. A study-day budget needs the per-subject paper dates, and publishing a budget against dates WBBSE has not published is the exact thing the portfolio's brand-safety line forbids ("never state an official date the conducting body has not published"). The build would have shipped with half its arithmetic resting on assumed dates.

The window is 90 days, which is the longest of any card that scored 38 or above this run. Nothing is lost by waiting for the routine.

## How to build it

6 hours, in this order: pull the approved routine from the WBBSE notification (not from news reports of it); list the holidays from the state government's 2027 holiday list; compute usable study days between the announcement date and each paper; then the paper-gap table. The calculator is `usable = calendar_days − sundays − listed_holidays`, and `per_subject = usable ÷ papers`. If the day-wise routine is not out by 15 January 2027, ship the two outer dates and the gap arithmetic only, with the subject table marked "awaited".

## How it earns

examstatus has zero query impressions in the 1 Nov – 2 Dec 2026 Search Console window (portfolio.md, 5 Dec 2026), so this is a demand-creation build, not a demand-defence build. Revenue is the coaching and test-prep affiliate on the result and cutoff pages, plus the centre-city stay board on examcentrenearme. Do not plan traffic on it; plan authority.

## Pros

- Two dates and 20 lakh candidates, and no credible page holding them
- The 90-day window is the longest of any high-scoring card this run
- It recurs annually, so the same page earns again every March
- The arithmetic is trivial and needs no external feed

## Cons

- The subject-wise routine is not public yet
- examstatus has no measured demand
- examcentrenearme is not in the 83-property Search Console list at all
- Bengali-language intent is likely under-served by an English page, and the portfolio has no Bengali surface

## The fix

Build it on the dates that exist — the two outer windows — and add the subject table the day WBBSE publishes it. Label the page "routine awaited" until then. The fix is to stop treating a missing routine as a blocker for a page whose first job is to say when the exams start.

## reuse_as

A free "days left to study" calculator for any state board, fed by a small table of approved 2027 routines — Gujarat, Maharashtra, Tamil Nadu and Bengal already have theirs published. One page, many boards, same arithmetic.

## Revisit after

2027-01-15 — early enough to build before the March papers, late enough for the day-wise routine to be out.

## Keywords

madhyamik 2027 exam date, west bengal board exam 2027 routine, hs 2027 exam date, madhyamik 2027 routine pdf, wbbse 2027 exam schedule, madhyamik study plan 2027. No third-party volume obtained this run.

## Data needed

WBBSE and WBCHSE approved routine (3 December 2026); West Bengal government holiday list 2027; candidate counts from the boards' own announcements. No figure without the board's document behind it.

## Risk

Low on brand safety, medium on accuracy: the entire page is dates, and a wrong date is the only way it fails. Cite the board notification, never a news report of it, and timestamp the page against the routine it used.

## Re-scored 19 December 2026

Tied at 38/45 and lost the tie-break to a T0 story with three days of coverage left. It stays the better page of the two: the dates are 90 days out, the audience is large and the centre search is real. The reason it waited is that WBBSE and WBCHSE have not published the subject-wise routine, so the table would carry a proposal, not a notification. Build it the week the routine appears, not before.
