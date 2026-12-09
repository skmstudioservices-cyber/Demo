# Build spec — FD rate ladder (banksnearme)

**Concept (Notion card):** The FD rate ladder after 4 December — what a 25 or 50 bps repo move adds to a ₹5 lakh deposit
**Site:** banksnearme (cluster 1, near-me maps) · **Type:** portfolio asset · **Tier:** T0 · **Score:** 40/45 · **Verdict:** SHIP NOW
**Target path:** `/fd-rate-ladder/` on banksnearme, linked from every city page and every bank page
**Built:** 10 December 2026 · **Publish by:** 11 December 2026 · **Window:** 30 days (trend decay), page is evergreen after that
**Source trend:** https://www.financialexpress.com/money/bank-fd-rates-change-after-rbi-hike-7-lenders-revise-rates-one-raises-it-by-125-bps-4405361/ (9 Dec 2026, 16:52 IST)

**The forced connection, in one sentence:** banksnearme already answers "where is the nearest branch of this bank" — this page answers the question the same person asks next, "is the new rate worth walking in for", and hands them the branch page to do it.

---

## 1. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 1 | Masthead | State the trend and the date in the first line | Kicker "FD rate ladder · 10 December 2026"; H1; lede naming 4 December, 6.00% and the seven banks; four stamps (repo 6.00%, 7 banks moved, quarterly compounding, no bank is obliged to pass it on) |
| 2 | Hero verdict | Give the answer before the calculator | ₹2,043 — the Federal Bank 18-month move on ₹5 lakh — with both maturity figures and the per-basis-point value |
| 3 | Calculator (box 01) | Let the reader put their own number in | Principal, tenure, rate before, rate now → maturity at both rates, interest at both, the difference, value of 1 bps, effective annual yield, monthly-equivalent gain |
| 4 | The ladder (box 02) | Show that the same move grows with tenure | Tenure × (+25 / +40 / +50 bps) grid on the entered principal, plus the base maturity and the value of 1 bps per row |
| 5 | The seven banks (box 03) | Name the banks and their own move | Bank, tenure, before, after, bps, rupees on the entered principal — computed live, so the table is not a static image |
| 6 | Formula (box 04) | The block a journalist or an AI answer quotes | Quarterly-compounding equation, the definition of each term, and the simple-interest cross-check that shows the gap |
| 7 | Sources (box 05) | Make every number checkable | Six numbered sources, publisher and time-stamp under each |
| 8 | FAQ (box 06) | Capture the question-shaped searches | Six `<details>` blocks, no JS |
| 9 | Footer | Staging notice and the non-advice line | No recommendation, no promised return |

## 2. Data table and where every number comes from

| Field | Value used | Source | Date | Status |
|---|---|---|---|---|
| Repo rate | 5.50% → 6.00%, +50 bps | The Indian Express; Business Today | 8 Dec 2026 | confirmed by two outlets |
| CSB Bank highest listed | 7.10% → 7.50%, +40 bps | Paisabazaar comparison via Financial Express | 9 Dec 2026 | third-party platform data |
| CSB Bank 24 months | 7.00% → 7.50% (+50 bps); 6–9 m 5.25% → 7.00% (+175 bps) | The Indian Express; ETBFSI; Mint | 8–9 Dec 2026 | bank rate card, effective 3 Dec 2026 |
| Federal Bank 18 months | 6.80% → 7.05%, +25 bps | Paisabazaar via Financial Express; The Hindu BusinessLine | 8–9 Dec 2026 | two sources agree |
| Federal Bank 18 months (alternate) | up to 7.15% general, 7.75% senior | Business Today; Upstox | 8–9 Dec 2026 | **contested** — different rate category or offer; not reconciled by any source |
| SBM Bank India highest | 7.30% → 7.75%, +45 bps | Paisabazaar via Financial Express | 9 Dec 2026 | third-party platform data |
| South Indian Bank 18 months | 6.60% → 7.20% general (+60 bps), 7.10% → 7.70% senior | The Hindu BusinessLine | 8 Dec 2026 | callable, effective 8 Dec 2026 |
| South Indian Bank 400-day / ₹1–3 cr 18 m | 7.00% / 7.50%; 7.40% / 7.90% | Upstox | 9 Dec 2026 | reported, not independently checked |
| South Indian Bank 1 yr / 2 yr / 5 yr | 6.25→6.45 (+20); 5.85→6.15 (+30); 5.70→6.00 (+30) | The Indian Express | 8 Dec 2026 | effective 7 Dec 2026 |
| South Indian Bank 3 yr | 6.20% → 6.15% (a cut) | Paisabazaar via Financial Express | 9 Dec 2026 | **conflicts** with the Indian Express two-year row; both shown |
| Bank of Maharashtra | highest 6.65% → 6.85% (+20); 5-yr 5.00% → 6.25% (+125) | Paisabazaar via Financial Express | 9 Dec 2026 | third-party platform data |
| Canara Bank | 6.75% → 6.95%, +20 bps | Paisabazaar via Financial Express | 9 Dec 2026 | third-party platform data |
| Tamilnad Mercantile | 7.25% → 7.30%, +5 bps | Paisabazaar via Financial Express | 9 Dec 2026 | third-party platform data |
| Compounding convention | Quarterly, M = P(1+r/400)^(months/3) | Standard Indian bank term-deposit practice | — | arithmetic, reproducible in the page |

