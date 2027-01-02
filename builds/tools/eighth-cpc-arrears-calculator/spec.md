# Build spec — The 8th Pay Commission arrears calculator: ICRA's 30–40% band on your basic, and what 18 months of arrears is worth

**Slug:** `eighth-cpc-arrears-calculator` · **Host:** skmtools (target) · **Build type:** tools · **Tier:** T1 · **Score:** 37/45 · **Verdict:** BUILD NEXT
**Publish by:** 15 January 2027 · **Hard stop:** none fixed — the page decays when the 8th CPC report lands (deadline around May 2027), then it is refreshed with the real numbers.
**Source trend:** ICRA thematic report, 10 December 2026 — https://www.icra.in/Research/ViewResearchReport/8th-cpc-could-impose-cost-of-0-4-0-6-of-gdp-in-fy2028-dip-in-subsidy-bill-expenditure-compression-may-help-contain-fiscal-deficit-at-4-4-4-5/7248
**Coverage that started it:** The Economic Times, 14 December 2026 — https://economictimes.indiatimes.com/wealth/save/icra-8th-pay-commission-estimate-lates-salary-news-18-months-of-arrears-and-up-to-40-rise-in-payouts-rating-agency-says/articleshow/136718700.cms

## The one-line pitch

ICRA's December 2026 report puts the 8th Pay Commission at a 30–40% rise in the Centre's salary and pension bill with at least 18 months of arrears — this page turns that band into your own basic pay, prints the fitment factor it implies, and counts how many of the 18 arrears months you were actually in service for.

## Why this is not the three sibling builds

Three 8th CPC builds already exist in the hub and none of them does this job:

| Existing build | What it does | What this one adds |
|---|---|---|
| `eighth-cpc-arrears-scenario` (13 Dec 2026) | basic × 30% and × 40%, 18 months, flat | applies the band to **basic + DA** (how DA merger actually works) and derives the **implied fitment factor** |
| `eighth-cpc-fitment-ladder` (14 Dec 2026) | takes a fitment factor you supply and strips DA back out | goes the other way: takes ICRA's band and solves for the fitment factor |
| `eighth-pay-calculator` (23 Dec 2026) | 1.83 / 2.57 / 3.83 factors, fixed 21 months | **years of service** drives the arrears month count (joining date against 1 Jan 2026 and 30 Jun 2027) |

## Page structure, section by section

1. **Above the fold.** Kicker, H1 carrying the number the searcher typed (`30–40%`), a lede that names the source and the date, and three dated stamps: built date, "ICRA estimate · not an order", "no fitment factor announced". Three-fact strip: DA 63% · 18 months · report deadline May 2027.
2. **The calculator.** Three inputs — basic pay, DA%, years of service. Two scenario cards (30% and 40%) each with revised monthly gross, monthly gain, implied fitment factor, arrears months and lump-sum arrears. A row of preset chips for common pay-matrix start points. An 18-cell month grid showing how many arrears months the reader actually has. A live formula panel that substitutes the reader's own numbers.
3. **The honesty note, above the fold and again under the table.** ICRA's 30–40% is a rise in the government's bill, not in every employee's take-home — the Financial Express said exactly that on 21 December 2026.
4. **The fitment comparison table.** 6th CPC 1.86 · 7th CPC 2.57 · JPMorgan/Axis 1.83 · ICRA band as implied fitment 2.12–2.28 (computed) · Motilal Oswal 2.3–2.57 · unions 3.833. Every row dated.
5. **What is official and what is only an estimate.** A status table with a document and a date on every line.
6. **FAQ block** — five questions, marked up as FAQPage.
7. **Sources list** — ten dated entries, no undated claim.
8. **Internal links** — the three sibling builds, the money page, the hub index.

## The data table (columns and sources)

