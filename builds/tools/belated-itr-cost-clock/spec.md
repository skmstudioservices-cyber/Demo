# Build spec — Belated ITR cost clock (AY 2026-27)

**Slug:** `belated-itr-cost-clock` · **Type:** tools (calculator) · **Tier:** T2 (future-dated, date known: 31 December 2026)
**Concept (Notion):** The 31 December clock — belated ITR late fee and 234A interest, computed (skmtools)
**Verdict:** SHIP NOW · **Score:** 40/45 · **Window:** 11 days at build (20 December 2026)
**Hard stop:** 31 December 2026, 23:59 IST. On 1 January 2027 the page must switch to its 234-I mode (revised return) or it is wrong.
**Target site:** skmtools → `/tools/belated-itr-cost-clock/`
**Prototype:** `index.html` (self-contained, zero external requests, opens offline)

---

## 1. The one sentence

Two numbers decide what a late ITR costs — how much tax you still owe, and how many months you are late — and every December roundup prints the first number (₹5,000) while ignoring the second.

## 2. The forced-connection sentence

This works because skmtools is already the portfolio's free-browser-arithmetic surface — it computes a number, shows the formula, and states the section it came from — so a statutory fee calculator is on-brand there in a way it would not be on a near-me map site.

## 3. Page structure, section by section

1. **Masthead** — kicker `SKM Studio · tax arithmetic`, H1 = the searcher's own sentence with the date in it, sub-head stating the two components and the hard date.
2. **December strip** — 31 cells, weekends dimmed, today (20 Dec) outlined, 31 Dec stamped. Beside it: `11 days left`, computed from the constant `AS_OF = 2026-12-20` so the page is deterministic offline.
3. **Controls (left, 340px)** — total income; tax on total income; tax paid before the due date (TDS/TCS + advance tax + self-assessment paid early); due date (31 July 2026 / 31 August 2026); date you will file (default 31 December 2026).
4. **Receipt panel (right)** — the answer printed as a demand notice: verdict badge, then four ruled lines (234F fee, 234A base, 234A months, 234A interest) and a copper TOTAL.
5. **Three KPI cells** — days left, the monthly tick (what one more month of delay adds), and the ₹5 lakh cliff (what ₹1 of extra total income costs).
6. **Path table** — belated by 31 Dec 2026 vs revised 1 Jan–31 Mar 2027 (worst case, filed on 31 March), both computed from the same inputs.
7. **Data table** — every statutory figure with a `stated` / `derived` tag and a source line.
8. **Formula block** — the arithmetic in monospace, so a reader can redo it by hand.
9. **Self-test block** — eleven checks re-run through the page's own `compute()` on load and printed PASS/FAIL.
10. **FAQ** — six questions, `details/summary`, each answer dated.
11. **Sources and footer** — full URLs with access dates, and the standing note that this is arithmetic, not filing advice.

## 4. The formula

```
fee        = 0                                   if filing <= due
           = 1000  if total_income <= 500000      otherwise
           = 5000  if total_income >  500000

base       = max(0, tax_on_total_income - tax_paid_before_due)
base       = floor(base / 100) * 100              Rule 119A(c): ignore the fraction of ₹100

M          = months touched by [due+1, filing], both ends inclusive
             M = (Yf - Ys)*12 + (Mf - Ms) + 1     Rule 119A(b): any part of a month = a full month

interest   = round_to_10(base * 0.01 * M)         1% per month, simple (s.234A)

total      = fee + interest

234-I fee  = 0        if revised on or before 31 Dec 2026
           = 1000     if revised 1 Jan–31 Mar 2027 and total_income <= 500000
           = 5000     if revised 1 Jan–31 Mar 2027 and total_income >  500000
```

**Weights.** There is no weighting to tune: each input enters once. Total income enters only through the slab test (binary, ₹1,000 vs ₹5,000). Unpaid tax enters the interest base at weight 1. Months enter at weight 1, at 1% each. The only rounding rules are statutory — base down to ₹100, interest to the nearest ₹10 — and they are applied in that order.