**Not in the table on purpose:** no bank's full rate card beyond the listed tenures, no senior-citizen column except where a source published it, and no "best bank" ranking. The Paisabazaar file is a comparison, not a rate card — say so on the page.

## 3. Copy blocks

**SEO title (under 60 characters where possible):**
`FD rate ladder: what +25 or +50 bps adds to a ₹5 lakh deposit`

**H1:** Seven banks moved their deposit rates in five days. Here is what the move is worth.

**Subhead / lede:** The RBI raised the repo rate by 50 bps to 6.00% on 4 December 2026. Between the Paisabazaar snapshots of 2 December and 9 December, seven banks' highest advertised fixed-deposit rates changed — one by 125 bps. A basis point sounds small until you compound it.

**The quotable line (the sentence a journalist or an AI answer lifts):**
> On ₹5,00,000 held for 18 months, Federal Bank's 25-basis-point rise — 6.80% to 7.05% — is worth ₹2,043 at maturity, or ₹81.60 for every basis point of the move.

**Primary CTA:** Enter your deposit and see the difference (scrolls to box 01).
**Secondary CTA:** Find the nearest branch (→ banksnearme city page for the bank named in the result).

**Meta description (155 characters):**
`The repo went to 6.00% on 4 Dec 2026 and seven banks moved FD rates in five days. See what each move adds to your deposit at maturity. Rates dated and sourced.`

