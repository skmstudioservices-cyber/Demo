# The 8th Pay Commission arrears calculator — ICRA's 30–40% band on your basic

- **Notion card:** [The 8th Pay Commission arrears calculator (skmtools)](https://app.notion.com/p/441d732a925f81e4b118c8387eea5591) · Score 37/45 · BUILD NEXT as proposed · T1 · window 90 days · due 2027-01-15
- **Verdict this run:** PARK — passed over, not rejected. Skipped on 28 December 2026 because the single build slot went to the January 2027 car price-hike calculator (37/45, hard stop 1 January 2027). This card has a 90-day window and a due date of 15 January 2027; it is the next build after the cited-page-type swap.

## What it is

ICRA's December 2026 estimate puts an 8th Pay Commission raise at 30–40% on basic, with 18 months of arrears assumed on a 1 January 2026 effective date and implementation assumed 1 July 2027. The page is a calculator: three inputs (basic pay, DA%, years of service), two output columns (the 30% and 40% scenarios) and an 18-month arrears line.

## Where it would live

`skmtools` / SKM-Studio free tools — the calculator result feeds the free business-visibility audit enquiry. Secondary: a plain "8th CPC explained" page on SKM-Studio for the brand surface.

## How to build it

1. Calculator: basic pay, DA%, years of service → the 30% and 40% scenarios on basic, plus the 18-month arrears line.
2. The ICRA figures printed with their dates: FY27 salaries and pensions budget ₹8.35 lakh crore; FY28 projected ₹10.86 lakh crore at 30% and ₹11.7 lakh crore at 40%; gross fiscal impact 0.45%–0.64% of GDP.
3. Comparison rows: 7th CPC fitment factor 2.57, 6th CPC 1.86.
4. Every figure labelled "ICRA estimate, December 2026".

**Effort:** 5 hours.

## How it earns

skmtools / SKM-Studio tools page — the calculator feeds the free visibility-audit enquiry form.

## Pros

- A 90-day window; a recurring, very large audience (about 5 million central government employees including defence).
- The arithmetic is simple and the source is a dated rating-agency report.
- The 7th CPC fitment factor gives a clean comparison row.

## Cons

- The government has announced nothing — every number is an ICRA estimate, so the page must say so in every line.
- The 7th CPC comparison adds a second data table to verify.
- Competing pages are already numerous; the differentiator must be the printed arithmetic.

## The fix

Label it "estimate" everywhere, never print a fitment factor, and put the 7th CPC 2.57 row beside it so the reader can see the difference between an estimate and a notification.

## reuse_as

A free 8th Pay Commission arrears calculator on skmtools, and a two-row reference table (6th CPC 1.86, 7th CPC 2.57) for later pay-commission pages.

## Keywords

`8th pay commission salary calculator` · `8th pay commission fitment factor` · `8th pay commission arrears 18 months` · `8th pay commission salary hike percentage` · `8th pay commission report date`.

Demand evidence: no volume figure claimed — no named volume source obtained on 25 December 2026. Demand signal only: Google Trends India trending query "ಸಂಬಳ" (salary) at 200+ searches from 25 December 2026, 07:40 IST (Trends24, 25 December 2026), a third-party estimate.

## Data needed

ICRA report, December 2026 (reported 11–21 December 2026 by Mint, ET, Financial Express): FY27 salaries and pensions budget ₹8.35 lakh crore (about 2.2% of GDP); FY28 projected ₹10.86 lakh crore at a 30% rise and ₹11.7 lakh crore at a 40% rise; gross fiscal impact 0.45%–0.64% of GDP; report submission assumed mid-May 2027; 18 months of arrears assumed on a 1 January 2026 effective date; implementation assumed 1 July 2027; about 5 million central government employees including defence. 7th CPC fitment factor 2.57; 6th CPC 1.86.

## Risk

ICRA's estimate, not a government announcement. Label every figure "ICRA estimate, December 2026" and state that the government has not announced any hike, fitment factor or implementation date. No financial advice.

## Scores

| Axis | Score | Note |
|---|---|---|
| Heat | 4 | Mint, ET, Financial Express, 11–21 December 2026 |
| Window | 5 | 90 days, due 15 January 2027 |
| Angle fit | 4 | skmtools free-tool shape |
| Data availability | 3 | one rating-agency report, estimate only |
| Build speed | 5 | five hours |
| Link magnet | 3 | a reporter will cite ICRA, not the page |
| Purchase intent | 3 | no purchase, but a strong email-capture audience |
| Monetisation | 2 | audit enquiry only |
| Risk | 4 | estimate, needs the label |

**Revival score: 8/10.** Build next run, before the Commission's mid-May 2027 report date makes the window urgent.

- **Source trend:** https://economictimes.indiatimes.com/wealth/save/icra-8th-pay-commission-estimate-lates-salary-news-18-months-of-arrears-and-up-to-40-rise-in-payouts-rating-agency-says/articleshow/136718700.cms (25 December 2026)
- **Status:** BUILT 2 January 2027 — `builds/tools/eighth-cpc-arrears-calculator/` on the hub (index.html, spec.md, draft.md, meta.json), design copy at `designs/layouts/eighth-cpc-arrears-calculator/`. Notion card moved to In build. Never marked Shipped or Approved by the agent.