**Capping.** A belated return cannot be filed after 31 December 2026, so the page caps the filing date at 31 December, prints the capped cost, and raises a `WINDOW CLOSED` verdict naming the revised-return route instead.

## 5. Data table

| # | Figure | Value | Type | Source | Date |
|---|---|---|---|---|---|
| 1 | Belated return last date, AY 2026-27 | 31 December 2026, or completion of assessment if earlier (s.139(4)) | stated | incometax.gov.in e-filing FAQ, Q7 | accessed 20 Dec 2026 |
| 2 | Section 234F fee | ₹5,000; ₹1,000 where total income ≤ ₹5,00,000 | stated | same FAQ, Q7; s.234F | accessed 20 Dec 2026 |
| 3 | Section 234A rate | Simple interest, 1% per month or part of a month | stated | s.234A(1), incometaxindia.gov.in | accessed 20 Dec 2026 |
| 4 | Section 234A period | Day after the due date → date the return is furnished | stated | s.234A(1)(a) | accessed 20 Dec 2026 |
| 5 | Section 234A base | Tax on total income less advance tax, TDS/TCS, s.89/90/90A/91 relief, MAT/AMT credit | stated | s.234A(1)(i)–(vi) | accessed 20 Dec 2026 |
| 6 | Part month = full month; base rounded to ₹100; interest rounded to ₹10 | — | stated | Rule 119A(b),(c); ITD "Interest and Fees" note | accessed 20 Dec 2026 |
| 7 | No 234A where the whole liability was paid before the due date | — | stated | ITD "Interest and Fees" note | accessed 20 Dec 2026 |
| 8 | Due date, non-audit, no business income | 31 July 2026 | stated | ET Wealth, 30 Nov 2026; Finfod, 22 Nov 2026 | 30 Nov 2026 |
| 9 | Due date, ITR-3/ITR-4 non-audit | 31 August 2026 | stated | ET Wealth, 30 Nov 2026 | 30 Nov 2026 |
| 10 | Section 234-I inserted | Finance Act 2026 s.16, w.e.f. 1 March 2026 | stated | Finance Act 2026, s.16 (IndiaCode text) | as on 17 Dec 2026 |
| 11 | Section 234-I fee | ₹1,000 / ₹5,000, same slabs as 234F, on a revised return filed after 9 months and before 12 months | stated | Finance Act 2026 s.16; TaxGuru, 30 Nov 2026 | 30 Nov 2026 |
| 12 | Section 234-I first bites | 1 January 2027 for AY 2026-27 (departmental ITR-2 FAQ) | stated | TaxGuru, 30 Nov 2026; CNBC-TV18, 19 Dec 2026 | 19 Dec 2026 |
| 13 | Revised return last date, AY 2026-27 | 31 March 2027 (s.139(5)) | stated | incometax.gov.in FAQ, Q6 | accessed 20 Dec 2026 |
| 14 | Belated return = new regime only; old-regime deductions gone | — | stated | Finfod, 22 Nov 2026 | 22 Nov 2026 |
| 15 | Losses cannot be carried forward from a belated return (s.80) | — | stated | Finfod, 22 Nov 2026 | 22 Nov 2026 |
| 16 | Days to the deadline at build | 11 | derived | 31 Dec 2026 − 20 Dec 2026 | 20 Dec 2026 |
| 17 | Monthly tick on ₹30,000 unpaid tax | ₹300 | derived | 30,000 × 1% | 20 Dec 2026 |
| 18 | Cost of ₹1 of income above ₹5,00,000 | ₹4,000 | derived | 5,000 − 1,000 | 20 Dec 2026 |

No search-volume figure is claimed for any keyword in this build. Nothing here is a third-party estimate: every number is either statutory text or arithmetic on the reader's own inputs.

## 6. Copy blocks

**SEO title (58 chars):** `Belated ITR cost calculator — 31 December 2026 deadline`
Formula check: `Target keyword | Benefit or searcher's outcome` → target `belated itr cost calculator`, outcome `31 December 2026 deadline`.

**H1:** What a belated ITR actually costs on 31 December 2026

