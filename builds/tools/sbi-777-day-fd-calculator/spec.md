# Build spec — SBI 777-day FD calculator

**Concept:** The FD rate ladder, second wave — SBI's 777-day deposit pays 6.75% while its own five-year pays 6.05%
**Slug:** `sbi-777-day-fd-calculator` · **Type:** tools (calculator) · **Tier:** T3 · **Score:** 40/45 · **Verdict:** SHIP NOW
**Target site:** skmtools → `/sbi-777-day-fd-calculator/` (staging now at `https://skm-lab.pages.dev/builds/tools/sbi-777-day-fd-calculator/`)
**Built:** 16 December 2026 · **Publish by:** 22 December 2026 · **Hard stop:** 15 January 2027
**Source trend:** SBI's 15 December 2026 card-rate revision, which introduced Sapta Nidhi-777 at 6.75% and raised Amrit Vrishti-444 from 6.45% to 6.60% — https://economictimes.indiatimes.com/wealth/invest/sbi-hikes-fd-interest-rates-by-up-to-30-bps-from-today-december-15-2026-introduces-sapta-nidhi-777special-deposit-scheme/articleshow/136746952.cms (Economic Times, 15 December 2026)

---

## 1. The forced-connection sentence

This works because skmtools already publishes browser calculators that print their own arithmetic for Indian money decisions, so a page that prices SBI's own rate table — including the tenor the bank is advertising — is the same job it already does, on a story 200,000+ people searched for this week.

---

## 2. Page structure, section by section

| # | Section | Job | Contents |
|---|---|---|---|
| 0 | Masthead | Establish the date and the provenance in two lines | Dateline: "Card rate effective 15 Dec 2026 · page built 16 Dec 2026". H1. Standfirst naming both numbers (6.75% for 777 days, 6.05% for five years) and 6.17% inflation |
| 1 | Answer band | Answer before any input is touched | Four live cells: Sapta Nidhi-777 maturity, effective annual yield, real yield after CPI, and what the same 777 days pay at SBI's five-year rate |
| 2 | Inputs | Three fields, no more | Amount (default ₹5,00,000), category (general / senior / super senior), reinvestment rate for the 333 extra days (default 6.95%) |
| 3 | The ladder | Price every SBI tenor for the entered amount | 11 rows: tenor, days, card rate, interest, maturity, effective annual yield, real yield. The two special schemes tinted. Below-1-year rows print a negative real yield in red |
| 4 | The term premium | The story the news copy missed | Break-even reinvestment rate for the 333 days between the 444-day and 777-day schemes, plus the verdict at the reader's own rate and a two-bar comparison on a shared scale |
| 5 | The same money elsewhere | Prove SBI is mid-table, without a "best FD" verdict | Five rows: SBI 2y–<3y, BoB 555-day Golden Goal, City Union 555-day, Indian Bank 1 year, Ujjivan 3y1d–3y6m — each at its own tenor, compared on effective annual yield |
| 6 | The working | Prove the arithmetic on the page | Every substitution printed with the reader's live numbers: quarters, leftover days, the compounding factor, the yield, the real yield, the bisection for break-even and a check line that lands within a paisa |
| 7 | Method and sources | Make the page citable | Five numbered method rules, one per line, plus the "what is not here" list: no TDS, no penalty, no advice |
| 8 | Staging footer | House rule | "Staging build · not indexed" |

**Design rules carried:** no webfont, no external request, both colour schemes defined, figures in tabular monospace against a serif body, every table carries its own source line in 11px mono.

---

## 3. The data table

Every number below is a published rate with a bank, a tenor, an effective date and a link. Nothing is estimated.

