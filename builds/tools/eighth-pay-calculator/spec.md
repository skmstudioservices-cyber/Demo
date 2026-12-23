# Build spec — 8th Pay Commission pay calculator

**Slug:** `eighth-pay-calculator` · **Tier:** T4 structural (dated spine: 3 May 2027 report deadline)
**Target site:** SKM-Studio (`SKM-Studio` tools page) with a mirrored panel on skmtools
**Target path:** `/tools/eighth-pay-calculator/`
**Concept score:** 40/45 · **Verdict:** SHIP NOW
**Built:** 23 December 2026

## Why this page exists

"Pay commission" was on India's Google Trends list at 500+ searches on 23 December 2026, and it is a query with no honest answer anywhere: every ranking page prints a fitment factor as though it were decided. The government has announced none. The page that wins is the one that shows all three modelled factors side by side, states its formula, and refuses to pretend.

## Page structure

1. **H1** — The 8th Pay Commission calculator that shows you all three numbers.
2. **Standfirst** — no factor notified; 1.83 / 2.57 / 3.83; what each pays and what it pays in arrears.
3. **Calculator** — three inputs (basic pay, DA%, arrears months), four headline KPIs, a three-row comparison table.
4. **Warning block** — what is projection, what is demand, what is decided.
5. **Pay-band table** — ten standard basic-pay steps × three factors, gain in rupees.
6. **Why three numbers** — the DA-merge explanation; 2.57 is not a 157% raise.
7. **The dates table** — ToR, constitution, report deadline, effective date, implementation projections.
8. **FAQ** — five questions, schema-marked.
9. **Footer** — arithmetic only, not a pay advisory.

## The calculator (exact formula)

```
gross_today   = B × (1 + DA%)
revised_basic = B × F
gain_month    = revised_basic − gross_today
gain_pct      = F / (1 + DA%) − 1
arrears       = gain_month × months
```

Weights and defaults:

| Input | Default | Why |
|---|---|---|
| B (basic pay) | ₹56,100 | A common level-7 entry step; editable |
| DA% | 63% | Cabinet-approved from 1 July 2026 |
| F (fitment) | 1.83, 2.57, 3.83 | Bank projection, 7th CPC repeat, staff-side demand |
| months | 21 | Jan 2026 effective date to an October 2027 payment |

**Verified sample run.** B = ₹56,100, DA = 63%, F = 1.83:
- gross today = 56,100 × 1.63 = **₹91,443**
- revised basic = 56,100 × 1.83 = **₹1,02,663**
- gain = **₹11,220/month**, gain % = 1.83 ÷ 1.63 − 1 = **+12.27%**
- arrears = 11,220 × 21 = **₹2,35,620**

At the ₹18,000 minimum: 18,000 × 1.83 = ₹32,940 against 18,000 × 1.63 = ₹29,340 — a gain of **₹3,600/month**, which reconciles with JPMorgan's "roughly ₹3,600" reported by Mint on 18 December 2026.

## Copy blocks

- **SEO title:** `8th Pay Commission Calculator — Revised Basic Pay at 1.83, 2.57 and 3.83`
- **Meta description:** `No fitment factor is notified. See your revised basic pay and arrears under the three factors being modelled — 1.83, 2.57 and 3.83 — with the formula shown.`
- **Quotable line:** "The 8th Pay Commission has not announced a fitment factor. At the 1.83 that Axis Bank and JPMorgan model, a ₹56,100 basic rises to ₹1,02,663 — ₹11,220 a month more than the same basic plus 63% DA today."
- **CTA:** "Check your business's own numbers — run the free visibility audit" → skmtools.

## Schema

`WebApplication` (name, applicationCategory: FinanceApplication, offers: price 0) + `FAQPage` with the five questions + `Dataset` for the pay-band table, `dateModified` 2026-12-23.

## Internal links

- skmtools audit → the money page.
- SKM-Studio tools index.
- Cross-link to the EMI delta calculator (repo rate 6.00%, 4 December 2026): a pay revision and a rate hike both change the same monthly number.

## Outreach list

| Who | Why they would cite it |
|---|---|
| Mint money desk | Publishes the 1.83 assumption repeatedly with no per-band table |
| Moneycontrol personal finance | Ran the Axis projection on 22 December; no calculator follows it |
| Zee Business / Business Today explainers | Need a citable table for the "how much will my salary rise" segment |
| Staff-side union newsletters (NC-JCM affiliates) | Want the 3.83 case costed, not asserted |
| r/IndiaInvestments, r/india government-employee threads | The recurring "how do I compute arrears" question |
| Testbook, Careers360 government-job desks | Rank on the query today with no arithmetic |

## Publish checklist

- Strip noindex on the production copy.
- State the DA rate and its date in the first screen.
- Never label 1.83 "expected fitment factor" without "bank projection".
- Refresh on the day the commission reports (deadline 3 May 2027).
