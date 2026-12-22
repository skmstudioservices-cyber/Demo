# JEE Main 2027 Session 2 — the three-deadline board (WEAK, 28/45, revival 5)

**Verdict:** WEAK · **Original score:** 28/45 · **Revival:** 5/10 · **Tier:** T2 · **Window:** 43 days
**Site it would live on:** examstatus (secondary: examcentrenearme)
**Notion card:** https://app.notion.com/p/43ed732a925f81599a43d2bf065b0daf
**Source:** NTA, JEE (Main) 2027 Information Bulletin, 24 October 2026 — https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/202610241890224107.pdf

## What it is

One page that carries the three separate dates a JEE Main 2027 Session 2 candidate has to hit, in the order they hit them: the form opens 5 January 2027, it closes 3 February 2027, and the late-fee door shuts 7 February 2027. Then the correction window 8–10 February, the city intimation slip on 12 March, the admit card on 25 March, and six exam days from 2 April 2027. The late-fee step is a flat additional ₹500 over the category fee, and it is the step candidates miss.

## How to build it

Read the NTA bulletin's "Important Information and Dates at a Glance" table, take the seven Session 2 rows, and render one table with a source date on every line. No feed, no scrape. Five hours, most of it checking the fee slabs.

Better version: **the late-fee calculator.** Type your category, and it prints the fee today, the fee from 4 February, and the days left. A calculator earns the visit. A list of dates does not.

## How it earns

examstatus JEE Main 2027 deadline page → bulletin-day alert signup → examcentrenearme centre pages once the 12 March city slip prints. There is no proven money page underneath: examstatus had **zero query impressions** in the 1 Nov – 2 Dec 2026 Search Console window, and examcentrenearme is not in the 83-property list at all.

## Pros

- Every date is official, exact and printed by the body that runs the exam.
- The three-deadline shape (open / close / late fee) is the one candidates get wrong, so the page has a reason to exist beyond a calendar.
- examstatus is already built for exactly this shape — a dated record with a clock.
- Six exam days and a 43-day window give plenty of runway to ship calmly.

## Cons

- No measured demand on either host site. This is the same reason the HPRCA (25), UKMSSB (19) and BSF (24) registration cards were never built.
- No link magnet. Nobody cites a registration deadline page, so it earns no authority.
- Near-duplicate of the existing **NTA entrance board** card, which already carries RIMC, RMS, ACC, NIFT, SHRESHTA, Sainik and CMAT.
- NTA prints every date as tentative, so the page needs a date-change tracker bolted on or it will go stale silently.

## The fix

Do not build a standalone page. Either ship the NTA entrance board with JEE Main Session 2 as three dated rows, or build the **late-fee calculator** instead of the date list. The calculator is the real idea; the deadline table is a component of it.

## Reuse as

A shared **late-fee calculator** component across every exam card the portfolio holds — JEE Main, NEET, CUET, CLAT, state TETs. One widget, parameterised by fee slab and late-fee date, dropped into each exam page. That is how a pile of thin deadline pages becomes one tool with a job.

## Revisit after

**20 January 2027** — when Session 1 results land and Session 2 traffic actually starts. Also revisit the moment the NTA entrance board card reaches In build, because then this folds in and does not need its own page.

## Keywords

`jee main session 2 registration last date` · `jee main 2027 session 2 form` · `jee main session 2 registration 2027` · `jee main 2027 april session application` · `jee main session 2 late fee date` · `jeemain.nta.nic.in session 2 login`

No volume figure was obtained this run and none is printed. The only demand evidence on file is negative: examstatus has zero query impressions in the 1 Nov – 2 Dec 2026 window.

## Data needed

Session 2 application 5 Jan – 3 Feb 2027 (11:50 pm) · late-fee window 4–7 Feb 2027, +₹500 · correction 8–10 Feb · city slip 12 Mar · admit card 25 Mar · exam 2, 3, 4, 5, 6, 7 April 2027. All from the NTA bulletin of 24 Oct 2026. Still missing: the Session 1 result date and the category-wise fee slab.

## Risk

Every date in the bulletin is printed as tentative. Never state a date NTA has not printed, and never state a Session 1 result date before it is notified. No coaching-fee, rank-guarantee or eligibility advice — link to the bulletin. The 2026 NEET paper-leak matter is a criminal proceeding and does not belong on this page.
