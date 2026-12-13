# The admit-card board — RVUNL JE and the 10K-search IBPS cluster (examstatus / examcentrenearme)

**Slug:** `rvunl-ibps-admit-card-board-window-closed`
**Verdict:** WEAK (window closed, not idea dead) · **Original score:** 39/45 · **Revival:** 5/10
**Tier:** T0 · **Window:** 6 days · **Type:** Portfolio asset · **Status:** Draft
**Due date was:** 27 November 2026 · **Parked:** 13 December 2026
**Notion card:** https://app.notion.com/p/424d732a925f8107b2bfc633071d1c87
**Source trend:** https://timesofindia.indiatimes.com/education/news/rajasthan-cet-12th-level-admit-card-2026-hall-tickets-from-november-26-exam-from-december-1-check-download-steps/articleshow/135991987.cms (Times of India, November 2026)

## Where it would live

`examstatus` (the running result and admit-card clock, Workers + D1 + cron) as the board itself, with `examcentrenearme` carrying the Rajasthan CET centre pages underneath it. Two properties, one query set — the board answers "is it out", the centre page answers "where do I go".

## What it is

A single page holding every live admit-card release for the week: IBPS RRB Clerk PET (released 27 November 2026, download at ibps.in), IBPS PO Mains, RVUNL JE, SBI PO Mains. One row per exam — released / not released, the official download link, the exam date, and the centre page underneath. The value is freshness, not depth: the page is worth reading only while the releases are still breaking.

## Why it is parked rather than built

- The window was six days and closed on 27 November 2026. A board built on 13 December is a board about three weeks ago; the searches have moved to the next cycle.
- It needs a daily refresh to be worth anything, and `examstatus` has zero query impressions in the 1 November – 2 December 2026 Search Console window (portfolio file, 5 December 2026). A daily-refresh board on a property with no measured demand is a maintenance bill with no reader.
- The demand evidence that existed was a Google Trends breakout — a third-party estimate for one evening, not a measured query set.

## How to build it

1) One D1 table: exam, conducting body, admit-card release date, exam date, official URL, centre-page slug, last-checked timestamp. 2) A cron that re-checks the six official board pages and stamps `last-checked`. 3) The board page reads that table and prints the stamp — a board that shows when it was last checked is trusted; one that does not is assumed stale. 4) Centre pages on `examcentrenearme` for the districts the board's exams use.

**Effort:** 8 hours for the board and cron; 4 more for the centre-page links.

## How it earns

Admit-card traffic converts to two things: a result-alert email list (the durable asset) and test-prep affiliate. Neither pays much per visit. The real money page is the centre page — a candidate searching "exam centre near me" the night before an exam is a hotel and travel lead, which is why `examcentrenearme` carries it.

## Pros

Recurring and predictable: IBPS, SBI, RVUNL and the state boards publish on a calendar. A working board earns the same traffic every cycle without new research. The data is public and the refresh is mechanical.

## Cons

Perishable within days. Exam pages attract scam traffic — mirror sites and paid "direct link" resellers — so the page must link only official board domains and say the admit card is provisional. `examstatus` has no measured demand yet. The board competes with every coaching site's "direct link" page, which will always be faster and worse.

## The fix

Build the **board template and the cron**, not this week's rows. The template is the asset: a D1 table, a last-checked stamp, official-link-only discipline, and a centre-page join. Then the board is live for every cycle without a new build — and the first cycle it runs, the freshness is free.

## Reuse

`reuse_as`: a generic "is it out yet" board — admit cards, results, answer keys, counselling dates — driven by one table and one cron. It ports to any dated release calendar the portfolio already tracks (examstatus, and the 1 January 2027 rule-change index on bharatlive).

## Keywords

`ibps rrb clerk pet admit card` · `ibps po mains admit card` · `ibps rrb clerk pet date 2026` · `ibps admit card download link` · `rvunl je admit card` · `sbi po mains admit card`. Demand evidence: Google Trends India showed "ibps po mains" as a breakout on 27 November 2026 (Trends24 / Google Trends IN — third-party estimate, not a measured query set).

## Data needed

One row per exam: conducting body, admit-card release date, exam date, official download URL, centre-page slug, last-checked timestamp. Sources: the official board domains only (ibps.in, rvunl.com, sbi.co.in), re-checked by cron.

## Risk

Medium. Exam pages attract scam traffic: link only official board domains, never a mirror or a paid "direct link" reseller, and state that the admit card is provisional. No speculation about cancellations or paper leaks.

## Revisit

**2027-02-01**, ahead of the next mains admit-card cycle. Build it then only as the template-and-cron above, and only if `examstatus` has measurable impressions by that date — otherwise the board is a maintenance bill with no reader.
