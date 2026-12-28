# Build spec — January 2027 car price hike calculator (the booking-date calculator)

**Slug:** `january-2027-car-price-hike-calculator`
**Build type:** `tools` (a calculator)
**Target site:** NEW NICHE — no car site in the portfolio. Nearest surface is skmtools / SKM-Studio's free-tools page.
**Target URL path:** `/january-2027-car-price-hike-calculator/` (on skmtools, or `/tools/january-2027-car-price-hike-calculator/` on SKM-Studio)
**Tier:** T2 (upcoming, date known) · **Score:** 37/45 · **Verdict:** SHIP NOW
**Built:** 28 December 2026 · **Publish by:** 29 December 2026 · **Hard stop:** 1 January 2027
**Source trend:** https://www.autocarindia.com/car-news/every-carmaker-that-announced-a-price-hike-for-january-2027-441626 (Autocar India, 20 Dec 2026, updated 24 Dec 2026); brand-wise table from ETAuto, 26 Dec 2026
**Prototype:** `index.html` (this folder) · **Design copy:** `designs/layouts/january-2027-car-price-hike-calculator/`

---

## 1. What it is

A one-question calculator for someone about to book a car in the last week of December 2026: **"if the maker raises prices on 1 January 2027, what does the car I am looking at cost then?"**

The trend: fifteen brands have announced January 2027 price hikes — Maruti Suzuki, Hyundai and Skoda up to ₹30,000, Honda up to ₹29,000, Tata Motors up to ₹35,000, Mahindra and Renault up to 3.5% (average 1.5%), MG and BYD up to 5%, Audi and Jeep up to 2%, Kia 2%, BMW and Mini 3%, Citroen 3%, Mercedes-Benz 2.5% on locally manufactured models (Autocar India, 20 Dec 2026; ETAuto, 26 Dec 2026). Nobody has published the model-by-model figures, so the only honest arithmetic is the ceiling.

Forced-connection sentence: *This works because SKM-Studio publishes free India-first calculators that print their own arithmetic, and a "what does your car cost on 1 January" ceiling is the same arithmetic shape as the EMI and percentile tools already on the site.*

## 2. Page structure, section by section

