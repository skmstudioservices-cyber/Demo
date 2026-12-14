# Build spec — The real-rate board

**Slug:** `real-rate-board` · **Type:** tools (a calculator) · **Tier:** T0 · **Score:** 38/45 · **Verdict:** SHIP NOW
**Target site:** skmtools → `/real-rate-board/` · **Built:** 15 December 2026 · **Publish by:** 17 December 2026 · **Hard stop:** 12 January 2027 (next CPI print makes this board stale; refresh, do not retire)
**Source trend:** CPI for November 2026 at 6.17%, released 14 December 2026 — https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/dec/doc_10748_20261214_15531201.pdf
**Concept card:** https://app.notion.com/p/436d732a925f81e88a45df6ee2f92ec5

---

## 1. The one-line pitch

Retail inflation has been above the RBI's 6% ceiling for two months and the repo is now 6.00%; this page takes any deposit rate, cuts the tax slab out of it and tells the reader the real return, the nominal rate they actually need to break even, and the rupees the gap costs.

## 2. Why this page, and why now

Two official numbers landed nine days apart: the RBI raised the repo 50 bps to 6.00% on 4 December 2026, and the NSO reported CPI at 6.17% on 14 December 2026 — the second consecutive month above the tolerance band, with food at 9.04%. Every bank-rate story that follows will quote the nominal rate. Almost none will print the post-tax, post-inflation number, which at the 30% slab is **negative** for every one-year deposit rate in the market.

That gap is the asset. It is arithmetic, it is checkable, and it is one sentence a journalist can quote.

## 3. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 1 | Masthead | Kicker (staging, date, not indexed), H1 with the computed verdict in it, dek with the two official numbers and the promise | The headline carries a number, so the page reads as a finding, not a form |
| 2 | Official strip | Five cells: CPI 6.17%, food 9.04%, repo 6.00%, SDF/MSF 5.75/6.25, next CPI release 12 Jan 2027 — each with its source and date | Every number on the page is traceable in one glance; this is the block journalists screenshot |
| 3 | Provenance line | Base year 2024=100, provisional status, October final at 6.09%, the 50 bps hike and the stance | Prevents the single most common error in Indian inflation commentary: mixing series |
| 4 | Input panel (left) | Nominal rate (number + slider), inflation selector (CPI 6.17 / food 9.04 / RBI Q3 6.3 / RBI FY27 5.3 / custom), tax slab chips (0/5/20/30), amount, years, and a "what this page does not do" box | Nothing is pre-filled from a bank's rate card; the reader supplies their own number |
| 5 | Verdict panel | The real return at 4 decimals, a −6% to +6% scale bar with a zero marker, and one plain sentence with the rupee shortfall | The answer before the explanation |
| 6 | KPI row | Post-tax nominal, real before tax, break-even nominal, value after *n* years | Four numbers that each answer a different follow-up question |
| 7 | Receipt | Seven numbered steps reprinting the arithmetic with the reader's own inputs | The AI-visibility and trust play: a page that shows its working gets quoted and cited |
| 8 | The board | 13 nominal rates (3.0%–9.0% in 0.5 steps) × 4 tax slabs, every cell a computed real return, red/green by sign, current row outlined | The comparative layer that makes the page linkable rather than merely useful |
| 9 | Break-even line | Break-even nominal rate per slab, printed in words under the table | The single most quotable sentence on the page |
| 10 | Weights panel | Sensitivity of the answer to +1 pp of rate, inflation, tax, and +₹1 lakh of amount | Answers "how much does this actually matter" without a second page |
| 11 | Chart | Inline SVG: purchasing power of the amount over 10 years against the amount held flat | One visual, no library, works offline |
| 12 | Method | The formula block, why Fisher is used rather than n − i, how to read the board | The method paragraph is what an AI answer engine quotes |
| 13 | Sources | Every figure, publisher and date, in one paragraph | Sourcing discipline visible on the page |
| 14 | Footer | Staging note, "arithmetic only, not financial advice" | Compliance line |

## 4. The data table

