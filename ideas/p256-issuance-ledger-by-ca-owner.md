# The P-256 issuance ledger — 173.2 million of November's certificates, by CA owner

**Slug:** `p256-issuance-ledger-by-ca-owner`  
**Verdict given:** PARK · **Original score:** 24/45 · **Revival score:** 4/10  
**Tier:** T1 · **Window:** 30 days · **Status in pipeline:** Draft  
**Notion card:** https://app.notion.com/p/42dd732a925f818abd88f431df13eee1

## Where it would live

skmtools — as /p256-issuance-ledger/, a tracker, not a tool. Feeds the certificate clock, does not compete with it.

## What it is

A running ledger of how much of each month's new TLS issuance still goes through a P-256 CA, by CA owner, from the ctlogs.dev CT-log analysis: 173.2 million of 629.3 million new certificates in November 2026, 27.5%, signed by the 64 issuing CAs whose keys use P-256 (The Hacker News, 4 Dec 2026). The asset is the monthly series, not the snapshot — the number that shows the line falling as CAs switch chains.

## How to build it

One table (month, new certificates, P-256-signed, share, CA owner count) plus a one-line method note. The whole build is the refresh job: a monthly pull from ctlogs.dev's published analysis, or a CT-log query if they publish an API. 6 hours for the static version, 30 minutes a month after.

**Effort:** 6 hours.

## How it earns

None directly. It buys authority for the certificate clock and gives outreach a second, trend-shaped link to offer.

## Pros

- A falling line is a better link magnet than a single date
- Recurs monthly with no editorial work once the pull exists
- Makes the clock's headline figure checkable over time

## Cons

- The data is a third party's analysis, not the owner's own measurement
- ctlogs.dev's methodology covers only the directly signing CA, so the series understates exposure
- Needs a monthly job the portfolio has no scheduler for on skmtools

## The fix

Build it only if ctlogs.dev publishes a stable CSV or API. Otherwise keep the single dated citation inside the clock and do not create a page that cannot be refreshed.

## Reuse as

A one-row-per-month reference table that any security writer can quote, and a standing 'as of' line inside the certificate clock.

## Revisit after

`2027-01-15`

## Keywords

p-256 certificates issued 2026; how many sites use a p-256 CA; ctlogs p-256 share. No measured demand: no Search Console evidence on file for any of these, and no third-party volume figure is printed.

## Data needed

Monthly new-issuance totals and P-256 share from ctlogs.dev (reported by The Hacker News, 4 Dec 2026); CA owner names from the CCADB public list.

## Risk

Low. Label it a third-party estimate with its methodology and its lower-bound caveat, every month.

## Source trend

https://thehackernews.com/2026/12/google-chrome-to-distrust-p-256-ca-keys.html (published 2026-12-04)
