# Build spec — the ₹100-a-day failed-payment clock

**Concept (Notion card):** The ₹100-a-day failed-payment clock — RBI's turnaround-time table and the calculator that prints what the bank owes you (skmtools)
**Build type:** tools (a calculator)
**Slug:** `rbi-failed-payment-compensation-clock`
**Target site:** skmtools → `/failed-payment-compensation-calculator/`
**Tier:** T0 · **Score:** 41/45 · **Verdict:** SHIP NOW
**Source trend:** RBI (Digital Payments – Customer Protection) Directions, 2026 — https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13808&Mode=0 (24 December 2026)
**Window:** 14 days · **Publish by:** 29 December 2026 · **Hard stop:** 8 January 2027

---

## 1. The forced-connection sentence

This works because **skmtools** is the portfolio's calculator surface — "a number, not an essay" — and RBI has just published a table with two dates in it and one multiplication, which is exactly the shape a browser tool answers and a news article does not.

---

## 2. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 1 | Masthead | Kicker "RBI · Digital Payments — Customer Protection Directions, 2026", H1, one-paragraph subhead, a right-aligned freshness stamp ("Table 1 checked 25 Dec 2026, 12:40 IST · Directions dated 24 Dec 2026"), and a four-pill stamp row: ₹100 per day · Effective 24 Dec 2026 · Credited suo moto · Domestic transactions only | The page is only true for the direction as issued; the date is part of the promise. |
| 2 | Four-cell fact strip | ₹100 / T+1 or T+5 / Suo moto / No cap stated — each a figure, a mono label and one explanatory line | Answers the whole story above the fold, before the calculator. |
| 3 | The clock (the calculator) | Left: incident select (13 rows from Table 1), T date, "not reversed yet" toggle, R date, three sample chips. Right: hero ₹ figure, verdict band, printed workline, three-cell ledger (deadline / days beyond / rate), day-by-day accrual strip | Input column narrower than the output column; the answer is longer than the question. |
| 4 | Table 1, as published | All 13 rows: system, incident description, auto-reversal timeline, compensation | The reader must be able to check the row the calculator used. |
| 5 | What this page deliberately does not do | Six bullets: not an eligibility decision, calendar days only, no interest or compounding, domestic only, files nothing, not advice | The difference between arithmetic and a promise. |
| 6 | Sources, dated | Five dated links (RBI master direction, RBI notification, Business Standard, India Today, Hindu BusinessLine) | Every figure is someone else's published number. |
| 7 | FAQ | Five `<details>` questions, first one open | Feeds the FAQPage schema and the AI answer. |
| 8 | Self-check line | "7 rows at T+1 + 5 rows at T+5 + 1 off-us row = 13 table rows. Stated sample: ₹100 × (24 Dec − 21 Dec) = ₹100 × 3 = ₹300. Pass." | Fails visibly in red if the table or the arithmetic drifts. |
| 9 | Footer | One line: staging prototype for skmtools, arithmetic only | No dead buttons, no newsletter box on a hub page. |

---

## 3. Data table

The full Table 1 from para 4 of the Directions. One row per incident.

