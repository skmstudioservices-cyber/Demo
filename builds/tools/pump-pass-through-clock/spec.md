# Build spec — The pump pass-through clock

**Slug:** `pump-pass-through-clock`
**Type:** tools (a calculator that prints its own arithmetic)
**Concept (Notion):** The $85 line was crossed — Brent slipped below $85 on 11 December, its lowest since August, and the pump price has not moved (petrolpumpsnearme)
**Card:** https://app.notion.com/p/42bd732a925f8167b284e1f476a2ad42
**Tier:** T0 breaking · **Score:** 39/45 · **Verdict:** SHIP NOW
**Built:** 12 December 2026 · **Publish by:** 15 December 2026 · **Hard stop:** 26 December 2026 (the 15-day window from the 11 December settle)
**Target site:** petrolpumpsnearme → `https://petrolpumpsnearme.pages.dev/petrol-price-pass-through-clock/`
**Money page:** petrolpumpsnearme city pages → mapsnearme paid listing for the pump → skmtools business-visibility audit.

---

## 1. Why this page exists, in one sentence

Brent settled at $84.77 on 11 December 2026, down 6.0% in a day and the lowest close since 7 August (Reuters via Business Standard, 12 Dec 2026), Indian pump prices did not move on 12 December (All India News Network, 12 Dec 2026), and nobody has priced the gap in rupees per litre — which is the only unit a driver cares about.

## 2. Page structure, section by section

| # | Section | What it does | Why it is there |
|---|---|---|---|
| — | Masthead | Headline states the crude fact and the no-move fact in the same breath; dek names the date and the source | The reader arrives from a news search; the first forty words must answer "did petrol get cheaper" |
| 01 | The answer, before the calculator | ₹3.77 a litre, ₹169 a tank, ₹678 a month, "day 1 of 15" | The number first, the tool second. Most visitors never scroll past this |
| 02 | Calculator | State VAT selector, Brent then/now, USD/INR, VAT %, tank litres, fills a month, pump price, date | This is the linkable asset: it lets a journalist price any future move, not just this one |
| 03 | The same fall, four cheques | Delhi / Maharashtra / Karnataka / Telangana at their published VAT rates | Proves the mechanism (VAT compounds the fall) with a table nobody else has |
| 04 | Twenty pumps, twenty prices | City petrol and diesel rates, 11 Dec 2026, "revised on 12 Dec? No" | The city table is what the near-me audience came for; it also earns the city-page internal links |
| 05 | The method, in full | Formula block plus the three weights and the four exclusions | The AI-visibility and journalist-trust layer: a quotable method paragraph |
| 06 | What the clock is counting | Rupee, OMC margin, excise/VAT; the 26 December close | Keeps the page honest and keeps it alive after the story decays |
| 07 | FAQ | Six questions in the searcher's own words | Schema target; wins the featured snippet and the AI answer |
| — | Sources footer | Every figure with publication and date | Non-negotiable: the whole page is arithmetic on other people's numbers |

## 3. The data table

| Column | Values used | Source | Date |
|---|---|---|---|
| Brent February settle | $84.77, −$5.41, −6.00%, lowest since 7 Aug ($83.55) | Reuters via Business Standard, https://www.business-standard.com/world-news/oil-falls-to-lowest-level-since-august-amid-us-economy-slowdown-concerns-126121200050_1.html | 12 Dec 2026 |
| Brent prior settle | $90.18 (10 Dec) | FinanceFeeds settle series, https://financefeeds.com/oil-price-today-brent-84-77-saturday-week-ahead-after-6-percent-drop-lowest-since-august-bull-90-bear-79/ | 12 Dec 2026 |
| Brent week-earlier settle | $91.63 (4 Dec), week −7.49% | FinanceFeeds / EnergyNow | 12 Dec 2026 |
| WTI January settle | $77.20, −5.75% | Reuters via Investing.com, https://www.investing.com/news/commodities-news/oil-falls-after-us-house-vote-to-curb-iran-war-netanyahu-ouster-5080882 | 11 Dec 2026 |
| USD/INR | ₹92.7024 (11 Dec), ₹92.7148 (10 Dec) | FBIL reference rate published by RBI, https://www.rbi.org.in/Home.aspx/Scripts/Scripts/CurrencyData.aspx | 11 Dec 2026 |
| Indian pump prices unchanged | Delhi ₹102.12 / ₹95.20; Mumbai ₹111.21 / ₹97.83; Kolkata ₹113.51 / ₹99.82 | All India News Network, https://www.allindianewsnetwork.com/business/crude-oil-price-falls-us-iran-tensions-petrol-diesel-price-today-india-news-10502 | 12 Dec 2026 |
| 20-city petrol and diesel table | 20 cities, ₹/litre | India Employment News, https://india-employmentnews.com/utility-news/petrol-diesel-prices-has-the-drop-in-crude-oil-prices-led/cid19695676.htm | 11 Dec 2026 |
| Delhi price build-up | ₹81.12 to dealers (incl. ₹11.90 excise), ₹4.41 commission, ₹16.59 VAT, RSP ₹102.12 | PPAC via Lok Sabha Unstarred Question 3010, https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU3010_F03aNM.pdf | answered 6 Aug 2026 |
| Delhi build-up, company version | ₹81.12 / ₹4.41 / ₹16.59 / ₹102.12 | IOCL price build-up, Delhi, effective 1 Aug 2026 | 1 Aug 2026 |
| State VAT on petrol | Delhi 19.40%; Maharashtra 25% + ₹5.12/l; Karnataka 29.84%; Telangana 35.20% | PPAC state VAT table dated 12 Aug 2026, reported by The Realigned, https://therealigned.com/research/petrol-price-india-120-oil-who-pays | 27 Oct 2026 |
| Delhi price history | ₹94.77 to 14 May 2026; four increases to ₹102.12 on 25 May 2026 | PPAC daily retail table, as reported by The Realigned | 27 Oct 2026 |
| Barrel conversion | 158.987294928 litres | Unit definition (42 US gal × 3.785411784 l) | — |

