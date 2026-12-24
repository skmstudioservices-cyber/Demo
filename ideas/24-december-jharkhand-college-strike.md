# Jharkhand's 600 grant-aided colleges on academic strike — four lakh students and no page says which campus is shut (examstatus, WEAK)

**Verdict:** WEAK · **Original score:** 21/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 14 days
**Notion card:** https://app.notion.com/p/440d732a925f81c884b4ee706453479c
**Source trend:** https://www.prabhatkhabar.com/national/24-december-top-20-news-rahul-gandhi-on-mine-accident-cash-crisis (2026-12-24)

## Where it would live

examstatus — a results and status tracker. It is the only site in the portfolio whose job is "is this thing on today".

## What it is

Six hundred grant-aided teaching institutions in Jharkhand are on an academic strike after a 19 December 2026 grant deadline lapsed, affecting about four lakh students; the association has asked for a high-level inquiry (Prabhat Khabar, 24 December 2026). The asset is a district-level "is my institution shut today" table.

## How to build it

1) The union's strike notice and the affected institution list — the hard part, since nobody has published it. 2) One table: district, institution, status, date. 3) A banner that expires when the strike does. 8 hours, most of it the list.

**Effort:** 8 hours.

## How it earns

Nothing today. examstatus has zero query impressions in the last measured window, so there is no money page to feed.

## Pros

- A genuinely undefended question — four lakh students and no list
- The shape (institution status by district) is reusable for every exam cancellation and college closure
- The site already has the cron and D1 plumbing

## Cons

- examstatus has zero Search Console impressions — a build with no demand yet
- The institution list has not been published by anyone; collecting 600 rows is the whole job
- A strike is not a purchase-intent query

## The fix

Do not build for this strike. Once examstatus has its own demand, add an institution-status table as the reusable shape and switch it on for the next closure.

## Reuse as

An institution-status table — district filter, today banner, auto-expiry — reusable for exam cancellations, college closures and result postponements.

## Revisit after

2027-01-31 — after the strike is over, and only if examstatus shows impressions.

## Keywords

jharkhand college strike today; jharkhand grant aided college strike; is my college open tomorrow jharkhand; jharkhand exam postponed. No volume evidence obtained this run.

## Data needed

The lapsed 19 December 2026 grant deadline and the 600 affected institutions (Prabhat Khabar, 24 December 2026); the union's strike notice; the institution list per district.

## Risk

Attribute the strike to the association. No political framing — this is a grant dispute, not an election story.

## Revival score

3/10 — the question is real and undefended, but the host has zero impressions and the institution list does not exist anywhere. Worth keeping for the reusable table shape.

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
