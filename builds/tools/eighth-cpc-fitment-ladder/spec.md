# Build spec — The 8th CPC fitment ladder

**Slug:** `eighth-cpc-fitment-ladder`
**Build type:** tools (a calculator — one input, one printed sum)
**Target:** `skmtools` → `/eighth-cpc-fitment-factor-calculator/`
**Tier:** T1 (emerging, this week) · **Score:** 39/45 · **Verdict:** BUILD NEXT
**Built:** 2026-12-14 · **Publish by:** 2026-12-20 · **Hard stop:** 2027-05-03 (report deadline)
**Source trend:** https://www.livemint.com/money/personal-finance/8th-pay-commission-from-fitment-factor-to-arrears-7-key-decisions-employees-and-pensioners-are-waiting-for-11797091837762.html (Mint, 13 Dec 2026)

## 1. The one-line pitch

Seven fitment factors are being quoted for the 8th Pay Commission; the page prints what each one does to your own basic pay, and separates the DA you already draw from the raise you are actually being offered.

## 2. Why this page exists (the forced-connection sentence)

This works because `skmtools` can credibly claim the arithmetic of a pay multiplier — a free browser tool that answers one question and prints its own working — on a commission whose report is due 3 May 2027 and whose factor nobody has notified.

The card is marked NEW NICHE. skmtools is the first home because it is the portfolio's calculator surface; the audience mismatch (small businesses vs salaried central-government employees) is real and is why the money page is weak, not why the page is wrong. This build does **not** duplicate `builds/tools/eighth-cpc-arrears-scenario` (which computes revised basic and 18-month arrears at 30%/40%): this one is the proposal table — one input, N attributed scenarios, no verdict — which is the reusable component the parked 8th-CPC idea identified as the valuable half.

## 3. Page structure, section by section

| # | Section | What it does | Word budget |
|---|---|---|---|
| 1 | Masthead | Kicker (staging · date), H1 "1.83 is an 83% rise in basic pay. It is not an 83% rise in your pay.", standfirst, four-fact meta strip (report due 3 May 2027 · no approved factor · DA 63% · 48.54 lakh employees, 68.71 lakh pensioners) | 110 |
| 2 | Status bar | Four cells: commission constituted 3 Nov 2025 · report deadline 3 May 2027 · implementation Oct–Nov 2027 at earliest · every factor here unapproved | 40 |
| 3 | The ladder | Two inputs (basic pay/pension, DA slider) + five level chips → headline answer (real % at 1.83, revised basic, break-even factor) + the 7-row proposal table + a break-even row | 60 |
| 4 | Real change, as a bar | Diverging CSS bar chart of real % change per proposal, zero line at the break-even | 30 |
| 5 | The arithmetic, printed | Seven numbered steps for the current input, plus the cross-check against JPMorgan's and Axis Bank's published models | 90 |
| 6 | What the factor cannot tell you | Two note cards: allowances/DA reset/effective date; and why 1.50 is a pay cut | 150 |
| 7 | Model cross-check table | Level 5–9 at 1.83 against the Economic Times column — five exact matches | 40 |
| 8 | FAQ | Six collapsible questions, opening on "Is 1.83 the recommendation?" | 380 |
| 9 | Sources | Ten dated entries, each a full URL | 120 |
| 10 | Footer | Staging notice, no-advice line, self-containment note | 40 |

## 4. The data table (columns and sources)

The page's whole dataset is the proposal list. Nothing else is stored.

| Column | Content | Source | Date |
|---|---|---|---|
| `factor` | 1.50, 1.83, 2.00, 2.20, 3.83, 4.00, 4.38 | see rows below | — |
| `proposer` | who published the number | see rows below | — |
| `note` | the label they gave it (base case, upside, demand) | see rows below | — |