**Not used, and why:** no search-volume figure is quoted. No Search Console property in the portfolio covers fuel queries, and no third-party volume was obtained this run — so the page carries none rather than a remembered number.

## 4. Copy blocks

**SEO title** (`Target Keyword | Benefit or Searcher's Outcome`):
`Petrol price pass-through clock: what a 6% crude fall is worth per litre`

**H1:** Brent fell 6% on Friday. The pump price did not move. Here is what a full pass-through is worth.

**Subhead (dek):** Brent for February settled at $84.77 a barrel on 11 December 2026, down $5.41 on the day and the lowest close since 7 August. Every Indian oil marketing company held its retail price on 12 December. This page prices the gap — per litre, per tank, per month.

**The quotable line** (for a journalist, and for the AI answer):
> Brent's one-day fall of $5.41 is worth ₹3.15 a litre before tax. Delhi charges 19.40% VAT on a base that already includes excise, so the same fall is worth ₹3.77 at the nozzle — and Delhi's price has stood at ₹102.12 since 25 May 2026.

**Meta description (155 chars):**
`Brent fell 6% to $84.77 on 11 December 2026 and India's pump price did not move. Work out what a full pass-through is worth per litre, tank and month.`

**Call to action:** *"Check your city's price against the arithmetic — twenty cities below, and the calculator takes your own tank."* → scrolls to 04, which carries the city links.

**Secondary CTA (bottom of page):** *"Pump prices move first in some cities. Find the pump nearest you, with the rate board and the opening hours."* → petrolpumpsnearme city page.

## 5. Schema markup

Four JSON-LD blocks in one `<script type="application/ld+json">` array on the promoted page:

1. `WebApplication` — name "Pump pass-through clock", `applicationCategory: "FinanceApplication"`, `offers.price: "0"`, `featureList` the eight outputs.
2. `Dataset` — name "India petrol and diesel retail prices, 11 December 2026", `temporalCoverage: "2026-12-11"`, `spatialCoverage: "India"`, `creator` PPAC, `variableMeasured` petrol ₹/l and diesel ₹/l, licence "public source, cited".
3. `FAQPage` — the six questions in section 07, verbatim answers.
4. `BreadcrumbList` — Home → Petrol pumps near me → Pass-through clock.

Add `<meta name="robots" content="index,follow">` only at promotion; the staging copy keeps `noindex, nofollow`.

## 6. Internal links (six out, two in)

**Out of this page:**
1. `/delhi/` — petrol pumps in Delhi (highest-intent city page)
2. `/mumbai/` — petrol pumps in Mumbai
3. `/bengaluru/` — petrol pumps in Bengaluru
4. `/cng-price-hike-december-2026/` — the CNG ladder on cngpumpsnearme (same audience, same wallet)
5. `https://skmtools.pages.dev/` — the business-visibility audit, as the money page for pump owners who find the page through a listing enquiry
6. `https://digipincode-india.pages.dev/` — only if the page is promoted with a post-office or pincode angle; otherwise drop

**Into this page:**
1. From each of the four city pages, a line under the rate table: "Why the price has not moved since 25 May — the pass-through clock."
2. From the CNG ladder's method block, a link on "the same arithmetic applied to a liquid fuel".

## 7. Named outreach list

| Who | What they cover | Why this page, specifically | How to pitch |
|---|---|---|---|
| **The Realigned** (therealigned.com) | Long-form explainers on Indian prices and who pays | They already publish a petrol price-build explainer (27 Oct 2026) and cite PPAC; this page adds the forward arithmetic and the state VAT ladder | Email the editor with the ₹3.77 vs ₹4.27 Delhi/Telangana line |
| **BusinessToday** economy desk | "Will consumers get relief" pieces | Ran exactly this question on 5 Dec 2026 with no rupee-per-litre number | Reply-shaped pitch: "here is the number your 5 December piece did not have" |
| **LiveMint** markets/fuel beat | Daily fuel rate stories | Publishes a daily "prices unchanged" story that has no arithmetic in it | Offer the calculator as an embeddable widget for the daily story |
| **India Employment News** | City-wise fuel rate tables | Their table is the data spine of section 04 | Ask for a source line back; offer the calculator link |
| **PPAC / Ministry of Petroleum** (institutional, not press) | Official build-up | The page uses their own numbers and says so | Not a pitch — a citation discipline; it is what makes the page quotable |
| **Fuel retail trade press** — PetrolPlaza India, Autocar Professional fuel beat | Pump operators, dealer commissions | The dealer commission is ₹4.41 a litre and does not move; that is their story too | Pitch the margin angle to the trade desk, not the consumer angle |
| **Small bloggers / YouTube** — fuel-economy and mileage channels (e.g. channels doing "petrol price reality" videos) | Mileage, running cost | They need a per-litre number they can put on screen | Offer the calculator and a 30-second screen recording of the arithmetic |

## 8. Promotion checklist

1. Move `index.html` to petrolpumpsnearme `/petrol-price-pass-through-clock/`.
2. Drop `noindex, nofollow`; add the four JSON-LD blocks; add canonical.
3. Add the six internal links; add the inbound line to the four city pages.
4. Add the URL to `sitemap.xml` and to `llms.txt` with the one-line quotable stat.
5. Keep the source dates visible — the page is only credible while the dates are.
6. Set a 26 December 2026 reminder: if the pump price has still not moved, the follow-up is the margin story, not the crude story.
