# Build spec — Small Savings Reset Board

**Slug:** `small-savings-reset-board` · **Type:** `trackers` · **Tier:** T2 · **Score:** 38/45 · **Verdict:** BUILD NEXT
**Target site:** digipincode-india (primary) → skmtools (secondary) · **Proposed path:** `/small-savings-reset-board/`
**Concept card:** https://app.notion.com/p/42ad732a925f81d2becacc781300172c
**Built:** 13 December 2026 · **Publish by:** 27 December 2026 · **Hard stop:** 31 December 2026 (the Q4 FY27 notification date)

## What this page is

A rate board that deflates itself. Eleven small-savings schemes carry the rates notified on 30 September 2026 — unchanged for ten consecutive quarters — and the page converts each one into today's rupees at a user-set inflation rate, then applies the user's tax slab to the schemes whose interest is taxable.

The one sentence a journalist can quote: **"PPF pays 7.10% and retail inflation is 6.09%, so the country's most-trusted savings product returns about 0.95% a year in real terms."**

Why it is a tracker and not a calculator: the numbers move on a schedule the page cannot control. The repo moved on 4 December, the CPI print lands on 14 December, the Q4 rate card is notified by 31 December, and the next MPC meets 3–5 February. Each of those dates re-prices every row. A tracker that is refreshed quarterly is worth more than a calculator that is right once.

## Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 0 | Masthead | Eyebrow "Small savings · reset board"; three chips: November CPI in 1 day, Q4 rates in 18 days, repo 6.00% (4 Dec 2026) | The chips are the freshness proof. A reader arriving in February sees "out" and knows the board is stale, which is honest and prompts the refresh. |
| 1 | Headline + dek | "PPF pays 7.10%. Prices rose 6.09%. That is under one per cent a year." Dek names the 30 September notification, the 4 December hike and the 6.09% October print | Trend first. The three dated facts are the news hook; the calculator is the payoff. |
| 2 | Hero split | Left: the computed real return (0.95% a year) with the rupee trail. Right: the three source numbers and the two spreads (PPF−CPI, PPF−repo) | The answer is visible before any input is touched. A reader who never scrolls still leaves with the number. |
| 3 | Inputs | Amount, expected inflation, repo rate, tax slab, highlight-a-scheme | Four inputs, no more. Every one has its default and its source printed under it. |
| 4 | The board | 11 rows × 8 columns, deflated live | The linkable asset. Journalists screenshot tables, not prose. |
| 5 | Sensitivity | Whole-term real gain moved by ±100 bps rate, ±100 bps CPI, ±10 pp slab, on the highlighted scheme | Shows the reader which input actually decides the outcome, and it is a second table for anyone quoting the first. |
| 6 | What resets when | Four dated events: 14 Dec CPI, 31 Dec Q4 notification, 3–5 Feb MPC, 31 Mar tax year | The refresh schedule is public, which is what makes the page a tracker rather than an article. |
| 7 | The formula | Six lines, printed | AI answers and skeptical readers both need the method in the page, not in a linked PDF. |
| 8 | Sources | Six items, each with a date and a publisher | Required for every number. |
| 9 | Footer | Build date, notification date, "arithmetic only, not investment or tax advice" | The disclaimer is a footer line, not a modal. |

## Data table

Rates: Department of Economic Affairs, Office Memorandum No. 1/4/2019-NS, **30 September 2026** (Q3 FY 2026-27, unchanged from Q2), circulated as Department of Posts SB Order 12/2026. Term-deposit rates cross-checked against Outlook Money, **1 October 2026**.

| Scheme | Rate | Term | Compounding | Taxable | Note |
|---|---|---|---|---|---|
| PPF | 7.10% | 15 years | annual | no (EEE) | ₹1.5 lakh annual deposit cap, PPF Scheme 2019 |
| Sukanya Samriddhi | 8.20% | 21 years | annual | no (EEE) | girl child, deposit rules apply |
| NSC | 7.70% | 5 years | annual | yes | interest deemed reinvested |
| KVP | 7.50% | 115 months (9.58 yr) | annual | yes | matures at ~2× |
| SCSS | 8.20% | 5 years | quarterly payout | yes | principal returned at maturity |
| POMIS | 7.40% | 5 years | monthly payout | yes | ₹9 lakh / ₹15 lakh joint cap |
| Post Office TD 5 yr | 7.50% | 5 years | quarterly | yes | |
| Post Office TD 3 yr | 7.10% | 3 years | quarterly | yes | |
| Post Office TD 2 yr | 7.00% | 2 years | quarterly | yes | |
| Post Office TD 1 yr | 6.90% | 1 year | quarterly | yes | |
| Savings account | 4.00% | rolling | annual | yes | ₹10,000 deduction u/s 80TTA |
| 5-yr RD | 6.70% | 5 years | quarterly | yes | **excluded from the table** — monthly deposits make a lump-sum comparison flattering |

Macro inputs:

