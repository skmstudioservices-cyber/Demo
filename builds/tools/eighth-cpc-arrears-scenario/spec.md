# Build spec — 8th Pay Commission arrears calculator (skmtools)

**Concept:** The 8th CPC arrears table — what 18 months of arrears looks like at 30% and 40%
**Site:** skmtools (business tools surface; also acceptable on SKM-Studio as a free browser tool)
**Tier:** T1 emerging (ICRA report 10 Dec 2026, newspaper pickup 12 Dec 2026)
**Verdict:** SHIP NOW — 41/45
**Target path:** /tools/eighth-cpc-arrears/ (skmtools), prototype at /builds/tools/eighth-cpc-arrears-scenario/

## Why this page exists

ICRA's 10 December 2026 thematic report put a number on the 8th Pay Commission for the first time: at least
18 months of arrears if implementation starts 1 July 2027, and 0.4–0.6% of GDP in FY28 at a 30–40% growth in
the Centre's salary and pension bill. The audience — about 3.62 million civilian central government employees
plus pensioners — searches "8th pay commission arrears kitna milega" and "18 months arrears". Every outlet
covered the fiscal angle. Nobody built the per-employee arithmetic.

## Page structure, section by section

1. **H1 + subhead.** "The 8th Pay Commission arrears calculator" / "Enter your basic pay. See the revised
   basic, the monthly increase and the lump sum at 18 months."
2. **Calculator card.** Two inputs only: current basic pay (7th CPC), months of arrears (18 / 6 / 32 preset).
   Three outputs, large: arrears lump sum, revised basic, increase per month.
3. **The two-scenario table.** 30% and 40% side by side: current basic, revised basic, monthly increase,
   arrears, annual increase.
4. **"What this page does not do" box.** No fitment factor notified; report expected mid-2027; effect from
   1 Jan 2026 on acceptance; 30/40% are ICRA's whole-bill scenarios, not a promise; real arrears use basic + DA.
5. **Macro table.** Seven rows, each with a source and a date (see below).
6. **How the arithmetic works.** The three formulas printed, plus a collapsed worked example.
7. **FAQ (schema-marked).** Six questions, answered in 40 words each.
8. **CTA.** "Check your own number" → skmtools audit enquiry; secondary: email capture for a 2027 update.

## Data table (columns and sources)

| Column | Value used | Source | Date |
|---|---|---|---|
| Gross fiscal impact FY28 | 0.4–0.6% of GDP | ICRA thematic report | 10 Dec 2026 |
| Salary + pension bill FY27 | ₹8.4 trn (2.2% of GDP) | ICRA | 10 Dec 2026 |
| Bill at 30% | ₹10.9 trn, +₹1.9 trn, 0.45% of GDP | Mint | 10 Dec 2026 |
| Bill at 40% | ₹11.7 trn, +₹2.8 trn, 0.64% of GDP | Mint | 10 Dec 2026 |
| Arrears months | at least 18 (vs 6 under 7th CPC) | ICRA | 10 Dec 2026 |
| 7th CPC bill effect | +24.1% FY17 vs ~8% non-CPC years | ICRA | 10 Dec 2026 |
| Workforce | ~3.62 mn civilian, ~5 mn with defence | ICRA | 10 Dec 2026 |
| Report timing | mid-2027; effect from 1 Jan 2026 | ICRA / Mint | 10 Dec 2026 |

## Copy blocks

- **Quotable line:** "Eighteen months of arrears at 30% on a ₹44,900 basic is ₹2,42,460 — and no fitment
  factor has been notified, so this is a scenario, not a payment."
- **Subhead:** as above.
- **CTA:** "Enter your basic pay — the arithmetic takes one second, the wait takes until mid-2027."

## SEO

- **Title:** `8th Pay Commission Arrears Calculator | See Your 18-Month Lump Sum`
- **Meta description:** `Enter your basic pay and see the revised basic, the monthly increase and the arrears
  lump sum at ICRA's 30% and 40% scenarios. Arithmetic only — no fitment factor is notified yet.`
- **Schema:** `WebApplication` + `FAQPage`. Do not mark up a `GovernmentService`.
- **Internal links:** skmtools /emi-repricing-clock/ (a rate change, in rupees), /gold-loan-ltv-rescue/,
  SKM-Studio tools index. One link out to the ICRA report (nofollow not needed).

## AI visibility plan

- One quotable statistic per answer: "18 months × 30% of basic" with the ICRA date attached in the same sentence.
- A method paragraph headed "How we compute this" stating the three multiplications and that percentages are
  ICRA's scenarios — this is what ChatGPT and Perplexity quote.
- The macro table in real HTML `<table>` with `<th>` scopes; no images of numbers.
- `FAQPage` schema; `llms.txt` on skmtools listing the tool with one line of description.

## Outreach list

- **Career Power / Adda247** (bank + SSC audience, publishes arrears explainers) — pitch the table, not the page.
- **Zee Business and NDTV Profit personal-finance desks** — they ran the ICRA story on 12 Dec without the
  per-employee arithmetic.
- **r/IndiaTax, r/IndiaInvestments, r/CentralGovtEmployees** — answer one arrears thread with the worked example.
- **Pensioners' forums** (Bharat Pensioners Samaj, Central Government Pensioners' Association) — the pensioner
  cut of the same number.
- **Two small YouTube channels on 7th CPC pay fixation** — a 90-second screen recording of the calculator.

## Risk

Not financial advice. Never state a fitment factor, a percentage as "notified", or a date as confirmed.
Label 30% and 40% as ICRA's scenarios on every surface, including the share card. No political framing of the
pay commission — it is arithmetic, not a demand.
