# The rate calendar — every dated rate event from today to the 5 February 2027 MPC (skmtools)

**Verdict:** WEAK · **Original score:** 38/45 · **Revival:** 4/10 · **Tier:** T1 · **Window:** 55 days

**Notion card:** https://app.notion.com/p/431d732a925f81768369f0cc6bc2d389

**Source trend:** https://www.rbi.org.in/SCRIPTs/BS_PressReleaseDisplay.aspx?prid=64116 (2026-12-04)

## Where it would live

skmtools.

## What it is

A single dated table: the RBI Monetary Policy Statement of 4 December 2026 (repo 6.00%, SDF 5.75%, MSF and Bank Rate 6.25%, minutes 18 December 2026, next MPC 3-5 February 2027, all from rbi.org.in), the FOMC statement of 9 December 2026 (4.00-4.25%, 12-0, median dot 4.6% for end-2027, from federalreserve.gov), and every bank forecast in between, each labelled with the bank that made it.

## How to build it

4 hours. It is a table and a countdown, nothing more.

**Effort:** 4 hours

## How it earns

skmtools EMI calculator and the SKM-Studio tools page: calendar row -> EMI delta calculator prefilled with the new repo rate -> audit enquiry block.

## Pros

Every input is first-party and dated, so it can never be wrong about a date. Cheap. It refreshes itself every six weeks by design.

## Cons

It is a calendar, not an argument — the page cannot compute anything the reader did not already know, so it fails the 'prints its own arithmetic' test that the skmtools surface is built on. Worse, the portfolio already has emi-repricing-clock and real-rate-board doing the same job with actual arithmetic, so this would cannibalise two existing builds rather than add a third.

## The fix

Do not build it as a page. Fold the three dates (18 Dec minutes, 3-5 Feb MPC, the FOMC path) into the existing real-rate-board as a dated footer strip, and let that page keep the traffic.

## What it becomes

**reuse_as:** A six-row dated strip appended to real-rate-board and emi-repricing-clock. Not a page, not a tool — a footnote with dates.

**Revisit after:** 2027-01-25

## Keywords

next rbi policy date; emi increase 2027; home loan interest rate 2027; fed rate hike india impact; repo rate 6 percent emi; rbi mpc minutes 18 december — no volume figure obtained from any named source

## Data needed

RBI Monetary Policy Statement 4 Dec 2026 (repo 6.00%, SDF 5.75%, MSF/Bank Rate 6.25%, minutes 18 Dec 2026, next MPC 3-5 Feb 2027); FOMC statement 9 Dec 2026 (4.00-4.25%, 12-0, median dot 4.6% end-2027); bank forecasts as reported by Economic Times 7 Dec 2026 — SBI/Nomura/HSBC at 6.00%, Axis/BofA/IndusInd at 6.50%.

## Risk

No forecast presented as fact; every projection labelled with the bank that made it. Not investment advice. Never state a date RBI has not published.

## Why this revival score

Weak because the portfolio already has two better versions of it. Revive only as a dated strip inside real-rate-board, which is a one-hour job, not a build.