| # | Field | Value | Source | Date | Type |
|---|---|---|---|---|---|
| 1 | CPI (general), November 2026, combined | 6.17% (provisional) | NSO/MoSPI press release, CPI base 2024=100 | 14 Dec 2026 | Official |
| 2 | CPI, rural / urban | 6.74% / 5.46% | same release | 14 Dec 2026 | Official |
| 3 | CPI, October 2026 (final) | 6.09% | same release | 14 Dec 2026 | Official |
| 4 | Food inflation (CFPI), November 2026 | 9.04% (rural 9.20%, urban 8.75%) | same release | 14 Dec 2026 | Official |
| 5 | Food and beverages division | 8.64% | same release, Annexure I | 14 Dec 2026 | Official |
| 6 | Restaurants and accommodation division | 10.73% | same release, Annexure I | 14 Dec 2026 | Official |
| 7 | Housing, water, electricity, gas | 3.22% | same release, Annexure I | 14 Dec 2026 | Official |
| 8 | Health | 2.47% | same release, Annexure I | 14 Dec 2026 | Official |
| 9 | Transport | 5.98% | same release, Annexure I | 14 Dec 2026 | Official |
| 10 | Repo rate | 6.00% (+50 bps) | RBI, Monetary Policy Statement 2026-27 | 4 Dec 2026 | Official |
| 11 | SDF / MSF / Bank Rate | 5.75% / 6.25% / 6.25% | RBI, same statement | 4 Dec 2026 | Official |
| 12 | RBI CPI projection, 2026-27 | 5.3% | RBI, same statement | 4 Dec 2026 | Projection |
| 13 | RBI CPI projection, Q3 2026-27 | 6.3% | RBI, same statement | 4 Dec 2026 | Projection |
| 14 | RBI CPI projection, Q4 2026-27 | 6.1% | RBI, same statement | 4 Dec 2026 | Projection |
| 15 | RBI CPI projection, Q1 2027-28 | 5.8% | RBI, same statement | 4 Dec 2026 | Projection |
| 16 | RBI core inflation projection, 2026-27 | 4.3% | RBI, same statement | 4 Dec 2026 | Projection |
| 17 | Next CPI release | 12 January 2027 | NSO press release | 14 Dec 2026 | Official calendar |
| 18 | Deposit nominal rate | reader-entered | reader's own rate card | — | Input, never sourced |
| 19 | Marginal tax slab | reader-entered (0/5/20/30) | reader's own slab | — | Input, never sourced |

**Rule:** no bank rate appears anywhere in the build. A rate the reader cannot verify against their own statement is a liability, not a feature.

## 5. Copy blocks

**H1 (carries the computed verdict):**
> The real-rate board: a 7% deposit is losing 1.20% a year at the 30% slab

**Subhead / dek:**
> Retail inflation was 6.17% in November 2026 and the repo is 6.00%. Type your own deposit rate, your tax slab and your amount. The board prints what is left after inflation and tax, the nominal rate you need to break even, and the rupees of purchasing power the gap costs you.

**The quotable line (for outreach emails and the press note):**
> At 6.17% inflation, a depositor in the 30% slab needs a nominal 8.81% to stand still — and even the top row of the board, 9.00%, clears it by 0.12 percentage points.

**Second quotable line (the counter-intuitive one):**
> The tax slab, not the bank, decides whether a deposit beats inflation: the same 7% that returns −1.20% at the 30% slab returns +0.78% at the 0% slab.

**CTA (primary):**
> Put your own numbers in — the board answers before you scroll.

**CTA (secondary, money page):**
> Running a business rather than a deposit? The visibility audit prices what your customers actually see.

**Disclaimer line (footer, always visible):**
> Arithmetic only, not financial advice. Every figure is an estimate before product terms, TDS and cess.

## 6. SEO

