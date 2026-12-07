# Board exam 2027 date-change tracker - five boards, one unconfirmed reschedule claim, and a seven-day window

**Verdict:** PARK · **Original score:** 39/45 · **Revival:** 7/10 · **Tier:** T0 · **Type:** Portfolio asset · **Effort:** 5h · **Window when live:** 7 days

**Where it would live:** examstatus - it already keeps a running result clock, and the boards' own datesheets are the same kind of record. No other property in the portfolio has standing on an exam calendar.

## What it is

One row per board: dates announced, any revised dates, announcement date, notice number, source URL, status. CBSE published its 2027 datesheet on 6 November 2026 - Class 12 from 16 February to 9 April 2027, Class 10 from 16 February to 9 March, 26.5 lakh Class 10 and 19.8 lakh Class 12 registrations, all papers at 10:30 am (Indian Express, 6 November 2026). On 3 December a Hindi daily reported a reschedule; no CBSE circular was found on cbse.gov.in as of 4 December 00:00 IST and Hindustan Times was still publishing the 16 February - 9 April schedule. Gujarat published 25 February - 17 March (GSEB, via Indian Express, 2026). JEE Main 2027 Session 2 runs 2-7 April 2027 (NTA), which makes the first week of April a real clash week for a Class 12 science student writing both.

## How to build it

A six-column table plus a clash column (exam date | subject | same-day JEE Main paper | days to the next own paper), refreshed twice a day until 10 December. Static HTML with the refresh stamped; the alert list is a later phase. 4-5 hours.

## How it earns

examstatus hub page - display plus coaching affiliate - and the alert list is the real asset: an email or WhatsApp subscriber list for 'your board changed its dates' is worth more than the page views. No paid product exists yet.

## Pros

- A fixed audience with a hard deadline and a daily check habit
- Every row is an official circular, so the page can be the citation rather than a summary of one
- The clash column (board exam vs JEE Main) is genuinely useful and nobody publishes it
- Cheap to refresh: five boards, two checks a day

## Cons

- The reschedule claim rests on one Hindi daily, uncorroborated - publishing it as fact would be a defamation and trust risk
- examstatus has zero query impressions in the last measured window, so there is no demand base to defend yet
- A seven-day window: the page is worthless the week after the datesheet settles
- Board sites publish PDFs with no stable URL, so link rot is guaranteed

## The fix

Make the page the record, not the rumour: publish only circulars, and give unconfirmed reports their own column with the outlet and the time. Add a 'checked at' stamp twice a day and a change log, so the page earns trust as the place that was right.

## Reuse as

A datesheet-diff tool: paste two PDFs of the same board's datesheet, get the subjects whose dates moved. That is useful every year, for every board, with no news peg required.

## Why it is parked

Window closed: 7 days from 3 December, due 4 December, unbuilt on 8 December. The trigger claim is still unconfirmed, which makes a same-week build the worst possible risk profile - a page asserting a reschedule nobody has confirmed.

## Revival

**7/10** — Seven boards will publish or revise 2027 datesheets between now and February 2027, and every one of those announcements is a dated hook for the same page. The asset is the table, and the table outlives the claim that prompted it.

**Revisit after:** 2027-01-05

## Keywords

`cbse board exam 2027 date sheet`, `is class 10 board exam date changed`, `gujarat board exam new timetable 2027`, `wbchse 2027 exam postponed`, `cbse 2027 datesheet pdf`

## Data needed

Board | dates announced | any revised dates | announcement date | notice number | source URL | status. From cbseacademic.nic.in, gseb.org, wbchse.nic.in circulars, one row per board. Plus the NTA JEE Main 2027 calendar for the clash column. No Search Console export was pulled for examstatus this run.

## Risk

UNCONFIRMED premise. The reschedule claim rests on Bhaskar English, 3 December 2026, republished by Need24; no CBSE circular was found. Publish it as attributed and unconfirmed, never as fact. Never state an official date a board has not published.

## Source trend

https://indianexpress.com/article/education/gujarat-board-ssc-hsc-date-sheet-2027-out-class-10th-12th-board-exam-dates-gseb-org-direct-link-download-pdf-10990989/ (published 2026-12-03)

## Notion

https://app.notion.com/p/42bd732a925f81afafdbdaec139f44e6

---

*Filed by Newsjack Radar on 8 December 2026. A parked idea is not a discarded idea; the record is the asset.*
