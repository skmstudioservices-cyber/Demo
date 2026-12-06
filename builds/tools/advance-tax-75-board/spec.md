# Build spec — The 15 December board (advance tax, tax year 2026-27)

**Concept:** The 15 December board — 75%, not 30%
**Site:** skmtools (the calculator) → mapsnearme CA listing pages (the handoff)
**Archetype:** Calculator + deadline page
**Tier:** T2 Upcoming, compounding into T3 Recurring (every 15 December, every year)
**Window:** 9 days to the hard date (15 Dec 2026); the page then refreshes each quarter.
**Score:** 35/45
**Source trend:** https://taxguru.in/income-tax/15-december-2026-advance-tax-instalment-income-tax-act-2025-computation-payment-controls.html (19 Nov 2026)

## 1. Page structure, top to bottom

| # | Section | What it holds |
|---|---|---|
| 1 | H1 + dek | "The 15 December board: 75%, not 30%". Dek states the rule and the date in one sentence. |
| 2 | Three-input calculator | Annual advance tax, paid so far, revised estimate. Output: the December instalment, printed line by line. |
| 3 | The gap flag | 30% shortcut vs the statutory 75% test, in rupees. This is the quotable line. |
| 4 | Four-instalment table | 15 Jun / 15 Sep / 15 Dec / 15 Mar, cumulative %, and the same percentages on the reader's own figure. |
| 5 | Who is caught | Section 404's ₹10,000 threshold after TDS/TCS. Names freelancers, consultants, landlords, capital-gains cases. |
| 6 | What a shortfall costs | 1% a month under sections 424/425; three months on the December gap. |
| 7 | Handoff block | "Find a chartered accountant near you" → mapsnearme category page, city-prefilled. |
| 8 | Method + sources + not-advice | Three lines of method, every figure dated. |
| 9 | FAQ | Six questions, schema-marked. |

## 2. The data table

| Column | Source |
|---|---|
| Instalment number and due date | Section 408, Income-tax Act 2025; Taxmann, 4 Dec 2026 |
| Cumulative minimum % (15/45/75/100) | Section 408; Taxguru, 19 Nov 2026 |
| ₹10,000 threshold after TDS/TCS | Section 404; CNBC-TV18, 1 Dec 2026 |
| Interest rate and sections | Sections 424/425; Taxmann, 4 Dec 2026 |
| Presumptive-scheme exception (100% by 15 Mar) | Section 58(2); Taxmann, 4 Dec 2026 |

No private data, no scraping. Every number is a statute plus a dated secondary source.

## 3. Copy blocks

**Headline:** The 15 December board: 75%, not 30%

**Subhead:** Your third advance-tax instalment is cumulative. Under section 408 of the Income-tax Act, 2025, your total paid must reach 75% of your revised annual estimate by 15 December — not 30% of the figure you used in September.

**Quotable line:** "On a ₹4,00,000 estimate where ₹1,50,000 is already paid, the December instalment is ₹1,50,000, not the ₹1,20,000 that 30% of the annual figure suggests — a ₹30,000 gap that costs ₹900 in interest if it is missed."

**CTA (above the fold):** Put in three figures and see your own number.
**CTA (below the table):** Need it filed rather than calculated? Find a chartered accountant near you.

## 4. SEO

- **Title:** `Advance Tax 15 December 2026 Calculator | What You Actually Owe` (56 chars)
- **Meta description:** `The December advance-tax instalment is 75% cumulative, not 30% of your annual figure. Enter three numbers and see the exact amount due on 15 December 2026.` (154 chars)
- **H1:** The 15 December board: 75%, not 30%
- **Schema:** `FAQPage` on the six questions, `HowTo` on the three-step input, `WebApplication` with `applicationCategory: FinanceApplication` and `offers.price: 0`.

## 5. Internal links

- skmtools → this page, from the tools index.
- This page → mapsnearme `chartered-accountant` category, city-parameterised (verify the category exists before building the link; if it does not, the handoff falls back to skmtools' audit enquiry and the concept loses its money page).
- This page → the 31 December belated-ITR page (sibling concept, same build sprint).
- This page → airqualitynearme? No. No forced link. Keep it clean.

## 6. Outreach list

| Who | Why they would cite it |
|---|---|
| Taxguru, Taxmann, CAclubindia | They publish the rule; a working calculator is the one thing their articles lack. |
| CNBC-TV18 / NDTV Profit personal-finance desks | They ran the 1–2 December explainers and will refresh on 14–15 December. |
| Institute of Chartered Accountants study circles | A free, correct instalment calculator is shareable in member WhatsApp groups. |
| Small-business newsletters (Inc42, YourStory SMB verticals) | The freelancer-with-TDS-credit case is their reader. |
| Local CA associations in 15 metros | The mapsnearme handoff is a listing they can claim. |

## 7. Prototype

`prototypes/advance-tax-75-board.html` — self-contained, opens offline, computes live. Verified output for the stated sample input (₹4,00,000 estimate, ₹1,50,000 paid): cumulative ₹3,00,000; December instalment ₹1,50,000; 30% shortcut ₹1,20,000; gap ₹30,000; interest ₹900 at 1% × 3 months.
