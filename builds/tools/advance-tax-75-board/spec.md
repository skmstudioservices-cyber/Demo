# Build spec — The 15 December board: 75%, not 30%

**Concept:** The 15 December board — advance tax is 75% cumulative, not 30%
**Card:** Notion Newsjack Pipeline, score 40/45, Draft → In build, 8 Dec 2026
**Site:** skmtools (the calculator) → mapsnearme chartered-accountant listings (the handoff)
**Archetype:** Calculator + deadline page (`references/asset-patterns.md`)
**Type:** tools · **Tier:** T2 Upcoming, converting into T3 Recurring every 15 December
**Hub:** https://skm-lab.pages.dev/builds/tools/advance-tax-75-board/
**Window:** publish by 12 Dec 2026 · hard stop 15 Dec 2026 · then refresh each quarter
**Source trend:** https://taxguru.in/income-tax/15-december-2026-advance-tax-instalment-income-tax-act-2025-computation-payment-controls.html (19 Nov 2026), refreshed by Mint, 6 Dec 2026

## 1. Why this is the pick

Two cards scored higher or equal and both were unusable: the 41/45 "AI click gap" card (due 5 Dec 2026) is three days past its publish-by date — a decayed T0 story — and the second 40/45 card is self-marked `[DUPLICATE — delete this]`. This card is the highest-scored Draft with a live window: four days to publish, seven days to the statutory date, and a search spike that repeats every year.

## 2. Page structure, top to bottom

| # | Section | Job it does |
|---|---|---|
| 1 | Masthead strip | Tier label, Act name, and a live countdown to 15 Dec 2026 computed from the reader's own clock. Answers "is this still current" in one line. |
| 2 | H1 + dek | States the rule and the date. The dek carries the number (75%) and the correction (not 30%). |
| 3 | Three-input calculator | Tax on estimated income, TDS/TCS for the year, advance tax already paid. Output panel is sticky on desktop. |
| 4 | Arithmetic block | Five mono lines: cumulative minimum, less paid, December instalment, the 30% shortcut, the shortfall, the s.425 interest. The reader can check every line by eye. |
| 5 | Gap flag | Red when the shortcut under-pays, green when already past 75%. This is the quotable line, rendered in rupees for the reader's own numbers. |
| 6 | September harbour flag | s.425(2): 12% by June, 36% by September. Tells a reader whether September interest is already locked in. |
| 7 | Your own ladder | The four statutory rows, filled with the reader's annual figure: required cumulative, total that must be paid, still to pay from here. |
| 8 | What a shortfall costs | 3% / 3% / 3% / 1% table, sourced to s.425(1), plus the September line in the reader's numbers. |
| 9 | Who is caught | s.404 ₹10,000 threshold; salaried with side income; freelancers with 194J/194C; presumptive s.58(2) out of the schedule; senior-citizen exemption. |
| 10 | FAQ | Six questions, marked up as FAQPage. |
| 11 | Method and sources | Five numbered sources, each dated. "Not tax advice" line. |

## 3. The data table (columns and sources)

| Column | Values used | Source | Date |
|---|---|---|---|
| Instalment due dates | 15 Jun / 15 Sep / 15 Dec / 15 Mar | s.408, Income-tax Act 2025 | in force 1 Apr 2026 |
| Cumulative minimum | 15% / 45% / 75% / 100% | s.408 table | read 8 Dec 2026 |
| Advance-tax threshold | ₹10,000, after TDS/TCS | s.404; ITD transition FAQ Q2.18 | 2026 |
| Computation base | tax on current income less TDS/TCS on that income | s.405 | read 8 Dec 2026 |
| Interest on instalment shortfall | 3% / 3% / 3% / 1% | s.425(1) | read 8 Dec 2026 |
| No-interest harbour | 12% by 15 Jun, 36% by 15 Sep | s.425(2) | read 8 Dec 2026 |
| Relief for one-off income | capital gains, dividend, first-time business income, s.2(49)(n) | s.425(4) | read 8 Dec 2026 |
| Presumptive exception | whole amount by 15 Mar | s.408(2), s.58(2) Table Sl. 1 or 3 | read 8 Dec 2026 |
| Worked example | ₹1.20 lakh → ₹18,000 / ₹54,000 / ₹90,000 / ₹36,000 | Mint | 6 Dec 2026 |
| "75% of the revised annual liability, less paid" | quote | Taxguru | 19 Nov 2026 |

No private data, no scraping, nothing the owner has to refresh before publishing. Every row is a statute plus a dated secondary source.

## 4. The formula, stated for the build

```
annual   = max(0, tax_on_estimated_income − tds_tcs_for_the_year)      // s.405
cum75    = 0.75 × annual                                              // s.408, third row
dec      = max(0, cum75 − paid)                                       // the cheque
shortcut = 0.30 × annual                                              // the wrong model
gap      = max(0, dec − shortcut)                                     // the quotable number
interest = 0.03 × gap                                                 // s.425(1), 3 months at 1%
below    = annual < 10,000                                            // s.404
harbour  = paid ≥ 0.36 × annual                                       // s.425(2)(b)
sept_int = harbour ? 0 : 0.03 × max(0, 0.45 × annual − paid)
```