| # | System | Description of the incident | Auto-reversal timeline | Compensation | Source |
|---|---|---|---|---|---|
| 1 | ATM / Micro-ATM | Account debited, cash not dispensed | Pro-active reversal within **T+5** | ₹100/day beyond T+5 | RBI Directions, 24 Dec 2026, Table 1, row 1a |
| 2 | Card-to-card transfer | Card account debited, beneficiary card account not credited | Reversed within **T+1** | ₹100/day beyond T+1 | Table 1, row 2a |
| 3 | PoS (card present), incl. cash at PoS | Account debited, charge-slip not generated | Auto-reversal within **T+5** | ₹100/day beyond T+5 | Table 1, row 2b |
| 4 | Card not present (e-commerce) | Account debited, confirmation not received at merchant's system | **T+5** | ₹100/day beyond T+5 | Table 1, row 2c — a merged cell; the T+5 reading is from Business Standard, 25 Dec 2026, and India Today, 25 Dec 2026 |
| 5 | IMPS | Account debited, beneficiary account not credited | Auto-reversal by beneficiary bank within **T+1** | ₹100/day beyond T+1 | Table 1, row 3a |
| 6 | UPI — transfer of funds | Account debited, beneficiary account not credited | Auto-reversal by beneficiary bank within **T+1** | ₹100/day beyond T+1 | Table 1, row 4a |
| 7 | UPI — payment to merchant | Account debited, confirmation not received at merchant location | Auto-reversal within **T+5** | ₹100/day beyond T+5 | Table 1, row 4b |
| 8 | AePS (incl. Aadhaar Pay) | Account debited, confirmation not received at merchant location | Acquirer to initiate credit adjustment within **T+5** | ₹100/day beyond T+5 | Table 1, row 5a/5b |
| 9 | APBS | Delay in crediting beneficiary's account | Beneficiary bank to reverse within **T+1** | ₹100/day beyond T+1 | Table 1, row 6a |
| 10 | NACH — credit or reversal | Delay in crediting beneficiary's account or reversal of amount | Beneficiary bank to reverse within **T+1** | ₹100/day beyond T+1 | Table 1, row 7a |
| 11 | NACH — revoked mandate | Account debited despite revocation of debit mandate | Customer's bank responsible; resolution within **T+1** | ₹100/day beyond T+1 | Table 1, row 7b |
| 12 | PPI (wallet / card) — on-us | Beneficiary PPI not credited, or PPI debited and confirmation not received at merchant | Reversal to remitter within **T+1** | ₹100/day beyond T+1 | Table 1, row 8b |
| 13 | PPI — off-us | Rides on UPI, card network or IMPS | **Follows the underlying system** | Follows the underlying system | Table 1, row 8a |

**Columns the calculator uses:** `system` (select label), `incident` (description), `tat` (1, 5 or null), `action` (the timeline sentence).
**Column the calculator derives:** `deadline = T + tat`, `days_beyond = max(0, R − deadline)`, `compensation = 100 × days_beyond`.

### Rules read from the Directions (each quoted, each dated 24 Dec 2026)

- **Para 4.1** — resolve within the TAT and pay compensation for delay beyond it, as in Table 1.
- **Para 4.5** — "T is the day of transaction and refers to the calendar date." Calendar days; weekends do not pause it.
- **Para 4.6** — "R is the day on which the reversal is concluded and the funds are received by the issuer / originator."
- **Para 4.8** — compensation "shall be effected to the customer's account suo moto, without waiting for a complaint or claim from the customer."
- **Para 4.3** — domestic transactions only (originator and beneficiary both in India).
- **Para 4.9** — a customer who does not get redress can go to the Reserve Bank – Integrated Ombudsman Scheme, 2026.
- **Para 3.2** — a "failed transaction" is one not fully completed for a reason not attributable to the customer.
- **Para 1.1** — effective immediately from the date of issuance, 24 December 2026.

---

## 4. Copy blocks

**Headline (H1):** Your payment failed on day T. This is the day the bank stops being able to say "processing".

**Subhead:** The Reserve Bank of India's Digital Payments — Customer Protection Directions, 2026 fix a reversal deadline for each kind of failed payment: T+1 day or T+5 days. Miss it and the rule adds ₹100 for every day of delay, credited to your account without a complaint. Enter two dates and the page prints the deadline, the days beyond it and the rupees.

**The quotable line (for a journalist, one sentence):**
> Every failed digital payment in India now has a dated deadline — T+1 or T+5 days — and a price for missing it: ₹100 for each day beyond, credited to the customer's account without a claim.

**Second quotable line (the one nobody has printed yet):**
> The Directions set a daily rate and no ceiling. A reversal that never arrives has no cap in the text.

**Call to action (primary):** Check your failed payment → `/failed-payment-compensation-calculator/` result → "Get a free business visibility audit" → skmtools enquiry form.

**Call to action (secondary, on-page):** "Read Table 1 yourself" → anchor to the table.

---

## 5. SEO

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`RBI failed transaction compensation | ₹100 a day, day by day`
(60 characters.)

**Meta description (156 characters):**
`RBI's 2026 directions set a T+1 or T+5 reversal deadline for failed payments, then ₹100 a day beyond it. Enter two dates: deadline, days late, rupees.`

