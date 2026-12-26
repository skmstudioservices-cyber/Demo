# Build spec — Pump price gap calculator (state-run vs private pumps)

**Slug:** `pump-price-gap-calculator`
**Build type:** `tools` (a calculator)
**Target site:** petrolpumpsnearme
**Target URL path:** `/pump-price-gap-calculator/`
**Tier:** T1 (emerging) · **Score:** 38/45 · **Verdict:** SHIP NOW
**Built:** 27 December 2026 · **Publish by:** 28 December 2026 · **Hard stop:** 2 January 2027
**Source trend:** https://www.ptinews.com/story/business/nayara-energy-cuts-petrol-price-by-rs-5-diesel-by-rs-3/4385270 (PTI, 23 Dec 2026)
**Prototype:** `index.html` (this folder) · **Design copy:** `designs/layouts/pump-price-gap-calculator/`

---

## 1. What it is

A one-question calculator for a driver standing at a pump: **"if this private pump is ₹X a litre dearer than the state-run one down the road, what does that cost me in a year?"**

The trend: on 23 December 2026 Nayara Energy cut petrol ₹5 and diesel ₹3 a litre across about 7,200 outlets, reversing its 3 October 2026 hike, while the state-run OMCs (Indian Oil, BPCL, HPCL — about 90% of the market) held prices (PTI via The Hindu, 23 Dec 2026; Financial Express, 23 Dec 2026). The gap the hike opened is the number the calculator multiplies out.

Forced-connection sentence: *This works because petrolpumpsnearme already maps every pump in a city with its brand, so it can credibly claim the only city page that turns the state-run vs private price gap into your own annual fuel bill.*

## 2. Page structure, section by section

1. **Masthead** — kicker `PETROLPUMPSNEARME · SKM LAB · STAGING · 27 DEC 2026`; H1 `The ₹3–5 a litre pump gap, in your own fuel bill`; standfirst (2 sentences); dated stamp line (gap opened 3 Oct, closed in Delhi 23 Dec, state-run prices unchanged to 24 Dec 2026).
2. **Stat strip (4 cells)** — ₹5.00 petrol gap · ₹3.00 diesel gap · 44% fall in private diesel sales (Oct 2026) · 7,200 Nayara outlets. Every cell carries its date in the sub-label.
3. **Calculator (two columns)** — left: fuel toggle (Petrol / Diesel), Litres a month, Gap per litre, State-run price per litre, four preset chips (Petrol/Diesel × before/after 23 Dec), and a dated "where the gap numbers come from" note. Right: sticky receipt — hero annual gap, verdict sentence, two scaled bars (state-run vs private annual bill), and four key-value rows (monthly gap, gap per litre, gap %, litres a year).
4. **The gap, by date — Delhi** — 2-row table: 3 Oct 2026 (Nayara hike, +₹5 petrol / +₹3 diesel) and 23 Dec 2026 (Nayara cut, +₹0.25 petrol / −₹0.05 diesel).
5. **State-run prices, 24 Dec 2026** — 10-city table (Delhi, Mumbai, Chennai, Kolkata, Gurugram, Noida, Bengaluru, Lucknow, Patna, Jaipur), petrol and diesel.
6. **The arithmetic** — monospace formula block (gap, monthly gap, annual gap, annual bill, gap %), a prose paragraph explaining the weight of each input, and a weights table (all inputs 1.0; 12 is a constant).
7. **Self-check** — 8 test cases run on load; prints PASS/FAIL and an n/8 summary; turns red if the arithmetic drifts.
8. **Questions** — 6-question FAQ as `<details>`, first one open.
9. **Sources** — every figure with its publication and date.
10. **Footer** — staging note, slug, noindex reminder.

## 3. The data table (columns and sources)

| Column | Source | Date | Value used |
|---|---|---|---|
| Nayara petrol cut | PTI via The Hindu | 23 Dec 2026 | ₹5.00 / litre, ~7,200 outlets |
| Nayara diesel cut | PTI via The Hindu | 23 Dec 2026 | ₹3.00 / litre |
| State-run market share | Financial Express | 23 Dec 2026 | ~90% (IOC, BPCL, HPCL) |
| State-run Delhi petrol / diesel | Financial Express | 23 Dec 2026 | ₹102.12 / ₹95.20 |
| Nayara Delhi petrol / diesel, pre-cut (3 Oct) | Financial Express | 3 Oct 2026 | ₹107.12 / ₹98.20 (gap +₹5.00 / +₹3.00) |
| Nayara Delhi petrol / diesel, post-cut | The Tribune / ANI; CarDekho | 23–24 Dec 2026 | ₹102.37 / ₹95.15 (gap +₹0.25 / −₹0.05) |
| State-run May 2026 cumulative hike, Delhi | Financial Express | 23 Dec 2026 | ₹7.35 petrol / ₹7.53 diesel (15–25 May) |
| Private diesel sales fall, Oct 2026 | ET Energyworld | 27 Nov 2026 | −44% y-o-y; petrol −16% |
| State-run diesel / petrol sales rise, Oct 2026 | ET Energyworld | 27 Nov 2026 | +20% / +6% |
| October price gap | ET Energyworld | 27 Nov 2026 | ₹3–5 / litre |
| Crude basket | Financial Express | 23 Dec 2026 | $83.22 (Jun) → $119.91 (Oct) → $93.28 (Nov) |
| City state-run prices, 24 Dec 2026 | Moneycontrol (Goodreturns) | 24 Dec 2026 | Delhi 102.12/95.20 · Mumbai 111.21/97.83 · Chennai 107.74/99.55 · Kolkata 113.51/99.82 · Gurugram 102.97/95.64 · Noida 101.96/95.44 · Bengaluru 111.68/99.56 · Lucknow 102.23/95.71 · Patna 113.37/99.36 · Jaipur 113.19/98.25 |

