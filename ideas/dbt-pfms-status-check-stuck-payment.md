# DBT PFMS status check — is your payment stuck, and which portal actually shows it (examstatus, PARK)

**Verdict:** PARK · **Score:** 30/45 · **Revival:** 5/10 · **Tier:** T1 · **Window:** 20 days

**Where it would live:** examstatus (DBT hub section, permanent).

## What it is

One page that walks a beneficiary through the three places a DBT payment can be stuck — the scheme portal, PFMS, and the bank — and says which portal shows which status. Link out to pfms.nic.in; never mirror the check.

## How to build it

Writer first: the explainer with the three-portal table. Then Dev: a hub section on examstatus. Verify the live PFMS field names and URL on the day of building. 4 hours.

**Effort:** 4 hours

## How it earns

examstatus DBT hub page. No affiliate today; the value is the recurring monthly visit from the same beneficiary, who returns every payment cycle.

## Pros

- Recurring monthly demand, not a one-week spike
- Fits the government-service cluster's audience exactly — first-time internet users on a deadline
- Cheap: one table and one explainer

## Cons

- PFMS changes its field names and URL without notice
- examstatus has zero measured Search Console impressions
- No monetisation path beyond repeat visits

## The fix

Ship it as a section on the examstatus hub, not a standalone page, and re-verify the PFMS fields each time the page is touched.

## Reuse as

A reusable 'which portal shows my government payment status' table, extendable to any state DBT portal.

## Revisit after

2027-06-01

## Revival score

5 — the demand is real and repeats every month ('dbt pfms status check online', 500+ searches on Google Trends India, 25 Dec 2026), but PFMS is a government portal that changes its fields without notice and examstatus has zero measured Search Console impressions. Worth building the moment a DBT-shaped exam or scholarship cycle lands on examstatus; not before.

## Compact keywords

dbt pfms status check online | pfms payment status check by account number | dbt payment failed what to do | pfms beneficiary status pending — demand signal: 'dbt pfms status check online' 500+ searches on Google Trends India, observed 25 Dec 2026 02:48 UTC (SocialTrends, 25 Dec 2026); a third-party estimate.

## Data needed

The PFMS public status-check flow (by account number and by NEFT), the scheme list that pays through PFMS, and each state's own portal. Verify the live PFMS field names and URL on the day of building.

## Risk

Never ask for or store an account number. Link out to pfms.nic.in, never mirror the check. Never state a scheme's eligibility or a payment date the department has not published.

## Source trend

https://socialtrends.app/country/IN — 2026-12-25

## Notion card

https://app.notion.com/p/441d732a925f8162a2d0f4e1b26546c0
