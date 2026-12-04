# Near-me CPC by city — the table the study does not publish

**Verdict given:** PARK · **Original score:** 39/45 (inherits the near-me ledger) · **Revival:** 7/10
**Tier:** T4 · **Window:** 365 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/428d732a925f81... (parent card: Near me is AI-proof)
**Parked on:** 2026-12-05, in the run that built the near-me ledger. Parked because the data does not exist yet — this is the v2 the build points at.

## Where it would live

`skmtools` → `/near-me-ledger/`, as a city selector on the existing calculator. Not a second page.

## What it is

The near-me ledger ships with a national near-me median ($0.63) and city-name CPCs per city ($0.77 Delhi, $1.12 Gurugram, $0.85 Noida). What the study does not publish is **near-me CPC per city per service** — the 72-cell matrix behind the "near me is cheaper" claim. That matrix is the missing table, and the calculator's verdict line is only as good as it.

## How to build it

Pull average CPC from the Google Ads API for each of the 24 services × 3 cities × both phrasings (144 cells), through DataForSEO. Publish as a sortable table with a per-cell run date, and let the calculator's city selector read from it instead of from a single national default.

## Effort

6 hours, plus the API spend for 144 phrase lookups.

## How it earns

Same `/audit/` path, higher trust: a reader who can see their own city and category in the table is far likelier to enter their own numbers and then ask for the audit.

## Pros

- It is the natural v2 and the build already asks for it
- A per-city matrix is the thing local-SEO writers cite; the national median is the thing they skim
- Re-runnable quarterly as a tracker, which keeps the page alive after the trend decays

## Cons

- Needs an Ads API key and a spend the portfolio does not currently budget
- CPC is Google's historical average, not an auction price, so the table invites the objection that it is not real
- A single-day snapshot, and the study itself says so — a quarterly refresh is the honest cadence, and that is a standing cost

## The fix

Ship the national version now (done), and treat the per-city matrix as a **quarterly tracker** rather than a one-off table: same URL, a new dated column each quarter, so the page compounds instead of expiring.

## Reuse as

A standing "near-me CPC index" — the free reference table any Indian local-SEO article links to, refreshed four times a year.

## Keywords

near me cpc india · cost per click local services india · google ads cpc by city india · near me keyword cost · local pack vs ads india. No volume claimed: skmtools has 1 impression in 30 days (4 Nov – 2 Dec 2026).

## Data needed

Google Ads API average CPC and monthly volume, per phrase, per city, for the 24 services in the Nico Digital study — 144 lookups. City set: Delhi, Gurugram, Noida to start, then Bengaluru, Mumbai, Hyderabad, Pune.

## Risk

Low. Every cell carries its run date. Say plainly that CPC is a historical average in USD, not a quote, and that the sample is one day per city.

## Revisit

**2027-01-15** — after the ledger's first month live, when there is traffic data to justify the API spend.

**Source trend:** https://www.nicodigital.com/digital-marketing/delhi-ncr-digital-marketing-lead-generation/
