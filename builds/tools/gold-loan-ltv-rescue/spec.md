# Build spec — Gold-loan LTV rescue calculator

**Concept:** The gold-loan LTV rescue calculator — how much cash or gold you must add before the bank auctions
**Site:** skmtools (tool) + SKM-Studio tools page (brand surface)
**Tier:** T0 · **Window:** 45 days from 7 Dec 2026 · **Publish by:** 12 Dec 2026
**Verdict:** SHIP NOW · **Score:** 38/45
**Archetype:** calculator with published arithmetic (asset pattern: "one question, printed working")

---

## 1. Page structure

| # | Section | What it holds |
|---|---|---|
| 1 | H1 + lede | "Your gold is worth less. How much cash or gold does the bank want?" Two-sentence lede with the 28% fall and the two numbers the page prints. |
| 2 | Input card | Outstanding loan (₹), value of pledged gold today (₹), optional grams + ₹/10 g, bullet-loan checkbox that swaps the basis to total repayable at maturity. |
| 3 | Output card | Verdict band (inside / just outside / well outside the cap), LTV today, cap applied, **Option A prepay ₹**, **Option B extra gold ₹**, required collateral ₹, extra grams. |
| 4 | The arithmetic, printed | Four lines with the live numbers substituted, so the reader can re-do it by hand. |
| 5 | Cap table | The three RBI slabs, with the "whole loan, not slices" note. |
| 6 | FAQ | Five questions in the searcher's words. |
| 7 | Sources and dates | Five numbered sources, each dated. |
| 8 | Footer | "Arithmetic only, not financial advice. No data leaves this page." |

## 2. Data table (columns and sources)

| Column | Source | Date |
|---|---|---|
| LTV cap 85% / 80% / 75% by loan size | RBI, Lending Against Gold and Silver Collateral Directions 2025, para 19 | updated 29 Sep 2025, in force 1 Apr 2026 |
| Ratio must hold every day of the tenor | same, para 20 | same |
| Bullet loan counts interest from day one | same, para 6(v) | same |
| Valuation basis: lower of 30-day average or previous close, IBJA or exchange | same, para 17–18 | same |
| Lender policy must state the action on breach | same, para 8 | same |
| Gold ₹1,75,340/10 g (29 Jan) → ₹1,26,585/10 g (1 Dec) = −27.8% | Mint | 6 Dec 2026 |
| Governor: auction is "last resort"; no system-level stress | Economic Times | 4 Dec 2026 |
| FM: banks "will have to give that little space" | Indian Express | 5 Dec 2026 |
| Market ₹23.3 trillion ($251 bn), doubled in 2 years; banks 75–80% | RBI via Economic Times | 4 Dec 2026 |

## 3. Copy blocks

**H1:** Your gold is worth less. How much cash or gold does the bank want?

**Subhead:** Gold fell about 28% from its January 2026 peak. Loans pledged at the old price now sit above the RBI's loan-to-value cap. This page does the arithmetic your bank will do — and prints the two numbers nobody gives you.

**The quotable line:** "A borrower who took ₹2,00,000 against gold then worth ₹2,50,000 was at 80%. If that gold is now worth ₹1,80,000, the loan is unchanged and the ratio is 111% — a ₹47,000 prepayment, or 4.37 grams, closes it."

**CTA:** "Check your own loan" (scrolls to the input card) → after the result, one line: "Want the same arithmetic for your ad spend, your listings or your site? Run the free visibility audit."

**SEO title:** Gold loan LTV calculator 2026 | How much cash or gold to add after a price fall
**Meta description:** Gold fell 28% from its January peak. Enter your outstanding gold loan and today's value of the pledged gold to see your LTV, the RBI cap that applies, and the cash or grams that close the gap. Arithmetic shown, sources dated.

**Schema:** `WebApplication` + `FAQPage` (the five questions) + `Dataset` for the cap table, `dateModified` 2026-12-07.

**Internal links:** SKM-Studio tools index; the gold-rate-near-me tracker (builds/trackers/gold-rate-near-me/); the AI Click Share board as a sibling "free browser tools that print their own numbers" link.

## 4. Outreach list

| Who | Why they would cite it |
|---|---|
| Mint, Moneycontrol, Business Standard personal-finance desks | They have run the story three days straight with no per-borrower number. |
| CA Akhilesh (caakhilesh.in), SMACAS, CrediLens | Each published an explainer this month; each needs a calculator to link to. |
| r/IndiaInvestments, r/personalfinanceindia | The recurring thread is "will my gold be auctioned" — the answer needs a number. |
| Fee-only India (feeonlyindia.com) adviser directory | Planners answering gold-loan questions weekly. |
| YourStory / ET Wealth newsletters | Cover consumer-finance explainers with a tool angle. |

## 5. Money layer

Click path: tool → result → "run the free visibility audit" → skmtools enquiry form.
No lender affiliate, no "best gold loan" comparison — that is advice the portfolio does not give.
Follow-ups: a "gold loan at 18, 22, 26 carat" purity variant; a monthly "how many loans are under water" tracker using the RBI LTV band and the IBJA price; an annual refresh each time the RBI revisits the directions.

## 6. AI-visibility plan

One quotable statistic on the page: **111% — the LTV of a ₹2,00,000 loan against gold now worth ₹1,80,000.** Method paragraph states the cap, the source and the formula. The cap table is a real `<table>` with `<thead>`. Schema as above. `llms.txt` on skmtools listing the calculator with one line on what it computes.

## 7. Risk line

Financial-adjacent: arithmetic only. No advice, no lender ranking, no "you will lose your gold" framing, no claim about any named lender's conduct. The LTV band and its source appear on the page, and the formula is printed so a reader can check the output by hand. The lender's own policy decides what happens on a breach, and the page says so twice.