| # | Bank / scheme | Tenor | Days | General % | Senior % | Super senior % | Effective | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | SBI retail card | 7–45 days | 45 | 3.05 | 3.55 | 3.65 | 15 Dec 2026 | CNBC-TV18, 15 Dec 2026 |
| 2 | SBI retail card | 46–90 days | 90 | 5.00 | 5.50 | 5.60 | 15 Dec 2026 | ET, 15 Dec 2026 (was 4.90) |
| 3 | SBI retail card | 91–179 days | 179 | 5.20 | 5.70 | 5.80 | 15 Dec 2026 | ET, 15 Dec 2026 (was 4.90, +30 bps) |
| 4 | SBI retail card | 180–210 days | 210 | 5.65 | 6.15 | 6.25 | 15 Dec 2026 | CNBC-TV18, 15 Dec 2026 |
| 5 | SBI retail card | 211 days–<1 yr | 364 | 5.90 | 6.40 | 6.50 | 15 Dec 2026 | CNBC-TV18, 15 Dec 2026 |
| 6 | SBI retail card | 1 yr–<2 yr | 365 | 6.50 | 7.00 | 7.10 | 15 Dec 2026 | ET, 15 Dec 2026 (was 6.25) |
| 7 | SBI retail card | 2 yr–<3 yr | 730 | 6.65 | 7.15 | 7.25 | 15 Dec 2026 | ET, 15 Dec 2026 (was 6.40) |
| 8 | SBI retail card | 3 yr–<5 yr | 1,095 | 6.30 | 6.80 | 6.90 | 15 Dec 2026 | ET, 15 Dec 2026 (unchanged) |
| 9 | SBI retail card | 5 yr–10 yr | 1,825 | 6.05 | 7.05† | 7.15 | 15 Dec 2026 | ET, 15 Dec 2026 (unchanged) |
| 10 | SBI Amrit Vrishti | 444 days | 444 | 6.60 | 7.10 | 7.20 | 15 Dec 2026 | ET, 15 Dec 2026 (was 6.45) |
| 11 | SBI Sapta Nidhi-777 | 777 days | 777 | 6.75 | 7.25 | 7.35 | 15 Dec 2026 | ET / BS / Upstox, 15 Dec 2026 |
| 12 | Bank of Baroda Golden Goal | 555 days | 555 | 7.00* | 7.50 | 7.60 | 14–15 Dec 2026 | Business Standard, 15 Dec 2026 |
| 13 | City Union Bank special | 555 days | 555 | 7.35 | 7.60 | 7.80 | 11 Dec 2026 | ET, 15 Dec 2026 |
| 14 | Indian Bank retail | 1 year | 365 | 6.40 | — | — | 15–16 Dec 2026 | fds.money log / BS, 15 Dec 2026 |
| 15 | Ujjivan SFB | 3y 1d–3y 6m | 1,096 | 8.20 | 8.70 | — | 11 Dec 2026 | ET, 15 Dec 2026 |

† The 7.05% senior rate on 5–10 years includes a 50 bps SBI We-care premium; it is not a card rate and the page marks it with a dagger.
\* Disputed: Business Standard (15 Dec 2026) reports up to 7.00% for the 555-day Golden Goal; Economic Times (14 Dec 2026) reports 6.95%. The page uses 7.00% and says in the source line that the two figures are disputed.

**Context figures, each dated:**
- Policy repo rate 6.00%, after a 50 bps hike announced 4 December 2026 (Business Standard, 15 Dec 2026: "two successive rate hikes aggregating 75 bps").
- CPI inflation 6.17% for November 2026, provisional, base 2024=100; October 6.09%; food inflation 9.04% (NSO/PIB release, 14 Dec 2026).
- SBI deposit base ≈₹63 trillion at September-end 2026; retail term rates raised 10–30 bps across four tenures (Business Standard, 15 Dec 2026).
- Indian Bank's IND SECURE 2.0 and IND UDAY at "up to 7.75%" effective 16 December 2026, tenor not stated in the source (Business Standard, 15 Dec 2026) — named in the page but not priced.

