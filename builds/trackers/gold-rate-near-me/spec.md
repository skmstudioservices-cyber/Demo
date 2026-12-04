# Build spec — Gold rate near me: the board that reconciles eight boards

**Slug** `gold-rate-near-me` · **Type** `trackers` · **Tier** T0 · **Score** 39/45 · **Verdict** BUILD NEXT (built this run)
**Trend** Gold jumped 2.43% on MCX on the evening of 3 December 2026 — and on the morning of 4 December the eight boards that publish an Indian gold rate quoted ₹1,26,025 to ₹1,32,188 for the same 10 grams of 24K. A ₹6,163 spread, 4.89%.
**Target site** NEW NICHE (card: New niche). Fastest promotion path: the existing `mapsnearme` jeweller directory, which already holds business listings and city pages.
**Window** 365 days as a tracker; the T0 news peg is 48 hours.

---

## 1. The one-sentence pitch

> Eight Indian gold-rate boards quoted ₹6,163 apart for the same 10 grams on the morning of 4 December 2026 — this page puts them side by side, rebuilds the rate from spot, duty and GST, and prices the same chain at every one.

## 2. Why it is linkable

- It has a number nobody else has published: **₹6,163 (4.89%)**, the 24K spread across eight named boards on one morning, with each board's timestamp.
- It resolves a real argument. Every family that bought gold in the last week had this conversation: "the rate is ₹1,26,000" / "no, it is ₹1,32,000". The page shows both are right and says why.
- It is a *check*, not an opinion. Anyone can re-open the eight source pages and see the same numbers.
- Gold is a perennial Indian query with a daily reason to return, and silver is rising alongside it.

## 3. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 0 | Hero | 24K Mumbai ₹13,120/g · spread ₹6,163/10 g (4.89%) · MCX Dec futures ₹1,30,166 (+2.43%) · silver ₹1,62,328/kg | Four numbers that answer "what happened" in one screen |
| 1 | The board | Eight rows: board, 24K, 22K, 18K per 10 g, timestamp, gap vs cheapest, source link. Sorted low→high, cheapest green edge, dearest red edge | The asset. A quotable table a journalist can lift |
| 2 | Rebuild the rate | Live calculator: spot USD/oz, USD/INR, duty %, GST % → landed ₹/g with every step shown | Proves the method and separates "metal" from "metal + charges" |
| 3 | Price the chain | Live bill builder (purity, grams, making %, wastage %, hallmark fee) + a comparison table pricing the same piece at all eight boards | The purchase-intent payoff. This is the page's reason to exist |
| 4 | City premium vs timestamp premium | One source's city table (Chennai ₹12,993, Mumbai ₹12,993, Delhi ₹13,008 per gram) against the board spread | Kills the "it is just city premium" explanation with arithmetic |
| 5 | FAQ | Five questions in `<details>`, mirrored as FAQPage schema | AI-answer surface, and the query shapes people type |
| 6 | Sources + disclaimer | Eight sources with publisher, URL and read time; not-advice line | Trust, and the only thing that makes the spread checkable |

**No live fetch in the prototype.** Every rate is a captured snapshot with a timestamp. The calculators recompute from inputs only. A live version needs a rate feed and a refresh job — that is the promotion step, not the prototype's job.

## 4. The data table

Captured 4 December 2026, between 04:29 and 06:10 IST. 24K / 22K / 18K in ₹ per 10 grams.

| Board | 24K | 22K | 18K | As of | Source |
|---|---|---|---|---|---|
| IBJA reference (via ET Now Swadesh) | 1,26,025 | 1,15,439 | 94,519 | 4 Dec, ref | https://hindi.etnownews.com/personal-finance/aaj-sone-ka-bhav-4-december-2026-today-gold-price-live-updates-mcx-check-ibja-rates-noida-delhi-bihar-jaipur-carat-wise-new-rates-article-156607120 |
| ET Markets (Delhi) | 1,26,840 | — | — | 4 Dec | https://economictimes.indiatimes.com/markets/gold-rate-in-mumbai-today |
| India Today (Delhi) | 1,26,850 | 1,16,290 | — | 3 Dec | https://www.indiatoday.in/commodity/gold-rate-in-delhi-today |
| 5paisa (Gurugram) | 1,30,080 | 1,19,250 | — | 4 Dec | https://www.5paisa.com/commodity-trading/gold/gurugram |
| Pricekeeda (Jaipur) | 1,30,080 | 1,19,250 | 97,600 | 4 Dec | https://www.pricekeeda.com/gold-rates-in-jaipur/ |
| All India Bullion (Mumbai 999 ref) | 1,31,195 | 1,20,175 | 98,396 | 06:03 | https://allindiabullion.com/gold-rate-today |
| Simrahi (India average) | 1,31,965 | 1,20,968 | 98,974 | 05:05 | https://www.simrahi.com/gold-rate-today |
| News Adda | 1,32,188 | 1,21,172 | — | 04:29 | https://newsadda.techotd.in/en/gold-silver-rate |
| *MCX Dec futures (context only, not retail)* | *1,30,166* | — | — | *3 Dec 21:14* | same ET Now article |

**Derived, not published:** the landed-rate block. Spot $3,727.26/oz, USD/INR ₹92.97, 15% import duty, 3% GST → ₹13,196.49/g against Simrahi's published ₹13,197/g. The ₹0.51 difference is rounding and is the method's own proof.

