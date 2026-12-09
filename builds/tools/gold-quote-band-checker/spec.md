# Build spec — Gold quote band checker

**Slug:** `gold-quote-band-checker` · **Type:** tools (calculator/checker) · **Tier:** T4 (structural) · **Score:** 41/45 · **Verdict:** SHIP NOW
**Built:** 9 December 2026 · **Publish by:** 12 December 2026 · **Hard stop:** none — the page re-captures daily and outlives the story
**Target:** NEW NICHE (a gold-rate property) · **Prototype:** `index.html`, self-contained, zero external requests

## The one quotable statistic

On the morning of 9 December 2026, seven Indian publishers quoted Delhi 24-carat gold between **₹1,31,040** (NDTV Profit) and **₹1,31,690** (AajKaGoldRate) per 10 g — **₹650, or 0.50%**, for the same metal in the same city on the same day. A second band sits underneath it: the bullion basis (MCX February futures ₹1,29,888; NDTV Bullions national ₹1,29,840; All India Bullion via Mint ₹1,29,800), **₹1,340 or 1.03% below the retail median**. On the same day, Google's India Year in Search 2026 named "gold rate today" the country's number-one trending search of the year.

## Page structure, section by section

1. **Header** — H1 question, standfirst carrying the ₹650 fact and the ₹1,340 fact, four datestamp chips (capture date, publishers, band, "runs offline").
2. **01 Today's band** — the hero: a horizontal band ruler with one tick per publisher, a shaded zone between low and high, and a live needle for the user's quote. Under it, a seven-row table: publisher, 24K, 22K, the timestamp exactly as the publisher stamped it.
3. **02 Check the quote you were given** — the calculator. Six inputs, a six-line ledger, three KPIs (metal ₹/g, load over metal, rupees versus band median), and a verdict box with five states: below the band, bottom quarter, mid-band, top quarter, above the band. Purity switches the band: 24K uses seven publishers, 22K uses five, 18K declares no band rather than inventing one.
4. **03 The second band nobody labels** — the bullion-basis table (seven quotes, ₹430 wide) and the four things people call "the gold rate": futures, landed metal, retail board, published page.
5. **04 What your old gold fetches** — rate × grams ÷ 10 × purity factor, minus the shop's stated deduction, with the deduction left as an input because the page will not assume one.
6. **05 Six questions** — the FAQ block, two sentences each, doubling as FAQPage schema source.
7. **Footer** — every source with its timestamp, the "reference prices, not investment advice" line, and the noindex flag.

## Data table — the seven retail publishers (Delhi, 9 Dec 2026)

| Publisher | 24K / 10 g | 22K / 10 g | Stamp on the page | Source URL |
|---|---|---|---|---|
| AajKaGoldRate | ₹1,31,690 | ₹1,20,720 | Daily market update, 9 Dec 2026 | https://aajkagoldrate.com/news/gold-rate-2026-12-09/ |
| HDFC Sky (via Goodreturns) | ₹1,31,170 | ₹1,20,250 | 10:16 IST, 9 Dec 2026 | https://hdfcsky.com/hindi/news/delhi-main-sone-ka-bhav-aaj-9-december-2026-24k-22k-18k-sone-ka-rate |
| Kotak Neo · Central Delhi | ₹1,31,180 | ₹1,20,260 | As on 9 Dec 2026 | https://www.kotakneo.com/gold-rates/gold-rate-today-in-central-delhi/ |
| Business Today · Delhi | ₹1,31,180 | not published | 09:45:01, 09/12/2026 | https://www.businesstoday.in/commodity/gold-rate-in-delhi-today |
| NDTV Profit · Delhi | ₹1,31,040 | ₹1,20,140 | Updated 9 Dec 2026 | https://www.ndtvprofit.com/gold-rates/today-gold-price-in-delhi |
| Technosports · Delhi | ₹1,31,110 | ₹1,20,100 | End of day, 15:41 IST | https://finance.technosports.co.in/gold-rate/delhi/ |
| India Today · Shahdara | ₹1,31,180 | not published | Last updated 09/12/2026 | https://www.indiatoday.in/commodity/gold-rate-in-delhi-shahdara-today |

Derived: low ₹1,31,040 · median ₹1,31,180 · high ₹1,31,690 · spread ₹650 (0.4960%). 22K band: low ₹1,20,100 · median ₹1,20,250 · high ₹1,20,720 · spread ₹620 (0.516%).

## Data table — the bullion basis (9 Dec 2026)

| Quote | 24K / 10 g | Stamp | Source |
|---|---|---|---|
| MCX February futures (open) | ₹1,29,888 | 09:00 IST | https://www.ndtvprofit.com/markets/gold-prices-in-south-india-check-24k-22k-18k-gold-rates-in-hyderabad-bengaluru-chennai-vizag-thrissur-madurai-mysore-12437902 |
| All India Bullion, Bengaluru | ₹1,29,800 | 09:34 IST | https://www.livemint.com/money/personal-finance/gold-rate-today-in-bengaluru-check-24k-22k-and-18k-gold-prices-on-9-december-11796790024382.html |
| NDTV Bullions, national | ₹1,29,840 | 9 Dec 2026 | https://www.ndtvprofit.com/markets/gold-and-silver-live-updates-today-december-9-check-18k-24k-22k-gold-prices-in-mumbai-chennai-and-other-cities-mcx-gold-silver-commodity-prices-12437315 |
| NDTV Bullions, Mumbai | ₹1,29,600 | 08:55 IST | same live blog |
| NDTV Bullions, Chennai | ₹1,29,980 | 09:20 IST | same live blog |
| NDTV Bullions, Bengaluru | ₹1,29,550 | 13:16 IST | same live blog |
| Business Today city table, Delhi | ₹1,29,650 | 10:17 IST | https://www.businesstoday.in/personal-finance/story/gold-silver-prices-on-december-9-check-latest-in-delhi-mumbai-kolkata-other-cities-572060-2026-12-09 |

