# The Aadhaar MBU school-camp calendar by district - free till 30 September 2027, and nobody publishes the camps (aadhaarcenternearme)

**Verdict:** WEAK · **Original score:** 26/45 · **Revival:** 4/10 · **Tier:** T2 · **Window:** 280 days
**Notion card:** https://app.notion.com/p/43dd732a925f81888628e3f9053f8dbc
**Source trend:** https://www.pib.gov.in/PressReleasePage.aspx?PRID=2339037&lang=2&reg=48

## Where it would live

aadhaarcenternearme, as a second tab on the fee table page - not a page of its own. The centre pages already answer 'where'; this answers 'when'.

## What it is

Parent enters the child's date of birth; the tool says whether the age-5 or age-15 Mandatory Biometric Update is due, whether it is still free (5-17 until 30 September 2027), and which of the three channels applies: the school camp, an Aadhaar Seva Kendra, or an authorised centre. The district layer is a static list of Aadhaar Seva Kendras from the existing near-me data, with no claim about camp dates.

## How to build it

One page, one date input, a lookup table of the four fee windows from the UIDAI fee schedule, and a link strip to the nearest Aadhaar Seva Kendra from the existing dataset. No external feed.

**Effort:** 4 hours.

## How it earns

aadhaarcenternearme centre pages (display ads). No lead-gen until traffic is proven - the property has no measurable Search Console footprint.

## Pros

The free window is a hard date (30 September 2027) that parents search before school admissions season. UIDAI has made the update mandatory at two ages, so the query recurs for every child twice.

## Cons

The obvious version - a camp calendar - needs data that does not exist. Three other Aadhaar cards already exist in the pipeline, so this competes for the same build slot.

## The fix

Drop the calendar. Build the due-date checker by birth year, which needs no unpublished data, and link it from the fee table.

## Reuse as

A two-input age checker embedded in the Aadhaar Fee Clock page, and a printable one-page school notice a parent can hand to a class teacher.

## Revisit after

2027-04-01

## Keywords

aadhaar biometric update child free | aadhaar mbu camp school | baal aadhaar update 2027 | aadhaar centre near me biometric - no search-volume source; aadhaarcenternearme has no measurable Search Console footprint in the 1 Nov - 2 Dec 2026 window

## Data needed

UIDAI office memorandum, September 2026: MBU-1 free for ages 7-15 till 30.09.2027. PIB Shimla, 20 Nov 2026: free for ages 5-17 till 30.09.2027. UIDAI fee table: email update free till 31.12.2026, document update free on myAadhaar till 14.06.2027, biometric update Rs 125 otherwise. Camp schedules by district: NOT PUBLISHED - the blocker.

## Risk

Do not imply an un-updated Aadhaar will be suspended or cancelled; UIDAI has not said that. Do not print a fee that applies after September 2027; it is not published.

## Revival score

**4/10** — 4 - the date is real and the audience is real, but the data does not exist. No district publishes its MBU camp schedule in a form anyone can scrape, so the calendar would be a template with empty cells. The score stays above zero because the same reader need can be met without camp data: a two-input due-date checker by birth year, which is already partly built in the Aadhaar Fee Clock card. Build the checker, not the calendar.