**Formula:** `gap = private − state; monthly gap = litres × gap; annual gap = litres × 12 × gap; annual bill = litres × 12 × price; gap % = gap ÷ state price × 100`. Every input at weight 1.0; 12 is the constant.

**Sample run (stated in the reply):** Petrol, 60 L/month, gap ₹5.00 (Delhi, 3 Oct–22 Dec 2026): monthly gap = 60 × 5 = ₹300; annual gap = 60 × 12 × 5 = ₹3,600; state-run bill = 720 × ₹102.12 = ₹73,526.40; private bill = 720 × ₹107.12 = ₹77,126.40 (difference ₹3,600); gap % = 5 ÷ 102.12 × 100 = 4.90%.

## 4. Copy blocks

- **SEO title** (`Target Keyword | Benefit or Searcher's Outcome`): `Pump Price Gap Calculator — State-Run vs Private Petrol Pump Cost | What the ₹3–5 Gap Costs You a Year`
- **H1:** `The ₹3–5 a litre pump gap, in your own fuel bill`
- **Subhead / standfirst:** `Nayara Energy cut petrol ₹5 and diesel ₹3 a litre across about 7,200 outlets on 23 December 2026 while state-run pumps held their prices. Enter your monthly litres and the gap: the page prints your monthly gap, your annual gap, and what the same fuel costs at each pump.`
- **Quotable line (for AI answers and journalists):** `Private fuel retailers lost 44% of their diesel volumes year-on-year in October 2026 after raising pump prices ₹3–5 a litre while state-run pumps held.` (ET Energyworld, 27 Nov 2026)
- **Meta description (≤160 chars):** `Nayara cut petrol ₹5 and diesel ₹3 a litre on 23 December 2026 while state-run pumps held prices. Enter your monthly litres and the gap: see your monthly and annual gap, and the bill at each pump.`
- **Call to action (below the receipt):** `Find the pumps near you →` linking to the petrolpumpsnearme city page; secondary CTA `Check a fuel card →`.
- **Money-page CTA line:** `Prices vary by city and brand. See the pumps near you, by brand, on the petrolpumpsnearme city map.`

## 5. Schema markup

In the prototype `<head>`: a JSON-LD `@graph` with
- `WebApplication` (UtilitiesApplication, free offer in INR),
- `FAQPage` with the 6 questions and answers,
- `BreadcrumbList` (SKM Lab → Builds → Pump price gap calculator).

On promotion, swap the WebApplication `url` to the live path and add `datePublished: 2026-12-27`, `dateModified`, and a `Dataset` wrapper around the two price tables with `temporalCoverage: 2026-10-03/2026-12-24`. Keep `FAQPage`.

## 6. Internal links (to money pages)

- **Primary money page:** petrolpumpsnearme city pages → `/petrol-pumps-near-me/<city>/` (brand-coloured pin map, "cheapest brand today").
- **Secondary:** fuel-card affiliate block below the city table (clearly marked as affiliate), and `mapsnearme` service-station lead-gen ("list your pump").
- **Click path:** trend stat → calculator → "see pumps near you by brand" → city map → fuel-card affiliate / pump listing.
- Cross-link from the city pages back to the calculator ("what does the gap cost you a year?").

## 7. Named outreach list

| Who | Why they would care | Angle |
|---|---|---|
| ET Energyworld — Sanjeev Choudhary (author of the 27 Nov 2026 sales-decline report) | Their 44% figure is the hook; the calculator turns it into a personal number | "The 44% diesel shift, converted to a driver's annual bill" |
| Financial Express energy desk (Saurav Anand, 23 Dec 2026 Nayara cut) | First to print the state-run Delhi prices; the calculator is the follow-up tool | "Your gap calculator, using your 23 Dec Delhi prices" |
| Moneycontrol commodities desk | Ran the "will other OMCs follow?" piece | "Will they follow? Here is what the gap costs if they don't" |
| r/india and r/CarsIndia | Recurring "why is the private pump costlier" threads | One answer with the arithmetic and a link, not a post |
| Fuel-card / fleet operators (e.g. IndianOil XTRAREWARDS, BPCL SBI Card, private fleet cards) | The annual-gap number is a sales argument for a fuel card | Sponsored placement of the calculator widget |
| Small personal-finance blogs (e.g. car-ownership cost bloggers) | A free embeddable calculator | Embed the widget, credit petrolpumpsnearme |

## 8. AI visibility plan

- **Quotable statistic:** the 44% private-diesel-sales fall (ET Energyworld, 27 Nov 2026), with its date.
- **Method paragraph:** the "The arithmetic" block, plus a one-line note that the price timestamps are the source of truth and city VAT explains the city spread.
- **Table:** two HTML tables (gap by date; city prices) — both crawlable, no images.
- **Schema:** FAQPage + WebApplication + BreadcrumbList.
- **Crawlability:** no external requests, no JS-gated content (the calculator works with JS, but every table and the FAQ are static HTML). Add `llms.txt` on promotion listing the calculator and its formula.

## 9. Risk line

Low. Publish prices and brand names as data only; do not accuse any retailer of profiteering — the price moves are reported facts and stay attributed. Never state a price that has not been timestamped; never predict a retail price change. Fuel-quality claims are out of scope. Arithmetic only, not advice.
