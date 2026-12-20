# Build spec — The true cost of 8 grams

**Concept:** what a gold chain actually costs at the 19 December 2026 rate, and what it gives back on resale.
**Site:** NEW NICHE (gold-rate). No portfolio site can host this; the calculator is the seed asset for the domain.
**Tier:** T3 recurring · **Window:** 365 days · **Score:** 39/45 · **Verdict:** SHIP NOW
**Notion card:** https://app.notion.com/p/43cd732a925f810b9626ec638ec23b73
**Prototype:** `builds/tools/gold-true-cost/index.html` (built and verified 20 December 2026)

---

## The one sentence a journalist would quote

An 8-gram 22K chain quoted at ₹11,685 a gram costs ₹1,05,958 at the counter and returns ₹90,676 the same day — a 14.42% loss before the gold price moves at all.

## Why now

- "Gold rate today" was India's single highest overall trending search in Google's Year in Search 2026, published 9 December 2026 — https://trends.withgoogle.com/year-in-search/2026/in/
- 22K jewellery gold ₹11,685/g, 24K ₹12,748/g, 18K ₹9,561/g on 19 December 2026 — Mathrubhumi English, https://english.mathrubhumi.com/news/money/gold-rate-today-december-19-2026-city-wise-gold-silver-prices-p2qohuac
- The same report makes the exact point this page turns into arithmetic: pay ₹27,000 for an 8-gram item and the effective cost is ₹3,375 a gram, while resale is calculated off the prevailing rate after deductions.
- It repeats every quarter and peaks in the wedding season (Nov–Feb) and at Akshaya Tritiya. T3, so the page is worth building once and dating forever.

## Page structure

1. **Headline number** — the loss in rupees, large, above the fold, with the percentage of what you paid. Not the rate.
2. **Inputs** — grams, purity, rate per gram, making charge %, resale deduction %. Rates pre-filled to 19 December 2026 and labelled as typed constants, not a live feed.
3. **The bill, line by line** — metal, making, GST, hallmarking, total paid, effective ₹/gram, resale, loss. Every line shows its own arithmetic, not just the result.
4. **The formula block** — the six lines printed with the actual numbers substituted, so the reader can check the page by hand.
5. **Same 8 grams, three purities** — a static table at the published rates so the page is useful with JavaScript off and so search engines have a table to lift.
6. **Method paragraph** — one paragraph, plain, stating each rule and each source with its date.
7. **What this page does not do** — explicitly not advice. Protects the page and the reader.

## The data table (columns and sources)

| Column | Source | Date |
|---|---|---|
| 24K rate per gram, India | Mathrubhumi English | 19 Dec 2026 |
| 22K (916) rate per gram | Mathrubhumi English | 19 Dec 2026 |
| 18K (750) rate per gram | Mathrubhumi English | 19 Dec 2026 |
| City variation (Delhi ₹12,763 vs Mumbai ₹12,748 for 24K) | Mathrubhumi English | 19 Dec 2026 |
| GST rate on jewellery, 3% | prevailing rate, stated as such | — |
| Hallmarking fee, ₹45 per article | Bureau of Indian Standards | — |
| Making charge range 8–12% | stated as a range, user-editable | — |
| Resale deduction 2–4% | stated as a range, user-editable | — |

**Never invent a rate.** If the rate cannot be refreshed, the page keeps the old date visible and says so. A stale rate with an honest date beats a live-looking number.

## Copy blocks

- **Headline:** The true cost of 8 grams
- **Subhead:** Every gold page in India quotes a per-gram rate. Nobody quotes the bill. Enter the weight, the purity and the making charge your jeweller named, and this page prints the four things the rate hides.
- **Quotable line:** An 8-gram 22K chain quoted at ₹11,685 a gram costs ₹1,05,958 at the counter and returns ₹90,676 the same day — a 14.42% loss before the gold price moves at all.
- **CTA:** Check the bill before you pay — enter your own making charge.

## SEO

- **Title:** `Gold rate vs the real bill: what 8 grams actually costs | SKM` (formula: target keyword | benefit)
- **Meta description:** Enter grams, purity and the jeweller's making charge. Get the real bill — metal, 3% GST, making, hallmarking — and the rupees you lose the moment you walk out. Rates dated 19 December 2026.
- **Schema:** `WebApplication` with `applicationCategory: FinanceApplication`, plus `FAQPage` on the four questions below, plus `Dataset` on the three-purity table with `dateModified: 2026-12-19`.
- **Internal links:** city gold-rate pages (to be built), the resale-value calculator (to be built), and the 1-gram and 10-gram rate pages.

## FAQ block

1. Why is the shop's price higher than today's gold rate? — GST, making charges and hallmarking are added to the metal value; the rate you see in the news is the metal only.
2. Is making charge returned when I sell? — No. A buyer pays for the metal and deducts for assay and refining.
3. Does GST come back on resale? — No.
4. Is this investment advice? — No. It is arithmetic on numbers you supply.

## Outreach list

| Who | Why they would cite it |
|---|---|
| Personal-finance desks at Mint, Moneycontrol, Business Standard | they write the December "is gold worth buying" piece every year and none of them print the loss number |
| r/IndiaInvestments and r/personalfinanceindia | the recurring "why did I lose money on gold jewellery" thread |
| Gold-rate aggregator blogs (GoldPricesIndia, IndiaGoldRate) | they compete on the rate, not on the bill — a calculator is a link they can point to |
| Wedding-planning sites and jeweller blogs | the 8-gram and 40-gram budget question |
| YouTube personal-finance channels doing "gold buying mistakes" | the loss percentage is a thumbnail |

## Distribution

- On-site page, then a 60-second Reel showing the loss number changing as making charge goes 8% → 12%.
- A Reddit answer in r/IndiaInvestments, plain text, no link until asked.
- One YouTube video on "gold making charges explained", same keyword.
- Newsletter: "the rate is not the price".

## Verification (proved, not asserted)

Input: 8 g, 22K, ₹11,685/g, making 10%, resale deduction 3%, hallmarking ₹45, GST 3%.

| Line | Arithmetic | Result |
|---|---|---|
| Metal | 8 × 11,685 | ₹93,480.00 |
| Making | 10% × 93,480 | ₹9,348.00 |
| GST | 3% × (93,480 + 9,348) | ₹3,084.84 |
| Hallmarking | flat | ₹45.00 |
| **Total paid** | sum | **₹1,05,957.84** |
| Effective per gram | 105,957.84 ÷ 8 | ₹13,244.73 |
| Resale | 8 × 11,685 × 0.97 | ₹90,675.60 |
| **Loss** | 105,957.84 − 90,675.60 | **₹15,282.24** (14.42% of what was paid) |

Computed independently in Python and in the page's own JavaScript; both return ₹15,282.24.

## Risk line

Arithmetic only, no investment advice. Every rate labelled indicative and dated to its publication. No buy or sell recommendation, ever. Rates are typed constants, not a live feed, and the page says so in the header stamp.
