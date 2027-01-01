# Does the EPF admin charge come out of your salary? The ₹500 question the Hindi coverage leads with

**Verdict:** WEAK · **Original score:** 29/45 · **Revival:** 9/10 (re-scored 1 Jan 2027) · **Tier:** T1 · **Window:** 10 days
**Status:** In build — the fix shipped on 1 January 2027 as FAQ 4 of `builds/tools/epf-admin-charge-calculator/`
**Notion card:** https://app.notion.com/p/448d732a925f81acac84ede69e3febca
**Source trend:** https://www.business-standard.com/finance/personal-finance/govt-fixes-epf-admin-charges-at-0-50-new-rules-and-rs-500-fee-explained-126123000523_1.html (2026-12-30)

## Where it would live

skmtools — as an FAQ block inside the EPF admin charge calculator card, not as a URL of its own. No near-me site can hold it: nothing about this ends in a place.

## What it is

On 28 December 2026 the Ministry of Labour and Employment issued S.O. 6992(E), fixing EPF administrative charges under the Employees' Provident Funds Scheme, 2026 at 0.50% of wages with a minimum of ₹500 a month per establishment (₹75 for a non-functional establishment with no contributing member), effective retrospectively from 29 June 2026. The Hindi coverage of the notification led with a question employees actually type: "will this be cut from my salary?" The answer is no — Business Standard (30 Dec 2026) states the notification does not change the employee's mandatory PF contribution or take-home pay, because administrative charges are an employer-side statutory payment. The page is that answer in one sentence, then the employer-side arithmetic.

## How to build it

1) Read S.O. 6992(E) and the EPFO FAQ contribution table (12% employee, 8.33% EPS, 0.5% EDLI, 0.5% admin). 2) Write the FAQ: question, answer, source, date. 3) Link to the calculator card. 4) Add the second FAQ the trend band implies — "is this why my payslip changed?" (no; the wage ceiling moved to ₹25,000 on 17 September 2026 under S.O. 5109(E)). One hour, as an FAQ block.

**Effort:** 1 hour.

## How it earns

Nothing directly. It exists to hold the searcher who arrives mid-panic and hand them to the calculator, which routes to the skmtools audit enquiry.

## Pros

Real demand: NDTV India's 29 December 2026 headline poses exactly this question, and the EPFO term sat at #5 on Google Trends India on 1 January 2027 with 1,000+ searches (Trends24 aggregation of Google Trends IN, read 09:00 IST — third-party estimate, a band not a count). The answer is unambiguous and sourced. One hour of work.

## Cons

There is no page here. Every keyword in the set is a question answered in a paragraph, and a thin FAQ URL on skmtools would compete with the calculator for the same query. Angle fit is real but the asset is a block of text. Employee-side PF questions are already covered by the ₹25,000 ceiling card.

## The fix

Do not build it as a page. Ship it as the FAQ block on the EPF admin charge calculator (Notion card 448d732a925f81ee98fbf3916c8836d4), and only if that calculator ships — otherwise the FAQ has nothing to sit on.

## Reuse as

A permanent FAQ row format for statutory-charge notifications: "does this come out of my salary?" answered in one sentence with the notification number and date beside it. The row template is reusable for every future employer-side levy.

## Revisit after

Never — the fix shipped on 1 January 2027. The calculator was built (`builds/tools/epf-admin-charge-calculator/`, 37/45, SHIP NOW) and this question is its fourth FAQ, answered in one sentence with the Business Standard line and the date. It was never built as a URL of its own, which is why the revival score is a 9 and not a 10.

**Re-score, 1 Jan 2027:** revival 4 → 9. The fix line said "ship it as the FAQ block on the EPF admin charge calculator, and only if that calculator ships". That is exactly what happened.

## Keywords

does epf admin charges come out of salary | epf 0.50% charge salary cut | pf admin charges employer or employee | epf new rule 500 salary deduction. Demand evidence: NDTV India headline, 29 Dec 2026; Google Trends India EPFO term at #5, 1,000+ searches, 1 Jan 2027 07:10 IST (Trends24, third-party estimate). No keyword-tool volume obtained.

## Data needed

S.O. 6992(E), 28 December 2026, gazetted 29 December 2026: 0.50% of wages, ₹500 monthly floor, ₹75 for a non-functional establishment with no contributory member, retrospective from 29 June 2026, superseding S.O. 2011(E) of 21 May 2018. Employee-side answer: Business Standard, 30 December 2026. Contribution split: EPFO FAQ table. Wage ceiling ₹25,000 from 17 September 2026, S.O. 5109(E).

## Risk

Money-adjacent but arithmetic only. Never state that a bank, employer or EPFO has changed a deduction; quote the notification and the Business Standard line for the employee-side answer. No advice, no promised refunds.
