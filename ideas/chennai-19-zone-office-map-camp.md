# The 19 Chennai zonal offices — the address list the camp board deliberately did not build

**Verdict:** PARK · **Score:** 33/45 · **Revival:** 5 · **Tier:** T3 · **Type:** Portfolio asset
**Site:** rationcardofficernearme, Chennai city page
**Notion:** https://app.notion.com/p/435d732a925f81bca0e2de7385b2e8e8
**Source:** https://dipr.tn.gov.in/dipr_api/v1/uploads/tn_govt_press_release/DIPR-PR.NO.1199_-_Food_and_Consumer_Protection_Department_Press_Release_-_Date-08.12.2026.pdf (2026-12-08)

## What it is

Chennai's camps are held at the 19 zonal Assistant Commissioner offices of the Food and Consumer Protection Department (DIPR press release 1199, 8 Dec 2026). Each zone covers a set of wards and holds a known card population. The asset is one table: zone name, office address, wards served, family cards in the zone — and a pin on a map. It is the missing half of the second-Saturday board, which computes the date but hands the address to the office page.

## Why it was parked this run

The address list is not published as a single document; it is 19 separate references at best; Per-zone card counts do not exist publicly, so the table would be date and address only; OSM coverage of zonal Assistant Commissioner offices is unverified this run; rationcardofficernearme still has no measured Search Console footprint.

## How to build it

Nine to eleven hours, and almost all of it is data: find the 19 addresses on the department or GCC site, geocode them, then split the 22,76,443 Chennai cards by zone. The card split is the blocker — the policy note publishes North and South Chennai only, not the 19 zones, so any per-zone count would be an estimate dressed as a fact.

## How it earns

rationcardofficernearme Chennai page: listing enquiries from the stationery, photocopy and photo studios that sit outside these 19 offices and depend on camp-day footfall.

## Pros

- The zone is the search unit for Chennai; 'ration office near me chennai' is the phrase in the card
- Nineteen rows is small enough to verify by hand
- Every row is a map pin, which the near-me cluster already knows how to render
- It completes the asset the camp board had to leave open

## Cons

- The address list is not published as a single document; it is 19 separate references at best
- Per-zone card counts do not exist publicly, so the table would be date and address only
- OSM coverage of zonal Assistant Commissioner offices is unverified this run
- rationcardofficernearme still has no measured Search Console footprint

## The fix

Ship the 19 rows as name, address and map pin with no card counts, and say plainly that the department publishes card totals only at district level. A verified address table with an honest gap beats a full table with an invented split. Build it as a section of the camp board, not as a separate page.

## reuse_as

A zone-to-office lookup that sits inside the camp board as a table, and doubles as the Chennai dataset for the rationcardofficernearme city page. One table, two surfaces, no new template.

## Revisit after

2027-01-20

## Keywords

ration office near me chennai | ration card office chennai zone | assistant commissioner ration office chennai | ration card camp chennai 19 zones. No third-party volume obtained for this set this run.

## Data needed

19 zonal office names and addresses (department or GCC site); ward-to-zone mapping; OSM or Google geocode per address. Not needed and not available: per-zone card counts.

## Risk

Low, but do not invent a per-zone card split. Publishing an estimated zone count as a fact would put a wrong number in front of people deciding whether to travel. Address errors are the real risk — verify each one against a government page, not an aggregator.

## Revival score

5 - a real gap and a short list, held back by the absence of a published address document and by the fact that the board already ships without it. Rises to 7 if the 19 addresses turn out to be listed on one department page.
