# Ration e-KYC state deadline board - every state's date, with the source and the day it was checked

**Verdict given:** PARK (build with a change) · **Notion score:** not carded this run · **Revival score:** 7/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft (spawned by the 29 Nov 2026 build) · **Window when proposed:** 90 days

## Where it would live

rationcardofficernearme - as `/ration-card-ekyc-deadline-by-state/`, the national parent of the Karnataka tool built today (`builds/tools/ration-ekyc-throughput/`). Secondary: examstatus and rationcardofficernearme district pages cross-link it.

## What it is

One table, one row per state: the e-KYC deadline, what happens after it, the portal, the app, and the date the row was last checked. There is no all-India deadline; each state's food department sets its own, and the answer to "what is my last date" is currently scattered across a dozen state orders and a hundred content farms that copy each other and go stale.

The row-level "checked on" date is the whole product. A deadline board that does not show when each date was verified is the thing it is trying to replace.

## How to build it

1. Start from the 36 state/UT food department portals. Each row needs a primary source - a notification, a press release or a department order - not a news report.
2. Where only a news report exists, mark the row "reported, unconfirmed" and name the outlet and date. Never promote a reported date to a confirmed one without the order.
3. One field per row: `deadline | status (confirmed / reported / campaign running / no deadline published) | app | portal | source URL | checked on`.
4. A `Dataset` schema block, a CSV download, and a "last checked" stamp in the page header.
5. Refresh weekly by hand until a Data Collector pass can automate the department portals.

**Effort:** about 10 hours for the first pass of 36 rows, then 1 hour a week.

## How it makes money

It is the national top of the funnel for rationcardofficernearme. Every state row links to that state's district office finder and fair-price-shop map, which is where the traffic monetises (local lead gen and ads). The board itself earns links from journalists and from state-specific blogs that need a citable date.

## Pros

- Every state's date in one place, with provenance - nobody does this well
- Reusable every year, and the refresh is mechanical
- It is the only honest way to answer the query "ration card e-KYC last date", which has no single answer

## Cons

- 36 rows of primary-source verification is real work, and the data decays weekly
- Several states publish no date at all, so the table will have visible holes
- Contested rows are a liability: a wrong date costs someone their ration

## The fix - what would make it worth building

Build it as a **dated, provenance-first table**, not as a news article. The failure mode is a confident table with stale rows. Ship only rows whose source has a date, and print "no deadline published" where that is the truth. Start with the six states that carry the most ration-card beneficiaries and add rows as they are verified.

## As a reusable asset

**Reusable as:** a `Dataset`-marked reference table that any state-specific post can cite, plus a CSV that other sites will copy (with the link back).

**Revisit after:** 2026-12-15 - after the 30 November Karnataka deadline, when the first real "did it stick" evidence exists and the other states' December deadlines come into view.

## Carried from this run

- **Compact keywords:** ration card e kyc last date · ration card ekyc state wise · ration card ekyc deadline [state] · ration card ekyc not done what happens · anna seve app ekyc. Demand evidence: none measured for this board; the Karnataka page it would parent is built on a statewide deadline with press coverage across five outlets between 11 and 22 November 2026.
- **Data needed:** each state's food department notification or press release; the app name (Anna Seve in Karnataka, Mera eKYC / Mera Ration elsewhere); the district office list per state. Known and sourced today: Karnataka 30 Nov 2026 (Daijiworld, 11 Nov 2026); Uttar Pradesh campaign to 30 Dec 2026 with the Additional Commissioner (Supply) saying the process continues after it and no ration will be stopped (ETV Bharat, 14 Oct 2026); Bihar reported as 31 Dec 2026 by a secondary blog only (gofordigitalindia, 6 Nov 2026) and therefore unconfirmed.
- **Risk line:** Medium. A wrong deadline is the only real harm, and it is a serious one. Every row carries its source and the date it was checked; reported dates are labelled as reported; no row says a ration card will be cancelled.
- **Source trend:** https://www.daijiworld.com/news/newsDisplay?newsID=1334970 (11 Nov 2026)
- **Notion card:** none - spawned by the build run of 29 November 2026, not scored as a separate concept

---
*Part of the parked-idea library. Nothing here is a decision to build - it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*

## Revisit after

2027-02-01 — Only Karnataka carried a live date and that date has passed. Re-score once a second state publishes one.

_Re-scored 1 December 2026: revival 7 → 4. Only Karnataka carried a live date and that date has passed. Re-score once a second state publishes one._