| Column | What it holds | Source and date |
|---|---|---|
| Scenario | 30% / 40% rise in the salary and pension bill | ICRA thematic report, 10 Dec 2026 |
| FY2028 salary and pension bill | ₹10.86 lakh crore at 30%; ₹11.7 lakh crore at 40% | ICRA via ET, 14 Dec 2026 |
| FY2027 base | ₹8.35 lakh crore, 2.2% of GDP | ICRA, 10 Dec 2026 |
| Fiscal impact | ₹1.92 lakh crore / 0.45% of GDP; ₹2.76 lakh crore / 0.64% of GDP | ICRA via ET, 14 Dec 2026 |
| Employees covered | ~5 million, including defence personnel; ~3.62 million civilian workforce in FY2027 | ICRA, 10 Dec 2026 |
| Arrears period | at least 18 months; effective 1 Jan 2026, implementation assumed 1 Jul 2027 | ICRA, 10 Dec 2026; ET, 14 Dec 2026 |
| Earlier arrears | 6th CPC ~32 months (two instalments); 7th CPC ~6 months (lump sum) | ICRA via ET, 14 Dec 2026 |
| 7th CPC effect on the bill | +24.1% in FY2017 including six months of arrears, against ~8% in non-CPC years | ICRA via CNBC-TV18, 11 Dec 2026 |
| DA in force | 63% of basic from 1 Jul 2026 | DoE order, 29 Oct 2026 |
| DA from 1 Jan 2027 | not announced; estimated 68% on the index to November 2026 (AICPI-IW 157.5) | ET, 31 Dec 2026 |
| Fitment factor, 6th CPC | 1.86, raised from the Commission's 1.74; effective 1 Jan 2006 | Cabinet, 14 Aug 2008, via Mint 8 Dec 2026 |
| Fitment factor, 7th CPC | 2.57, uniform across the matrix; effective 1 Jan 2016 | Cabinet, 29 Jun 2016, via Mint 8 Dec 2026 |
| Fitment factor estimates | Axis/JPMorgan 1.83 base; Motilal Oswal 2.3–2.57 with DA reset, 1.5 with DA at 63%; unions 3.833 | Mint 10 Dec 2026; Mint 31 Dec 2026; News18 1 Jan 2027 |
| Commission timeline | constituted 3 Nov 2025, 18 months to report → ~May 2027; Andaman visit 2 Feb 2027, requests by 14 Jan 2027; a slip to Dec 2027 floated by the NC-JCM convenor | Gazette 3 Nov 2025; 8cpc.gov.in notice 29 Dec 2026; BusinessToday 31 Dec 2026 |

**Computed by this page (not a published figure):** implied fitment = (1 + DA/100) × (1 + band) → 2.12 at 30% and 2.28 at 40% on today's 63% DA. Label it as this page's arithmetic in every place it appears.

## Copy blocks

