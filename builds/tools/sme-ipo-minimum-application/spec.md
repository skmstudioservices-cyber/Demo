# Build spec — the ₹1 lakh SME IPO floor

**Concept (Notion card):** The ₹1 lakh SME IPO floor — the minimum-application calculator, now with the board's actual numbers (skmtools)
**Build type:** tools (a calculator)
**Slug:** `sme-ipo-minimum-application`
**Target site:** skmtools → `/sme-ipo-minimum-application/`
**Tier:** T1 · **Score:** 39/45 · **Verdict:** SHIP NOW
**Source trend:** SEBI board decisions, 216th meeting, 22 December 2026 — https://www.livelawbiz.com/pdf_upload/2026/12/23/sebi-key-decisions-taken-in-the-sebi-board-meeting-dated-22nd-december-2026-718949.pdf (23 December 2026), corroborated by CNBC-TV18 and NDTV Profit, 22 December 2026
**Window:** 90 days · **Publish by:** 30 December 2026 · **Hard stop:** 30 March 2027 (Gazette notification + 90-day transition)

---

## 1. The forced-connection sentence

This works because **skmtools** is the portfolio's free-calculator surface — "a number, not an essay" — and SEBI has just replaced one round number with another, which turns a retail applicant's cheque into a two-input calculation nobody has printed.

---

## 2. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 1 | Masthead | Kicker "SEBI · 216th board meeting · 22 December 2026 · PR 85/2026", H1, one-paragraph subhead, freshness stamp ("Rules checked 25 Dec 2026, 18:40 IST"), and a gold notice bar: **Approved, not yet notified** | The page is only true for a framework that is approved and not gazetted. The banner is above the fold, not in the footer. |
| 2 | Four-cell fact strip | ₹1,00,000 new minimum · ₹2,00,000 old minimum · 500 minimum allottees · 90-day transition | Answers the whole story before the calculator. |
| 3 | The lot calculator (tool 1) | Left: issue price, lot size, optional budget, four sample chips. Right: hero saving figure, three-cell ledger (one lot / old minimum / new minimum), printed workline, budget verdict tags | Input column narrower than the output column — the answer is longer than the question. Every input carries its own hint saying what one unit of it does. |
| 4 | The platform gate (tool 2) | Post-issue market cap in ₹ crore → SME platform only / either / main board only, with the rule sentence | The same board meeting moved the eligibility test. One more input, one more classifier, same data table. |
| 5 | What the board actually changed | Nine-row table: rule · before · approved 22 Dec 2026 · source | The reader must be able to check the number the calculator used. |
| 6 | What this page deliberately does not do | Six bullets: not the RHP's lot size, no fees, no allotment prediction, not current law, not advice, no live issue list | The difference between arithmetic and a promise. |
| 7 | Sources, dated | Eight dated links, each with its own date line | Every figure is someone else's published number. |
| 8 | FAQ | Six `<details>` questions, first one open | Feeds FAQPage schema and the AI answer. |
| 9 | Self-check line | Four fixed cases + four gate boundaries + a 9-row table count. Turns red if any of them drift | Fails visibly rather than silently. |
| 10 | Footer | One line: staging prototype for skmtools, arithmetic only | No dead buttons, no newsletter box on a hub page. |

---

## 3. Data table

Nine rows. Columns: `rule`, `before`, `approved 22 Dec 2026`, `source`.

| # | Rule | Before | Approved 22 Dec 2026 | Source |
|---|---|---|---|---|
| 1 | Minimum application value | ₹2,00,000 | ₹1,00,000 — four lots of ₹25,000 each | CNBC-TV18, 22 Dec 2026; News on AIR, 22 Dec 2026 |
| 2 | Minimum allottees in an issue | 200 | 500 | NDTV Profit, 22 Dec 2026; CNBC-TV18, 22 Dec 2026 |
| 3 | Retail allotment | Proportionate | At least one minimum lot to each retail investor, subject to availability; the rest proportionate | Economic Times, 22 Dec 2026; Upstox, 22 Dec 2026 |
| 4 | Minimum trading lot on the SME platform | More than one share | One share — from a date set in a separate circular, for existing and new listings | NDTV Profit, 22 Dec 2026; Upstox, 22 Dec 2026 |
| 5 | Platform eligibility test | ₹25 crore post-issue paid-up capital ceiling | Post-issue market cap: ≤₹1,000 cr SME only; ₹1,000–4,000 cr either; >₹4,000 cr main board | Hindu BusinessLine, 22 Dec 2026; NDTV Profit, 22 Dec 2026 |
| 6 | Profitability | ₹1 crore operating profit in two of the three preceding years | Average operating profit of at least ₹3 crore over the three preceding years, restated consolidated | Moneycontrol, 22 Dec 2026; Fortune India, 22 Dec 2026 |
| 7 | Alternative route if profit is short | Not available | Mandatory book-building, ≥75% of the net offer to QIBs, plus safeguards | Fortune India, 22 Dec 2026; Moneycontrol, 22 Dec 2026 |
| 8 | Underwriting and market making | 100% mandatory underwriting; lead manager underwrites 15% on own account; compulsory market making | All three removed; underwriting aligned with mainboard; minimum subscription 90% of issue size | NDTV Profit, 22 Dec 2026; Financial Express, 24 Dec 2026 |
| 9 | When it applies | — | Official Gazette notification, then a 90-day window during which issuers choose old or new | NDTV Profit, 22 Dec 2026; Economic Times, 22 Dec 2026 |