**Slug:** `/failed-payment-compensation-calculator/`

**Compact keywords (purchase-intent, in the searcher's own words):**

| Keyword | Demand evidence | Source |
|---|---|---|
| rbi failed transaction compensation | Trend seed on the card, 25 Dec 2026 — no volume figure claimed: no named volume source obtained | Card demand note, 25 Dec 2026 |
| ₹100 per day upi refund | Trend seed on the card, 25 Dec 2026 | Card demand note, 25 Dec 2026 |
| upi transaction failed amount not refunded | Trend seed on the card, 25 Dec 2026 | Card demand note, 25 Dec 2026 |
| how many days for bank to reverse failed transaction | Trend seed on the card, 25 Dec 2026 | Card demand note, 25 Dec 2026 |
| rbi tat table failed transaction | Trend seed on the card, 25 Dec 2026 | Card demand note, 25 Dec 2026 |
| rbi digital payments customer protection directions 2026 | Trend seed on the card, 25 Dec 2026 | Card demand note, 25 Dec 2026 |

**Demand signal only (labelled a third-party estimate, not a volume claim):** "digital payments: delay = ₹100 per day compensation" — 200+ searches on Google Trends India, started 25 Dec 2026 07:40 IST (Trends24, 25 Dec 2026). Third-party estimate. No keyword-tool volume figure was obtained for this run; do not print one.

---

## 6. Schema markup

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Failed payment compensation calculator — RBI TAT and ₹100 a day",
      "url": "https://skmtools.pages.dev/failed-payment-compensation-calculator/",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any browser",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "description": "Applies Table 1 of the RBI (Digital Payments – Customer Protection) Directions, 2026 to two dates: deadline = T + TAT, compensation = ₹100 × days beyond the deadline.",
      "citation": [
        "https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13807",
        "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13808&Mode=0"
      ],
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does the bank pay me only if I complain?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. Para 4.8 of the RBI (Digital Payments – Customer Protection) Directions, 2026 says compensation shall be effected to the customer's account suo moto, without waiting for a complaint or claim from the customer. (RBI, 24 December 2026.)" }
        },
        {
          "@type": "Question",
          "name": "Which day counts as T?",
          "acceptedAnswer": { "@type": "Answer", "text": "Para 4.5: T is the day of the transaction and refers to the calendar date. A UPI transfer on Sunday 20 December has a T+1 deadline of Monday 21 December." }
        },
        {
          "@type": "Question",
          "name": "Is there a maximum compensation?",
          "acceptedAnswer": { "@type": "Answer", "text": "The Directions set ₹100 per day of delay beyond the TAT and state no cap. Para 4.7 says the prescribed TAT is the outer limit for resolution. (RBI, 24 December 2026.)" }
        },
        {
          "@type": "Question",
          "name": "What if the compensation never arrives?",
          "acceptedAnswer": { "@type": "Answer", "text": "Para 4.9: a customer who does not get the benefit of redress as defined in the TAT can register a complaint with the Reserve Bank – Integrated Ombudsman Scheme, 2026." }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "SKM Tools", "item": "https://skmtools.pages.dev/" },
        { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://skmtools.pages.dev/tools/" },
        { "@type": "ListItem", "position": 3, "name": "Failed payment compensation calculator", "item": "https://skmtools.pages.dev/failed-payment-compensation-calculator/" }
      ]
    }
  ]
}
```

**AI visibility plan.** The one quotable statistic: *₹100 per day beyond a T+1 or T+5 deadline, with no cap stated in the text.* The method paragraph is the workline the calculator prints, in words: "deadline = transaction date + TAT; days beyond = reversal date − deadline; compensation = ₹100 × days beyond." The table is real HTML `<table>` with a `<caption>` naming the source. The Directions are quoted verbatim in the FAQ. No `llms.txt` needed for a single tool page; the crawlable structure is the plain table and the `<details>` FAQ.

---

## 7. Internal links

| Link target | Anchor text | Why |
|---|---|---|
| skmtools `/` and `/tools/` | "All SKM Tools calculators" | Return path from a single-purpose tool. |
| skmtools audit enquiry form (the money page) | "Get a free business visibility audit" | The conversion step, below the calculator. |
| SKM-Studio `/tools/` | "Free browser tools by SKM Studio" | Brand and hiring surface. |
| banksnearme branch pages | "Find your bank branch" | The near-me cluster carries the bank-intent reader who is still in the branch queue. |
| digipincode-india | "Find your post office / pincode page" | The government-service cluster is where the same reader looks up a form next. |
| A follow-up page (build next) | "The 7-day payment-fraud reporting window" | Chapter II's fraud-reporting rule, a separate card. |

---

## 8. Named outreach list

| Who | Type | Why they would care | The one line to send |
|---|---|---|---|
| **The Hindu BusinessLine** (money and banking desk) | National daily | Covered the Directions on 24 Dec 2026 at 1:51 pm | "A calculator that applies your Table 1 to two dates and prints the ₹100-a-day arithmetic." |
| **Business Standard** (finance desk) | National daily | Broke the T+5 reading for card-not-present on 25 Dec 2026 | "The card-not-present row is a merged cell in the published table — your T+5 reading is the one the calculator uses." |
| **Mint** (money, personal finance) | National daily | Published the P2P T+1 / merchant T+5 explainer on 25 Dec 2026 | "A reader who asks 'so how much' gets a number in one field." |
| **Moneycontrol** (banks desk) | Business daily | Reported the suo moto compensation line on 24 Dec 2026 | "The paragraph 4.8 line, and what it is worth per day." |
| **ET Online** (economy and policy) | Business daily | Covered the ₹100/day mandate on 24 Dec 2026 | "Table 1 in one screen, with the arithmetic printed." |
| **India Today** (business) | News magazine | Published the full nine-row summary table on 25 Dec 2026 | "Your summary table, made computable." |
| **RBI's own press briefing / consumer education cell** | Regulator | Para 7 asks PSOs to run public-awareness campaigns on payment fraud | "A free tool that reads the Directions back to the customer in two fields." |
| **Payments industry newsletters** (e.g. the weekday payments round-ups that carry RBI circulars) | Newsletter | They circulate Table 1 as a screenshot; a link is more useful | "Link, not screenshot." |
| **Personal-finance YouTube channels** covering UPI and credit cards | Creator | The "bank owes you ₹100 a day" hook is a thumbnail | "The calculator is free, no login, works offline." |
| **r/IndiaInvestments, r/india, r/personalfinanceindia** | Community | The question "my UPI failed, when do I get my money back" is a weekly post | Answer with the arithmetic, link the tool. |
| **Consumer-helpline blogs and finance explainer blogs** (small niche sites in the ₹-per-day space) | Blogger | They need a source with the table and dates | "Cite this; every row is dated." |

---

## 9. Money layer

- **Money page:** the skmtools business visibility audit. Click path: calculator result → "get a free business visibility audit" → skmtools enquiry form. The calculator is the lead magnet; the audit enquiry is the money page.
- **Gating:** free, no email. The tool's job is the visit and the link. Email capture belongs to the follow-up alert ("tell me when the Directions are amended"), not the calculator.
- **Affiliate / sponsor:** none on this page. A bank or payments sponsor on a page that tells the reader their bank owes them ₹100 would damage trust; no placement.
- **Two adjacent business ideas the same audience would pay for:** (a) a paid "payments compliance briefing" for small PSPs and merchant aggregators who must implement Table 1 by their own deadline; (b) a niche newsletter that turns each RBI payments circular into one table and one calculator.
- **Follow-ups that keep the page alive:** a tracker row for each amendment to the Directions; an annual refresh on the anniversary (24 December 2027); a companion page on the 7-day payment-fraud reporting window; a version that takes a bank's name and prints its own published TAT.

---

## 10. Risk line

Arithmetic only. Quote RBI's own table and the TAT condition verbatim; never tell a reader "your bank owes you" where the TAT has not been breached. Not financial advice. Point unresolved disputes to the RBI Integrated Ombudsman Scheme, 2026. The card-not-present T+5 figure is a press reading of a merged cell and must stay attributed to Business Standard and India Today (both 25 Dec 2026). No named person, no allegation, no brand-safety exposure.
