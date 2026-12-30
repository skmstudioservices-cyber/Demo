# Build spec — The ₹25,000 EPF ceiling calculator

**Build type:** tools · **Slug:** `epf-25000-ceiling-calculator`
**Concept (Notion card):** The ₹25,000 EPF ceiling on your payslip — what ₹1,800 becomes ₹3,000, and the 2.86 lakh who joined (skmtools)
**Target site:** skmtools · **Target path:** `/epf-25000-ceiling-calculator/`
**Tier:** T1 · **Score:** 37/45 · **Verdict:** SHIP NOW · **Window:** 30 days · **Publish by:** 2027-01-05 · **Hard stop:** 2027-02-04
**Source trend:** https://www.financialexpress.com/money/epfo-expands-pf-coverage-2-86-lakh-more-employees-join-after-rs-25000-wage-limit-hike-4421599/ · 2026-12-29
**Built:** 2026-12-30 · **Status:** staging

---

## 1. The one-line pitch

On 17 September 2026 the EPF wage ceiling went from ₹15,000 to ₹25,000. Enter your basic pay and DA and this page prints your 12%, your employer's 12% split into EPS and EPF, and what the old ceiling would have taken — with the EPFO's own FAQ arithmetic reproduced line for line.

## 2. Who it is for and what they type

A salaried employee who opened a December payslip, saw a bigger PF deduction, and wants to know whether it is correct before they ask HR. Searcher language: "epf contribution calculator", "epf 25000 wage ceiling", "pf deduction from salary", "epf 12% of basic salary".

## 3. Page structure, section by section

| # | Section | What is in it | Why it is there |
|---|---|---|---|
| 1 | Masthead | Kicker "skmtools · EPF wage ceiling, 17 September 2026"; a rotated stamp reading "Ceiling ₹25,000 · w.e.f. 17 Sep 2026"; H1; a 3-line subhead that states the rule and the promise | The date is the whole story. A stamped date answers "is this current" before the eye reaches the subhead |
| 2 | Fact strip (4 cells) | ₹25,000 ceiling · ₹3,000 max employee share (was ₹1,800) · 2,85,598 new members in the ₹15,001–25,000 band · ₹820 crore government cost 2026-27 | Four numbers that answer the question without a calculator. Every one is sourced below |
| 3 | Calculator | Inputs: basic pay (₹/month), DA (₹/month), EPS member? (auto / yes / no). Output: employee 12% (hero), employer EPS 8.33%, employer EPF 3.67%, employer total, both sides per month, both sides per year, old-ceiling employee share, the monthly increase | Two inputs, one answer, the arithmetic printed under it |
| 4 | Workline | `12% × ₹20,000 = ₹2,400 · 8.33% × ₹20,000 = ₹1,666 · 3.67% × ₹20,000 = ₹734 · 24% × ₹20,000 = ₹4,800 · old ceiling 12% × ₹15,000 = ₹1,800` | Never show a result without the substituted line |
| 5 | Verdict line | One sentence that names the reader's band: below ₹15,000 (no change), ₹15,000–₹25,000 (12% of actual wages), above ₹25,000 (the cap bites) | Turns a number into a reading |
| 6 | The EPFO's own table | Five rows: ₹10,000, ₹15,000 (old ceiling), ₹20,000 (new bracket), ₹25,000 (new ceiling), ₹35,000 (above ceiling) — employee 12%, employer EPS 8.33%, employer EPF 3.67%, total 24% | This is the proof the calculator is right. The rows are the EPFO FAQ's own illustration for October 2026 onwards |
| 7 | Who joined | The Lok Sabha reply: EPF 21,22,244 / 2,85,598 · EPS 37,10,224 / 13,05,182 · EDLI 21,50,731 / 2,95,886, with the "not additive" note; then a nine-state table of new EPF enrolments | The 2.86 lakh number is the news hook and the reason to link |
| 8 | FAQ (6 `details` blocks) | ₹1,800→₹3,000 explained · the ₹15,000–₹25,000 band · above ₹25,000 and the EPS split · the September 2026 pro-rata rule · "is this a pay cut" · "does this page know my payslip" | Answers the six follow-up questions a searcher types next |
| 9 | Method and sources | The formula in words, then six dated sources with links | Checkability is the product |
| 10 | Footer | "Arithmetic only — not financial advice. No EPF interest rate is shown because none is sourced here." | The risk line, printed |

