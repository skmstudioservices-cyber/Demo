# The cold-wave school closure board — which districts shut schools tomorrow

**Verdict given:** PARK · **Original score:** 27/45 · **Revival:** 4/10
**Tier:** T1 · **Window:** 30 days · **Type:** New niche · **Notion:** https://app.notion.com/p/43fd732a925f81df8a89db045db05d56

## Where it would live

NEW NICHE — an education-news or district-news property. examstatus is an exam and result tracker; forcing a school-closure board onto it would break the site's promise to a candidate looking for a hall ticket. No other property in the portfolio has a school audience.

## What it is

A district × date table answering one question the evening before: is my child's school shut tomorrow. Uttar Pradesh shut schools in three districts on 17 December 2026 under a cold wave, with 21 districts on orange alert (Business Today, 17 Dec 2026), and IMD's dense-fog and cold-day warnings ran to 25 December 2026 for east UP and Bihar (Business Today, 20 Dec 2026).

## How to build it

1. A district list per state, each row carrying the collector's order text, the order's timestamp, and a link to the notice image or PDF.
2. A 7 pm refresh discipline — the orders land the evening before, which is also when the search happens.
3. An optional SMS or WhatsApp alert for a saved district.
4. Five hours to build; the daily refresh is the real cost.

## Effort

5 hours, plus a daily evening refresh through the season.

## How it earns

Nothing directly. No education surface in the portfolio has demand for it, and a school-closure board does not route to a purchase.

## Pros

- The search arrives at a fixed hour, the evening before, with an unambiguous answer
- The underlying data is official and dated
- It recurs every winter in the same districts

## Cons

- Angle fit 2/5 — no education host
- The data has no feed: collector orders are images and PDFs, so the refresh cannot be automated cheaply
- A wrong entry is a child at a shut gate, which is the worst failure mode in the portfolio

## The fix

Do not build it as a page. If an education property ever exists, build it as an alert service first and a page second — the alert is the product and the page is the archive.

## Keywords

school closed tomorrow / school holiday today up / cold wave school holiday list / up school bandh kal — demand evidence: none measured. examstatus has zero query impressions in the 1 Nov – 2 Dec 2026 window and is not a schools surface.

## Data needed

District collector closure orders for UP, Bihar and Delhi with timestamps. IMD sub-division warnings: east UP very dense fog 20–25 December, west UP 20–21 and 24–25 December, Bihar dense fog to 25 December (Business Today, 20 Dec 2026). Minimum temperatures by IMD station. The 21 UP districts under orange alert and the three districts that shut schools on 17 December 2026.

## Risk

High. A wrong closure date is a direct harm to a child's day and, in exam season, to an exam. Every row must name the issuing district and the order timestamp, and the page must state that it is not an official notice.

## Reuse as

A district-warning reference table: which authority closes schools, at what temperature or visibility threshold, and where the order is published — a one-page explainer that is useful even without live orders.

## Revisit after

2027-11-15 — the start of the next cold-wave season. If no education property exists by then, never.

## Revival reason

Revival 4 — real seasonal demand and official data, but no host, no feed, and the highest error cost of anything in this library. It needs a property, not a page.
