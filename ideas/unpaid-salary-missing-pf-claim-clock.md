# Unpaid salary and a missing PF contribution — the four clocks an employee is running, and the order the claims go in

**Verdict given:** WEAK · **Notion score:** 27/45 · **Revival score:** 5/10
**Tier:** T0 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 20 days

*Flagged WEAK on the forced-connection test, not on the story. No site in the portfolio stands in front of an employee whose salary has stopped, and the answer is a national process rather than a place — which is the one thing the near-me cluster cannot serve.*

## Where it would live

Nowhere, today. The nearest reusable host is `aadhaarcenternearme`, reframed as an EPFO and UAN help-counter finder, because the passbook check and the grievance both end at a counter. That page does not exist yet, which is exactly why this is filed rather than built.

## What it is

When an employer stops paying, four separate clocks start and they do not wait for each other:

1. **Wages not paid** — the labour commissioner route under the Payment of Wages Act, and the state-wise office that hears it.
2. **PF deducted but not deposited** — a different offence from the salary default, filed with EPFO, and the one most employees never separate out.
3. **The UAN passbook check** — the only way an employee can see whether a contribution was deducted from the payslip and never reached the fund.
4. **Gratuity** — only after five years of continuous service, so it is often irrelevant and always asked about.

The asset is one dated table: the claim, the form, the authority, the limitation period, and the order in which they should be filed.

## How to build it

Read every form name and limitation period off the EPFO and labour-ministry pages; do not recall them. Build the table first, then the four-step order, then a one-question router ("was it deducted from your payslip?") that sends the reader to the right clock.

5 hours, almost all of it reading the primary pages.

## How it earns

No direct money page. Its value is as a conversion surface on an EPFO counter finder: the reader arrives for the process, and the counter list is the local result that carries the listing enquiry.

## Pros

- The four clocks are genuinely confused with each other, and the split is not obvious
- The content does not decay: forms and limitation periods are stable for years
- Every large employer failure re-activates it without a rewrite

## Cons

- No host site, no measured demand, and no keyword tool connected this run
- It reads as legal guidance even when it is only process, which raises the care level on every line
- The audience is distressed and small at any one moment; the traffic is spiky and tied to someone else's bad news

## The fix

Do not build the article. Build the EPFO and UAN counter finder on `aadhaarcenternearme` first, then hang this table underneath it as the explainer. The counter is the local answer; the clocks are the reason to stay.

## Reuse

A four-clock claim router — "was it deducted from your payslip?" — that resolves to one authority, one form and one deadline. The same shape as the NTA date checker and the toll-pass eligibility filter: rules in a table, one question, one computed answer.

## Keywords

salary not paid by company what to do · pf not deposited by employer complaint · epfo grievance status check · uan passbook check employer contribution · unpaid salary labour commissioner complaint. Demand evidence: no keyword tool is connected and no Search Console rows were pulled for these phrases this run — no volume figure is printed.

## Data needed

Protest outside the Gurugram headquarters on 21 December 2026 over delayed salaries, pending provident fund contributions and job security (Indian Express live blog, 21 Dec 2026). Grounded since 5 December; all scheduled flights cancelled until 31 December; net loss Rs 1,838 crore in FY 2025-26; domestic market share around 1 per cent against nearly 15 per cent in 2019 (same source). Form names and limitation periods from EPFO and the labour ministry, to be read and dated at build time.

## Risk

High care. Report the protest as reported and the dues as the employees' claim, never as established fact about the employer. No figure for what any individual is owed. Process information only, never legal advice, and never name an employee.

## Source trend

https://indianexpress.com/article/india/today-india-breaking-news-live-updates-21-december-2026-punjab-cop-double-murder-pm-modi-bank-of-maharashtra-cyberattack-jaipur-hotel-death-tamil-nadu-telangana-11014468/

## Revisit

2027-02-01 — or sooner if an EPFO/UAN counter finder ships on `aadhaarcenternearme`, which is the prerequisite this idea is parked behind.
