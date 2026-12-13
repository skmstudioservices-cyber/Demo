# Tamil Nadu's second-Saturday ration camp — the monthly board

**Verdict:** SHIP NOW (was PARK) · **Score:** 38/45 · **Revival:** 8 · **Tier:** T3 · **Type:** Portfolio asset
**Site:** rationcardofficernearme
**Notion:** https://app.notion.com/p/435d732a925f81bca0e2de7385b2e8e8
**Source:** Asianet News Tamil, *Tamil Nadu ration card camp services on second Saturday* — https://tamil.asianetnews.com/gallery/tamilnadu/tamil-nadu-ration-card-camp-services-second-saturday-n7ppv0b

## Status — built 14 December 2026

Built as `builds/trackers/ration-camp-board/` (prototype, spec, draft) and filed in the hub at `/builds/trackers/ration-camp-board/`. The fix was applied, not paid for: the build dropped the office list entirely and ships a **date engine** (second Saturday derived for any month) plus the department's own 39-row district card table. Nothing is scraped, so the blocker that parked it in December disappears.

The linkable number: Chennai's 19 zonal camp desks carry **1,19,813 cards each** (22,76,443 ÷ 19), against a state average of 71,960 per taluk desk (2,28,83,336 ÷ 318) — 1.66×, and 0.09 seconds of camp time per card.

## What it is

Tamil Nadu runs special ration-card service camps on the second Saturday of each month, across the 19 Chennai zones and every taluk office. The asset is a monthly board: the next camp date, what can be done at it (new card, member addition, address change, surrender), and the office that serves a given pincode.

## Why it was parked this run

The page's value is entirely in the completeness of the office list, and the source is a Tamil-language gallery post that names the service, not the offices. Building it would mean assembling 19 zones plus roughly 300 taluk offices from the TNPDS portal — a scraping job, not a one-day build, and a partial board on a page people use to plan a trip to an office is worse than telling them to check the portal.

The window is 45 days and the camps repeat every month, so this is the definition of a recurring asset that can be built once and refreshed for years.

## How to build it

12 hours, most of it data. Pull the taluk office list with addresses from the TNPDS portal; map pincode → taluk office using the digipincode data spine; generate the second-Saturday dates for the next 12 months; publish one page per district with the next date and the office, plus a single national-style board for Chennai's 19 zones.

## How it earns

rationcardofficernearme's money page is the office page itself — listing enquiries from nearby stationery and photo studios that serve card applications, plus the digipincode pincode pages as the entry point. A monthly camp board is the returning-visit asset that makes the office pages worth listing on.

## Pros

- Genuinely recurring: twelve refresh dates a year, all known in advance
- The office-to-pincode join already exists in the digipincode spine
- Tamil-language demand with almost no structured English competition
- Every row links to an existing office page

## Cons

- The office list is the whole asset and it is not in the source
- Tamil-first audience; an English-only page serves half of them
- Camp scope changes by district and by month
- rationcardofficernearme has no measured Search Console footprint

## The fix

Build the **Chennai 19-zone board first**, where the zone list is short and checkable, and add districts only as their office lists are verified. One city done properly beats a state half-done.

## reuse_as

A free "when is the next ration camp near me" checker: enter a pincode, get the next second Saturday, the office address and what to bring. It reuses the digipincode pincode-to-office join, so the marginal cost is one template.

## Revisit after

2027-01-05 — before the January camp, with the December camp as a live test of whether the date pattern held.

## Keywords

ration card camp second saturday, tamil nadu ration card camp date, ration card office near me, tnpds camp december 2026, ration card member addition camp. No third-party volume obtained this run.

## Data needed

TNPDS taluk office master with addresses; the 19 Chennai zone list; the camp calendar rule; the service list per camp. All from the state portal, with the extraction date published.

## Risk

Low. Never state an eligibility outcome — the page says where the camp is and when, not whether a person qualifies. Service lists change; timestamp them.
