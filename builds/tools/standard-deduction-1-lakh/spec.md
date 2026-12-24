# Build spec — Standard deduction ₹1 lakh: what it saves at your salary

- **Slug:** `standard-deduction-1-lakh`
- **Type:** tools (calculator)
- **Target site:** skmtools — target path `/tools/standard-deduction-1-lakh/` (and a section block inside the skmtools income-tax calculator)
- **Tier:** T2 (upcoming, dated — Budget 2027-28 expected Monday 1 February 2027)
- **Concept score:** 38/45, SHIP NOW
- **Window:** 39 days from 25 December 2026; **publish by 29 January 2027**; hard stop: Budget day, 1 February 2027 (after the speech the page becomes a "what changed" page and must be re-labelled within 24 hours)
- **Source trend:** https://www.ndtvprofit.com/business/budget-2027-how-much-tax-youd-save-if-the-standard-deduction-hits-rs-1-lakh-income-wise-table-12498600 (NDTV Profit, 22 December 2026)
- **Built:** 25 December 2026
- **Hub URL:** https://skm-lab.pages.dev/builds/tools/standard-deduction-1-lakh/
- **Status:** staging (noindex). Never marked Shipped or Approved by the agent.

## 1. The one-sentence pitch

If the standard deduction rises from ₹75,000 to ₹1,00,000 in the 1 February 2027 Budget, a salaried person on ₹13 lakh pays zero tax — this calculator runs the current slabs on your own salary and prints the difference.

## 2. The forced-connection sentence

This works because skmtools already positions itself as "free browser tools that answer one question and print their own arithmetic" for Indian small businesses and salaried readers, so a tax-deduction calculator is the same shape as its existing EMI, percentile and CADR tools — and it routes to the skmtools visibility audit.

## 3. Page structure, section by section

1. **Header strip** — kicker (skmtools · pre-Budget 2027 arithmetic · 25 December 2026), H1, subhead that states in the first two lines that ₹1,00,000 is a recommendation and not a government decision. Four-cell status bar: Budget date (expected, not notified), slabs used (FY 2026-27), cess (4%), scope (salary only, resident, under 60).
2. **Calculator panel** — three inputs: annual gross salary (number field + slider), regime (new default / old), proposed deduction (Grant Thornton ₹1,00,000 both regimes; ICAI ₹1,00,000 new / ₹75,000 old; custom). Output: hero saving figure, one sentence naming current and proposed tax, the zero-tax salary ceiling before and after, then two columns of line-by-line working (gross → deduction → taxable → slab tax → rebate → marginal relief → cess → payable).
3. **The arithmetic, line by line** — the same working as a table with the two columns side by side; the note under it says what is not modelled (surcharge above ₹50 lakh taxable, special-rate income, all deductions other than the standard deduction).
4. **Income-wise table** — the NDTV Profit income-wise tables for both regimes, recomputed live by the page, the reader's salary row highlighted. Ends with a self-check line: "15 of 15 published rows (NDTV Profit, 22 Dec 2026) recomputed exactly by this page."
5. **The slabs underneath** — the FY 2026-27 slab tables for both regimes with the rebate and marginal-relief rules stated in one paragraph each.
6. **Method** — three lines plus the formula and the weights; the sample run written out in full.
7. **FAQ** — six `<details>` questions: will it really happen; what salary is tax-free; why ₹26,000 at ₹13 lakh but ₹3,900 at ₹14 lakh; does the old regime gain more; does this tell me which regime to pick; which slabs are used.
8. **Sources** — nine dated links, each with the publication and the date.
9. **Footer** — "a recommendation, not a government decision, and not tax advice. Nothing here is sent anywhere."

## 4. Data table (every number carries a source and a date)

