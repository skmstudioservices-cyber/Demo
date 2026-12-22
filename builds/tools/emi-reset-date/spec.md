# The EMI Reset Date Calculator — build spec and publish-ready draft

**Concept:** "Your EMI has not changed yet — the reset-date calculator" (skmtools)
**Verdict:** SHIP NOW · **Score:** 36/45 · **Tier:** T0→T4 · **Window:** 45 days before it decays, then evergreen
**Trend:** RBI MPC minutes published 18 December 2026, 5–1 vote for a 50 bps hike to 6.00% — https://www.rbi.org.in/ScriptS/BS_PressReleaseDisplay.aspx?prid=64220
**Prototype:** `emi-reset-calculator.html` (self-contained, computes offline)

---

## 1. Build spec

### The one-line pitch
The RBI raised the repo rate to 6.00% on 4 December 2026; this page tells you the exact date your own EMI changes, and by how much — because your bank reprices on its reset date, not on policy day.

### Page structure, section by section

| # | Section | Content |
|---|---|---|
| 1 | H1 | "Your EMI has not changed yet. Here is the date it will." |
| 2 | Lede | Two sentences: the 50 bps hike to 6.00% on 4 December 2026, and the reset-date gap. |
| 3 | Calculator (above the fold) | Six inputs: outstanding principal, current rate, remaining months, policy change in bps, reset-month pattern, keep-EMI-or-tenure. Outputs: next reset date, days away, old EMI, new EMI, monthly and annual delta, amount paid at the old EMI before the reset lands, tenure if the EMI is held. |
| 4 | The arithmetic | The EMI formula printed in full, plus a worked example with every number visible so a reader can check the tool. |
| 5 | The reset-date explainer | 300 words: what EBLR is, why the reset date exists, why MCLR loans move differently and slower. |
| 6 | The four things the policy headline does not say | (a) your rate moves on your reset date; (b) the bank usually raises the EMI, not the tenure; (c) a second hike is already priced in for the 3–5 February 2027 MPC; (d) fixed-rate borrowers are untouched until the fixed period ends. |
| 7 | FAQ (six questions, schema-marked) | Below. |
| 8 | Money block | skmtools audit enquiry + the full EMI calculator, placed after the result, never in front of it. |

### The data table
No scraped dataset. Two dated public facts plus one user input.

| Column | Source | Date |
|---|---|---|
| Repo rate 6.00%, SDF 5.75%, MSF and Bank Rate 6.25% | RBI Monetary Policy Statement | 4 Dec 2026 |
| Vote split 5–1 (Nagesh Kumar dissented for 25 bps) | RBI MPC minutes | 18 Dec 2026 |
| Next MPC meeting | RBI MPC resolution | 3–5 Feb 2027 |
| Reset month pattern | The reader's own sanction letter | user input |

### Copy blocks

- **Headline:** Your EMI has not changed yet. Here is the date it will.
- **Subhead:** The RBI lifted the repo rate to 6.00% on 4 December 2026. A repo-linked loan is repriced on your bank's reset date, not that day. Enter four numbers and see your date.
- **The quotable line:** *"A 50 basis point hike is not a 50 basis point EMI rise on the day it is announced — it is a 50 basis point rise on your bank's next reset date, and on a ₹50 lakh / 20-year loan that is ₹1,595 more a month."*
- **Call to action:** "Run it on your own loan — then check whether your business's site is visible for the searches that follow."

### SEO
- **Title:** `EMI Reset Date Calculator 2027 | Find the Date Your Home Loan EMI Changes`
- **Meta description:** `The repo rate is 6.00% since 4 December 2026. Enter your loan and reset month to see the exact date your EMI changes, the new EMI, and what you pay before it lands.`
- **Schema:** `WebApplication` (name, applicationCategory FinanceApplication, offers price 0) + `FAQPage` with the six questions below.
- **Internal links:** the EMI calculator, the repo-rate history table, the "what 6.00% means for a ₹30 lakh loan" page.

