# Build spec — The EMI Repricing Clock

**Slug:** `emi-repricing-clock`
**Build type:** `tools` (a calculator — it takes the borrower's own numbers and returns a rupee figure)
**Concept (Notion):** The repricing calendar — which banks move your EMI on 5 December, and which wait until April (banksnearme)
**Source trend:** RBI MPC raised the repo rate 50 bps to 6.00% on 4 December 2026 — <https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13776&Mode=0> (4 Dec 2026)
**Tier:** T1 (emerging, today) · **Window:** 30 days · **Score:** 40/45 · **Verdict:** SHIP NOW
**Target site:** banksnearme (money page: branch and city pages + balance-transfer lead block)
**Publish by:** 11 December 2026 · **Hard stop:** 18 December 2026 (MPC minutes) — refresh, do not delete

---

## 1. The one sentence

The RBI's 50 bps hike is public, but no borrower knows *when* it reaches their own loan or *what it costs them until then* — this page answers both from the borrower's own sanction terms, in rupees and in days.

## 2. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 1 | Dateline strip | Prove freshness in one line | "RBI Monetary Policy Committee, 4 December 2026 · repo 5.50% → 6.00%" |
| 2 | H1 + standfirst | Answer the query in the first 40 words | The 50 bps hike, the 3-month reset floor, and why most borrowers will not see it tomorrow |
| 3 | Three KPI tiles | The quotable numbers | 6.00% repo · +75 bps this cycle · ~65% of floating loans are repo-linked |
| 4 | The clock (calculator) | The tool itself | 5 inputs → new EMI, monthly increase, tenure stretch if EMI is held, extra interest over the life of the loan, and days until the hike reaches *this* borrower |
| 5 | Reset timeline | Explain the lag | 4 Dec decision → borrower's reset date → 18 Dec minutes → 3–5 Feb 2027 next MPC |
| 6 | Bank-by-bank reset table | The linkable asset | What each lender publishes about its reset rule, with the source and read date |
| 7 | The arithmetic table | Shows the working | EMI at today's rate vs rate + 50 bps for ₹30L / ₹50L / ₹1cr at 20 and 25 years, computed live from the formula |
| 8 | What to do before your reset date | Conversion | Ask for EMI-up rather than tenure-stretch; prepay; balance transfer; check spread |
| 9 | FAQ (8 questions) | AI-answer surface + schema | "Will my EMI go up tomorrow", "Which loans are not affected", "How often must a bank reset" |
| 10 | Sources | Trust | Every figure with publisher and date |

## 3. The formula (the prototype computes this)

Reducing-balance EMI:

$$EMI = P \times \frac{r(1+r)^n}{(1+r)^n - 1}, \quad r = \frac{\text{annual rate}}{1200}$$

Tenure that the *old* EMI would actually last at the *new* rate:

$$n' = \frac{-\ln\left(1 - \frac{P r'}{EMI}\right)}{\ln(1 + r')}$$

- Extra interest, EMI raised: $$EMI' \times n - EMI \times n$$
- Extra interest, EMI held and tenure stretched: $$EMI \times n' - EMI \times n$$
- Days until the hike reaches the borrower: $$d = \text{reset date} - 4 \text{ Dec } 2026$$

Inputs and their weights: all five inputs move the answer. Principal and rate set the EMI level; the rate delta (default +50 bps) sets the monthly increase; remaining tenure sets how long the increase compounds into interest; the reset date sets the lag in days, not rupees.

**Worked sample (also in `meta.json`):** P = ₹50,00,000, rate 7.50%, n = 360 months, delta +50 bps, reset 1 April 2027.
- EMI at 7.50% = 5,000,000 × 0.00625 × 1.00625³⁶⁰ / (1.00625³⁶⁰ − 1) = **₹34,961**
- EMI at 8.00% = **₹36,688** → increase **₹1,727/month**
- If the EMI is held at ₹34,961, the loan runs 461.6 months instead of 360 → **+102 months**, extra interest **₹35.53 lakh**
- Reset lag: 4 Dec 2026 → 1 Apr 2027 = **118 days**

The ₹34,961 → ₹36,688 pair reproduces BASIC Home Loan's published illustration to the rupee (News18, 4 Dec 2026), which is the cross-check on the formula.

## 4. Data table

| Field | Value | Source | Date |
|---|---|---|---|
| Repo rate, before | 5.50% | Business Standard, MPC wrap | 4 Dec 2026 |
| Repo rate, after | 6.00% | RBI notification RBI/2026-27/323 | 4 Dec 2026 |
| Change / vote | +50 bps; 5 of 6 members (Nagesh Kumar voted +25) | The Hindu | 4 Dec 2026 |
| Cumulative in cycle | +75 bps (25 bps in Oct 2026) | Business Standard | 4 Dec 2026 |
| SDF / MSF / Bank Rate | 5.75% / 6.25% / 6.25% | The Hindu | 4 Dec 2026 |
| Stance | Calibrated tightening (Ram Singh: neutral) | Business Standard | 4 Dec 2026 |
| CPI, October 2026 | 6.1% (September 5.5%) — first breach of the 6% band in about two years | Business Standard | 4 Dec 2026 |
| Floating loans linked to EBLR | 72.2%; of those, 90.1% repo-linked → about 65% of all floating loans | RBI October 2026 MPC report, reported by Business Standard | 4 Dec 2026 |
| MCLR-linked share | 25.95% | same | 4 Dec 2026 |
| Minimum reset frequency | At least once every three months | RBI circular DBR.DIR.BC.No.14/13.03.00/2019-20 | 4 Sep 2019 |
| ICICI Bank reset rule | First day of the third month after the disbursement month, then every three months; applicable repo is the rate one business day before the reset date | ICICI Bank home-loan FAQ (page undated) | read 4 Dec 2026 |
| SBI EBLR | 8.15% = repo + 2.65%, effective 15 Oct 2026 | Paisabazaar SBI home-loan page | read 4 Dec 2026 |
| HDFC Bank reset rule | Reset at defined intervals — financial calendar or a loan-specific date; no fixed frequency published | HDFC Bank FAQ, as read by LoanRepo | 19 Oct 2026 (secondary) |
| Next MPC | 3–5 February 2027; December minutes on 18 December 2026 | Mint | 4 Dec 2026 |
| Benchmark EMI | ₹50L / 30 years: ₹34,961 at 7.50% → ₹36,688 at 8.00% (+₹1,727) | BASIC Home Loan via News18 | 4 Dec 2026 |

Rules for the table: a row without a source and a date does not ship. Anything marked "read on" is a page whose own publication date is not stated — say so on the page.

## 5. Copy blocks

**Headline (H1):** The EMI repricing clock: when the 50 bps hike actually reaches your home loan

**Subhead:** The repo rate went to 6.00% on 4 December. Your EMI changes on your reset date, not the RBI's. Put your loan in and see the new EMI, the stretch if you keep paying the old one, and the number of days you have left.

**Quotable line (the one a journalist lifts):** *"A ₹50 lakh, 30-year home loan taken at 7.50% goes from ₹34,961 to ₹36,688 a month if the full 50 basis points is passed on — but the borrower whose reset fell in November pays nothing extra until February."*

**CTA:** Enter your outstanding, your rate and your reset month → *Show me my new EMI*.
Secondary CTA: *Find the branch that holds your loan* → banksnearme.

**Trust line:** Every number on this page is dated. The arithmetic is the standard reducing-balance EMI formula and is shown in full.

## 6. SEO

- **Target keyword:** home loan EMI after RBI hike December 2026
- **Title (58 chars):** `Home Loan EMI After RBI's 50 bps Hike | Your Reset Date`
- **Meta description (152 chars):** `Repo is now 6.00% after the 4 December 2026 hike. Enter your loan and reset month to see the new EMI, the tenure stretch and the days you have left.`
- **Compact keywords:** home loan emi after rbi hike · emi increase december 2026 · repo rate hike emi impact · when will my home loan emi increase · eblr reset date · home loan reset date by bank · emi calculator 50 bps hike · sbi home loan emi after repo hike
- **H1/H2 shape:** one H1 with the keyword, H2s phrased as the questions people type ("When does the new rate reach my EMI?")

**Schema (JSON-LD, three blocks):**
1. `WebApplication` — name, `applicationCategory: "FinanceApplication"`, `offers.price: "0"`, `operatingSystem: "Any"`.
2. `FAQPage` — the eight FAQ entries, question and answer verbatim.
3. `BreadcrumbList` — Home → Money → Home loan EMI after the December 2026 repo hike.

**Internal links (money path first):**
- banksnearme → city page → branch page for the borrower's bank (the money page)
- `/builds/tools/bank-holiday-checker/` — "your reset date lands on a bank holiday?"
- `/builds/tools/gold-rate-near-me/` — the same repo cycle priced into gold-loan EMIs
- `/builds/tools/lpg-cylinder-cost-calculator/` — household budget squeeze from the same inflation print
- `/builds/tools/fastag-local-pass-calculator/` — the other recurring household bill

## 7. Named outreach list

| Who | Why they would cite it | Ask |
|---|---|---|
| Livemint Money desk | Ran the 50 bps EMI-impact explainer on 4 Dec; this adds the per-borrower date | "A calculator that tells a reader their own reset date — free to embed" |
| Business Standard personal finance (Ranjan/Preeti desk) | Quoted BankBazaar's ₹1,325 figure; the page lets them check it live | Link in the follow-up piece |
| The Hindu BusinessLine, money & banking | Covered transmission lag; needs a citation for "when it reaches you" | Data note |
| Moneycontrol Personal Finance | Runs EMI calculators; this one is dated and sourced | Calculator partnership |
| ET Wealth (Sunday) | Annual "rate cycle" planner | Tool mention in the planner |
| News18 Business | Published the BASIC Home Loan EMI table the page reproduces | Correction-free cross-check + link |
| Paisabazaar / BankBazaar research blogs | Both publish EBLR explainers; the reset-date table is the missing piece | Data swap |
| LoanRepo | Already maintains a reset-by-lender page; this is the calculator layer | Co-cite |
| r/IndiaInvestments, r/personalfinanceindia | The exact question is asked every policy day | Answer with the tool, disclosed |
| Quora: "home loan India" topic | Long-tail question traffic | Answer + tool link |

## 8. What not to do

- Do not print a bank's reset date as a fact unless the bank's own page says it. Two lenders publish a rule; the rest publish a process. The table says which is which.
- Do not say "your EMI will rise by ₹X" without the borrower's own numbers — that is the whole point of the tool.
- Do not present the RBI's decision as advice to switch lenders. Show the arithmetic, name the options, stop there.