- **SEO title (formula: Target Keyword | Searcher's Outcome):** `8th Pay Commission salary calculator | what a 30–40% rise and 18 months of arrears is worth on your basic pay`
- **H1:** `What ICRA's 30–40% band means on your basic pay — and what 18 months of arrears is worth`
- **Subhead:** `ICRA's thematic report of 10 December 2026 assumes the Centre's salary and pension bill rises 30–40% and that at least 18 months of arrears are paid if the 8th Pay Commission is implemented on 1 July 2027 with effect from 1 January 2026. This is a rating agency's estimate, not a government announcement.`
- **Meta description (158 chars):** `ICRA's December 2026 report assumes a 30–40% rise and 18 months of arrears. Put in your basic pay, DA and service years — the calculator prints the arithmetic.`
- **Quotable line:** "At today's 63% dearness allowance, ICRA's 30–40% band on the salary and pension bill works out to a fitment factor of 2.12 to 2.28 — below the 2.57 the 7th Pay Commission delivered and well below the 3.833 the unions have asked for."
- **CTA:** `Put in your basic pay →` (primary) and `See where your pay level lands →` (secondary, to the fitment ladder build).

## Schema markup

- `WebApplication` — name, applicationCategory `FinanceApplication`, offers price 0, `isAccessibleForFree: true`, the three inputs described in `about`.
- `FAQPage` — the five questions, verbatim from the page.
- `Dataset` — the fitment comparison table (six rows, `temporalCoverage` 2006–2026, `creator` named per row, `datePublished` 2027-01-02). Mark `isBasedOn` the ICRA report.
- `BreadcrumbList` — Home → Tools → 8th Pay Commission arrears calculator.

Never mark the computed implied fitment factor up as `variableMeasured` from ICRA. It is this page's arithmetic; keep it in a separate row with its own `creator`.

## Internal links (to money pages)

| Link | Where it sits | Why |
|---|---|---|
| `skmtools` free business-visibility audit (enquiry) | closing block, after the FAQ | the money page for the whole tools cluster |
| `SKM-Studio` 8th CPC explained page | mid-page, after the comparison table | brand surface, holds the explainer copy |
| `/builds/tools/eighth-cpc-fitment-ladder/` | under the comparison table | the reader who wants to try a factor |
| `/builds/tools/eighth-pay-calculator/` | after the scenario cards | 1.83 / 2.57 / 3.83 scenarios |
| `/builds/tools/eighth-cpc-arrears-scenario/` | footnote to the arrears line | the original 13 Dec arrears table |
| `/builds/tools/` hub index | breadcrumb | house rule — a build that is not in the gallery does not exist |

## Outreach list (named, with why)

- **The Economic Times wealth desk** — ran the 14 December ICRA story and the 15 December "6 things ICRA estimates" slideshow; neither has a calculator. Pitch: "your ₹30,000 example, made personal".
- **Mint personal-finance desk (Sheetal Goel)** — wrote the 1, 8, 10 and 15 December fitment pieces including the ₹30,000 worked example. The implied-fitment column is the missing half of that table.
- **The Financial Express money desk** — published the 21 December caveat that the band is the bill, not take-home; this page is that caveat, applied to a reader's own pay.
- **BusinessToday personal finance** — covered the possible slip to December 2027 on 31 December; the arrears month count is the reader-side consequence of a slip.
- **CNBC-TV18 personal finance** — ran the FY2017 24.1% comparison; a before/after strip is one screenshot away.
- **PayCommissionCalc.com and SarkariSalary** — the two sites already ranking on DA mechanics; both would link a fitment-factor calculator before a news site would.
- **r/IndiaPayCommission / r/IndiaInvestments / r/govtemployees threads** — the recurring question is "how much arrears will I get"; answer with the sample run, not the link alone.
- **NC-JCM (National Council-Joint Consultative Machinery) employee-association newsletters** — the unions' 3.833 demand is on the page; the comparison is useful to them in the other direction.

## Money layer

- **Click path:** search → calculator → result → "run the free business-visibility audit" (skmtools enquiry). The calculator is free and ungated; the audit is the ask.
- **Why free:** the page is a link magnet during a 90-day window. Gating it kills the citations.
- **Sponsor/affiliate:** none on this page. A pay-commission calculator with a loan affiliate would read as advice.
- **Adjacent products:** a paid "8th CPC pay matrix by level" PDF for HR and union offices; a monthly arrears-watch newsletter from now to the report.
- **Follow-ups after the trend decays:** refresh with the real fitment factor when the report lands (expected May 2027); an annual DA-merge explainer; a pensioner DR variant.

## Prototype note

`index.html` is one self-contained file, no external requests, `noindex, nofollow` while staging. The arithmetic is printed on the page: current gross = basic × (1 + DA/100); revised gross = gross × (1 + band); gain = gross × band; implied fitment = revised gross ÷ basic; arrears = gain × months, where months is derived from the joining date against 1 Jan 2026 and 30 Jun 2027, capped at 18.