Weights are the statute's, not a judgement call: 0.75 is the cumulative test, 0.30 is the myth being tested, 0.03 is 1% a month over the three months a December shortfall runs, and 0.45/0.36 are the September requirement and its harbour.

**Sample run (the page's own default):** tax ₹5,00,000, TDS ₹0, paid ₹2,00,000.
annual ₹5,00,000 → cum75 ₹3,75,000 → **December instalment ₹1,75,000**; shortcut ₹1,50,000; gap ₹25,000; interest ₹750. September requirement ₹2,25,000, paid 40% ≥ 36% harbour → no September interest. March still to pay ₹1,25,000.

## 5. Copy blocks

**Headline:** The 15 December board: 75%, not 30%

**Subhead:** Your third advance-tax instalment is cumulative. Section 408 of the Income-tax Act, 2025 requires your total advance tax to reach 75% of your annual figure by 15 December 2026 — not 30% of the number you used in September.

**Quotable line:** "On a ₹5,00,000 annual advance-tax figure with ₹2,00,000 already paid, the December instalment is ₹1,75,000 — not the ₹1,50,000 that 30% of the annual figure suggests. The ₹25,000 gap costs ₹750 in s.425 interest."

**CTA above the fold:** Put in three numbers and see your own cheque.
**CTA below the ladder:** Need it filed rather than calculated? Find a chartered accountant near you.

## 6. SEO

- **Title (52 chars):** `Advance Tax 15 December 2026 Calculator | What You Owe`
- **Meta description (154 chars):** `The December advance-tax instalment is 75% cumulative, not 30% of your annual figure. Enter three numbers and see the exact amount due on 15 December 2026.`
- **H1:** The 15 December board: 75%, not 30%
- **Schema:** `FAQPage` (six questions) + `WebApplication` (`applicationCategory: FinanceApplication`, `offers.price: 0`) + `HowTo` (three inputs). Emit as one `@graph`.
- **Compact keywords:** advance tax 15 december 2026 · advance tax calculator · advance tax due date december · 75% advance tax instalment · advance tax interest 234c / s.425 · how much advance tax to pay in december · advance tax for salaried with tds

## 7. Internal links

- skmtools tools index → this page (primary).
- This page → mapsnearme `chartered-accountant` category, city-parameterised. Verify the category exists before publishing the link; if it does not, the handoff falls back to the skmtools audit enquiry.
- This page → the 31 December belated-ITR page (sibling concept, same sprint).
- This page → `emi-repricing-clock` (the same reader, the same month, a different number).

## 8. Named outreach list

| Who | Why they would link or cite |
|---|---|
| Taxguru (editorial desk) | Published the 19 Nov 2026 instalment explainer; a calculator with the s.408 table already built is the one thing the article lacks. |
| Mint money desk (personal finance) | Ran "Advance tax payment due on December 15" on 6 Dec 2026 and will refresh on 14–15 December. |
| CNBC-TV18 / NDTV Profit personal finance | Both run instalment-day explainers; a rupee figure for the reader's own numbers is citable in one sentence. |
| CAclubindia forums | Practitioner-heavy; a correct s.425 calculator is shareable in member groups. |
| Taxmann blog | Published the Act-2025 advance-tax guide on 4 Dec 2026. |
| ICAI study circles and city CA associations | The mapsnearme listing handoff is something they can claim. |
| YourStory / Inc42 SMB newsletters | The freelancer-with-194J-credit case is their reader. |

## 9. AI-visibility plan

One quotable statistic: **"75% of the revised annual figure, not 30%"**, with the ₹25,000 / ₹750 worked example attached. Method paragraph in plain prose above the calculator. A real `<table>` for the ladder (crawlable, not an image). FAQPage schema so the six questions can be lifted whole. No `llms.txt` needed on skmtools; the page is server-rendered HTML with no client-only content except the arithmetic.

## 10. Prototype and its proof

`index.html` — single file, no external requests (no font CDN, no analytics), opens from `file://`, computes on every keystroke, and prints its own countdown from the machine's clock. Verified by running the page's own `<script>` in a DOM stub with the default inputs: December ₹1,75,000, shortcut ₹1,50,000, gap ₹25,000, interest ₹750, ladder rows ₹75,000 / ₹2,25,000 / ₹3,75,000 / ₹5,00,000 with still-to-pay ₹0 / ₹25,000 / ₹1,75,000 / ₹1,25,000, clock "7 days to 15 Dec 2026".

## 11. Promote

Copy `index.html`, `spec.md`, `draft.md` into skmtools as `/advance-tax-75-board/`, swap the staging `noindex` for the site's own robots policy, add the JSON-LD graph, link from the tools index, and wire the CA handoff to the mapsnearme category once the category is confirmed. Refresh every quarter with the new cumulative percentage; the hard date resets to 15 March 2027.