| Input | Value | Source | Date |
|---|---|---|---|
| Repo rate | 6.00% (SDF 5.75, MSF/Bank rate 6.25) | RBI Monetary Policy Statement 2026-27 | 4 Dec 2026 |
| CPI, October 2026 | 6.09% y/y; food 8.94% | PIB / MoSPI press release | 12 Nov 2026 |
| CPI, November 2026 | not yet released; poll median 6.30% — **estimate** | Reuters poll of 36 economists | 13 Dec 2026 |
| CPI projection FY27 | 5.3%; Q3 6.3%, Q4 6.1% | RBI MPC statement | 4 Dec 2026 |
| Next MPC | 3–5 February 2027 | RBI MPC statement | 4 Dec 2026 |

## Copy blocks

**Headline (H1):** PPF pays 7.10%. Prices rose 6.09%. That is under one per cent a year.

**Subhead (dek):** The Finance Ministry left every small-savings rate untouched for the tenth straight quarter on 30 September 2026. The RBI then raised the repo rate 50 basis points to 6.00% on 4 December, and October inflation came in at 6.09% — above the RBI's own ceiling. This board puts those three numbers on one page and deflates every scheme to today's rupees.

**The quotable line:** Of the nine taxable schemes on the board, not one returns more than 0.45% a year in real terms at a 20% slab.

**Call to action (primary):** Find the post office that takes your form → digipincode pincode page for the branch, with the scheme list and the deposit limits.

**Call to action (secondary):** Get the Q4 rate card by email the morning it is notified.

**Method line (for AI answers):** Real gain = (P × (1 + eff)^n ÷ (1 + i)^n) ÷ P − 1, where eff = (1 + r/m)^m − 1; rates are those notified on 30 September 2026, i is the reader's inflation input, and post-tax real gain applies the reader's slab to the nominal yield.

## SEO

**Target keyword:** `small savings interest rates january 2027`
**SEO title (formula: Target Keyword | Benefit):** `Small Savings Rates January 2027 | What 7.10% PPF Is Really Worth`
**H1:** as above.
**Meta description (156 chars):** `PPF pays 7.10% while inflation runs at 6.09%. Deflate every post office scheme to today's rupees — nominal value, real value and post-tax real return.`

**Compact keywords, with demand evidence:**
- `ppf interest rate january 2027` — no third-party volume obtained this run; the card records the query shape as quarterly-seasonal.
- `small savings rates january 2027` — same.
- `scss rate january 2027` — same.
- `post office scheme highest interest 2027` — same.
- `ppf vs fd after tax` — same.
- `nsc vs ppf which is better` — same.
No Search Console property in the portfolio covers tax or savings queries (portfolio.md, 5 Dec 2026). Demand is unmeasured, and the page must not pretend otherwise. The first month of data is the test.

## Schema markup

A single `@graph` with three nodes:

1. `WebApplication` — name, `applicationCategory: "FinanceApplication"`, `offers: {price: 0, priceCurrency: "INR"}`, `featureList` naming the eleven schemes.
2. `FAQPage` — the six questions from the draft's FAQ block, verbatim.
3. `BreadcrumbList` — Home → Post office → Small savings reset board.

No `HowTo` node: there is nothing to do in sequence. No `Dataset` node: the page computes, it does not publish a dataset.

## Internal links

| From the board | To | Anchor |
|---|---|---|
| CTA block | digipincode pincode pages carrying the nearest post office | "the post office that takes your form" |
| SCSS row | digipincode senior-citizen scheme page (if it exists; Dev to verify) | "senior citizens' savings scheme" |
| Savings-account row | skmtools `/fd-rate-ladder/` | "what a 25 or 50 bps repo move adds to a ₹5 lakh deposit" |
| Sidebar | skmtools `/advance-tax-425-interest/` | "the 15 March instalment" — the other deadline that makes people move money in this quarter |
| Footer | digipincode home | brand link |

## Named outreach list

| Who | Why they would care | The hook |
|---|---|---|
| Taxguru | publishes the rate notification within hours each quarter; a deflated table is the missing second half | "the rate card, with the real return attached" |
| Taxmann | same, with a larger CA readership | the post-tax real column |
| CAclubindia | members answer "is PPF still worth it" every January | a table that settles the argument with arithmetic |
| Mint Money desk | runs a small-savings rate story every quarter-end | 0.95% real on PPF, with the method printed |
| Business Standard personal finance | ran the 30 September notification story | the tenth-quarter streak, priced |
| Outlook Money | published the full rate card on 1 October | a follow-up that adds the inflation leg |
| Moneycontrol PF | high frequency on rate and FD stories | "the taxable schemes return under 0.4% real" |
| Freefincal | writes about real returns and small savings regularly | the sensitivity table |
| BasuNivesh | post-office scheme calculators are a core topic | the payout-scheme treatment (SCSS, POMIS) |
| r/IndiaInvestments | rate threads every quarter | the board as a screenshot |
| r/personalfinanceindia | same | same |
| ICAI branch study circles (city newsletters) | CAs brief clients in January | one table, printable |

No pitch claims a link. The ask is "here is the table, use it if it helps".

## Build notes

- Self-contained, no external requests, opens from `file://`. Fonts are named stacks with fallbacks; nothing loads over the network.
- `noindex, nofollow` while staging.
- Print stylesheet forces light backgrounds so a screenshot or a printout stays readable.
- Arithmetic verified against an independent Python implementation on 13 December 2026 (see `meta.json.sample_run`).