## 4. The data table (columns and sources)

| Column | Value used on the page | Source | Date |
|---|---|---|---|
| Wage ceiling | ₹25,000/month, effective 17 Sep 2026 | Ministry of Labour & Employment, notification S.O. 5109(E) | 17 Sep 2026 |
| Previous ceiling | ₹15,000/month (since September 2014) | same notification (supersedes S.O. 2702(E) dated 29 May 2026) | 17 Sep 2026 |
| Employee rate | 12% of PF wages | EPFO FAQs on the ceiling revision; JSA Prism, Sep 2026 | Sep 2026 |
| Employer rate and split | 12% = 8.33% EPS + 3.67% EPF | EPFO FAQs, Q12–Q13 illustration | Sep 2026 |
| Max employee share | ₹1,800 → ₹3,000 | EPFO FAQs Q13 table; JSA Prism, Sep 2026 | Sep 2026 |
| Max EPS share | ₹1,250 → ₹2,083 | EPFO FAQs Q13 table | Sep 2026 |
| Max employer EPF share | ₹550 → ₹917 | EPFO FAQs Q13 table | Sep 2026 |
| Above-ceiling rule | Wages > ₹25,000: EPS ₹0, employer EPF ₹3,000 (unless an existing EPS member) | EPFO FAQs Q13 footnote | Sep 2026 |
| What counts as wages | Basic + DA + retaining allowance; HRA, conveyance, overtime, bonus, gratuity excluded | JSA Prism, Sep 2026; Code on Social Security 2020 | Sep 2026 |
| September 2026 pro-rata | 1–16 Sep on ₹15,000; 17–30 Sep on ₹25,000; single ECR; ₹8,000 + ₹11,667 = ₹19,667 for wages above ₹25,000 | EPFO FAQs Q7; EY Tax Alert 25 Sep 2026 | Sep 2026 |
| New EPF enrolments, 17 Sep–20 Dec 2026 | 21,22,244 (of which 2,85,598 in the ₹15,001–25,000 band) | Ministry of Labour, Lok Sabha Unstarred Question 1002, answered 28 Dec 2026, via Financial Express | 28 Dec 2026 |
| EPS / EDLI enrolments | 37,10,224 / 13,05,182 · 21,50,731 / 2,95,886 | same reply | 28 Dec 2026 |
| Establishments adding new UANs | 2,09,756 | same reply (Annexure B) | 28 Dec 2026 |
| State split | Maharashtra 3,67,304 / 53,349 · Karnataka 2,16,538 / 38,494 · Delhi 1,69,886 / 29,818 · Gujarat 1,70,506 / 25,190 · Tamil Nadu 2,00,737 / 24,074 · Haryana 1,59,302 / 21,708 · UP 1,43,702 / 19,614 · Kerala 1,03,134 / 16,600 · Telangana 1,11,186 / 14,565 | same reply | 28 Dec 2026 |
| Government cost | ₹820 crore in 2026-27, ₹1,361 crore by 2030-31 | same reply | 28 Dec 2026 |

**Deliberately not on the page:** any EPF interest rate. None was sourced for this build, so the page prints none.

## 5. Copy blocks

**H1:** Your EPF wages are capped at ₹25,000. Here is what that does to your payslip.

**Subhead:** On 17 September 2026 the government raised the EPF wage ceiling from ₹15,000 to ₹25,000 a month. Your 12% is now worked out on up to ₹25,000 — a maximum of ₹3,000 instead of ₹1,800. Enter your basic pay and DA to see your own numbers and what the old ceiling would have taken.

