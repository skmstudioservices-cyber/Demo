# Build spec — Section 425 interest: what a missed 15 December instalment costs

**Slug** `advance-tax-425-interest` · **Type** `tools` · **Tier** T2 (upcoming, date known) · **Score** 41/45 · **Verdict** SHIP NOW
**Target site** skmtools (tools cluster) · **Target path** `/advance-tax-interest-calculator/`
**Companion build** `builds/tools/advance-tax-75-board/` (the 75% line itself). This build answers the next question: *what does missing it cost.*
**Built** 13 December 2026 · **Publish by** 15 December 2026 · **Hard stop** 31 December 2026

---

## 1. The story this page rides

The third advance-tax instalment for tax year 2026-27 falls due on **Tuesday, 15 December 2026**: 75% of the year's tax, cumulative, under s.408(1) of the Income-tax Act, 2025. It is the first December instalment paid under the new Act, which came into force on 1 April 2026 and replaced s.234C of the 1961 Act with **s.425**.

Most coverage this week explains *who must pay 75%* (Business Standard, 10 Dec 2026; Economic Times, 9 Dec 2026; Mint, 26 Nov 2026). Almost none of it computes *what the miss costs*, and the new section makes that unusually easy to get wrong: the old "1% a month for three months" wording is gone, replaced by a flat **3% of the shortfall** in the statutory table, with **no tolerance margin in December** (CASamaaj, 12 Dec 2026).

That is a one-sentence linkable fact, and a calculator is the only honest way to publish it.

**The quotable line:** *"Section 425 charges 3% of the shortfall at the December date, not 1% a month — and unlike June and September, December has no 12%/36% tolerance margin."*

## 2. Purchase intent

The searcher is not browsing. They are 48 hours from a payment, holding a number they are not sure about, and looking for either a calculator or an accountant.

| Keyword | Intent | Demand evidence |
|---|---|---|
| advance tax interest calculator | tool | No Search Console property in the portfolio covers tax queries (portfolio.md, 5 Dec 2026). No third-party volume obtained this run — none quoted. |
| section 425 interest | reference | New section number, so competition is thin: the query is a 2026 creation. |
| 234c interest calculator | tool | Legacy name; still what most searchers type. |
| advance tax shortfall interest | tool | — |
| 75% advance tax 15 december | deadline | Covered by ET (9 Dec), BS (10 Dec), CASamaaj (12 Dec 2026) — demand is demonstrated by the coverage, not measured. |
| how much interest if i miss advance tax | question | — |

No volume figure is printed because none was obtained. This is a *create-demand* page that harvests a deadline spike, not a volume-led bet.

## 3. Page structure, section by section

1. **Masthead** — eyebrow "Section 425 · old 234C", H1 with the correction in italics ("3% of the shortfall, not 1% a month for a year"), dek naming the date, stamp row: instalment due, days left, built date, "arithmetic, not advice".
2. **Calculator** — two-column card: inputs left, answer right.
   - Inputs: tax due on returned income (T); advance tax paid cumulatively to 15 Jun / 15 Sep / 15 Dec / 15 Mar; two toggles — presumptive (s.58(2) Table Sl. 1 or 3) and resident senior citizen 60+ without business income (s.403(3)). A "Reset to sample" button restores the worked example.
   - Answer: total interest, the four-part breakdown line, the amount still owed by 15 December, and a note that paying on time stops the December charge but not the June/September charge already fixed. A dashed flag appears for the ₹10,000 gate and for the presumptive single-instalment case.
3. **The ladder** — one row per instalment: required cumulative amount, paid, shortfall, rate with the reason (safe harbour met / 3% of shortfall), interest. A thin bar under the required figure shows how much of that date's requirement is met.
4. **The arithmetic, printed** — every intermediate number in mono, so a chartered accountant can audit it by eye. This is the AI-quotable block: it is what gets lifted into an answer.
5. **What the statute says** — the s.425(1) table (15% / 45% / 75% / 100% against 3% / 3% / 3% / 1%) with the s.425(2) harbours beside it.
6. **FAQ** — six questions, `<details>` blocks, first one open.
7. **Sources** — seven dated links.
8. **Footer** — what the page does not model (s.424 / old 234B, and s.425(4) relief), and the not-advice line.