| Factor | Proposer | Label | Source | Date |
|---|---|---|---|---|
| 1.50 | MOFSL (Motilal Oswal) | base case | Moneycontrol, https://www.moneycontrol.com/news/business/personal-finance/8th-pay-commission-revised-basic-pay-under-nc-jcm-mofsl-axis-bank-and-jp-morgan-fitment-factor-assumptions-14099090.html | 8 Dec 2026 |
| 1.83 | JPMorgan | base case | NDTV Profit, https://www.ndtvprofit.com/economy/8th-pay-commission-jpmorgans-1-83-fitment-factor-math-could-surprise-govt-employees-12382377 | 26 Nov 2026 |
| 1.83 | Axis Bank Research | base case | CNBC-TV18, https://www.cnbctv18.com/personal-finance/8th-pay-commission-axis-bank-on-likely-payouts-arrears-implementation-timeline-20047983.htm | 3 Dec 2026 |
| 2.00 | Axis Bank Research | upside scenario | CNBC-TV18, same URL | 3 Dec 2026 |
| 2.20 | Axis Bank Research | high scenario | CNBC-TV18, same URL | 3 Dec 2026 |
| 3.83 | NC-JCM staff side | union demand | Mint, https://www.livemint.com/money/personal-finance/8th-pay-commission-jpmorgan-estimates-1-83-fitment-factor-7-2-lakh-crore-payout-including-4-lakh-crore-arrears-11795838064732.html | 28 Nov 2026 |
| 4.00 | BPMS | union demand | Mint, same URL | 28 Nov 2026 |
| 4.38 | IRTSA | union ceiling | Mint, same URL | 28 Nov 2026 |

**Context constants (displayed, not computed):**

| Constant | Value | Source | Date |
|---|---|---|---|
| DA and DR in force | 63% of basic pay/pension, w.e.f. 1 Jul 2026 | Cabinet decision, Indian Express https://indianexpress.com/article/india/dearness-allowance-hike-central-government-employees-10940453/ ; DoE OM No. 1/2(i)/2026-E.II(B), https://dearcolleague.in/official-orders/28c89fbbf66408fed622b0279e2f37e1ecfeac41908364cee2361c05cdca45c8 | 28–29 Oct 2026 |
| Commission constituted | 3 Nov 2025, 18-month term | 8cpc.gov.in, https://8cpc.gov.in/about-department/introduction/ | — |
| Report deadline | 3 May 2027 | Mint, https://www.livemint.com/money/personal-finance/8th-pay-commission-from-fitment-factor-to-arrears-7-key-decisions-employees-and-pensioners-are-waiting-for-11797091837762.html | 13 Dec 2026 |
| Implementation assumption | Oct 2027 earliest (Axis) · Nov 2027 (JPMorgan) | CNBC-TV18 (above); Mint 28 Nov 2026 (above) | 3 Dec 2026 |
| Beneficiaries | 48.54 lakh employees, 68.71 lakh pensioners | Indian Express (above) | 28 Oct 2026 |
| Level 5–9 basics (7th CPC) | 29,200 / 35,400 / 44,900 / 47,600 / 53,100 | Economic Times, https://economictimes.indiatimes.com/wealth/save/8th-pay-commission-latest-news-salary-fitment-factor-calculator-what-axis-bank-jp-morgan-mofsl-reports-say-about-fitment-factor-and-pay-rise/articleshow/136447105.cms | 4 Dec 2026 |

## 5. The formula

```
M       = 1 + DA/100                     (DA multiplier; 1.63 at the statutory 63%)
revised = F × basic                      (F = fitment factor)
nominal = F − 1
realBasic = revised / M                  (DA-neutral basic)
realPct   = F / M − 1                    (real change)
realGain  = realBasic − basic
breakeven = 1 + DA/100
```

Weights: every input has weight 1 — the formula is exact, not weighted. `F` multiplies basic linearly; `M` divides the result. There is no third input and no assumption inside the calculation. The only assumption on the page is the DA rate, and it is a user control, defaulted to the statutory 63%.

**Sample run (the page default):** basic ₹44,900 (Level 7 entry), DA 63%, so M = 1.63.
- revised = 1.83 × 44,900 = **₹82,167**
- nominal = 0.83 → **+83.00%**
- realBasic = 82,167 ÷ 1.63 = **₹50,409.20**
- realPct = 1.83 ÷ 1.63 − 1 = **+12.27%**
- realGain = 50,409.20 − 44,900 = **+₹5,509.20 a month**
- break-even = **1.63**; at 1.50, realPct = 1.50 ÷ 1.63 − 1 = **−7.98%** (−₹3,580.98)

**Model cross-check:** JPMorgan's published construction is (1 + 0.60) × 1.14 = 1.83, and 1.83 ÷ 1.60 − 1 = 14.375% — their stated "real rise of only about 14%". Axis Bank reports 1.83 as a 14.3% real rise. Both are reproduced by the formula above at a 60% DA.

## 6. Copy blocks

**H1:** 1.83 is an 83% rise in basic pay. It is not an 83% rise in your pay.

