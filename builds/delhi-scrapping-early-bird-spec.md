# Build spec — Delhi Vehicle Scrapping Policy 2026: the ₹11,000 early-bird calculator

**Site:** skmtools (calculator) · companion finder on mapsnearme
**Status:** SHIP NOW · 38/45 · T0 · window 81 days (early-bird closes 28 Feb 2027; policy runs to 31 Mar 2030)
**Prototype:** `builds/tools/delhi-scrapping-early-bird/index.html` → https://skm-lab.pages.dev/builds/tools/delhi-scrapping-early-bird/

## Why this page exists

The Delhi Cabinet approved the Delhi Vehicle Scrapping Policy 2026 on 8 December 2026: ₹430 crore, a target of 6.90 lakh vehicles, base incentives of ₹5,000 (two-wheeler), ₹7,500 (goods L5N three-wheeler) and ₹10,000 (four-wheeler), plus 10% for owners who hold a Certificate of Deposit by 28 February 2027. (Source: NDTV Profit, 8 December 2026.)

Every outlet carried the slab table. Nobody has published the three things a searcher actually needs at 11pm: **is my vehicle in**, **what is the exact number**, and **which Delhi centre can issue the certificate**.

## Page structure

1. **H1 + answer block (first 45 words).** The number, the deadline, and the eligibility test, before any narrative. Template copied from restareanearme, the network's best CTR page.
2. **Calculator.** Inputs: category, emission standard, registration year, optional resale estimate, early-bird toggle. Outputs: base, top-up, total by DBT, eligibility verdict with the reason, and the delta against the owner's own resale estimate. All client-side; no data leaves the page.
3. **Slab table with the pool behind each slab.** Three rows plus the arithmetic note below.
4. **The ₹430 crore check.** The three base pools (5,00,000 × ₹5,000 + 40,000 × ₹7,500 + 1,50,000 × ₹10,000) add to exactly ₹430 crore, the announced outlay. The 10% early top-up is therefore not visibly inside it. Published as *our arithmetic*, with the question it raises, never as a claim of mismanagement.
5. **Before you go to the centre.** Five bullets: Delhi registration, BS-III or older (or pre-1 April 2010), authorised RVSF only, DBT name match, notification still pending.
6. **FAQ block** (schema below).
7. **Internal links:** mapsnearme scrapping-centre listing, mechanicnearme (repair-or-scrap decision), skmtools audit enquiry.

## Data table

| Column | Source | Date |
|---|---|---|
| Base incentive by category | Delhi Cabinet decision, via NDTV Profit | 8 Dec 2026 |
| 10% early top-up, CoD by 28 Feb 2027 | Delhi Transport Minister, via NDTV Profit | 8 Dec 2026 |
| Slot caps (5,00,000 / 40,000 / 1,50,000) | Delhi Cabinet decision, via The Statesman | 8 Dec 2026 |
| Total outlay ₹430 crore | Delhi Cabinet decision, via The Statesman | 8 Dec 2026 |
| Eligibility: BS-III or older, Delhi-registered, pre-1 Apr 2010 clause | Delhi CM's statement, via PTI | 8 Dec 2026 |
| Policy term: notification to 31 Mar 2030 | Delhi Cabinet decision, via The Statesman | 8 Dec 2026 |
| RVSF list | Delhi Transport Department / Parivahan RVSF registry | pull at build |

## SEO

- **Title:** `Delhi Vehicle Scrapping Policy 2026 Incentive Calculator | How Much Will You Get`
- **Meta description:** Delhi pays ₹5,000–₹11,000 to scrap an old vehicle. Check your eligibility, the exact amount and the 28 February 2027 early-bird deadline in one calculator.
- **Schema:** `WebApplication` + `FAQPage` + `HowTo` (the five steps to the certificate).

## Outreach list

- **Delhi local desks** — Hindustan Times Delhi, Indian Express Delhi, The Statesman: they have the announcement, not the arithmetic.
- **Auto-finance newsletters** — CarDekho, CarWale, Autocar Professional: the scrap-vs-resale delta is their reader.
- **r/delhi and r/CarsIndia** — answer threads on the policy with the table, no link drop.
- **RVSF operators** — the centre listing is a lead source; offer the first listing free.

## Money layer

Free, ungated calculator → "get your centre listed" for RVSFs on mapsnearme → skmtools audit enquiry for the same small-business audience. Follow-ups: the notification-day refresh, the 28 February countdown, and a 2030 wind-down page.