**Subhead:** ₹5,000 is the fee everybody quotes. The interest under section 234A is the part that grows every month you wait — and it is arithmetic, so it can be printed to the rupee.

**The quotable line:** "The ₹5,000 fee is fixed; the interest is not. On ₹30,000 of unpaid tax, one more month of delay adds ₹300 — and the new section 234-I adds up to ₹5,000 on top if you wait past 31 December to revise instead."

**Call to action:** *Enter three numbers. See the total you will actually pay before you file.*

**Secondary CTA (money path):** *Want a second pair of eyes before you file? → skmtools business-visibility audit* — placed after the FAQ, never above the receipt.

**Meta description (152 chars):** `Compute the section 234F fee and section 234A interest on a belated ITR for AY 2026-27, to the rupee, with the 31 December 2026 deadline and the new 234-I fee.`

## 7. Schema

- `WebApplication` — `applicationCategory: FinanceApplication`, `offers: {price: 0, priceCurrency: INR}`, `featureList` naming 234F and 234A.
- `FAQPage` — the six FAQ entries verbatim.
- `BreadcrumbList` — Home → Tools → Belated ITR cost clock.
- Do **not** mark this `HowTo` and do **not** emit `FinancialProduct`. It is arithmetic, not advice, and the markup should not imply a service.

## 8. Internal links (money pages)

| Anchor | Destination | Why |
|---|---|---|
| "what else a late filing costs you" | skmtools audit enquiry | the only conversion path the portfolio has for this page |
| "the advance-tax instalment clock" | skmtools `/tools/advance-tax-75-board/` | same audience, same year, already built |
| "GSTR-9 late fee, computed" | skmtools `/tools/gstr9-late-fee-clock/` | the GST twin of this page, same shape |
| "which documents a correction needs" | skmtools `/tools/aadhaar-document-rule-checker/` | paperwork cluster, low-value but keeps the session |
| "pincode pages" | digipincode-india | only if the page ever moves off skmtools; do not link from here |

## 9. Named outreach list

| Who | Why they would cite this page | How |
|---|---|---|
| **TaxGuru** (taxguru.in) | ran two AY 2026-27 deadline explainers in the last three weeks (30 Nov, 8 Dec 2026) and has no calculator | comment on the 8 Dec piece with the ₹5 lakh cliff number |
| **Finfod** (finfod.com) | published the fullest belated/revised explainer on 22 Nov 2026 and states it does not sell filing services — a calculator is a natural companion, not a competitor | email the research desk with the sample run |
| **CNBC-TV18 Personal Finance** | ran the 234-I story on 19 Dec 2026 and needs a number for the "what does waiting cost" line | reply to the byline with the ₹900 delta on the worked example |
| **ComplyKart** (complykart.com) | published a 234-I table on 3 Dec 2026 that stops at the fee and does not compute 234A | link request naming the gap |
| **TaxCorp** (taxcorp.in) | 30 Nov 2026 article sets out the 234F/234-I interaction in law but gives no worked total | offer the calculator as the companion |
| **r/IndiaTax, r/india** (community answers) | the same question ("is ₹5,000 all I pay?") is asked every December | answer with the arithmetic and one link, no pitch |
| **ClearTax / Quicko blogs** | both rank for the query and neither shows the interest arithmetic | low probability, high value — one outreach email each |
| **ET Wealth** | 30 Nov 2026 piece names both fee slabs and the due dates | one email to the desk, sample run attached |

## 10. Promotion path

Copy `index.html` into skmtools as `/tools/belated-itr-cost-clock/` in the site's own stack, keep the design, add the schema from §7, and set a cron to flip the page into 234-I mode at 00:00 IST on 1 January 2027. Then build the March variant (`/tools/revised-itr-234i-clock/`) from the same compute function with `BELATED_END` moved.

## 11. Risk

Financial-guidance risk, mitigated by three rules the page must keep: it computes statutory arithmetic and never says "you should file"; every rupee carries its section number; and the law version is dated on the page (`AY 2026-27, Income-tax Act 1961, as read on 20 December 2026`). No filing service is recommended and no affiliate is placed inside the receipt panel.