**Not used, and why:** no "best FD" ranking (that is advice, and the tenors differ); no premature-withdrawal penalty figure (each bank's rule differs and no source in this run published SBI's current one); no TDS threshold figure (it is a Finance Act number that changes and the page is not the place to get it wrong).

---

## 4. Copy blocks

**Headline (H1):** 777 days at 6.75%, or five years at 6.05% — SBI's own two numbers, to the rupee

**Subhead:** On 15 December 2026 SBI introduced Sapta Nidhi-777 at 6.75% and left its five-year card rate at 6.05%. Type an amount: every SBI tenor is priced below, with the effective annual yield and what is left after 6.17% retail inflation.

**The quotable line (for a journalist to lift in one sentence):**
> On ₹5 lakh, SBI's new 777-day deposit pays ₹76,593 of interest and yields 6.92% a year — 0.71% above November's 6.17% inflation, while the bank's own five-year deposit yields 6.19%, or 0.02% above it.

**Second quotable line (the term premium):**
> The 777-day scheme pays 15 basis points more than the 444-day Amrit Vrishti, but only beats it if the 444-day proceeds could not be reinvested at 6.95% for the 333 days in between.

**Call to action:** Price your own deposit → then run the same amount through the skmtools business-visibility audit.

**Risk line (print under the CTA):** Rates are the bank's published card rates as of 15 December 2026 and change without notice. This page is arithmetic, not advice, and it does not recommend any bank.

---

## 5. SEO

**Title (58 chars):** `SBI 777-Day FD Calculator | Sapta Nidhi-777 Maturity` — formula `Target Keyword | Benefit or Searcher's Outcome`.

**Meta description (154 chars):** SBI's Sapta Nidhi-777 pays 6.75% for 777 days. Enter an amount to get the maturity value, the effective annual yield and the real return after 6.17% inflation.

**H1:** 777 days at 6.75%, or five years at 6.05% — SBI's own two numbers, to the rupee

**Compact keywords targeted:**

| Keyword | Demand evidence | Source |
|---|---|---|
| sbi 777 day fd interest rate | Google Trends IN, 15 Dec 2026 — "sbi fixed deposit rate hike" in the 200+ band | Notion card, third-party estimate |
| sapta nidhi 777 scheme | Same trend; scheme named in ET, BS, Upstox, Zee on 15 Dec 2026 | ET, 15 Dec 2026 |
| sbi fd rate 2 years 6.65 | Card-rate query; the rate itself is the search | ET, 15 Dec 2026 |
| best fd rate december 2026 india | Moneycontrol ran "banks offering up to 8.25%" on 11 Dec 2026 — a live comparison query | Moneycontrol, 11 Dec 2026 |
| amrit vrishti 444 day rate | ET and Upstox both wrote the 777-vs-444 comparison on 15 Dec 2026 | Upstox, 15 Dec 2026 |
| fd maturity calculator sbi | Calculator intent; the arithmetic is the page | — |
| sbi 777 days vs 5 years fd | The comparison the news copy did not make | — |

No Search Console evidence exists for the skmtools surface in the 1 Nov–2 Dec 2026 window, so this page is a new-demand play, not a defence of existing impressions. That is stated on the card, not hidden.

**Schema:** `WebApplication` (the calculator) + `FAQPage` (six questions) + `Dataset` for the rate table, all in one `@graph`. Full JSON-LD in section 7.

---

## 6. Internal links

| Link | Anchor | Why |
|---|---|---|
| `/fd-rate-ladder/` (existing skmtools tool) | "what the 4 December rate move was worth" | The first-wave tool; this page is its sequel and should hand off both ways |
| `/real-rate-board/` | "the real rate on every instrument" | Same arithmetic, wider comparison |
| `/emi-repricing-clock/` | "the same repo hike on a home loan" | A saver reading a deposit rate is often also a borrower |
| `/gold-bill-decoder/` | "where the other 14 December money story went" | Adjacent high-intent money tool, same audience |
| `/` skmtools audit enquiry | "audit your business's visibility" | The money page |