| # | Figure | Value | Source | Date |
|---|---|---|---|---|
| 1 | Standard deduction, new regime (current) | ₹75,000 | NDTV Profit — https://www.ndtvprofit.com/business/budget-2027-how-much-tax-youd-save-if-the-standard-deduction-hits-rs-1-lakh-income-wise-table-12498600 | 22 Dec 2026 |
| 2 | Standard deduction, old regime (current) | ₹50,000 | NDTV Profit, same article; Upstox — https://upstox.com/news/personal-finance/tax/budget-2027-how-raising-the-standard-deduction-to-1-lakh-could-benefit-salaried-taxpayers/article-204328/ | 22 Dec 2026; 2 Dec 2026 |
| 3 | Grant Thornton Bharat proposal | ₹1,00,000 in both regimes | Upstox — https://upstox.com/news/personal-finance/tax/budget-2027-how-raising-the-standard-deduction-to-1-lakh-could-benefit-salaried-taxpayers/article-204328/ | 2 Dec 2026 |
| 4 | ICAI proposal | ₹1,00,000 new / ₹75,000 old | Upstox — https://upstox.com/news/personal-finance/tax/budget-2027-standard-deduction-of-1-lakh-under-new-tax-regime-and-75000-in-old-proposed-by-icai-here-s-why/article-205232/ | 17 Dec 2026 |
| 5 | New regime slabs FY 2026-27 | nil to ₹4L; 5% to ₹8L; 10% to ₹12L; 15% to ₹16L; 20% to ₹20L; 25% to ₹24L; 30% above | The Consulting Crew — https://www.theconsultingcrew.in/blog/income-tax-slabs-fy-2026-27 ; Taxmann — https://www.taxmann.com/post/blog/old-vs-new-tax-regime-ay-2026-27-slabs-rebate-rules | 8 Sep 2026; AY 2026-27 |
| 6 | Rebate, new regime | whole slab tax up to ₹60,000 while taxable ≤ ₹12,00,000; marginal relief just above | The Consulting Crew; cmapbm — https://www.cmapbm.com/knowledge-centre/direct-tax/new-tax-regime-section-202/ | 8 Sep 2026; 23 Nov 2026 |
| 7 | Old regime slabs (resident, under 60) | nil to ₹2.5L; 5% to ₹5L; 20% to ₹10L; 30% above | The Consulting Crew; crosscheckai — https://crosscheckai.in/finance-acts/2026/income-tax-rates-ay-2026-27 | 8 Sep 2026; 22 Nov 2026 |
| 8 | Rebate, old regime | up to ₹12,500 while taxable ≤ ₹5,00,000; no marginal relief | The Consulting Crew | 8 Sep 2026 |
| 9 | Cess | 4% health and education cess on tax | crosscheckai (Finance Act 2026, s.2) | 22 Nov 2026 |
| 10 | Marginal relief runs out at | taxable income ≈ ₹12,70,588 | The Consulting Crew; taxcaller — https://www.taxcaller.com/income-tax-calculator/ | 8 Sep 2026; 27 Nov 2026 |
| 11 | Zero-tax gross salary, new regime | ₹12,75,000 today → ₹13,00,000 with ₹1,00,000 | Zee Business — https://www.zeebiz.com/india/news-budget-2027-how-much-additional-money-could-households-save-if-standard-deduction-increases-to-rs-100000-407460 ; Business Today — https://www.businesstoday.in/union-budget/story/budget-2027-rs-1-lakh-standard-deduction-rs-3-lakh-section-80c-limit-on-taxpayers-wishlist-570557-2026-12-01 | 22 Dec 2026; 1 Dec 2026 |
| 12 | Worked income-wise table (new regime) | 7 rows, ₹12.75L to ₹50L | NDTV Profit (table reproduced and recomputed on the page) | 22 Dec 2026 |
| 13 | Worked income-wise table (old regime) | 8 rows, ₹5.5L to ₹50L | NDTV Profit | 22 Dec 2026 |
| 14 | Budget 2027-28 date | Monday 1 February 2027, expected — not notified | The Economic Times — https://economictimes.indiatimes.com/news/budget-faqs/union-budget-2027-28-date-and-time-when-will-the-finance-minister-present-the-budget-key-details-to-know/articleshow/136633052.cms ; MF Analyser — https://mfanalyser.com/news/budget-2027-date-february-1-what-happens-and-when | 10 Dec 2026; 18 Dec 2026 |

Not used: no search-volume number is claimed. The only demand signal on file is the Trendomap note on the card (Malayalam "നികുതി" (tax) in the Google Trends India top 10 at 08:00 IST on 24 Dec 2026) — third-party, approximate, not repeated on the page.

## 5. The formula

```
taxable      = max(0, gross_salary − standard_deduction)
slab_tax     = Σ over bands: (min(taxable, band_top) − band_floor) × rate      [new: 4/8/12/16/20/24 lakh at 0/5/10/15/20/25/30%; old: 2.5/5/10 lakh at 0/5/20/30%]
new regime,  taxable ≤ 12,00,000 :  tax_before_cess = slab_tax − min(slab_tax, 60,000)
new regime,  taxable >  12,00,000 :  tax_before_cess = min(slab_tax, taxable − 12,00,000)      (marginal relief)
old regime,  taxable ≤ 5,00,000  :  tax_before_cess = slab_tax − min(slab_tax, 12,500)
old regime,  taxable >  5,00,000  :  tax_before_cess = slab_tax
total_tax    = round(tax_before_cess × 1.04)
saving       = total_tax(deduction = 75,000 or 50,000) − total_tax(deduction = 1,00,000)
```

