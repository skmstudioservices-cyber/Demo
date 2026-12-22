# Build spec — Gold chain true cost calculator

- **Slug:** `gold-chain-true-cost`
- **Build type:** `tools` (a calculator that prints its own arithmetic)
- **Notion card:** The true cost of 8 grams — what a gold chain actually costs at ₹12,748 a gram, and what it gives back on resale (Score 40/45, SHIP NOW, T3, window 365, due 2026-12-27)
- **Target site:** NEW NICHE — a gold-rate + true-cost cluster. Until that site exists, the interim home is skmtools' calculator shelf.
- **Target URL path:** `/gold-chain-true-cost/`
- **Built:** 2026-12-22 · **Publish by:** 2026-12-27 · **Hard stop:** 2026-12-31 (the dated rate decays; a rate page older than ten days reads as abandoned)

## Why this one

Four cards sat tied on 40/45 in Draft and not overdue. Tie broken on window, per the radar's own rule: this card carries 365 days of life against 60 (gold-loan LTV) and 21 (Google's 30-result login wall). It is also the only one of the three where a page can be finished today with no data the owner does not already have — every input is a published number.

## The one-sentence connection

This works because the portfolio's tools shelf already ships calculators that print their own arithmetic, and the largest search in India in 2026 — "gold rate today", Google's No. 1 trending query, 9 December 2026 — is a number with a bill attached that no ranking page actually prints.

## Page structure, section by section

1. **Header** — kicker, H1 with both numbers, subhead, and a rate stamp carrying the three purity quotes and their date and source. The stamp is the trust device: a reader can check it in one glance.
2. **Two-column working area** — left, the inputs (weight, purity, rate, making %, hallmarking fee, buyback deduction) with preset chips; right, the bill as a receipt: metal, making, GST, hallmarking, effective per gram, total paid, then the buyback block in red.
3. **Where the money goes** — a single stacked bar, four segments, live. Gold is the navy block. This is the section a reader screenshots.
4. **The same 8 grams at four shops** — a live table at 6%, 12%, 18% and 25% making charge, everything else fixed. The table to carry into the shop.
5. **The arithmetic, printed** — the eight-line formula in mono, so the page can be audited rather than trusted.
6. **The line that changed this year** — the ₹45 → ₹75 hallmarking fee, 14 September 2026, and why it matters per gram on a small piece and not on a large one.
7. **FAQ** — five questions, open-first, matching the FAQPage schema.
8. **Sources** — six dated links.
9. **Footer** — rate is not live; arithmetic, not advice.

## Data table

| Column | Value used | Source | Date |
|---|---|---|---|
| 24K rate / gram | ₹12,748 | Mathrubhumi English, gold rate today | 19 Dec 2026 |
| 22K rate / gram | ₹11,685 | Mathrubhumi English | 19 Dec 2026 |
| 18K rate / gram | ₹9,561 | Mathrubhumi English | 19 Dec 2026 |
| GST on jewellery | 3% of total transaction value, making charges included | GST Council, gems & jewellery FAQ, Q7 | in force |
| Hallmarking fee, gold | ₹75 per article (was ₹45 to 13 Sep 2026; +66.67%) | BIS hallmarking brief (updated 1 Oct 2026); Business Today | 14 Sep 2026 / 3 Nov 2026 |
| Making charges band | 6%–25% of metal value | IIFL Finance, as summarised in a dated worked example | 17 Aug 2026 / 23 Nov 2026 |
| Buyback deduction | 2%–5% (IIFL); 2%–10% (Oriz) | IIFL Finance; Oriz Invest | 17 Aug 2026 / 11 Dec 2026 |
| Resale vs purchase | typically 10%–30% below | Bajaj Finance, quoted in the 23 Nov 2026 guide | 23 Nov 2026 |
| Search demand | "Gold rate today" = No. 1 overall trending search, India, 2026 | Google Year in Search 2026; The Economic Times | 9 Dec 2026 |