**Columns the calculator reads:** `issue_price` (₹/share, top of band), `lot_size` (shares per lot), `budget` (₹, optional), `post_issue_mcap` (₹ crore, gate only).
**Columns the calculator derives:** `lot_value`, `old_lots`, `new_lots`, `old_amount`, `new_amount`, `saving`, `gate`.

### The formula, with the weight of each input

```
lot_value   = P × L                       P = issue price (₹/share), L = lot size (shares)
old_lots    = ceil(200000 / lot_value)    old minimum application value, ₹2,00,000
new_lots    = ceil(100000 / lot_value)    new minimum application value, ₹1,00,000
old_amount  = old_lots × lot_value
new_amount  = new_lots × lot_value
saving      = old_amount − new_amount
lots_affordable = floor(budget / lot_value)
```

Weights, stated as the derivative of one lot's value:

| Input | Weight on `lot_value` | At the sample input |
|---|---|---|
| Issue price P | +L per ₹1 | +₹1,600 per ₹1 at L = 1,600 |
| Lot size L | +P per +1 share | +₹85 per share at P = ₹85 |
| Old floor (constant ₹2,00,000) | enters only through the ceiling division — shifts the answer in whole-lot steps | — |
| New floor (constant ₹1,00,000) | same, one step lower | — |

The two floors are constants, not inputs, and that is the point: only the price and the lot size move the answer, and each moves it linearly while the ceiling makes it jump in whole lots.

**Gate classifier:** `mcap ≤ 1,000 → SME platform only`; `1,000 < mcap ≤ 4,000 → either platform`; `mcap > 4,000 → main board only`.

### The sample run

P = ₹85, L = 1,600 shares → `lot_value = 85 × 1600 = ₹1,36,000`
- old: `ceil(2,00,000 ÷ 1,36,000) = ceil(1.47) = 2 lots → ₹2,72,000`
- new: `ceil(1,00,000 ÷ 1,36,000) = ceil(0.74) = 1 lot → ₹1,36,000`
- saving: `₹2,72,000 − ₹1,36,000 = ₹1,36,000` (50%)

Three more fixed cases, all in the self-check line:
- ₹250 × 400 = ₹1,00,000 → old 2 lots ₹2,00,000, new 1 lot ₹1,00,000
- ₹60 × 2,000 = ₹1,20,000 → old 2 lots ₹2,40,000, new 1 lot ₹1,20,000
- ₹120 × 800 = ₹96,000 → old `ceil(2.083) = 3` lots ₹2,88,000, new `ceil(1.042) = 2` lots ₹1,92,000, saving ₹96,000

Budget check: ₹2,00,000 budget against the ₹1,36,000 lot → `floor(200000/136000) = 1` lot = ₹1,36,000, clears the new floor, fails the old floor.

---

## 4. Copy blocks

**Headline (H1):** Your SME IPO cheque just got ₹1 lakh lighter

**Subhead:** SEBI's board cut the minimum application value for an SME IPO from ₹2 lakh to ₹1 lakh — four lots of ₹25,000 each. Enter the issue price and the lot size printed in the red herring prospectus. The page prints what one lot costs, the minimum you had to apply for on Monday, the minimum you will apply for after notification, and the difference.

**The quotable line (for a journalist, one sentence):**
> SEBI has halved the minimum cheque an SME IPO needs from a retail investor — from ₹2 lakh to ₹1 lakh — and the same framework adds a 90-day window in which issuers may still pick the old rule.

**Second quotable line (the arithmetic nobody prints):**
> On an issue priced at ₹85 with a 1,600-share lot, the old floor meant two lots and ₹2,72,000. The new floor means one lot and ₹1,36,000.