**Unverified, flagged:** the ₹45 per-article hallmarking fee in the bill builder is a placeholder assumption, not a sourced statutory figure. Data Collector to confirm BIS's current per-article charge before promotion.

**Deliberately absent:** no city-level table beyond the three cities one source published, because a city rate needs that city's own association number on that day. Do not synthesise one.

## 5. Copy blocks

- **Headline** `Five gold rate sites. Five numbers. One morning.`
- **Subhead** `On 4 December 2026 the quoted price of 24K gold in India ranged from ₹1,26,025 to ₹1,32,188 per 10 grams — ₹6,163 apart, for the same metal on the same day.`
- **The quotable line** (for outreach, one sentence, no context needed) `Eight Indian gold-rate boards quoted 24K gold between ₹1,26,025 and ₹1,32,188 per 10 grams on the morning of 4 December 2026 — a 4.89% spread, most of it timestamp and GST, not gold.`
- **CTA** `Price your chain at every board →` (to the bill builder) and, post-promotion, `Find the jeweller nearest you →` (to the city directory page).
- **Trust line** `Every rate here is the publisher's own number, captured at the time shown. Nothing on this page is live and nothing here is a buy or sell call.`

## 6. SEO

- **Title** `Gold Rate Today India — 8 Boards, 8 Prices, and What Your Chain Actually Costs` (67 chars)
- **Meta** `On 4 Dec 2026 India's gold boards quoted ₹1,26,025 to ₹1,32,188 for 24K per 10 g. Compare every board, rebuild the rate, price your chain.` (142 chars)
- **H1** as the headline above. **H2s** as the six section heads.
- **Compact keywords** (from the card, demand evidence as recorded there — no keyword tool connected, so no volume figure is claimed for the near-me variants):
  `gold rate today` (Google Trends IN: highest-peaking query in India across November 2026, 2M+ searches in a day — third-party estimate, pastcharts.com, 1–27 Nov 2026) · `silver rate today` (Google Trends IN, 28 Nov 2026: Hindi चाँदी and Gujarati ચાંદી both at the 5K+ band — third-party estimate, stanrunge.dev) · `gold rate near me` · `gold rate today india` · `gold rate 22 carat today` · `silver coin price today` · `gold rate today bangalore` — the last four unverified, no tool.
- **Schema** three blocks: `Dataset` (the eight-row board, `dateModified` 2026-12-04, `spatialCoverage` India), `FAQPage` (the five questions), `WebApplication` (`applicationCategory: FinanceApplication`, `offers: price 0`).
- **AI visibility plan** the one quotable statistic is the ₹6,163 / 4.89% spread with the eight named boards and their timestamps; the method paragraph is section 2's arithmetic written in prose; the table is plain HTML so it is crawlable; the FAQ answers are 40–70 words each, self-contained, so an AI answer can lift one whole.

## 7. Internal links (post-promotion)

| Link | Anchor | Why |
|---|---|---|
| `/jewellers-near-me/` (city) | "the jeweller nearest you" | Money page — directory listings and lead gen |
| `/gold-rate-today/` | "today's rate" | Refresh page, daily |
| `/silver-rate-today/` | "999 silver at ₹1,62,328 a kilo" | Second keyword surface, same build |
| `/gold-rate-calculator/` | "the calculator" | Standalone tool for a second query shape |
| `/making-charges/` | "what making charges really add" | Explainer that feeds the same buyer |
| `mapsnearme` jeweller listings | "jewellers in your city" | The promotion host |

## 8. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| Mint (Livemint) markets desk | Runs a daily gold-rate page and a "why is my jeweller's rate different" explainer every festive season | The ₹6,163 spread with the eight timestamps |
| Moneycontrol personal finance | Same daily rate page; publishes rate-difference explainers | The board table plus the rebuild arithmetic |
| Economic Times Wealth | Their own Delhi board is on the page at ₹1,26,840 — the comparison is about them, fairly | The table, and the note that their number is the lowest Delhi quote captured |
| Business Standard personal finance | Festival gold-buying guides | The bill builder, with one worked chain |
| Finshots (newsletter) | Turns one number into a 700-word story; the ₹6,163 spread is exactly their shape | The spread and the three-line explanation |
| Free Press Journal / Navbharat Times / Divya Bhaskar | Gujarati and Hindi readers are where silver is trending; Divya Bhaskar covers Surat and Ahmedabad bullion | The silver row and the Gujarati query evidence |
| r/IndiaInvestments, r/personalfinanceindia | Recurring "is this jeweller overcharging me" threads | The bill builder, posted as an answer, not a link drop |
| Small jewellery-blog publishers (e.g. city-specific gold-rate blogs) | They publish a rate and get asked why it differs from the next site | Offer the reconciliation table as a free embed |

## 9. Build notes

- One file, no build step, no external request, no CDN font, no framework. Opens offline from the filesystem.
- Palette: warm paper `#f7f2e8`, ink `#1c1814`, brass `#9a6b2f`; up `#a3341f`, down `#3f6b4a`. Type: Palatino/Iowan serif for prose, system mono with tabular numerals for every figure.
- Every number in the page is either a captured source value (in the `BOARD` array, with its URL and timestamp) or computed from user input on the spot. Nothing is hard-coded to look computed.
- `robots` is `noindex, nofollow` while staging.