No search-volume figure is claimed for the calculator keywords. None is on file from Search Console for this niche, and a third-party estimate was not purchased for this build. The demand evidence is the Google Year in Search ranking, which is a ranking, not a volume.

## Copy blocks

- **H1:** The 8-gram chain costs ₹1,07,914. The gold in it buys back at ₹90,676.
- **Subhead:** "Gold rate today" was India's most-searched term of 2026. The rate is one number. The bill is five: metal, making charges, 3% GST, the ₹75 hallmarking fee — and what the counter gives back when you sell. This page prints all of them, from the rate you type in.
- **The quotable line (for a journalist):** At a 12% making charge, an 8-gram 22K chain quoted at ₹11,685 a gram bills at ₹1,07,914 — ₹13,489 a gram — and buys back at ₹90,676 the same week. That is a 15.97% haircut on day one, and none of it is gold.
- **CTA (primary):** Change the making charge to what your jeweller quoted, and watch the total move.
- **CTA (secondary, on the money page):** Get the free 40-second visibility audit for your shop.
- **SEO title:** Gold Chain Price Calculator | What 8g Really Costs After GST and Making Charges
- **Meta description:** Type the rate, the weight and the making charge. See the full bill — metal, 3% GST, the ₹75 hallmarking fee — the effective cost per gram and the same-week buyback value. Rates dated 19 December 2026.

## Schema

- `WebApplication`, `applicationCategory: FinanceApplication`, price 0 INR.
- `FAQPage` with the five questions on the page.
- No `Product` or `Offer` markup: nothing is being sold on this page.
- No `HowTo`: the page computes, it does not instruct.

## Internal links to money pages

| Link | Where | Why |
|---|---|---|
| `/gold-rate-near-me/` (existing tracker build) | after the sweep table | the reader who wants today's rate, not today's arithmetic |
| `skmtools` audit enquiry | footer and the closing CTA | the only conversion path the portfolio owns today |
| `/ai-visibility-check/` | FAQ answer on why rate pages rank | adjacent tool, same audience |
| `/builds/tools/gold-loan-ltv/` (when built) | buyback section | the same reader, one step later: gold as collateral |

## Named outreach list

| Who | Why they would care | Angle to send |
|---|---|---|
| Business Today personal-finance desk | they broke the ₹45→₹75 hallmarking rise on 3 Nov 2026 | "the fee is per article — here is what it costs per gram at 2g vs 20g" |
| Mathrubhumi English money desk | publishes the daily city-wise rate table this page is built on | "your rate, plus the bill nobody prints" |
| ET Online / ET Wealth | covered gold rate today as the No. 1 search of 2026 | the day-one haircut number, with the arithmetic |
| Moneycontrol personal finance | same story, same week | the four-shop sweep table as a downloadable |
| Goodreturns | rate pages at Tanishq, Malabar, Kalyan | "compare shops on the total, not the making %" |
| shreekalptaru.com | published the resale arithmetic guide, 23 Nov 2026 | cite them, then offer the live calculator |
| oriz.in | published the 2–10% deduction range, 11 Dec 2026 | the interactive version of their table |
| goldjewellers.in | exchange-policy comparison, 19 Nov 2026 | the buyback deduction input is theirs |
| r/IndiaInvestments, r/personalfinanceindia | recurring "is this jewellery bill fair" threads | answer with the calculator, not a link dump |
| IIFL Finance blog | their 6–25% band is the default in the tool | co-citation: their band, our calculator |

## Handoff

- **Data Collector:** nothing blocking. Refresh the three rates weekly from the same source; if the niche site is approved, add a daily rate pull.
- **Design:** the layout is frozen in `designs/layouts/gold-chain-true-cost/`.
- **Dev:** publish to the interim skmtools path, add the two schema blocks, link from the calculators index.
- **Writer:** outreach emails from the table above; the draft is publish-ready as it stands.