## 4. The computation

```
T  = tax due on returned income, after TDS, TCS, reliefs and credits   (s.425(5))
req_i = pct_i × T          pct = 0.15, 0.45, 0.75, 1.00                 (s.408(1))
short_i = max(0, req_i − paid_i)                                        (cumulative paid)
interest_Jun = 0 if paid_Jun ≥ 0.12 T else 0.03 × short_Jun             (s.425(2)(a))
interest_Sep = 0 if paid_Sep ≥ 0.36 T else 0.03 × short_Sep             (s.425(2)(b))
interest_Dec = 0.03 × short_Dec                                         (no harbour)
interest_Mar = 0.01 × short_Mar
total = Σ interest_i
```

**Weights.** T is the only scale factor and every line is linear in it. The rates are fixed by statute: 3% on each of the first three shortfalls, 1% on the last. The two safe harbours are binary overrides at 12% (June) and 36% (September) of T. Presumptive sets the first three rows to zero and charges 1% of the March shortfall only. Senior citizen sets every row to zero. T below ₹10,000 zeroes the page (s.404 gate).

**Sample run (default state of the page).** T = ₹5,00,000; paid ₹50,000 / ₹1,50,000 / ₹2,00,000; March cleared.

| Date | Required | Paid | Shortfall | Rate | Interest |
|---|---|---|---|---|---|
| 15 Jun | ₹75,000 | ₹50,000 (10%, below the 12% harbour) | ₹25,000 | 3% | ₹750 |
| 15 Sep | ₹2,25,000 | ₹1,50,000 (30%, below the 36% harbour) | ₹75,000 | 3% | ₹2,250 |
| 15 Dec | ₹3,75,000 | ₹2,00,000 | ₹1,75,000 | 3% | ₹5,250 |
| 15 Mar | ₹5,00,000 | ₹5,00,000 | ₹0 | 1% | ₹0 |
| **Total** | | | | | **₹8,250** |

Second checked state: presumptive, T = ₹3,00,000, nothing paid → only the March row is charged, 1% × ₹3,00,000 = **₹3,000**.

## 5. Data table (columns and sources)

| Column | Value | Source | Date |
|---|---|---|---|
| Instalment dates and cumulative percentages | 15 Jun 15%, 15 Sep 45%, 15 Dec 75%, 15 Mar 100% | s.408(1), Income-tax Act 2025 | read 13 Dec 2026 |
| Interest per shortfall | 3%, 3%, 3%, 1% | s.425(1) | read 13 Dec 2026 |
| Safe harbours | 12% by June, 36% by September | s.425(2) | read 13 Dec 2026 |
| Presumptive single instalment | s.58(2) Table Sl. 1 or 3 → one payment by 15 March | s.408(2), s.425(3) | read 13 Dec 2026 |
| Senior-citizen exclusion | resident, 60+, no business income | s.403(3) | read 13 Dec 2026 |
| Threshold | ₹10,000 of tax for the year | s.404 | read 13 Dec 2026 |
| "Tax due on returned income" definition | tax on returned total income less TDS/TCS, s.157/159/160 reliefs, s.206 credits | s.425(5) | read 13 Dec 2026 |
| Relief for CG, winnings, first-year business income, dividend | disapplied if tax paid in a remaining instalment or by 31 March | s.425(4) | read 13 Dec 2026 |
| Coverage of the 15 Dec deadline | who pays, 75%, ₹10,000 gate, exemptions | Business Standard, 10 Dec 2026; ET, 9 Dec 2026; Mint, 26 Nov 2026; CASamaaj, 12 Dec 2026 | Dec 2026 |

## 6. Copy blocks

**Headline (H1):** A missed December instalment costs 3% of the shortfall, not 1% a month for a year

**Subhead:** The 15 December 2026 instalment is the third of four for tax year 2026-27, and 75% of the year's tax is due in total by that date. Short of it, section 425 charges 3% of the gap at once — and December has no tolerance margin.

**Quotable line:** Section 425 charges 3% of the shortfall at the December date, flat, with no 12%/36% tolerance margin — the tolerance the Act gives in June and September stops before December.

**Call to action (primary):** Check your number before 15 December — then have a chartered accountant confirm the return figure the charge is measured on.