## The formula, with weights

```
k        = 1.000 (24K) | 0.916 (22K) | 0.750 (18K)   -- purity factor, used by the old-gold block only
metal    = rate_per_10g × grams ÷ 10                 -- weight 1.000 of the quote
wastage  = metal × wastage_pct
making   = (metal + wastage) × making_pct
gst      = (metal + wastage) × 0.03 + making × 0.05   -- 3% on metal, 5% on making
total    = metal + wastage + making + gst + hallmark_fee
effective_per_gram = total ÷ grams
band_pos = (quote − band_low) ÷ (band_high − band_low)
```

At the sample (10 g, 22K, ₹1,20,720 per 10 g, 12% making, 0% wastage, ₹45 hallmark) each input moves the total by:

| Input | Change of one unit | Rupees on the total |
|---|---|---|
| Quoted rate | +₹1 per 10 g | +₹1.16 |
| Making charge | +1 percentage point | +₹1,267.56 |
| Wastage | +1 percentage point | +₹1,395.52 |
| Weight | +1 gram | +₹13,955.23 |
| Hallmarking fee | +₹1 | +₹1.00 |
| GST | fixed by law | 3% on metal, 5% on making |

The point the page makes arithmetically: the metal rate is the least sensitive input per unit and the most argued about. One percentage point of making charge is worth more than a ₹1,000 move in the quote.

## Copy blocks

- **SEO title:** Gold Rate Today: Seven Publishers, One Morning, One ₹650 Band | Quote Checker
- **Meta description:** On 9 December 2026 Delhi 24K gold ranged ₹1,31,040 to ₹1,31,690 per 10 g across seven publishers — ₹650 apart. Enter your jeweller's quote: see the full bill, the 3%/5% GST split, and where the quote sits in the band.
- **H1:** Same morning, seven prices. Does your jeweller's quote sit inside the band?
- **Quotable line:** ₹650 per 10 g separated the cheapest and dearest Delhi retail rate on the same morning — and ₹1,340 separates the retail band from the bullion basis that most pages never label.
- **CTA:** Check my jeweller's quote.
- **Secondary CTA (email):** Send me tomorrow's band.

## Schema

`Dataset` for both publisher tables (with `temporalCoverage: 2026-12-09`, `license`, and one `variableMeasured` per column), `FAQPage` for the six questions, `HowTo` for the bill check (five steps), `WebPage` with `dateModified`. No `AggregateRating`, no `Review`, no `Offer` on the band tables — this page must never look like a shop. `Product` + `offers` only if a city rate page is added later.

## Internal links

- `/gold-rate-near-me/` — the existing board that reconciles eight published rates (sibling, not a duplicate: that page reconciles, this one spends the number on a bill).
- `/builds/tools/gold-loan-ltv-rescue/` — the gold-loan LTV rescue calculator, the same audience at the other end of the transaction.
- `/builds/trackers/repo-rate-forecaster-scoreboard/` — the rate-watch format this page borrows.
- City rate pages (Delhi → Mumbai → Chennai → Bengaluru) once the daily capture exists; each links down to this checker.

## Named outreach list

| Who | Why they would cite it |
|---|---|
| Mint personal-finance desk (livemint.com) | They publish a daily rate page with a timestamp; a page that ranks timestamps and shows a ₹650 band is a free credibility chart for them. |
| Business Today commodity desk | Their own city table sits on the bullion basis and their Delhi page sits on the retail basis — the ₹1,340 gap is their own editorial inconsistency, worth a correction-friendly note. |
| AajKaGoldRate (Pradip Kumar) | Small enough to link back to a page that quotes them with a timestamp and credits their method (spot × USD/INR × 15% duty). |
| Goodreturns | Same reason: a citation with a timestamp is a citation they can defend. |
| r/IndiaInvestments and r/personalfinanceindia | "Why is my jeweller's rate different from the website" recurs weekly; the band answers it with arithmetic, not opinion. |
| Two Hyderabad and one Coimbatore jeweller association | A local citation and a real rate source; they benefit from a page that says the metal is fairly priced and the making charge is the argument. |
| The Ken / Quartz India | The spread is a consumer-protection story with a number attached, not a price story. |

## Promotion note

Host it on a new gold-rate property, or on `mapsnearme` if the first version must ship inside a week — mapsnearme already carries jeweller listings, so the band becomes a trust block on a listing page. Replace the static capture with a daily cron that writes one row per publisher per city per day into D1, keep the seven-row reconciliation as a weekly block rather than a daily one, and add `llms.txt` with the formula and the capture date so AI answers quote the method, not just the number.
