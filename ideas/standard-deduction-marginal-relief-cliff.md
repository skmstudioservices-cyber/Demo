# The ₹12,70,588 cliff — where the ₹1 lakh standard deduction stops helping (skmtools) (PARK)

**Verdict:** PARK · **Original score:** 34/45 · **Revival:** 6/10 · **Tier:** T2 · **Window:** 39 days
**Notion card:** https://app.notion.com/p/440d732a925f81b78b79c72a2e6914b0
**Source trend:** https://www.ndtvprofit.com/business/budget-2027-how-much-tax-youd-save-if-the-standard-deduction-hits-rs-1-lakh-income-wise-table-12498600 (2026-12-22)

## Where it would live

skmtools — but it belongs as a block inside the standard-deduction calculator page, not as a page of its own.

## What it is

One input: taxable income. Output: slab tax, rebate, marginal relief and the taxable income at which relief stops (about ₹12,70,588 today; gross about ₹13,70,588 with a ₹1,00,000 deduction), plus tax payable at ₹12.0, 12.1, 12.5 and 12.75 lakh.

## How to build it

Reuse compute() from builds/tools/standard-deduction-1-lakh/index.html and add a four-row reference table plus a tax-vs-income curve. No new data.

**Effort:** 3 hours.

## How it earns

No separate route. Same money page as the calculator: skmtools income-tax calculator → visibility audit enquiry.

## Pros

- Counter-intuitive cliff; a classic exam and practitioner question; one formula, fully sourced; the numbers are already computed and validated (15 of 15 published rows).

## Cons

- A section of the calculator answers it already; a second page for a 39-day window splits the query set; 'marginal relief' is not the phrase a salaried searcher types in January.

## The fix

Keep it as the marginal-relief block inside the calculator page. Spin out only after the Budget if Search Console shows impressions for 'marginal relief' on that URL.

## Reuse as

A four-row reference table — taxable income, slab tax, rebate or marginal relief, tax payable — for ₹12,00,000, ₹12,10,000, ₹12,50,000 and ₹12,75,000, which is the table an exam answer or a news explainer lifts.

## Revisit after

2027-02-01

## Keywords

marginal relief income tax | 87A marginal relief calculator | tax on 12.5 lakh salary | rebate 60000 marginal relief | 13 lakh tax free salary. Demand evidence: no search-volume source obtained this run — no volume figure printed; skmtools has no Search Console impressions in 1 Nov – 2 Dec 2026.

## Data needed

FY 2026-27 new-regime slabs and the ₹60,000 rebate (The Consulting Crew, 8 Sep 2026; Taxmann AY 2026-27); marginal relief cut-off taxable ≈ ₹12,70,588 (The Consulting Crew, 8 Sep 2026; taxcaller, 27 Nov 2026); the 15 published rows (NDTV Profit, 22 Dec 2026).

## Risk

Low. Arithmetic only, no advice on which regime to pick; the ₹1,00,000 standard deduction is a recommendation by Grant Thornton Bharat and ICAI, never a government decision.

## Revival score

6 — the arithmetic is genuinely counter-intuitive: a ₹25,000 bigger deduction saves ₹26,000 at ₹13 lakh and ₹3,900 at ₹14 lakh, because the ₹60,000 rebate and marginal relief run out at a taxable income of about ₹12,70,588 (The Consulting Crew, 8 Sep 2026; taxcaller, 27 Nov 2026). It is parked, not killed, because the same arithmetic already sits inside builds/tools/standard-deduction-1-lakh/ as a working block; a standalone page would split one 39-day query set into two thin pages. Spin out only if the calculator page earns impressions for 'marginal relief' after the Budget.

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
