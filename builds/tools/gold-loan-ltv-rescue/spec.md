# Build spec — Gold-loan LTV rescue calculator

**Concept:** The gold-loan LTV rescue calculator — how much gold or cash you must add before the bank auctions
**Site:** skmtools (`/gold-loan-ltv-rescue/`) · brand surface: SKM-Studio tools page
**Type:** tools · **Tier:** T0 · **Window:** 60 days from 21 Dec 2026 · **Publish by:** 27 Dec 2026 · **Hard stop:** 19 Feb 2027
**Verdict:** SHIP NOW · **Score:** 40/45 (was 38 on 7 Dec 2026)
**Archetype:** calculator with published arithmetic ("one question, printed working")
**Built:** 7 Dec 2026 · **Refreshed:** 24 Dec 2026 with the 18–23 Dec news

---

## 1. Page structure

| # | Section | What it holds |
|---|---|---|
| 1 | H1 + lede | "Your gold is worth less. How much cash or gold does the bank want?" Two sentences: the 16.8% Apr–Dec fall, the ~29% fall from the January peak, and the two numbers the page prints. |
| 2 | Input card | Outstanding loan (₹), value of pledged gold today (₹), optional grams + ₹/10 g (rate preset to ₹1,28,081 on 23 Dec 2026), bullet-loan checkbox that swaps the basis to total repayable at maturity. |
| 3 | Output card | Verdict band (inside / just outside / well outside the cap), LTV today, cap applied, **Option A prepay ₹**, **Option B extra gold ₹**, required collateral ₹, extra grams. |
| 4 | What moved since 7 December | Four-row dated table: RBI collections directive (21 Dec), auction notices (18 Dec), FM's Lok Sabha statement (21 Dec), Jefferies LTV estimate (21 Dec). |
| 5 | The arithmetic, printed | Six lines with the live numbers substituted, so the reader can re-do it by hand. |
| 6 | Cap table | The three RBI slabs, with the "whole loan, not slices" note. |
| 7 | FAQ | Six questions in the searcher's words, the first one open. |
| 8 | Sources and dates | Nine numbered sources, each dated. |
| 9 | Footer | "Arithmetic only, not financial advice. No data leaves this page." |

## 2. Data table (columns and sources)

| Column | Source | Date |
|---|---|---|
| LTV cap 85% / 80% / 75% by loan size, one slab for the whole loan | RBI, Lending Against Gold and Silver Collateral Directions 2025, para 19; bands restated in Moneycontrol | updated 29 Sep 2025, in force 1 Apr 2026; restated 21 Dec 2026 |
| Ratio must hold every day of the tenor | same, para 20 | same |
| Bullet loan counts interest from day one | same, para 6(v) | same |
| Valuation basis: lower of 30-day average or previous close, IBJA or exchange; intrinsic metal only | same, para 17–18 | same |
| Lender policy must state the action on breach | same, para 8 | same |
| Top-up only on request, fresh assessment, loan must be standard | same, para 11 | same |
| 16.8% fall in bullion prices, 1 Apr → 17 Dec 2026 | Moneycontrol, "RBI asks gold-loan lenders to step up collections…" | 21 Dec 2026 |
| RBI asked banks and NBFCs to step up collections and facilitate repayment; no blanket relaxation | Moneycontrol | 21 Dec 2026 |
| Auction notices: Fedbank Financial Services, Bajaj Finance (8,000+ accounts), DCB Bank | Moneycontrol | 18 Dec 2026 |
| FM in Lok Sabha: RBI advised NBFCs to allow time to post additional security, auction last option; no proposal to amend LTV requirements | Business Standard | 21 Dec 2026 |
| Jefferies: ~13% correction since September → average LTV 70–80% (from 64–70% in Q2); 15–20% of AUM at several financiers could exceed 85% | Business Standard (attributed estimate) | 21 Dec 2026 |
| MCX spot ₹1,76,310 / 10 g (29 Jan) → ₹1,24,434 / 10 g (16 Dec) = −29.42% | Economic Times | 18 Dec 2026 |
| Gold 999 reference ₹1,28,081 / 10 g — the preset rate in the calculator | All India Bullion | 23 Dec 2026 |
| Governor: no system-level stress; auctions "should only be used as a last resort" | Economic Times | 4 Dec 2026 |
| Market ₹23.3 trillion ($251 bn), doubled in two years; banks 75–80% | RBI via Economic Times | 4 Dec 2026 |

**Demand evidence.** Google Trends India RSS (via Trends24, 21 Dec 2026, 14:30 IST) put the Kannada query "ಚಿನ್ನ" (gold) at 2,000+ searches in that hour. No keyword tool is connected, so no volume figure is printed for the English phrases — the keywords below are chosen on intent, not on measured volume.

