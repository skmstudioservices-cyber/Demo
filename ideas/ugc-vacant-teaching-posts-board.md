# UGC's vacant teaching posts — the faculty recruitment board

**Verdict given:** WEAK · **Original score:** 22/45 · **Revival:** 3/10
**Tier:** T1 · **Window:** 14 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/42bd732a925f819cb8e9d388055b212c

## Where it would live

examstatus — the results and government-job tracker.

## What it is

The UGC asked universities and colleges on 3 December 2026 to fill vacant teaching positions at the earliest. The obvious page is a board of every vacancy: university, subject, posts, last date, apply link. The problem is that the trigger is a policy nudge, not an event — there is no list, no deadline and no single date for an aspirant to search for.

## How to build it

20+ hours, because the data is the work: every state university publishes recruitment on its own page in its own format, refreshed weekly. Cheapest first version is ten universities in one state, hand-collected.

## Effort

22 hours.

## How it earns

examstatus ads and coaching/application affiliate — both weak for a faculty audience that clicks neither.

## Pros

- Dated and sourced: the UGC instruction is in the Akashvani morning bulletin of 3 December 2026
- examstatus already has the stack — Astro, D1, a cron research job — so the marginal build is data, not code

## Cons

- No query shape: aspirants search the named university or the exam name, never 'vacant teaching posts'
- The data does not aggregate — every university is a separate scrape that breaks on its next redesign
- Zero purchase intent and near-zero affiliate value, which is the whole reason examstatus exists

## The fix

Do not build a board. If anything, one evergreen explainer on examstatus — 'why teaching posts stay vacant and which states publish them fastest' — with no per-university table and no deadline claims.

## Keywords

ugc vacant teaching posts · university recruitment 2026 · assistant professor vacancy india. Demand evidence: none sourced this run — no volume figure printed.

## Data needed

UGC circular of 3 December 2026 (via the Akashvani morning bulletin), plus state university recruitment notices.

## Risk

Low on brand safety. The failure is demand shape, not safety: no recurring query, no buying intent.

## Reuse as

A single reference table of the 12 states that publish faculty vacancies in a machine-readable form, kept as a static list rather than a live board.

## Revisit after

2027-06-30

## Source trend

https://newsonair.gov.in/bulletins-detail-category/morning-news/