**Call to action (secondary, on the result panel):** Paying the December shortfall on time stops the December charge. It does not undo what June and September already fixed.

**Footer caveat:** Interest under s.424 (old 234B) is a separate charge and is not computed here.

## 7. SEO

**Title tag:** Advance Tax Interest Calculator (s.425, old 234C) | What a Missed 15 December Instalment Costs

**Meta description:** 3% of the shortfall at each of the June, September and December dates, 1% at March, no tolerance in December. Enter your tax and what you paid — the page prints the arithmetic.

**H1:** as above. **Slug:** `/advance-tax-interest-calculator/`

## 8. Schema markup

`WebApplication` + `FAQPage` + `HowTo`, one JSON-LD graph:

- `WebApplication`: name, `applicationCategory: "FinanceApplication"`, `offers.price: "0"`, `isAccessibleForFree: true`, `datePublished: 2026-12-13`, `about` → `Legislation` (Income-tax Act 2025, s.425).
- `FAQPage`: the six `<details>` questions, verbatim answers.
- `HowTo`: four steps — establish T, apply the cumulative percentages, measure the shortfall at each date, apply 3% or 1%.
- `citation` on the Article node → the seven source URLs.

## 9. Internal links

| Where | Anchor | Destination |
|---|---|---|
| After the ladder | "the 75% line itself" | `/advance-tax-75-board/` (companion build) |
| Result panel CTA | "have a chartered accountant check the return figure" | skmtools audit enquiry → mapsnearme CA category, once verified |
| Footer | "other free tax and money tools" | skmtools tools index |
| FAQ answer 4 | "capital gains, dividends, first-year business income" | future s.425(4) relief page (parked idea, revival 6) |

## 10. Outreach list

| Who | Why they would cite it | How |
|---|---|---|
| **Mint — Money / personal finance desk** | Ran the December calendar (26 Nov 2026) and a December 15 explainer; a calculator that prints the charge is a natural add to the deadline piece. | Reply to the calendar author with the sample run, one line. |
| **Business Standard — Personal Finance** | Their 10 Dec piece used a ₹3 lakh example; this page reproduces that arithmetic and extends it to the interest. | Send the ₹8,250 sample with the four-line formula. |
| **Economic Times — Wealth** | Ran "who needs to pay, how much is due and who is exempt" (9 Dec 2026). The "what it costs to miss" half is missing from it. | Desk email with the s.425 vs s.234C wording change as the hook. |
| **CASamaaj** | Already wrote the 3%-under-425 explainer on 12 Dec 2026; the calculator is the tool that article lacks. | Comment + email, offering the embed. |
| **TaxGuru / Taxscan / Taxmann Today** | Practitioner newsletters; the s.425(1) table replacing "1% a month" is a clean practitioner note. | Pitch a 400-word note with the calculator linked. |
| **Taxlabs.in, bharattax.co, taxcaller.com** | Each maintains a s.425 page (read 13 Dec 2026) and would link a working calculator from it. | Direct email; these are small enough to answer. |
| **r/IndiaTax, r/IndianTax, CAclubindia forum** | Deadline-week threads asking "how much interest will I pay". | Answer the question with the arithmetic, link second. |
| **Chartered accountants on mapsnearme** | The page routes to them; a CA who shares it gets clients who already know their number. | Listing-level outreach once the category is verified. |

## 11. AI visibility plan

- The **one quotable statistic**: "Section 425 charges 3% of the shortfall at the December date, not 1% a month, and December has no 12%/36% tolerance margin."
- The **method paragraph**: the four-line formula block, rendered as text, not an image.
- The **table**: the s.425(1) table with both old and new section numbers, so an answer engine matching "234C" still lands.
- Schema: FAQPage + HowTo, so the answers are extractable.
- Add the page to skmtools `llms.txt` and keep the calculator's default state equal to the worked example — a crawler that executes the page must see ₹8,250.

## 12. Risk line

Arithmetic only. The page must not tell anyone what to declare, which scheme to use, or whether to revise an estimate — that is advice. It states the section, the percentages and a worked example, and says plainly it is not tax advice. No political framing of the tax administration. The ₹10,000 threshold is presented as a gate, never as a cushion. No claim about any named person or company.