### Outreach list
| Who | Why they would cite it |
|---|---|
| Business Standard / Mint personal-finance desks | They ran the "EMI will rise" story on 4–5 December without a reset-date number. |
| Moneycontrol loan section | Publishes per-bank EMI tables; a reset-date calculator is the missing column. |
| Free Press Journal, Zee Business web | High-volume personal-finance syndication, will re-run a tool. |
| r/IndiaInvestments, r/personalfinanceindia | The recurring "why has my EMI not changed" question. |
| Three small Indian personal-finance blogs (e.g. a CA's tax blog, a loan-agent blog) | Each needs a calculator to embed; offer the embed with a backlink. |

---

## 2. Publish-ready draft (~950 words)

### Your EMI has not changed yet. Here is the date it will.

The Reserve Bank of India raised the repo rate by 50 basis points to 6.00% on 4 December 2026 — the second hike in a row, after October's 25 basis points. The Monetary Policy Committee minutes published on 18 December show five of six members backed the larger move; Nagesh Kumar voted for 25.

If you hold a repo-linked home loan, you may have checked your account on 5 December and found the EMI unchanged. That is not an error. It is how the loan contract works.

**Announced is not the same as applied.** A loan linked to an external benchmark — usually the repo rate — is repriced on your bank's reset date. Most banks reset once a quarter; some reset half-yearly or annually, and the date is printed on your sanction letter. Until that date arrives, you keep paying the old EMI at the old rate, and the bank's next instalment quietly absorbs the difference.

Run the calculator above with your own numbers and it will print the date.

### What the arithmetic looks like

Take an outstanding principal of ₹50,00,000 at 8.50% with 240 months left.

The equated monthly instalment is:

`EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1)`

where P is the principal, r is the annual rate divided by 12 and by 100, and n is the remaining months.

- At 8.50% the EMI is **₹43,391.16**.
- At 9.00% — 8.50% plus the 50 basis point hike — the same loan gives **₹44,986.30**.
- The difference is **₹1,595.14 a month**, or about **₹19,142 a year**.

If your bank chooses to hold the EMI and stretch the tenure instead, the same loan runs to roughly 267 months — about 27 months longer, or more than two extra years of payments.

That is the number the policy headline does not carry.

### Four things the announcement does not say

**One.** Your rate moves on your reset date, not on 4 December. Two borrowers with identical loans at the same bank can see the change weeks apart.

**Two.** Most Indian banks default to raising the EMI rather than extending the tenure, because a longer tenure means more interest for the same asset. Ask which one your bank applies; you can usually request the other.

**Three.** The MPC meets next on 3–5 February 2027, and the December minutes record a stance of calibrated tightening — the committee explicitly said the quantum and duration of the cycle is unknown. Budget for a second reset, not one.

**Four.** A fixed-rate loan is untouched until the fixed period ends. If you are on a hybrid loan, check when the fixed window closes: that is your real reset date, and it is often the one nobody watches.

### Why the reset date matters more than the rate

A 50 basis point move on a ₹50 lakh loan is roughly ₹1,600 a month. Over the eleven weeks between the policy announcement and a January reset, a borrower pays about ₹11,000 at the old EMI and then faces a step up — the same total cost, arriving as a shock instead of a slope.

Knowing the date lets you do three useful things: budget the step in the month it actually lands, decide whether to prepay before the reset rather than after, and time a balance transfer so the new lender's reset works in your favour.

None of that requires a forecast. It requires one date, and that date is already on a document you have.

### Frequently asked

**Is my EMI changing on 4 December 2026?**
No. 4 December is the policy date. Your EMI changes on your bank's next reset date for your loan.

**How do I find my reset date?**
It is on your sanction letter, usually as "reset date" or "interest reset period". If it is not there, your bank's customer care can confirm it from the loan account.

**Will my EMI go up by exactly 50 basis points?**
No. Your EMI moves with your effective rate, which is the benchmark plus your bank's spread. A 50 basis point benchmark move usually passes through in full to an EBLR loan, but the rupee impact depends on your principal and remaining tenure.

**My loan is on MCLR. Does this apply?**
Partly. MCLR-linked loans also reset, but on the bank's MCLR revision cycle, which has historically lagged the repo. Your change may arrive later and be smaller.

**Can I keep my EMI and extend the tenure instead?**
Often yes — ask the bank. It lowers the monthly outflow but raises total interest. The calculator above shows the extra months.

**Is this financial advice?**
No. This page does arithmetic on numbers you enter. It is not affiliated with the RBI or any bank, and it does not recommend a loan product. Confirm your own terms with your lender.

---

## 3. Prototype notes

`emi-reset-calculator.html` is one self-contained file. It opens offline, has no external requests, no tracking, and no dead buttons.

**Verified arithmetic** (recomputed independently in Node against the page's own function):

| Input | Output |
|---|---|
| P = ₹50,00,000, rate 8.50%, n = 240 | EMI ₹43,391.16 |
| Same, rate 9.00% | EMI ₹44,986.30 |
| Delta | ₹1,595.14 / month; ₹19,141.63 / year |
| Tenure held at old EMI, new rate | 267.2 → 268 months (+28) |

The page prints these figures in its own "How this is calculated" block, so a reader can check the tool against its own example.

**What it deliberately does not do:** it does not claim a bank-specific reset date. It offers seven reset patterns and tells the reader the true answer is on their sanction letter. That keeps the page honest and keeps it out of the business of publishing unverified bank terms.

---

## 4. Money layer

- **Money page:** skmtools' audit enquiry. Path: calculator result → "run it on your own loan" → the skmtools visibility audit block → enquiry form. Secondary: the full EMI calculator, which captures email for the rate-change alert.
- **Gate:** free, ungated. The arithmetic is the link magnet; gating it kills the citation.
- **Follow-ups that keep it alive:** a February 2027 refresh when the MPC meets on 3–5 February; a "repo rate history since 2020" table; a per-bank reset-pattern page once three readers confirm theirs.
- **Two adjacent products:** a paid "loan reset calendar" alert (₹99/year, email + SMS before your reset date); a white-label embed of this calculator sold to loan-agent and CA sites for a backlink.
