# pollingboothnearme - the booth locator the 2027 five-state cycle will need (NEW NICHE)

**Verdict:** PARK · **Original score:** 28/45 · **Revival:** 6/10 · **Tier:** T2 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/439d732a925f8165bc29e82dde92f5d9
**Source trend:** https://newsonair.gov.in/bulletins-detail-category/midday-news/

## Where it would live

No host site. A new domain, pollingboothnearme.in as the first candidate, built on the same pincode-to-place spine as the near-me cluster and refreshed from ECI rolls.

## What it is

The Election Commission said on 17 December 2026 that all polling stations in Uttarakhand will be webcast or videographed for the 2027 assembly election (Akashvani midday bulletin, 17 Dec 2026). Five states go to the polls in 2027 - Uttar Pradesh, Uttarakhand, Punjab, Goa and Manipur (The Hindu, 17 Dec 2026). Every one of those voters types the same thing in the last 72 hours: which booth, and is my name on the roll. Nobody in the portfolio answers it.

## How to build it

1) Pull the ECI electoral-roll PDFs for one state (Uttarakhand, smallest roll). 2) Parse the polling-station master list per district into the same schema the near-me cluster already uses. 3) Ship a pincode-plus-EPIC lookup that returns booth name, address and distance. 4) Add the roll-status check. 6 days, of which 4 are PDF parsing.

**Effort:** 48 hours.

## How it earns

Display ads only, and they spike for four days. A paid BLO-facing tool is the only honest subscription path. Expect a few rupees per thousand sessions.

## Pros

The largest recurring civic query in the country; the data is public and dated; the near-me build pattern already exists in-house; five separate state spikes between now and 2028.

## Cons

No host site, so it is a new domain from zero authority. Election content is politically sensitive by default. The traffic is four days a year per state. No buyer.

## The fix

Do not build a new domain yet. Re-scope one existing civic near-me property (examcentrenearme is the closest - it is already a 'where do I go and when' page) to carry a booth lookup for one state, and only split it out if the query volume justifies a domain.

## Reuse as

A pincode-to-public-facility lookup engine: the same parser answers booth, exam centre, ration shop and polling station from four different government PDFs.

## Revisit after

2027-01-05

## Revival reason

6 - the audience is enormous and the data is public, but the score is held down by the host site that does not exist and the four-day monetisation window. It becomes buildable the moment any near-me domain is re-scoped to civic lookups.

## Keywords

polling booth near me (UNVERIFIED - no volume tool connected) | voter list check by name 2027 (UNVERIFIED) | booth number by epic number (UNVERIFIED) | election booth near me uttarakhand (UNVERIFIED) | how to find my polling station (UNVERIFIED)

## Data needed

ECI electoral-roll PDFs per constituency; polling-station master list per district; the ECI station locator. All public, all PDF.

## Risk

Strictly neutral, ECI-data only, no party advertising. The brand-safety list rules out communal and political controversy, so this ships as a utility page or not at all.