**Weights:** gross salary 1 (each ₹1 raises taxable income by ₹1, taxed at the marginal slab rate 5–30% + 4% cess); standard deduction −1 on taxable income; cess ×1.04; rebate −min(slab tax, ₹60,000) new / −min(slab tax, ₹12,500) old; marginal relief caps tax at the excess over ₹12,00,000 in the new regime only.

**Sample run (stated input):** gross ₹13,00,000, new regime, resident, under 60, salary only.
- Today: taxable = 13,00,000 − 75,000 = 12,25,000; slab tax = 5%×4,00,000 (₹20,000) + 10%×4,00,000 (₹40,000) + 15%×25,000 (₹3,750) = ₹63,750; marginal relief caps at 12,25,000 − 12,00,000 = ₹25,000; cess 4% = ₹1,000; **tax ₹26,000**.
- Proposed: taxable = 13,00,000 − 1,00,000 = 12,00,000; slab tax = ₹60,000; rebate = ₹60,000; **tax ₹0**.
- **Saving: ₹26,000.** Zero-tax ceiling: ₹12,75,000 → ₹13,00,000.

**Validation:** the page re-runs all 15 published rows (7 new-regime, 8 old-regime) through its own `compute()` on load and prints "15 of 15 published rows (NDTV Profit, 22 Dec 2026) recomputed exactly by this page." Checked independently in Python and in Node on 25 December 2026: all 15 match.

## 6. Copy blocks

- **Headline (H1):** What does a ₹1 lakh standard deduction save you?
- **Subhead:** The standard deduction is ₹75,000 in the new tax regime and ₹50,000 in the old one (NDTV Profit, 22 Dec 2026). Industry bodies have asked for ₹1,00,000 in the Budget expected on 1 February 2027. This is a recommendation, not a government decision. Enter your salary: the calculator runs the same FY 2026-27 slabs on both numbers and shows the difference.
- **Quotable line (the one a journalist lifts):** "At a ₹13 lakh salary, raising the standard deduction from ₹75,000 to ₹1 lakh takes the tax from ₹26,000 to zero — the saving is ₹26,000, and the zero-tax salary ceiling moves from ₹12.75 lakh to ₹13 lakh."
- **Second quotable line:** "A ₹25,000 bigger deduction saves ₹26,000 at ₹13 lakh and only ₹3,900 at ₹14 lakh, because of the ₹60,000 rebate and marginal relief under the new regime."
- **Call to action:** "Check your salary above. Then run the full calculator at skmtools — or ask for the visibility audit if you run a business."
- **Disclosure line (must stay above the fold):** "A pre-Budget recommendation by industry bodies, not a government decision. Arithmetic only, not tax advice."

## 7. SEO

