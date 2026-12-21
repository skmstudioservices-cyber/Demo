# UP's final electoral roll publishes 4 January 2027 — the name-on-the-list check before the model code freezes it (PARK)

**Verdict:** PARK · **Original score:** 25/45 · **Revival:** 6/10 · **Tier:** T2 · **Window:** 14 days
**Notion card:** https://app.notion.com/p/43dd732a925f81ecafabeabe1044647b
**Source trend:** https://www.hindustantimes.com/india-news/up-polls-likely-in-3-4-phases-cec-led-team-may-visit-state-after-jan-7-council-election-101797614683675.html (2026-12-18)

## Where it would live

aadhaarcenternearme, as the district layer under a name-and-address check — the failure mode that sends a voter to an Aadhaar centre is a name or address mismatch between the roll and the Aadhaar record. Secondary: the unbuilt pollingboothnearme idea.

## What it is

Uttar Pradesh publishes its final electoral roll for the 2027 Assembly election on 4 January 2027, per the state's Chief Electoral Officer Navdeep Rinwa (Hindustan Times, 18 December 2026, updated 19 December). The same date applies across the five poll-bound states. It is the last day a name can be added or corrected before the model code of conduct freezes the roll, and it is the moment 'is my name on the voter list' spikes in every one of those states. The Election Commission had announced no 2027 Assembly poll dates as of 21 December 2026; the schedule is expected in the first half of January (reported, not announced).

## How to build it

1) On 4 January, take the ECI elector-search endpoint and the state-wise roll PDF links from eci.gov.in and date them. 2) Build one page per state with three steps: search the roll by EPIC number, check the polling station entry, and fix a name or address mismatch. 3) Under each step, put the nearest Aadhaar centre for a document update, from the existing aadhaarcenternearme dataset. 4) Add the 4 January cutoff in the H1 and a visible 'last checked' stamp. 2 hours on top of an existing district template.

**Effort:** 2 hours.

## How it earns

aadhaarcenternearme district pages: name/address mismatch -> nearest Aadhaar Seva Kendra -> the Rs 75 or Rs 125 service enquiry. That is the only purchase-intent path in the story, and it is one step removed from the search.

## Pros

An official, dated, single-answer event in five states at once. The fix is an edit to an existing template rather than a new surface. The Aadhaar-centre layer is the genuine reason the page can exist on this portfolio, and it converts a civic query into a local one.

## Cons

No measured demand on any owned property for this query set. Election-period political content needs careful handling. The answer itself lives on eci.gov.in, so the page can only add the routing and the fix, not the data. Two existing cards already claim adjacent territory, so a fourth voter page risks splitting the query set.

## The fix

Do not build a fourth voter page. Add the 4 January date and the three-step check to the existing 'Voter ID centre near me' card's scope, and hang the Aadhaar-centre layer under it. One page with three steps beats three pages with one each.

## Reuse

A reusable 'roll revision cutoff' row that returns every year for every state election — the same page with a new date, which is the cheapest recurring shape in the portfolio.

## Keywords

up voter list 2027 | name in voter list check up | voter list 4 january 2027 | मतदाता सूची 2027 | voter id card status check. No volume figure is available from any source checked on 21 December 2026, so none is printed. The nearest measured property is banksnearme ('banks nearby', 144 impressions, Search Console 1 Nov - 2 Dec 2026), which is not this query set.

## Data needed

1) The 4 January 2027 final-roll date for the five poll-bound states, from the UP CEO via Hindustan Times (18 December 2026) and the NetaKaun status page (21 December 2026). 2) ECI elector-search endpoint and state roll PDF links, taken from eci.gov.in on the day and stamped. 3) Aadhaar-centre district counts from the existing aadhaarcenternearme dataset. No number is to be estimated.

## Risk

Election-period political content. Brand safety bans political controversy. Publish the date and the official ECI link only — no party commentary, no claim about who is or is not on the roll, and no eligibility advice. Never state a roll figure the Commission has not published.

## Revival score

6 - the date is official, the query is one every adult in five states types at least once, and the fix is a two-hour edit to pages that already exist. It stays at 6 rather than higher because the portfolio has no voter surface with measured demand: the voter-ID locator card is unbuilt and pollingboothnearme is only a proposal. Re-score to 8 the day aadhaarcenternearme ships the name-and-address check.

**Revisit after:** 2027-01-05