**Subhead:** Seven fitment factors are being quoted for the 8th Pay Commission, from MOFSL's 1.50 to IRTSA's 4.38. A fitment factor does two jobs at once: it folds the dearness allowance you already draw into your basic pay, and only then adds the real increase. Enter your basic pay below and the page separates the two.

**The quotable line (one sentence a journalist can lift):** At the 63% DA in force since July 2026, a fitment factor of 1.63 is the point at which a central government employee gains nothing at all — which puts MOFSL's 1.50 base case roughly 8% below break-even.

**CTA (primary):** Enter your basic pay → see what each proposed factor is worth in today's money.
**CTA (secondary, money page):** Read the arrears side → the 18-month arrears table at 30% and 40%.

**SEO title:** 8th Pay Commission Fitment Factor Calculator | What 1.83 Adds to Your Basic Pay
(57 characters before the pipe; 88 total. Target keyword first, outcome second.)

**Meta description (154 chars):** Seven fitment factors are on the table for the 8th Pay Commission. Enter your basic pay and see the revised figure, the real rise after DA, and the break-even factor.

**Slug:** `/eighth-cpc-fitment-factor-calculator/`

## 7. Schema markup

Three nodes in one `@graph`, on the promoted page:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://skmtools.pages.dev/eighth-cpc-fitment-factor-calculator/#app",
      "name": "8th Pay Commission Fitment Factor Calculator",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any modern browser",
      "isAccessibleForFree": true,
      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"},
      "featureList": [
        "Revised basic pay at seven published fitment factors",
        "DA-neutralised basic pay and real percentage change",
        "Break-even fitment factor at the current DA rate"
      ],
      "datePublished": "2026-12-20",
      "dateModified": "2026-12-20"
    },
    {
      "@type": "FAQPage",
      "@id": "https://skmtools.pages.dev/eighth-cpc-fitment-factor-calculator/#faq",
      "mainEntity": [
        {"@type": "Question", "name": "Is the 1.83 fitment factor the 8th Pay Commission's recommendation?",
         "acceptedAnswer": {"@type": "Answer", "text": "No. No fitment factor has been notified. 1.83 is the base case published by JPMorgan on 26 November 2026 and by Axis Bank Research on 3 December 2026. The commission has until 3 May 2027 to submit its report."}},
        {"@type": "Question", "name": "Why is an 83% rise in basic pay only a 12% real rise?",
         "acceptedAnswer": {"@type": "Answer", "text": "Because the fitment factor merges the dearness allowance already being paid into the new basic pay. At a 63% DA, dividing 1.83 by 1.63 leaves a real increase of 12.27%. At the 60% DA JPMorgan assumed, the same factor gives 14.4%."}},
        {"@type": "Question", "name": "What is the break-even fitment factor?",
         "acceptedAnswer": {"@type": "Answer", "text": "The break-even factor is 1 plus the DA rate. At the 63% DA in force from 1 July 2026 it is 1.63: at that factor an employee's real pay is unchanged. Any factor below 1.63 reduces real pay."}},
        {"@type": "Question", "name": "When will the 8th Pay Commission report be submitted?",
         "acceptedAnswer": {"@type": "Answer", "text": "The commission was constituted on 3 November 2025 with 18 months to report, which places the deadline at 3 May 2027. Implementation follows separately; Axis Bank assumes October 2027 and JPMorgan November 2027."}},
        {"@type": "Question", "name": "Does the same fitment factor apply to pensioners?",
         "acceptedAnswer": {"@type": "Answer", "text": "The multiplier arithmetic is the same, with dearness relief merged the way DA is. Pension revision, family pension and the fitment applied to pension are decided separately by the commission."}},
        {"@type": "Question", "name": "Which fitment factors have been proposed?",
         "acceptedAnswer": {"@type": "Answer", "text": "MOFSL 1.50, JPMorgan and Axis Bank 1.83, Axis Bank scenarios of 2.00 and 2.20, the NC-JCM staff side 3.83, BPMS 4.00 and IRTSA up to 4.38. None is approved."}}
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Tools", "item": "https://skmtools.pages.dev/tools/"},
        {"@type": "ListItem", "position": 2, "name": "8th Pay Commission fitment factor calculator"}
      ]
    }
  ]
}
```

## 8. Internal links

| Where | Anchor | Target | Why |
|---|---|---|---|
| Body, after the ladder | "the 18-month arrears table at 30% and 40%" | `/builds/tools/eighth-cpc-arrears-scenario/` → promoted `/eighth-cpc-arrears/` | the sibling build; arrears is the second question everyone asks |
| Body, note card | "the 7th CPC's 2.57 absorbed 125% DA" | `/builds/tools/eighth-cpc-arrears-scenario/` | keeps the cross-commission comparison on a page the portfolio owns |
| Footer CTA | "other free tools" | `/tools/` index | the tools hub is the money-adjacent surface |
| Money page block | "business visibility audit" | skmtools audit result page | fallback conversion if the pay audience converts at all |
| FAQ, pensioners | "small-savings reset board" | `/builds/trackers/small-savings-reset-board/` | the pensioner-adjacent asset the portfolio already has |

No near-me links: the portfolio rule is that a pure macro story never gets forced onto a near-me site.

## 9. AI visibility plan

- **The quotable statistic:** "At the 63% DA in force since 1 July 2026, the break-even fitment factor is 1.63 — a 1.50 factor is a real pay cut of about 8%." No other page in the results prints a break-even factor.
- **The method paragraph:** section 5 of this spec, reproduced on the page as the printed arithmetic. LLM answers reward a page that shows the working.
- **The table:** seven rows with the proposer and the publication date in the same cell. This is what an assistant quotes when asked "what fitment factor is being discussed".
- **Schema:** WebApplication + FAQPage, so the FAQ block is extractable.
- **`llms.txt`:** not needed for this page; skmtools already serves crawlable static HTML.

## 10. Distribution and named outreach

| Outlet / community | Why they would care | What to send |
|---|---|---|
| Mint money desk (Shivam Shukla, Sheetal Goel — bylines on the 12–13 Dec 8th CPC pieces) | already running the seven-decisions and fitment-factor series | the break-even table: 1.63 is the number their pieces do not state |
| NDTV Profit economy desk (carried the JPMorgan 1.83 explainer, 26 Nov 2026) | their story is exactly "83% is really 14%" | the calculator as the interactive for that explainer |
| CNBC-TV18 personal finance desk (broke the Axis Bank note, 4 Dec 2026) | Axis's 14.3% is reproducible from the formula | the cross-check: 1.83 ÷ 1.60 − 1 = 14.4% |
| Moneycontrol personal finance (8 Dec 2026 revised-basic table) | publishes level-wise tables | offer the level chips as a data source |
| Economic Times wealth desk (4 Dec 2026 level table) | their table is the page's cross-check | the five exact matches |
| Taxguru / CAclubindia / Taxmann | the salaried-employee audience reads these for the arithmetic | a 300-word explainer with the break-even line, linking the tool |
| r/IndiaInvestments, r/india government-employee threads | high-intent discussion of the factor | answer with the break-even arithmetic, not a link drop |
| NC-JCM staff side associations (press notes) | they are arguing for 3.83; the page shows what 3.83 is worth in real terms | the 3.83 row at the current DA |
| Central government employee WhatsApp/Telegram groups (via the above) | the audience that shares one number | a single image of the ladder table |

## 11. Money layer

- **Money page:** the pay calculator page → tax-saving and insurance affiliate → newsletter for the report date (3 May 2027). Weak by design: the audience is salaried central-government employees, a poor match for local-services lead gen.
- **Gating:** free, no email gate. A gated calculator with no audience is a dead end; the newsletter signup sits under the table as a secondary action.
- **Follow-ups that keep it alive:** (1) the 1.83 DA-adjusted pay table card (37/45, due 2026-12-20) becomes the "what the factor does to allowances" companion; (2) refresh on the interim report, if one is filed; (3) the 3 May 2027 report-day rewrite, where the page switches from scenario table to record; (4) the 7th CPC comparison page (2.57 vs 125% DA) as an evergreen explainer.
- **Two adjacent paid ideas:** a ₹499 "pay-slip to revised-basic" PDF pack for employee associations; a sponsored slot for a pension-fund or insurance comparison once the newsletter has 2,000 subscribers.

## 12. Risk

Tax- and pay-adjacent content. The page prints arithmetic and attributed proposals only — no advice on what anyone should be paid, no claim about what will be notified. Every factor is attributed to its proposer and dated. The words "estimate", "demand" and "unapproved" appear on every row. Nothing about any named individual's conduct. Brand-safety check against `config/brand-safety.md`: no death, disaster, communal, political or medical angle; a pay commission is a statutory process, not a controversy.