**Quotable line (for a journalist to lift in one sentence):** The EPF wage ceiling went from ₹15,000 to ₹25,000 on 17 September 2026, and the government told the Lok Sabha on 28 December that 2,85,598 new EPF members were enrolled in the ₹15,001–₹25,000 wage band in the three months after.

**Second quotable line:** Twelve per cent of ₹15,000 is ₹1,800. Twelve per cent of ₹25,000 is ₹3,000. But an employee on ₹20,000 of PF wages contributes ₹2,400 — the ceiling is a cap, not a flat deduction.

**Call to action:** "Check your December payslip against the arithmetic — then run a free visibility audit" (routes to the skmtools audit enquiry).

**Micro-copy under the input:** "PF wages are basic pay + DA + retaining allowance (if any) — not your gross salary. House rent allowance, conveyance, overtime, bonus and gratuity are excluded."

## 6. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`EPF Contribution Calculator, ₹25,000 Ceiling | What Your Payslip Deducts Now`

**Meta description (155 chars):**
`The EPF wage ceiling rose from ₹15,000 to ₹25,000 on 17 September 2026. Enter basic pay and DA for your 12% deduction, the employer's EPS–EPF split and the old-ceiling comparison.`

**H1:** as above.
**URL:** `/epf-25000-ceiling-calculator/`
**Compact keywords (the searcher's own words):** epf contribution calculator · epf 25000 wage ceiling · pf deduction from salary · epf 12% of basic salary · epf wage ceiling 15000 to 25000 · ₹25000 pf deduction per month.
**Demand evidence:** Google Trends India, 28 Dec 2026 — 'कर्मचारी भविष्य निधि' in the 100K+ bucket, +1000% (tallyrake.com/trending, third-party estimate, 28 Dec 2026). No other volume figure is claimed.

## 7. Schema markup

Emit three JSON-LD blocks on the production page:

```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "EPF Contribution Calculator — ₹25,000 wage ceiling",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Any",
  "isAccessibleForFree": true,
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
  "datePublished": "2026-12-30",
  "dateModified": "2026-12-30",
  "about": {
    "@type": "Legislation",
    "name": "Ministry of Labour and Employment notification S.O. 5109(E)",
    "legislationDate": "2026-09-17"
  },
  "citation": [
    "https://taxbykk.com/news/labour-ministry/2026-09/epf-wage-ceiling-25000/so-5109-e-2026-09-17.pdf",
    "https://www.financialexpress.com/money/epfo-expands-pf-coverage-2-86-lakh-more-employees-join-after-rs-25000-wage-limit-hike-4421599/"
  ]
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "Why does my EPF deduction go from ₹1,800 to ₹3,000?",
      "acceptedAnswer": { "@type": "Answer", "text": "The wage ceiling rose from ₹15,000 to ₹25,000 on 17 September 2026. 12% of ₹15,000 is ₹1,800 and 12% of ₹25,000 is ₹3,000. An employee on ₹20,000 of PF wages contributes ₹2,400 — the ceiling is a cap, not a flat deduction." } },
    { "@type": "Question", "name": "My basic pay plus DA is between ₹15,000 and ₹25,000. What changed?",
      "acceptedAnswer": { "@type": "Answer", "text": "You are now inside mandatory EPF coverage. You contribute 12% of actual PF wages and your employer's 12% splits 8.33% to EPS and the balance to EPF. At ₹20,000 of PF wages: ₹2,400 employee, ₹1,666 EPS, ₹734 EPF." } },
    { "@type": "Question", "name": "My salary is above ₹25,000. Does anything change?",
      "acceptedAnswer": { "@type": "Answer", "text": "The total is capped at 12% of ₹25,000. If you are an EPS member the pension share is now 8.33% of ₹25,000 — ₹2,083 — instead of ₹1,250, and the employer's EPF share is ₹917." } },
    { "@type": "Question", "name": "What about the September 2026 payslip?",
      "acceptedAnswer": { "@type": "Answer", "text": "EPFO's FAQs pro-rate September 2026: contributions for 1–16 September use the ₹15,000 ceiling and 17–30 September the ₹25,000 ceiling, in a single ECR." } },
    { "@type": "Question", "name": "Is the higher EPF deduction a pay cut?",
      "acceptedAnswer": { "@type": "Answer", "text": "Take-home pay falls and the EPF balance rises by the same amount plus the employer's matching share. The government told the Lok Sabha the change costs it ₹820 crore in 2026-27, rising to ₹1,361 crore by 2030-31." } }
  ]
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "skmtools", "item": "https://skmtools.pages.dev/" },
    { "@type": "ListItem", "position": 2, "name": "EPF ₹25,000 ceiling calculator", "item": "/epf-25000-ceiling-calculator/" }
  ]
}
```

## 8. Internal links (and the money path)

| Link | Anchor text | Why |
|---|---|---|
| skmtools free-tool index | "all free tools" | Keeps the visit on the hub |
| skmtools audit enquiry | "run a free visibility audit" | The money page. Click path: search → calculator → CTA → audit enquiry form |
| SKM-Studio tools index | "SKM Studio tools" | Brand surface and hiring page |
| Related build: `builds/tools/play-trader-status-checker/` | "the Google Play trader status checker" | Same audience — an Indian small business owner who has to get a compliance question right this week |
| Related build: `builds/tools/aadhaar-fee-clock/` | "Aadhaar fee clock" | Same "what does the rule cost me this month" shape |

## 9. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| Mint — Money / Personal Finance desk | Ran the 24 Dec 2026 ceiling explainer; a calculator they can embed is the follow-up | The one-line quotable + the embed link |
| The Economic Times — Wealth / PF desk | Ran the ₹1,800 → ₹3,000 comparison on 28 Dec 2026 | The ₹20,000 example: ₹2,400 not ₹3,000 |
| Financial Express — PF Desk (author of the 29 Dec 2026 story) | Owns the Lok Sabha reply; the state table is the visual they have not published | The nine-state table, as a CSV |
| Business Standard — personal finance | Covers the payroll-compliance angle for employers | The employer split: ₹2,083 EPS / ₹917 EPF |
| ClearTax and Zoho Payroll blogs | Both rank on "epf contribution calculator" and link to tools they trust | The EPFO FAQ row reproduction |
| PayrollTool.in, StaffNews.in, helloaccounting.in | Small niche sites that republished the EPFO FAQ; a calculator is the natural next link | The EPFO Q13 table with sources |
| r/IndiaTax, r/personalfinanceindia, r/IndiaInvestments | Every January: "why is my PF deduction higher this month" | A plain answer + the link, no spam |
| CA and payroll consultant newsletters (e.g. TaxGuru) | They answer this question for clients all month | The above-ceiling EPS rule, which most summaries get wrong |
| Small PF-claim YouTube channels | Search demand is on 'EPF' in Hindi | A 60-second screen recording of the calculator |

## 10. Build notes

- Self-contained: one HTML file, no external requests, no webfonts, no libraries. Dark mode via `prefers-color-scheme`.
- The formula is in `meta.json`. The arithmetic is printed under the answer on the page.
- Self-test run on 30 Dec 2026 (Node, 6 assertions): the calculator reproduces all five rows of the EPFO FAQ Q13 illustration — ₹10,000 → 1,200/833/367; ₹15,000 → 1,800/1,250/550; ₹20,000 → 2,400/1,666/734; ₹25,000 → 3,000/2,083/917; ₹35,000 → 3,000/0/3,000 — plus ₹35,000 with an existing EPS member → 3,000/2,083/917. 6 of 6 passed.
- **Do not add** an interest rate, a pension projection, or a "you should" line. Arithmetic only.
- **Promote step:** rebuild as an inline island on skmtools `/epf-25000-ceiling-calculator/`, keep the tokens, take title/meta/schema from this spec, strip `noindex` on the production copy only, and add a link from every existing salary/tax tool page.
