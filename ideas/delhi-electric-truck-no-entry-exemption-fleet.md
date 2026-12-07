# Delhi's electric-truck exemption - a fleet page on a consumer charger site

**Verdict given:** WEAK · **Original score:** 28/45 · **Revival:** 3/10
**Tier:** T2 · **Window:** 10 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/42fd732a925f8147a5a9fdc30e6588ba

## Where it would live

EVchargersnearme - but it does not fit there. That site answers "where do I charge my car" for a phone user on the move. This is a fleet operator deciding whether to register a truck before March 2027.

## What it is

Delhi will let medium pure-electric trucks registered between July 2026 and March 2027 use no-entry hours for ten years (Indian Express roundup, 6 December 2026). The page would pair the no-entry windows a qualifying truck may now use with the chargers that can actually serve a 7.5-tonne vehicle.

## How to build it

Two columns, one hard. The no-entry windows come from the Delhi traffic police and transport department. The charger column needs kW and connector type per site, and most OpenStreetMap charger records carry neither - so the useful version needs a survey the portfolio cannot run.

**Effort:** 20 hours, mostly the charger data.

## How it earns

Weakly. A fleet lead has no route into a consumer charger page, and no commercial-vehicle advertiser is on the books.

## Pros

- A dated, ten-year policy window that almost nobody has mapped
- Fleet operators are high-value readers if a lead product ever exists
- The exemption is unusual enough to earn a citation from a trade publication

## Cons

- The policy is sourced to a news roundup, not the notification
- Angle fit 2/5: wrong reader, wrong device, wrong intent
- EVchargersnearme has no measurable Search Console footprint (1 Nov - 2 Dec 2026)
- Charger power ratings, the column that matters, are not in the data

## The fix - what would make it worth building

Read the Delhi transport department notification first. If it holds, ship a plain text-and-table page listing the corridors and hours, and drop the charger column entirely - the honest version is shorter than the ambitious one.

## As a reusable asset

A one-screen reference: "which Delhi no-entry windows now accept a medium electric truck". Useful to a logistics manager, cheap to keep current, and a natural add-on to a future commercial-vehicle property.

**Reusable as:** a Delhi no-entry window reference table for qualifying e-trucks

**Revisit after:** 2027-03-31

## Carried from the Notion card

- **Compact keywords:** delhi electric truck no entry hours; medium electric truck delhi exemption; ev truck charger delhi; commercial ev charging near me. Demand evidence: none measured - EVchargersnearme has no measurable Search Console footprint in the 1 Nov - 2 Dec 2026 window, and no third-party volume was sourced.
- **Data needed:** Delhi transport department notification for the 10-year exemption on medium pure-electric trucks registered Jul 2026 - Mar 2027; current no-entry windows; charger records with kW and connector type. Columns: corridor, no-entry window, truck class allowed, nearest charger, charger kW, source + date.
- **Risk line:** low brand-safety risk, high accuracy risk: the policy is sourced only to a news roundup. Publish nothing until the notification is read, and never assert a charger can serve a truck without a kW rating on record.
- **Source trend:** https://indianexpress.com/article/education/today-news-headlines-for-school-assembly-07-december-2026-escaped-tiger-traced-in-chennai-polio-survivor-wins-wheelchair-race-10994102/ (2026-12-06)
- **Notion card:** https://app.notion.com/p/42fd732a925f8147a5a9fdc30e6588ba

---
*Part of the parked-idea library. Nothing here is a decision to build - it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