1. **Masthead band** — black band, kicker `SKM LAB · STAGING · 28 DEC 2026 · SKM-STUDIO FREE TOOL`; H1 `Fifteen carmakers raise prices on 1 January. What does your car cost then?`; standfirst (2 sentences); three dated stamps (announcements 14–26 Dec 2026 · 15 brands · ceilings only).
2. **Stat strip (4 cells)** — ₹35,000 largest rupee cap (Tata) · 5% largest percentage (MG range, BYD one variant) · 15 brands (ETAuto, 26 Dec 2026) · 4 days to 1 Jan 2027 from 28 Dec. Each cell carries its date.
3. **Calculator (two columns, output wider)** — left: maker select (15 options, each labelled with its announced cap), ex-showroom price input, five preset chips (₹4L / ₹8L / ₹12L / ₹25L / ₹50L), and a "what this does not know" note. Right: ceiling price on 1 Jan 2027 (hero), delta chip (`+₹30,000 · 3.75% of ex-showroom`), printed workline, three-cell ledger (days left · weight of your price in the delta · delta as % of ex-showroom), the maker's published average where one exists, and a verdict line.
4. **All fifteen, at your price** — 15-row table sorted by rupee delta at the price entered: brand · announced hike · applies to (with the weight, 0.00 for a flat cap or 1.00 for a percentage) · delta at your price · ceiling price · effective date · source and date. The selected brand row is marked with an inset rule.
5. **The arithmetic** — monospace formula block: Rule A (rupee cap), Rule B (percentage), the average line, delta share, days-left, and two worked samples.
6. **Self-check** — 19 assertions run on load: 15 maker cases, the Mahindra average, three fixed-date days-left cases, the two weight values, and the 15-brand count. Prints PASS/FAIL and an n/19 summary.
7. **Questions** — 6-question FAQ as `<details>`.
8. **Sources** — 10 dated links (ETAuto 26 Dec, Autocar 20/24 Dec, ETAuto Maruti 15 Dec, BusinessLine 17 Dec, Autocar Tata 17 Dec, India Today 21 Dec, News9live 25 Dec, NDTV Profit 18 Dec, Times Drive 26 Dec, The Spec'd 22 Dec).
9. **Footer** — staging note, not indexed, owner promotes.

## 3. The data table (columns and sources)

| Brand | Announced hike | Applies to | Effective | Source | Date |
|---|---|---|---|---|---|
| Audi | up to 2% | Entire range | 1 Jan 2027 | Autocar India | 20 Dec 2026 |
| BMW & Mini | up to 3% | Locally built and CBU models | January 2027 | Autocar India | 20 Dec 2026 |
| BYD | up to 5% | Sealion 7 Dynamic variant only | 1 Jan 2027 | Autocar India | 20 Dec 2026 |
| Citroen | up to 3% | Every model and variant | 1 Jan 2027 | Autocar India | 20 Dec 2026 |
| Honda | up to ₹29,000 | Across the range | 1 Jan 2027 | Autocar India | 20 Dec 2026 |
| Hyundai | up to ₹30,000 | Entire line-up | January 2027 | Regulatory filing | 14 Dec 2026 |
| Jeep | up to 2% | Entire range — Compass to Wrangler | January 2027 | Autocar India | 20 Dec 2026 |
| Kia | up to 2% | Line-up | 1 Jan 2027 | Autocar India | 20 Dec 2026 |
| Mahindra | up to 3.5% (avg 1.5%) | ICE and electric | January 2027 | Press release | 20 Dec 2026 |
| Maruti Suzuki | up to ₹30,000 | Select models | January 2027 | Exchange filing | 15 Dec 2026 |
| Mercedes-Benz | up to 2.5% | Locally manufactured models | January 2027 | ETAuto | 26 Dec 2026 |
| MG | up to 5% | Range | January 2027 | Autocar India | 20 Dec 2026 |
| Renault | up to 3.5% (avg 1.5%) | Range | January 2027 | ETAuto | 26 Dec 2026 |
| Skoda | up to ₹30,000 (avg 1%) | Range | January 2027 | ETAuto | 26 Dec 2026 |
| Tata Motors | up to ₹35,000 | ICE and electric | January 2027 | NSE/BSE filing | 17 Dec 2026 |

Source URLs are in the prototype's Sources section and in each table row's link.

**Formula:**
- Rule A (rupee-cap makers — Maruti Suzuki, Hyundai, Tata Motors, Honda, Skoda): `delta = cap` (weight on your ex-showroom price **0.00**), `ceiling = P + cap` (weight on the announced cap **1.00**).
- Rule B (percentage makers — Audi, BMW & Mini, BYD, Citroen, Jeep, Kia, Mahindra, Mercedes-Benz, MG, Renault): `delta = P × rate ÷ 100` (weight on your price **1.00**), `ceiling = P + delta` (weight on the rate **1.00**).
- Where an average is published (Mahindra 1.5%, Renault 1.5%, Skoda 1%): `expected delta = P × average ÷ 100` (weight **1.00**), shown beside the ceiling.
- `delta share = delta ÷ P × 100`.
- `days left = (1 Jan 2027, IST midnight − today, IST midnight) ÷ 86,400,000 ms`.

**Sample run (stated in the reply):** Maruti Suzuki, ₹8,00,000 ex-showroom, run 28 Dec 2026 — delta = ₹30,000 (cap; weight on price 0.00); ceiling = ₹8,00,000 + ₹30,000 = ₹8,30,000; share = 30,000 ÷ 8,00,000 × 100 = 3.75%; days left = 4. Second sample: Mahindra, ₹15,00,000 — ceiling delta 15,00,000 × 3.5 ÷ 100 = ₹52,500 → ₹15,52,500; expected delta 15,00,000 × 1.5 ÷ 100 = ₹22,500 → ₹15,22,500. Self-check on load: 19/19 pass.

## 4. Copy blocks

- **SEO title** (`Target Keyword | Benefit or Searcher's Outcome`): `Car Price Hike January 2027 Calculator — What Your Car Costs on 1 January`
- **H1:** `Fifteen carmakers raise prices on 1 January. What does your car cost then?`
- **Subhead / standfirst:** `Maruti Suzuki, Hyundai and Skoda have capped their January 2027 hikes at ₹30,000. Tata Motors goes to ₹35,000. MG and BYD go to 5%. Enter your ex-showroom price and pick a brand: this page prints the ceiling price on 1 January 2027, the rupee delta, and the days left to book at today's price.`
- **Quotable line (for AI answers and journalists):** `Fifteen carmakers have announced January 2027 price rises of up to ₹35,000 (Tata Motors) or up to 5% (MG) — and not one has published a model-wise figure.` (Autocar India, 20 Dec 2026; ETAuto, 26 Dec 2026)
- **Meta description (≤160 chars):** `Fifteen carmakers raise prices in January 2027 — Maruti, Hyundai and Skoda by up to ₹30,000, Tata by up to ₹35,000, MG by up to 5%. Enter your ex-showroom price to see the ceiling, the rupee delta and the days left to book.`
- **Call to action (below the result panel):** `Check your car's current price with the dealer →` (link to the maker's own price page) and `See every maker's ceiling in one table ↓`.
- **Money-page CTA line:** `Want a free audit of how your business shows up in search and AI answers? Run the skmtools visibility audit →`

## 5. Schema markup

In the prototype `<head>`: a JSON-LD `@graph` with
- `WebApplication` (FinanceApplication, free offer in INR, datePublished 2026-12-28),
- `FAQPage` with the 6 questions and answers,
- `BreadcrumbList` (SKM Lab → Builds → January 2027 car price hike calculator).

On promotion, swap the `url` to the live path, add `dateModified`, and add a `Dataset` wrapper around the 15-row hike table with `temporalCoverage: 2026-12-14/2027-01-01` and `creator` = the cited publications. Keep `FAQPage`.

## 6. Internal links (to money pages)

- **Primary money page:** skmtools audit enquiry form / SKM-Studio free-tools page. Click path: trend stat → calculator → "run the free visibility audit" → audit form → paid audit.
- **Secondary:** SKM-Studio `/tools/` index (list this calculator beside the EMI and percentile tools); the hub build index card.
- **No near-me link:** the portfolio has no car site. Do not force this onto carrepairsnearme or tirenearme — the story does not end in a place.

## 7. Named outreach list

| Who | Why they would care | Angle |
|---|---|---|
| Autocar India — Suraj Viswanathan (wrote the 20 Dec roundup) | His list is the source; the calculator turns his "up to" column into a number per buyer | "Your 15-brand list, converted to a rupee delta at any ex-showroom price" |
| ETAuto auto desk (26 Dec brand-wise table) | Their table is the widest; the calculator is the follow-up tool | "The table readers ask us to compute" |
| India Today Auto — Saumya Shubham Jha (21 Dec) | Ran the up-to-5% across-segments story | "Which of the 15 hits a ₹8 lakh car hardest — the answer is not Tata" |
| The Hindu BusinessLine — Amit Vijay Mohile (17 Dec Tata hike) | First with the Tata ceiling and the 0.5% weighted average | "Tata's ₹35,000 is 2.9% on a ₹12 lakh car, not 35%" |
| News9live auto desk (25 Dec, 15 brands) | Counted 15 brands; same list | "The 15-brand list with the arithmetic" |
| Times Drive auto desk (26 Dec) | Same story, same day | "The calculator that answers 'should I buy before January'" |
| The Spec'd (22 Dec) | Small niche explainer site, says it will update model pages | Link swap: their model pages ↔ this calculator |
| Team-BHP (community, "Indian Car Scene") | A live thread on January price hikes every year | One answer with the ceiling arithmetic, not a post |
| r/CarsIndia | "Should I book now or wait" threads, daily | One comment with the table and the link |
| MotorBeam / car YouTube channels | Video on "January 2027 price hike" gets the same search | Offer the table as a screenshot source, credit link |

## 8. AI visibility plan

- **Quotable statistic:** "fifteen carmakers, up to ₹35,000 or up to 5%, no model-wise figures" (Autocar India 20 Dec 2026; ETAuto 26 Dec 2026).
- **Method paragraph:** the "The arithmetic" block, with the weight of each input printed.
- **Table:** one HTML table, 15 rows, crawlable, no images.
- **Schema:** FAQPage + WebApplication + BreadcrumbList; add Dataset on promotion.
- **Crawlability:** no external requests, every table and FAQ is static HTML, calculator is progressive JS. Add `llms.txt` on promotion listing the calculator, its formula and the source dates.

## 9. Risk line

Low. Commercial claims only: every hike is the maker's own announced **ceiling** ("up to"), never a model price — say so on every row and never compute a specific model's new price. Do not claim a December booking locks a December price (that is the dealer's price-protection term, not the announcement). No eligibility, insurance or tax advice; arithmetic only. No defamation exposure.
