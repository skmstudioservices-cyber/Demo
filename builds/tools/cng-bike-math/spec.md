# Build spec — The CNG bike math

**Concept:** The CNG bike math — 14,435 sold, and the ₹87 that ended the case
**Target site:** cngpumpsnearme (portfolio) — with a reciprocal link from petrolpumpsnearme
**Target path:** `/cng-bike-cost-per-km/`
**Tier:** T1 breaking that leaves a T4 calculator behind · **Score 38/45** · **Verdict SHIP NOW**
**Window:** 21 days of story heat, the calculator is evergreen. Publish by 2026-12-02.

## Why this page, in one sentence

cngpumpsnearme already owns the only fact that decides a CNG purchase in India — how far the nearest
pump is — so it can credibly answer "is the CNG bike worth it where I live", which no news site can.

## Page structure

1. **H1** — "The CNG bike math: 61.9% fewer sold, and the ₹87 a kilo behind it"
2. **Standfirst (40 words)** — the sales collapse, the price of CNG today, and the promise: your own
   per-km number in one screen.
3. **The calculator** (above the fold on mobile). Seven inputs, four outputs, one verdict sentence.
   Defaults: Delhi CNG ₹87/kg, petrol ₹102.12/litre, 800 km/month, CNG bike ₹1,04,000, petrol bike
   ₹75,000, 102 km/kg, 60 km/l.
4. **The three numbers** — ₹0.85/km on CNG, ₹1.70/km on petrol, 42.7 months to repay a ₹29,000 gap at
   800 km a month. Each carries its source and date inline.
5. **The break-even line** — "CNG has to fall to about ₹70.9/kg to repay the premium inside three
   years. Delhi pays ₹87." This is the quotable statistic; give it its own paragraph and a chart.
6. **The five-year table** — fuel cost each year, CNG against petrol, net of the price gap.
7. **Why the market said no** — three reasons, each sourced: no cost arbitrage against a 75,000-rupee
   commuter (Crisil's Hemal Thakkar, Business Today 27 Nov 2026); a 2 kg tank means a queue for a
   small fill (Puneet Gupta, same piece); CNG at ₹87/kg is no longer the ₹60/kg that would have worked
   (Gupta, same piece).
8. **Station distance** — the one variable the calculator cannot see. Link to the city CNG pump pages.
9. **FAQ** — five questions, schema-marked (below).
10. **Method paragraph** — the formula, in words and symbols, so an AI answer can quote it whole.

## The data table (columns and sources)

| Column | Source |
|---|---|
| CNG two-wheeler registrations, Jan–Oct 2025 and 2026 | VAHAN, via Business Today, 27 Nov 2026 (37,873 → 14,435; −61.9%) |
| CNG two-wheeler penetration, Oct 2025 vs Oct 2026 | Business Today, 27 Nov 2026 (0.12% → 0.05%) |
| CNG price, Delhi | Business Today, 27 Nov 2026 (₹87/kg) |
| Petrol price, Delhi | Business Today, 27 Nov 2026 (₹102.12/litre) |
| Bajaj Freedom 125 price band | Business Today, 27 Nov 2026 (₹1.04 lakh – ₹1.19 lakh, ex-showroom Delhi) |
| Claimed CNG mileage, 102 km/kg | Moneycontrol, 5 Jul 2024 |
| Hero Splendor reference price, ~₹75,000 | Crisil quote in Business Today, 27 Nov 2026 |
| Hero flex-fuel sales, 6,000+ in first 24 days of Nov | VAHAN, via Business Today, 27 Nov 2026 |
| CNG pump count by city | **Missing — pull from the cngpumpsnearme dataset before publish** |

## Copy blocks

**Headline:** The CNG bike math: 61.9% fewer sold, and the ₹87 a kilo behind it

**Subhead:** Bajaj's Freedom 125 is the only CNG motorcycle on sale in India. Its sales fell 61.9% in
January–October 2026. Here is the per-kilometre arithmetic, with your own prices and your own running.

**Quotable line:** "At Delhi's ₹87 a kilo, the CNG bike saves 85 paise a kilometre and needs 43 months
of 800 km a month to repay a ₹29,000 price gap. CNG has to fall to about ₹71 a kilo before that
becomes three years."

**CTA:** "Put in your own CNG price and monthly running — the calculator answers in one screen. Then
find the pump that makes it work."

## SEO

- **Title:** CNG Bike Cost Per Km Calculator | Is the CNG Bike Worth It in 2026
- **Meta description:** At ₹87/kg CNG and ₹102.12/l petrol, a CNG bike costs ₹0.85/km against ₹1.70.
  Enter your prices and monthly running to see the payback and the break-even CNG price.
- **Schema:** `FAQPage` + `SoftwareApplication` (applicationCategory: FinanceApplication,
  offers price 0) + `BreadcrumbList`.
- **Internal links:** cngpumpsnearme city pump pages (primary), petrolpumpsnearme cost pages, the
  two-wheeler running-cost page if one exists.

## AI visibility plan

- The one quotable statistic: **₹70.9/kg** — the CNG price at which a 36-month payback begins.
- A method paragraph that states the formula in one sentence, in symbols and words, above the table.
- One clean HTML table (the five-year table) that a crawler can lift without JS.
- No `llms.txt` needed; the page is static HTML with the calculator as a progressive enhancement —
  server-render the default-state numbers so the answer exists without JavaScript.

## Outreach list

| Who | Why they would cite it |
|---|---|
| Autocar India, HT Auto, BikeDekho news desks | The sales-collapse story has no per-km maths attached yet |
| Business Today auto desk | Their own 27 Nov piece is the source; a calculator is a natural follow-up link |
| Team-BHP ownership threads | Owners argue CNG vs petrol monthly; a neutral calculator settles it |
| r/india and r/IndianMotorcycles | "Is a CNG bike worth it" recurs weekly |
| Personal-finance newsletters (Finshots, Capitalmind) | Running cost per km is a clean money story |
| CNG pump locator directories and gas-station blogs | They need a reason-to-visit page |

## Risk line

No allegation, no named individual's conduct, no safety claim about CNG cylinders. Prices are Delhi
only and stamped with their date; every other city's price is the user's input. State plainly that
the 102 km/kg is a claimed figure and that depreciation, servicing and resale are excluded.
