# TNRD Village Panchayat Secretary - 2,060 posts, the 18 December close and the 26 December three-district extension (examstatus)

**Verdict:** WEAK · **Original score:** 26/45 · **Revival:** 3/10 · **Tier:** T2 · **Window:** 9 days
**Notion card:** https://app.notion.com/p/439d732a925f81d6adc0d0c54f1a2942
**Source trend:** https://testbook.com/news/tnrd-panchayat-secretary-recruitment-2026/ (2026-12-16)

## Where it would live

examstatus - the dated government-window tracker (Workers + D1 + cron). It is the only property in the portfolio that stores a closing date as data, and this recruitment is a closing date and nothing else. examcentrenearme is the wrong host: it is not in the 83-property Search Console list at all.

## What it is

Tamil Nadu Rural Development and Panchayat Raj Department released the Village Panchayat Secretary notification on 4 December 2026 for 2,060 posts across 37 districts (Testbook, 16 December 2026; Tamilanguide counts 1,999 - the two aggregators disagree). Applications ran 4-18 December 2026, and 12-26 December 2026 for Chengalpattu, Kancheepuram and Tiruvallur. Selection is scrutiny, shortlisting and interview - there is no written exam, so there is no admit card, no centre and no result, which is exactly what the portfolio's exam sites are built to hold.

## How to build it

1) One row per district: vacancies, application window, closing date, apply URL. 2) A 'closes in N days' column driven by the same cron the result clock already uses. 3) A 'not yet notified' state for the shortlist. 4) Re-check the three-district extension on 18 December before publishing. 4 hours, most of it district rows.

**Effort:** 4 hours.

## How it earns

None that converts. examstatus has no affiliate path and no listing product; the value would be habit, not revenue.

## Pros

Real dated government data, free, with a district-level split that no aggregator tabulates cleanly. The three-district extension gives the page a second week of life after the national close, which is unusual and cheap to serve.

## Cons

No written exam means none of the three things the portfolio's exam sites actually own - admit card, centre, result - so the page is a deadline table that Tamil job aggregators publish better and faster. examstatus has zero query impressions in the Search Console window of 1 Nov - 2 Dec 2026, so the host cannot carry a traffic-led asset today. The vacancy count itself is contested between two aggregators.

## The fix

Do not build it for the 18 December close. Build the shape, not the page: a district-level 'closing this week' block on examstatus that any state recruitment can fill, then let this recruitment be its first row if the shortlist stage produces a date. Without a shortlist date there is nothing to hold.

## If it ships as a tool

A district-level 'closing this week' block on examstatus, fed by any state recruitment notification - one template, many recruitments, no new domain.

## Revisit

2027-02-01

## Keywords

tnrd panchayat secretary recruitment 2026 | village panchayat secretary 2060 posts | tnrd apply online last date | tnrd 26 december chengalpattu kancheepuram tiruvallur | panchayat secretary salary level 2. Demand: unmeasured - examstatus has zero query impressions in the Search Console window 1 Nov - 2 Dec 2026, so no volume is printed.

## Data needed

TNRD notification dated 4 December 2026 (tnrd.tn.gov.in): 2,060 posts (Testbook, 16 Dec 2026) against 1,999 (Tamilanguide, 17 Dec 2026) - the official PDF is the only tie-breaker; 37 districts; applications 4-18 Dec 2026; 12-26 Dec 2026 for Chengalpattu, Kancheepuram, Tiruvallur; pay Level 2, Rs 15,900-58,500; selection by scrutiny, shortlisting and interview.

## Risk

Low legal risk, real accuracy risk. Two aggregators disagree on the vacancy count, so print the official figure or both with attribution. Never state a closing date the department has not published, and re-check the three-district extension on the day. No eligibility or coaching advice.

## Revival score

**3/10** — 3/10 - the data is free and dated and the shape is reusable, which is why it is not a 0. It stays low because there is no exam, no result and no measurable demand on the host site: this is a deadline table competing with Tamil job aggregators on their own ground.