- **SEO title (Target Keyword | Outcome):** `Standard deduction ₹1 lakh: what it saves at your salary, calculated | skmtools`
- **Meta description (155 chars):** `If the standard deduction rises from ₹75,000 to ₹1 lakh, a ₹13 lakh salary pays zero tax. Enter your salary: current and proposed tax side by side.`
- **H1:** What does a ₹1 lakh standard deduction save you?
- **Slug:** `/tools/standard-deduction-1-lakh/`
- **Compact keywords (from the card, intent-first):** `standard deduction 1 lakh` · `income tax calculator 2027-28` · `budget 2027 income tax slab` · `13 lakh tax free salary` · `old vs new tax regime calculator`. Demand evidence: no Search Console footprint for skmtools in 1 Nov – 2 Dec 2026; Google Trends India top 10 for "നികുതി" (tax) at 08:00 IST on 24 Dec 2026 (Trends24 snapshot — third-party, approximate). Treat all as UNVERIFIED and rank on intent and fit.
- **Schema (JSON-LD, on the live page):** `WebApplication` (calculator) + `FAQPage` (the six questions) + `Article` (dated, author skmtools, dateModified on each refresh). `datePublished` 2027-01-xx, `dateModified` on the Budget refresh. Do not mark up the ₹1,00,000 as an official figure anywhere in schema.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Standard deduction ₹1 lakh calculator",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any browser",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "datePublished": "2027-01-05",
      "dateModified": "2027-01-05",
      "description": "Current and proposed income tax for a salaried individual on FY 2026-27 slabs, with the standard deduction at ₹75,000/₹50,000 versus ₹1,00,000."
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Will the standard deduction become ₹1 lakh?", "acceptedAnswer": { "@type": "Answer", "text": "No announcement has been made. ₹1,00,000 in both regimes is a Grant Thornton Bharat recommendation (Upstox, 2 December 2026); ICAI proposed ₹1,00,000 in the new regime and ₹75,000 in the old (Upstox, 17 December 2026)." } },
        { "@type": "Question", "name": "At what salary is there zero tax?", "acceptedAnswer": { "@type": "Answer", "text": "With the current ₹75,000 deduction and the ₹12 lakh rebate, a new-regime salaried person under 60 pays no tax up to a gross salary of ₹12,75,000. With a ₹1,00,000 deduction the ceiling is ₹13,00,000." } }
      ]
    }
  ]
}
```

## 8. Internal links (live site)

| From | To | Anchor |
|---|---|---|
| skmtools income-tax calculator (money page) | this page | "what a ₹1 lakh standard deduction would save you" |
| this page | skmtools income-tax calculator | "full income-tax calculator" |
| this page | skmtools visibility audit | "free business visibility audit" |
| this page | skmtools AI-visibility checker | "is your business cited in AI answers?" |
| SKM-Studio tools index | this page | "Standard deduction calculator" |
| Hub `/builds/tools/standard-deduction-1-lakh/` | this page (after promotion) | canonical |
| Any 1 February Budget page (when it exists) | this page | "the pre-Budget standard deduction calculator" |

One link in, one link out, per the compact-keyword shape. Add the page to the skmtools sitemap and the tools index in the same commit as the promotion.

## 9. Money layer

- **Money page:** skmtools income-tax calculator → the skmtools business-visibility audit enquiry. The calculator is the lead magnet; the audit is the paid step. Click path: calculator result → "Run the full calculator" → skmtools income-tax calculator → audit enquiry form.
- **Gate:** free, no email wall on the calculator. One optional email capture under the result ("tell me when the Budget changes this") — the list is the asset, not the gate.
- **Sponsor / affiliate:** none on the calculator. A single line for the audit at the bottom of the result, never above it.
- **Two adjacent paid ideas:** (a) a paid "Budget 2027 for your salary" report pack for HR and payroll consultants; (b) a sponsored placement in the skmtools tax-tools index for a CA firm.
- **Follow-ups after 1 February 2027:** refresh the same URL with the announced deduction (title "Standard deduction ₹X: what it saves at your salary, 2027-28"), keep the pre-Budget comparison as a dated section; add a "Budget 2027 vs expectation" table; next year re-open as a T3 recurring page in early January 2028.

## 10. Outreach list (named, with why)

| Who | Why they would care | What to send |
|---|---|---|
| NDTV Profit personal-finance desk | Published the income-wise table on 22 Dec 2026 that this calculator recomputes | The self-check line: 15 of 15 published rows recomputed |
| Zee Business personal finance | Published the household-saving table on 22 Dec 2026 | The ₹13 lakh → zero-tax sentence |
| Business Today tax desk | Ran the wishlist piece on 1 Dec 2026 | The old-regime ₹15,600 vs new-regime ₹3,900 comparison |
| Upstox News (personal finance) | Ran both the Grant Thornton and ICAI proposals | The proposal switch (GT vs ICAI) built into the calculator |
| Moneycontrol Hindi (tax) | Ran the slab-wise saving table on 24 Dec 2026 | The Hindi-friendly "₹13 lakh" headline figure |
| The Consulting Crew | Published the FY 2026-27 slab explainer with the marginal-relief maths on 8 Sep 2026 | The marginal-relief cut-off calculator |
| TaxGuru / Taxmann blog readers | Practitioners who want the arithmetic | The formula block and the weights line |
| r/IndiaTax, r/IndiaInvestments | Annual Budget-week threads | One honest answer with the calculator link where useful |
| CA student and tax-practitioner newsletters (ICAI student groups) | Marginal relief is a classic exam question | The ₹12,70,588 marginal-relief cut-off |
| Small-business payroll consultants (LinkedIn) | Advise salaried clients on regime choice | The "this is not advice" two-column working |

## 11. Promotion step

Rebuild in the skmtools stack (Workers + D1) at `/tools/standard-deduction-1-lakh/` keeping the design; take the title, meta and schema from section 7; add the internal links from section 8; on 1 February 2027 within 24 hours re-label the page to the announced figure and keep the pre-Budget column dated. Set `status` to `promoted` in `meta.json` and note the live URL. Until then it stays staging and noindex.