## 4. Schema markup (JSON-LD, paste into the page head)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "FD rate ladder calculator",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any browser",
      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"},
      "description": "Computes the maturity difference between two fixed-deposit rates with quarterly compounding, on any principal and tenure."
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "Does a repo hike force banks to raise FD rates?",
         "acceptedAnswer": {"@type": "Answer", "text": "No. Deposit rates respond to a bank's funding needs, liquidity and competition for savings. Between 2 and 9 December 2026 seven banks showed a change in Paisabazaar's listed rates and many others did not."}},
        {"@type": "Question", "name": "Why is a bank's advertised maximum FD rate not what I will earn?",
         "acceptedAnswer": {"@type": "Answer", "text": "The advertised maximum is tied to one tenure, one customer category and sometimes one deposit slab. CSB Bank's 7.75% is the senior-citizen rate on a 24-month deposit as of 9 December 2026; a general customer earns 7.50% there."}},
        {"@type": "Question", "name": "What is 25 basis points worth on a 5 lakh FD?",
         "acceptedAnswer": {"@type": "Answer", "text": "On 5,00,000 rupees for 18 months at quarterly compounding, 25 basis points is worth about 2,043 rupees at maturity; the same 25 basis points over five years is worth about 8,660 rupees."}}
      ]
    },
    {
      "@type": "Dataset",
      "name": "FD rate changes after the 4 December 2026 repo decision",
      "temporalCoverage": "2026-12-02/2026-12-09",
      "creator": {"@type": "Organization", "name": "banksnearme"},
      "citation": "https://www.financialexpress.com/money/bank-fd-rates-change-after-rbi-hike-7-lenders-revise-rates-one-raises-it-by-125-bps-4405361/"
    }
  ]
}
```

## 5. Internal links to money pages

| Where | Anchor text | Target | Why |
|---|---|---|---|
| Under box 03, after the table | "Find a <bank> branch near you" | banksnearme bank-city page | The reader has just chosen a bank; the next action is a walk-in |
| Calculator result | "Nearest branch for this rate" | banksnearme city page for the reader's city | The click path the card names |
| Footer of box 05 | "Which banks have a branch in your district" | banksnearme district index | Keeps the crawl path inside the site |
| Box 06, FAQ 3 | "Check what your bank's own card says" | the bank's own rate-card page (external, rel="nofollow noopener") | Trust signal: we send the reader to the primary source |
| Site-wide | "Business visibility audit" | skmtools.pages.dev | Only if the reader is a business owner; secondary money page |

## 6. Outreach list — named, with why each would care

| Who | What to send | Why they would care |
|---|---|---|
| **The Financial Express money desk** (the source story's own desk) | The ₹-per-basis-point figure and the ladder table | Their 9 December story compares percentages; this gives the rupee consequence of the same data, which is the reader's next question |
| **The Hindu BusinessLine money & banking desk** | The Federal Bank 6.80→7.05 vs 7.15% discrepancy, with both sources cited | They reported 7.05%; Upstox and Business Today report 7.15%. A correction or a clarification is worth more to them than to us |
| **Mint money / Livemint personal finance** | The senior-citizen column: CSB 7.75%, Federal 7.75%, South Indian 7.90% on ₹1–3 cr | They published the senior-citizen slabs on 9 December; the ladder converts them to rupees |
| **ETBFSI (Economic Times BFSI)** | The 125 bps Bank of Maharashtra row as the outlier | Their 9 December piece led on "highest return at 7.75%"; the biggest move in the data is a different bank |
| **Upstox News personal finance** | Cross-link request, both directions | They hold the ₹1–3 crore non-callable rates this page does not compute |
| **Paisabazaar content team** | The 2 Dec vs 9 Dec comparison, attributed to them | They publish the underlying file; a rupee-value layer is free distribution for them |
| **r/IndiaInvestments** | The calculator, as a comment answer to "is it worth breaking my FD" threads | The break-penalty subtraction is the question the sub actually argues about |
| **r/personalfinanceindia** | Same, with the ₹2,043 number in the title | Small numbers on large principals are the sub's house style |
| **Quora: "Will FD rates increase after RBI repo hike?"** | A 150-word answer quoting the ₹81.60-per-bps figure, link at the end | A live question with a durable answer |
| **Bankrate India / Moneycontrol rate pages** | Data correction offer if their published rate differs | Rate pages rot; a dated, sourced table is a useful correction source |

No press release. No cold email to a bank. Nothing that reads as a recommendation of any bank.

## 7. Risk and the line we do not cross

- **No "best bank", no "invest here", no promised return.** The page computes arithmetic on published rates and says so.
- **No claim that the RBI move caused any specific bank's revision.** The Financial Express says the comparison does not establish that; the page repeats it.
- **Every rate carries a date and a publisher.** Where two sources disagree (Federal 7.05 vs 7.15; South Indian 2-year vs 3-year), both are shown and the conflict is named.
- **TDS, break penalties and senior-citizen slabs** are named as out of scope rather than half-modelled.
- **No personal data**, no login, no analytics in the staging build.

## 8. Refresh plan

| When | What |
|---|---|
| Every MPC (next: Feb 2027) | Re-run the rate comparison, re-date the page, add the new banks |
| Monthly | Check the seven banks' own cards against the Paisabazaar figures; replace platform data with cards where they differ |
| On any bank revision | Add a row; never rewrite history — the ladder is a record |
| Evergreen after 30 days | The formula and the calculator stay useful; the bank table becomes a dated archive |