## 3. Copy blocks

**H1:** Your gold is worth less. How much cash or gold does the bank want?

**Subhead:** Gold fell 16.8% between 1 April and 17 December 2026, and sits about 29% below its January peak. Loans pledged at the old price now sit above the RBI's loan-to-value cap, and lenders have started publishing auction notices. This page does the arithmetic your bank will do — and prints the two numbers nobody gives you: the cash to prepay, or the grams to add.

**The quotable line:** "A borrower who took ₹2,00,000 against gold then worth ₹2,50,000 was at 80%. If that gold is now worth ₹1,80,000, the loan is unchanged and the ratio is 111% — a ₹47,000 prepayment, or 4.32 grams at ₹1,28,081 per 10 g, closes it."

**CTA:** "Check your own loan" (scrolls to the input card) → after the result: "Want the same arithmetic for your ad spend, your listings or your site? Run the free visibility audit."

**SEO title:** Gold loan LTV calculator 2026 | How much cash or gold to add after a price fall

**Meta description:** Gold fell 16.8% between 1 April and 17 December 2026. Enter your outstanding gold loan and today's value of the pledged gold to see your LTV, the RBI cap that applies, and the cash or grams that close the gap. Arithmetic printed, sources dated.

**Schema:** `WebApplication` (applicationCategory FinanceApplication, offers price 0) + `FAQPage` (the six questions) + `Dataset` for the cap table, `dateModified` 2026-12-24.

**Internal links:** SKM-Studio tools index; the gold-rate-near-me tracker (`builds/trackers/gold-rate-near-me/`); the gold drawdown clock (`builds/trackers/gold-drawdown-clock/`); the gold bill decoder (`builds/tools/gold-bill-decoder/`); the AI Click Share board as a sibling "free browser tools that print their own numbers" link.

## 4. Outreach list

| Who | Why they would cite it |
|---|---|
| Moneycontrol personal-finance desk | Broke the 21 Dec collections directive and the 18 Dec auction notices; has no per-borrower number. |
| Business Standard finance desk | Published the FM's Lok Sabha statement and the Jefferies LTV estimate on 21 Dec. |
| Mint / ET Wealth | Ran the "gold is 29% down from January" story on 18 Dec with no borrower arithmetic. |
| r/IndiaInvestments, r/personalfinanceindia | Recurring thread: "will my gold be auctioned" — the answer needs a number. |
| Fee-only India adviser directory | Planners fielding gold-loan margin-call questions weekly. |
| Gold-loan-focused fintech newsletters (e.g. lending-desk roundups) | Need a calculator to link for the LTV-breach explainer. |

## 5. Money layer

Click path: tool → result → "run the free visibility audit" → skmtools enquiry form.
No lender affiliate, no "best gold loan" comparison — that is advice the portfolio does not give.
Follow-ups: a carat/purity variant (18, 22, 24); a monthly "how many loans are above the cap" tracker built on the RBI bands and the IBJA price; an annual refresh each time RBI revisits the directions.

## 6. AI-visibility plan

One quotable statistic on the page: **111% — the LTV of a ₹2,00,000 loan against gold now worth ₹1,80,000.** Method paragraph states the cap, the source and the formula. The cap table is a real `<table>` with `<thead>`. Schema as above. `llms.txt` on skmtools lists the calculator with one line on what it computes.

## 7. Risk line

Financial-adjacent: arithmetic only. No advice, no lender ranking, no "you will lose your gold" framing, no claim about any named lender's conduct. The LTV band and its source appear on the page, and the formula is printed so a reader can check the output by hand. The lender's own policy decides what happens on a breach, and the page says so twice. The Jefferies figure is labelled an estimate and attributed.

## 8. Refresh log

- **7 Dec 2026** — first build, score 38. Source: Mint (6 Dec), ET (4 Dec), Indian Express (5 Dec).
- **24 Dec 2026** — refreshed at score 40. Adds the 21 Dec RBI collections directive (Moneycontrol), the 18 Dec auction notices (Moneycontrol), the FM's 21 Dec Lok Sabha statement and the Jefferies LTV estimate (Business Standard), the 29.42% peak-to-16-Dec fall (ET), and a preset rate of ₹1,28,081 per 10 g (All India Bullion, 23 Dec). Adds `noindex, nofollow` to the staging page and a meta description. Sample output moves from 4.37 g to 4.32 g because the rate moved from ₹12,658.50 to ₹12,808.10 per gram.