---

## 7. Schema markup

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "SBI 777-day FD calculator",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any",
      "browserRequirements": "Requires JavaScript",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "description": "Computes the maturity value, effective annual yield and real yield of every SBI retail deposit tenor from the 15 December 2026 card rates, and the reinvestment rate the 444-day scheme needs to beat the 777-day scheme.",
      "datePublished": "2026-12-16",
      "isAccessibleForFree": true
    },
    {
      "@type": "Dataset",
      "name": "SBI retail term deposit card rates, effective 15 December 2026",
      "description": "General, senior citizen and super senior rates for eleven SBI retail deposit tenors below ₹3 crore, including the Sapta Nidhi-777 and Amrit Vrishti-444 special schemes.",
      "temporalCoverage": "2026-12-15/2026-12-31",
      "creator": { "@type": "Organization", "name": "State Bank of India" },
      "citation": "https://economictimes.indiatimes.com/wealth/invest/sbi-hikes-fd-interest-rates-by-up-to-30-bps-from-today-december-15-2026-introduces-sapta-nidhi-777special-deposit-scheme/articleshow/136746952.cms",
      "variableMeasured": ["Card rate (% p.a.)", "Tenor (days)", "Maturity value (INR)"]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "What is SBI's Sapta Nidhi-777 interest rate?",
          "acceptedAnswer": { "@type": "Answer", "text": "6.75% a year for general depositors, 7.25% for senior citizens and 7.35% for super senior citizens, effective 15 December 2026." } },
        { "@type": "Question", "name": "How much does ₹5 lakh earn in SBI's 777-day deposit?",
          "acceptedAnswer": { "@type": "Answer", "text": "₹5,76,592.58 at maturity, or ₹76,592.58 of interest, on quarterly compounding at 6.75%. That is an effective annual yield of 6.92%." } },
        { "@type": "Question", "name": "Is the 777-day deposit better than SBI's five-year deposit?",
          "acceptedAnswer": { "@type": "Answer", "text": "On rate, yes: 6.75% against 6.05%. Over the same 777 days the five-year card rate would pay ₹5,68,194 against ₹5,76,592, a difference of ₹8,399 on ₹5 lakh." } },
        { "@type": "Question", "name": "Is Sapta Nidhi-777 better than Amrit Vrishti-444?",
          "acceptedAnswer": { "@type": "Answer", "text": "It pays 15 basis points more but locks the money 333 days longer. The 444-day deposit wins if its proceeds can be reinvested at more than 6.95% for those 333 days." } },
        { "@type": "Question", "name": "Does an SBI fixed deposit beat inflation?",
          "acceptedAnswer": { "@type": "Answer", "text": "Barely. With November 2026 CPI at 6.17%, the 777-day deposit at 6.75% yields 0.71% a year in real terms and the five-year at 6.05% yields 0.02%, both before tax." } },
        { "@type": "Question", "name": "Which bank pays the most on a two-year deposit right now?",
          "acceptedAnswer": { "@type": "Answer", "text": "Among the banks that moved between 11 and 16 December 2026, Ujjivan Small Finance Bank pays 8.20% for three years and a day to three years and six months, against SBI's 6.65% for two to three years. Tenors differ, so compare effective annual yield, not headline rate." } }
      ]
    }
  ]
}
```

---

## 8. Named outreach list

| Who | Why they would care | The ask |
|---|---|---|
| **fds.money** (runs a live FD rate-change log, 204 changes recorded) | They track every rate move but publish no maturity arithmetic; this calculator is the missing second half of their log | Link from their 15 Dec 2026 SBI entry |
| **Economic Times Wealth — Sneha Kulkarni** (wrote the CUB/Ujjivan 15 Dec 2026 story) | She already builds rate tables; this adds the maturity and break-even columns her tables lack | Data credit and a link |
| **Moneycontrol Personal Finance — Ayush Mishra** (wrote the 777 story, 15 Dec 2026) | Ran "banks offering up to 8.25%"; a calculator that prices each of those banks is a natural companion | Link in a follow-up |
| **Business Standard Personal Finance desk** | Broke the credit-growth-outpaces-deposits angle on 15 Dec 2026; the ₹8,399 spread between SBI's own two tenors is a quotable line | Quote the break-even figure with attribution |
| **Freefincal (Pattabiraman Murari)** | Publishes exactly this kind of arithmetic, and has repeatedly argued that headline FD rates mislead | A worked example for a post |
| **Capitalmind (Deepak Shenoy)** | Writes about real returns and the deposit-vs-inflation gap; the 0.02% real yield on SBI's five-year is his kind of number | Data credit |
| **Zee Business** (ran a ₹2 lakh / ₹3 lakh / ₹5 lakh Sapta Nidhi growth table on 15 Dec 2026) | Their table stops at maturity; this adds yield and inflation | Embed the calculator |
| **Upstox Pulse** (published the 777-vs-444 comparison, 15 Dec 2026) | They framed the 15 bps gap; the break-even rate is the missing number in that framing | Link |
| **r/IndiaInvestments and r/personalfinanceindia** | Both had SBI rate threads on 15–16 Dec 2026 | One answer per thread with the arithmetic, no link-drop |
| **Stable Money / Dezerv newsletters** | Deposit-marketplace newsletters that need editorial arithmetic to stay credible | Calculator embed for their readers |

---

## 9. Prototype — what it computes and the proof

**Formula (printed on the page in section 05):**

$$
M = P \times \left(1 + \frac{r}{400}\right)^{q} \times \left(1 + \frac{r}{100}\times\frac{\text{rem}}{365}\right),\quad q = \left\lfloor \frac{\text{days}}{91.25} \right\rfloor,\ \text{rem} = \text{days} - 91.25q
$$

**Effective annual yield:** $$y = \left(\frac{M}{P}\right)^{365/\text{days}} - 1$$
**Real yield:** $$\text{real} = \frac{1+y}{1+\text{CPI}} - 1,\ \text{CPI} = 6.17\%$$
**Break-even reinvestment rate:** solved by bisection so that `maturity(M₄₄₄, b, 333) = M₇₇₇`; the closed form is $$b = 400\left[\left(\frac{M_{777}}{M_{444}}\right)^{91.25/333} - 1\right] = 6.9523\%$$ and the bisection on the actual payment rule lands at **6.9485%**.

**Sample run — ₹5,00,000, general public, 777 days at 6.75%:**

- q = ⌊777 / 91.25⌋ = 8; rem = 777 − 730 = 47 days
- M = 5,00,000 × (1.016875)⁸ × (1 + 0.0675 × 47/365) = 5,00,000 × 1.14324829 × 1.00869178 = **₹5,76,592.58**
- Interest = **₹76,592.58**
- y = (1.15318516)^(365/777) − 1 = **6.9245%**
- real = 1.069245 / 1.0617 − 1 = **+0.7107%**
- Break-even against Amrit Vrishti-444 (M₄₄₄ = ₹5,41,451.44): **6.9485%**; the check line reprints ₹5,76,592.58 at that rate, matching to the paisa.

**Weight of each input (₹5 lakh, 777 days, 6.75%):**

| Input | Weight |
|---|---|
| Principal | ₹1 in gives ₹1.153185 out; each extra ₹1,00,000 adds ₹15,318.52 at maturity |
| Rate | 1 basis point adds ₹120.78 |
| Tenor | 1 extra day adds ₹105.71 |
| Category | general → senior (+50 bps) adds ₹6,066.36 |

**Self-containment:** one file, no external requests, no webfont, no CDN. Opens from the filesystem with `file://` and computes on load.
