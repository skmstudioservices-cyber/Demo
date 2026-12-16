# Build spec — The SBI Reset Board

**Slug** `sbi-reset-board` · **Type** `tools` · **Host** skmtools · **Staging** https://skm-lab.pages.dev/builds/tools/sbi-reset-board/
**Tier** T0 (breaking) · **Concept score** 40/45 · **Window** 21 days from 15 Dec 2026 · **Publish-by** 17 Dec 2026
**Source trend** SBI revises EBLR, RLLR and MCLR effective 15 December 2026 — [Economic Times, 15 Dec 2026](https://m.economictimes.com/wealth/borrow/higher-emis-ahead-on-sbi-loans-state-bank-of-india-hikes-eblr-rllr-and-mclr-rates-check-latest-lending-interest-rates/amp_articleshow/136749324.cms)

## The one-line pitch

SBI moved its EBLR and RLLR by 50 basis points and its MCLR by 10 — so the same ₹50 lakh loan costs ₹1,577 more a month on one benchmark and ₹321 more on another, and this page computes which one you are on.

## Why this shape, not an article

Every outlet published the rate table on 15–16 December. None of them published the *consequence by benchmark*, which is the only question a borrower has. The differentiator is not the news, it is the arithmetic on top of it: a live board that takes one loan and runs it against all ten SBI benchmark lines, plus the reset-date lag that decides when the change actually lands.

## Page structure

| # | Section | Job | Notes |
|---|---|---|---|
| 1 | Masthead | Stop the scroll with the asymmetry, not the date | Kicker, H1, dek, "Repo 6.00% · 4 Dec 2026" stamp |
| 2 | Verdict strip (4 cells) | The whole story in four numbers before any input | EBLR +50, RLLR +50, MCLR +10 to +15, fixed = no change |
| 3 | Calculator | Convert the story into the reader's own EMI | Benchmark select, current rate, principal, months left, next reset date |
| 4 | Readout panel | Six answers, one hero number | Delta/month hero; EMI now vs after; rate move; days to reset; extra cost tenure-held vs EMI-held |
| 5 | The reset board | The linkable artefact | Ten benchmark rows recomputed live on the reader's figures |
| 6 | The arithmetic, printed | Trust and AI-quotability | Every intermediate value shown, plus input sensitivities |
| 7 | Read this before you call the bank | Three deciding factors | Benchmark, reset date, EMI-vs-tenure |
| 8 | Caveat block | Keep it arithmetic, never advice | Explicit "not a recommendation to switch, prepay or refinance" |
| 9 | FAQ | Capture the exact long-tail queries | Seven questions, `FAQPage` schema |
| 10 | Sources | Every number dated and linked | Six entries, SBI rate card first |

## Data table

Rates are as published by SBI on 14 December 2026, effective 15 December 2026. The tool carries them as constants.

| Benchmark | Before | From 15 Dec | Move (bps) | Source |
|---|---|---|---|---|
| EBLR | 8.15% + CRP + BSP | 8.65% + CRP + BSP | +50 | SBI rate card (updated 14 Dec 2026); ET 15 Dec 2026 |
| RLLR | 7.75% + CRP | 8.25% + CRP | +50 | SBI rate card (updated 14 Dec 2026); CNBC TV18 16 Dec 2026 |
| MCLR overnight | 7.85% | 8.00% | +15 | ET 15 Dec 2026; Moneycontrol 15 Dec 2026 |
| MCLR 1 month | 7.85% | 8.00% | +15 | ET 15 Dec 2026; Moneycontrol 15 Dec 2026 |
| MCLR 3 months | 8.40% | 8.50% | +10 | ET 15 Dec 2026; Moneycontrol 15 Dec 2026 |
| MCLR 6 months | 8.75% | 8.85% | +10 | ET 15 Dec 2026; Moneycontrol 15 Dec 2026 |
| MCLR 1 year | 8.85% | 8.95% | +10 | ET 15 Dec 2026; Moneycontrol 15 Dec 2026 |
| MCLR 2 years | 8.90% | 9.00% | +10 | ET 15 Dec 2026; Moneycontrol 15 Dec 2026 |
| MCLR 3 years | 8.95% | 9.05% | +10 | ET 15 Dec 2026; Moneycontrol 15 Dec 2026 |
| Base rate | — | 10.20% | not published | ET 15 Dec 2026 |
| BPLR | — | 14.95% | not published | ET 15 Dec 2026 |
| Repo rate | 5.50% | 6.00% | +50 | RBI MPC, 4 Dec 2026 |

The base rate and BPLR are listed but excluded from the board: no outlet published the prior value, so a delta would be invented. That exclusion is deliberate and stated on the page.

## Formula

```
EMI   = P × r × (1+r)^n / ((1+r)^n − 1),   r = annual rate ÷ 1200
n′    = −ln(1 − P × r′ / EMI_old) / ln(1 + r′)      months to clear if the EMI is held
extra (tenure held) = (EMI_new − EMI_old) × n
extra (EMI held)    = EMI_old × (n′ − n)
```

## Copy blocks

**Headline.** Which SBI loans actually got dearer — and by how much

**Subhead.** SBI moved two of its benchmarks by half a percentage point and the other seven by a tenth of one. Your EMI depends on which line your loan sits on.

**Quotable line (for a journalist to lift).** On a ₹50 lakh SBI loan with 20 years left, the 1-year MCLR borrower pays ₹321 more a month after the 15 December reset; the EBLR borrower on the same loan pays ₹1,577 more — nearly five times as much for the same policy decision.

**Call to action.** Check your sanction letter for the benchmark line, then put your numbers in. → *Where is your loan rate actually written down?* → skmtools business visibility audit.

**SEO title.** SBI MCLR Hike, 15 December 2026 | Your EMI Change, Computed to the Rupee

**Meta description.** SBI raised EBLR and RLLR by 50 bps and MCLR by 10–15 bps from 15 December 2026. Enter your principal, tenure and reset date to see the EMI change, months added and extra interest.

## Schema markup

`FAQPage` (seven Q&As, verbatim from the page) + `WebApplication` (`applicationCategory: FinanceApplication`, `offers.price: 0`, `isAccessibleForFree: true`) + `BreadcrumbList` (Home → Tools → SBI Reset Board) + `Dataset` for the rate table with `temporalCoverage: 2026-12-15` and `creator` SBI. JSON-LD is in the published page, not in the staging build.

## Internal links to money pages

| Anchor | Target | Why |
|---|---|---|
| "What your business's loan actually costs you" | skmtools business visibility audit | The nearest commercial page for a small-business borrower |
| "EMI on a new loan, before you sign" | skmtools EMI calculator | Same audience, earlier in the funnel |
| "Every free calculator in one place" | SKM-Studio tools index | Brand surface, keeps the session on owned domains |
| "Rates at every bank, not just SBI" | banksnearme city pages | The portfolio's existing rate surface |

## Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| Moneycontrol personal finance desk | Ran the MCLR table on 15 Dec but not the per-benchmark EMI delta | The ₹321 vs ₹1,577 line and the board |
| Mint Money (livemint.com/money) | Published the 50 bps summary on 16 Dec | The reset-date lag angle: the hike is dated 15 Dec, the EMI is dated at reset |
| CNBC TV18 personal finance | Ran "how much costlier" on 16 Dec without the benchmark split | The board screenshot |
| Economic Times Wealth (ET Online) | Source of the rate table; a follow-up is natural | The 5× asymmetry |
| Freefincal newsletter | Independent, calculator-led, links to tools it trusts | The printed arithmetic and the fixed-rate exclusion |
| Capitalmind newsletter | Markets-and-rates audience that likes a worked number | The tenure-held vs EMI-held split |
| r/IndiaInvestments | Borrowers asking "did my EMI change" this week | The tool, posted as a comment answer, not a promo |
| r/personalfinanceindia | Same, more retail | Same |

No email addresses are invented here. Send through each outlet's published contact form or the reporter's byline link.

## AI visibility plan

- **The quotable statistic:** ₹321 vs ₹1,577 a month on an identical ₹50 lakh, 240-month loan.
- **Method paragraph:** the formula and the spread-held-constant assumption, stated in the page body, not a footnote.
- **Table:** the ten-row board is a real `<table>` with `<th>` scope, crawlable without JS execution for the static rows.
- **Schema:** `FAQPage` + `WebApplication` + `Dataset`.
- **Crawlable structure:** the H1, the dek and the first FAQ answer each restate the rate change with its date, so an AI answer can quote a dated fact without parsing the calculator.

## Promote notes

Remove the `noindex, nofollow` meta, swap the staging footer for skmtools' own, add analytics and the schema blocks, and re-date the rate table at each MPC (next: 3–5 February 2027). The board's constants live in one object at the top of the script — a refresh is a six-line edit.