**Call to action (primary):** Get your site audited → skmtools business-visibility audit
**Call to action (secondary, soft):** Run the platform gate before you file anything — does this company even belong on the SME platform?

---

## 5. SEO

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`SME IPO minimum application | ₹1 lakh, worked out lot by lot`
(60 characters.)

**Meta description (155 characters):**
`SEBI cut the SME IPO minimum application from ₹2 lakh to ₹1 lakh on 22 December 2026. Enter the issue price and lot size: one lot, both floors, the saving.`

**Slug:** `/sme-ipo-minimum-application/`

**Compact keywords (purchase-intent, in the searcher's own words):**

| Keyword | Demand evidence | Source |
|---|---|---|
| sme ipo minimum application | Card keyword set, 23 Dec 2026 — no volume figure claimed: no named volume source obtained | Notion card, 23 Dec 2026 |
| sme ipo lot size calculator | Card keyword set, 23 Dec 2026 | Notion card, 23 Dec 2026 |
| sme ipo me kitna lagana padta hai | Card keyword set, 23 Dec 2026 | Notion card, 23 Dec 2026 |
| sme ipo 1 lakh minimum | Card keyword set, 23 Dec 2026 | Notion card, 23 Dec 2026 |
| sme ipo new rules 2027 | Card keyword set, 23 Dec 2026 | Notion card, 23 Dec 2026 |
| sme ipo allotment lot calculation | Card keyword set, 23 Dec 2026 | Notion card, 23 Dec 2026 |
| sme ipo vs mainboard ipo eligibility | Card keyword set, 23 Dec 2026 | Notion card, 23 Dec 2026 |

**Demand note:** no search-volume figure was obtained for any of these phrases on 25 December 2026, from Search Console or any keyword tool. No number is claimed. Re-check Search Console after publishing; skmtools has no measured impressions on any markets query.

---

## 6. Schema markup

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "SME IPO minimum application calculator — ₹1 lakh floor, lot by lot",
      "url": "https://skmtools.pages.dev/sme-ipo-minimum-application/",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any browser",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "description": "Applies the SEBI board decisions of 22 December 2026 to an issue price and a lot size: lot value = price × lot size, old minimum = ceil(₹2,00,000 ÷ lot) × lot, new minimum = ceil(₹1,00,000 ÷ lot) × lot.",
      "citation": [
        "https://www.cnbctv18.com/market/sebi-new-sme-ipo-rules-minimum-application-value-allottees-mii-governance-changes-explained-faq-20059054.htm",
        "https://www.ndtvprofit.com/markets/sebi-approves-revised-sme-ipo-framework-minimum-retail-application-halved-to-rs-1-lakh-12499578"
      ],
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is the ₹1 lakh SME IPO minimum application in force right now?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. SEBI's board approved it at its 216th meeting on 22 December 2026. It takes effect after notification in the Official Gazette, and for 90 days after that an issuer may choose the old or the new framework. (NDTV Profit, 22 December 2026.)" }
        },
        {
          "@type": "Question",
          "name": "What is the SME IPO minimum application after the new rules?",
          "acceptedAnswer": { "@type": "Answer", "text": "₹1 lakh, made up of four lots of ₹25,000 each, down from ₹2 lakh. (CNBC-TV18, 22 December 2026; News on AIR, 22 December 2026.)" }
        },
        {
          "@type": "Question",
          "name": "Does one-share trading start with the ₹1 lakh floor?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. The one-share trading lot and the end of compulsory market making apply to existing and newly listed SME securities from a date SEBI will specify in a separate circular. (NDTV Profit, 22 December 2026.)" }
        },
        {
          "@type": "Question",
          "name": "Which companies must list on the SME platform after 22 December 2026?",
          "acceptedAnswer": { "@type": "Answer", "text": "Companies with a post-issue market capitalisation of up to ₹1,000 crore must list on the SME platform; between ₹1,000 crore and ₹4,000 crore the issuer may choose either platform; above ₹4,000 crore it must list on the main board. (Hindu BusinessLine, 22 December 2026.)" }
        },
        {
          "@type": "Question",
          "name": "What is the new SME IPO profitability requirement?",
          "acceptedAnswer": { "@type": "Answer", "text": "An average operating profit of at least ₹3 crore over the three preceding financial years on restated consolidated financials, against the earlier ₹1 crore in two of the three years. Companies short of it can use an alternative route with mandatory book-building and at least 75% of the net offer to QIBs. (Moneycontrol, 22 December 2026; Fortune India, 22 December 2026.)" }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "SKM Studio Tools", "item": "https://skmtools.pages.dev/" },
        { "@type": "ListItem", "position": 2, "name": "SME IPO minimum application calculator", "item": "https://skmtools.pages.dev/sme-ipo-minimum-application/" }
      ]
    }
  ]
}
```

---

## 7. Internal links

| Link to | Anchor text | Why |
|---|---|---|
| skmtools business-visibility audit | "Get your site audited" | The money page. The primary CTA block and the footer. |
| skmtools home | "Free browser tools" | Breadcrumb and footer. |
| `/ideas/sme-ipo-1-lakh-minimum-application-calculator/` (hub) | "the parked record for this idea" | Shows the concept's history; not a money link. |
| `/ideas/sebi-sme-ipo-eligibility-checker-2027/` (hub) | "who may list on the SME platform" | The sibling concept — the eligibility half of the same question. |
| `/builds/tools/` (hub) | "the rest of the builds" | Only in the staging footer. |

On the live skmtools page, the last three become a single "More free calculators" block; the first two stay.

---

## 8. Named outreach list

| Who | Why they would care | What to send them |
|---|---|---|
| **CNBC-TV18 markets desk** | They ran the "four lots of ₹25,000 each" explainer on 22 Dec 2026 and nobody has published the lot arithmetic since. | One line: "at ₹85 with a 1,600-share lot the floor goes from ₹2,72,000 to ₹1,36,000" + the page link. |
| **NDTV Profit markets** | Their 22 Dec 2026 piece carried the market-cap gates and the profitability test; the calculator turns that into a number a reader can type in. | The platform gate screenshot + the 90-day transition date. |
| **Moneycontrol markets** | Ran the profitability-change story on 22 Dec 2026. | The old-vs-new nine-row table as a downloadable image. |
| **The Hindu BusinessLine — BL Mumbai Bureau** | Broke the paid-up-capital-to-market-cap shift; the gate is their story made clickable. | The gate classifier and the ₹25 crore → market-cap line. |
| **SEBI Pulse** (daily markets newsletter) | Runs one regulation explainer a day; this is a two-input explainer with a self-check. | A 120-word summary + link. |
| **Zerodha Varsity / Varsity forums** | Their SME IPO chapter predates the 22 Dec 2026 board; a dated update is useful to them. | The nine-row table and the "approved, not notified" banner. |
| **r/IndianStreetBets, r/IndiaInvestments** | The "how much do I need to apply for an SME IPO" question is asked every issue; the answer is now a number, not a paragraph. | A single comment that answers the question and links the tool, with the not-notified caveat in the first line. |
| **SME IPO GMP trackers on YouTube** (any channel with a weekly SME IPO calendar) | They quote lot sizes on camera every week; the floor change changes their numbers. | A 20-second script: one lot, both floors, the saving. |
| **Startup India / MSME association newsletters** (e.g. a state MSME association bulletin) | Their members are the issuers; the same meeting removed mandatory underwriting and market making. | The issuer-side half of the table — rows 5–8. |
| **Dhan, Upstox, Groww blogs** | All three published same-day explainers on 22 Dec 2026 and all three stop short of the arithmetic. | The calculator as an embeddable link. |

---

## 9. Money layer

- **Money page:** skmtools business-visibility audit. Click path: this page → "Get your site audited" → audit enquiry form. Secondary: a broker account-opening affiliate, with a disclosure line — do not add it until the disclosure is written.
- **Gate:** fully free, no email gate. A gated calculator loses the link, and the link is the asset. Email capture only as a soft "tell me when SEBI notifies this" — optional, never blocking the answer.
- **Sponsor / affiliate placement that does not damage trust:** a single "lot sizes for issues open this week" table is the natural sponsor slot (a broker), and it must carry a disclosure line above it.
- **Two adjacent business ideas the same audience would pay for:** (1) a paid "SME IPO application pack" — a dated checklist of the six numbers to read off every RHP; (2) a niche weekly newsletter that tracks every SME issue's lot size and minimum application as the framework changes.
- **Follow-ups that keep the page alive after the trend decays:** (a) flip the banner the day the Gazette notification lands and start a "days since notification" counter; (b) an annual refresh when SEBI next amends the SME framework; (c) the sibling eligibility checker, shipped as one page with this one — "can you apply, and what will it cost".

---

## 10. Risk line

Money content. Never present the output as investment advice, never imply an allotment probability, and print the board-meeting date and the "approved, not notified" status beside every figure. The ₹1 lakh floor is a board approval of 22 December 2026, not current law — the banner is above the fold and the FAQ repeats it. No named individual's conduct is described. No search-volume figure is claimed. Every number is attributed to a dated publication.