**Title tag (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Real Interest Rate Calculator 2026 | What Your Deposit Earns After Tax and Inflation`
(74 characters — trim to `Real Interest Rate Calculator | After Tax and Inflation` at 59 if the CMS caps at 60.)

**Meta description (155 characters):**
`CPI is 6.17% and the repo 6.00%. Enter your deposit rate and tax slab — see the real return, the break-even rate, and what the gap costs in rupees.`

**H1:** as above. **H2s:** the official numbers · your inputs · the working · the board · what each input is worth · the formula · how to read the board · sources.

**URL:** `/real-rate-board/` (short, says what it is; a keyword URL like `/real-interest-rate-calculator/` is the alternative if skmtools standardises on keywords).

**Target keyword cluster** (purchase intent, in the searcher's words):
- real interest rate calculator india
- fd return after inflation calculator
- is my fd beating inflation
- post tax fd return calculator
- negative real interest rate india
- break even fd rate inflation
- savings account real return calculator

Demand evidence: **none obtained this run.** No Search Console rows exist for skmtools, and no third-party volume figure was retrievable. Do not print a volume estimate on this page. The demand spine is structural: the RBI's own 4 December projection keeps CPI at or above 6% for three more quarters, so the question recurs every month on the 12th, when CPI prints.

## 7. Schema markup (JSON-LD)

Two blocks, in the `<head>`:

1. **`WebApplication`** — `name`, `applicationCategory: "FinanceApplication"`, `operatingSystem: "Any"`, `offers` with `price: "0"`, `priceCurrency: "INR"`, `featureList` naming the four outputs, and `isAccessibleForFree: true`.
2. **`FAQPage`** — the six questions from `draft.md` §FAQ, verbatim question text and the first two sentences of each answer.

Do **not** add `FinancialProduct`, `InvestmentOrDeposit` or `LoanOrCredit` markup. This page computes a ratio; it does not offer a product, and the wrong `@type` is what turns a calculator into a compliance problem.

## 8. Internal links (the click path)

| Anchor | Target | Why |
|---|---|---|
| "the FD rate ladder after 4 December" | `/builds/tools/fd-rate-ladder/` → banksnearme `/fd-rate-ladder/` | The nominal side of the same question; this page is the real side |
| "when the next print lands" | `/builds/trackers/inflation-mandate-clock/` | Keeps the reader after the 12 January refresh |
| "what a repo move does to an EMI" | `/builds/tools/emi-repricing-clock/` | The borrower half of the rate story |
| "the 8th CPC fitment ladder" | `/builds/tools/eighth-cpc-fitment-ladder/` | Same audience, salary-side arithmetic |
| "the visibility audit" (CTA) | skmtools `/audit/` | Money page |
| "the full idea library" | `/ideas/` | Long tail, keeps sessions alive |

## 9. Named outreach list

Each of these has a reason to link, not a hope.

| Who | Why they would cite it | The one line to send |
|---|---|---|
| **Mint Money** (personal finance desk) | Runs a monthly "what inflation does to your savings" piece; has no calculator of its own | "8.81% is the break-even for a 30% slab — here is the board for every rate and slab." |
| **Moneycontrol** (personal finance) | Covers every MPC and CPI print with a savings angle | "Same 7% deposit: −1.20% real at 30%, +0.78% at 0%. One page, both numbers." |
| **Business Standard** (economy desk) | Broke the "second month above the ceiling" story on 14 December | "Your 6.17% print, run through a 30% slab, is a negative deposit rate — the board is free to embed." |
| **The Hindu** (business) | Carried the NSO release on 14 December | "A CPI-linked calculator that prints its own working, updated on every print." |
| **Freefincal** (Pattabiraman Murari) | Publishes real-return and retirement-corpus arithmetic for DIY investors; links tools he trusts | "A Fisher-exact real-rate board with the method paragraph, no product recommendations." |
| **Capitalmind** (Deepak Shenoy's team) | Writes about real returns versus nominal, and about the repo path | "The repo is 6.00%, CPI 6.17%, and the 30% slab needs 8.81% — here is the arithmetic." |
| **PrimeInvestor** | Publishes "is your FD beating inflation" explainers | "A free board that answers this monthly, with the NSO and RBI links on the page." |
| **r/IndiaInvestments** (wiki + monthly threads) | The wiki already answers this question in prose; a calculator is a better answer | Post as a comment in the monthly "help me" thread, not as a link drop |
| **r/personalfinanceindia** | High volume of "is my FD good" questions | Answer three real threads with the arithmetic, link once |
| **IndiaSpend / How India Lives** (data desks) | Both build inflation explainers from the same NSO release | "The division-level table is in the release; this turns it into a personal number." |
| **ET Money / Zerodha Varsity** (content teams) | Both maintain evergreen "real return" explainers that link out | "An embeddable board you can iframe into the real-return chapter." |

## 10. Money layer

- **Primary money page:** skmtools business-visibility audit. **Click path:** verdict panel → the "running a business rather than a deposit" CTA → audit enquiry form.
- **Honest expectation:** a saver is a weak buyer match for a visibility audit. Treat direct conversion as near zero and say so in the card. This page earns its keep as a link magnet and a brand surface for skmtools, and as the anchor that makes the monthly CPI refresh a habit.
- **Gating:** free, no email. A gated calculator gets no links from journalists, and links are the entire point of this build.
- **Follow-ups:** (1) refresh on 12 January 2027 with the December print, same URL, dated; (2) a `/real-rate-board/archive/` table of every print since January 2026, which becomes the citable record; (3) a "which instrument clears 8.81%" comparison page once the rate table is collected — that one does have purchase intent.

## 11. Promote step

Rebuild `index.html` in skmtools' own stack at `/real-rate-board/`: drop the `noindex` meta and the staging footer, add the site header and analytics, insert the two JSON-LD blocks from §7, and link it from the tools index. Refresh the four official numbers within 48 hours of each CPI print (next: 12 January 2027) and each MPC (next: February 2027). The formula never changes; only the inputs do.
