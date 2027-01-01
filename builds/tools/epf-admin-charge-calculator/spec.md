# Build spec — The EPF admin charge calculator

**Build type:** tools · **Slug:** `epf-admin-charge-calculator`
**Concept (Notion card):** The EPF admin charge calculator — 0.50% of PF wages, a ₹500 floor, and the arrears back to 29 June 2026 (skmtools)
**Notion card:** https://app.notion.com/p/448d732a925f81ee98fbf3916c8836d4
**Target site:** skmtools · **Target path:** `/epf-admin-charge-calculator/`
**Tier:** T1 · **Score:** 37/45 · **Verdict:** SHIP NOW · **Window:** 14 days · **Publish by:** 2027-01-04 · **Hard stop:** 2027-01-15
**Source trend:** https://www.business-standard.com/finance/personal-finance/govt-fixes-epf-admin-charges-at-0-50-new-rules-and-rs-500-fee-explained-126123000523_1.html · 2026-12-30
**Primary document:** Ministry of Labour and Employment, S.O. 6992(E) dated 28 December 2026, gazetted 29 December 2026, Gazette ID CG-DL-E-29122026-279129
**Built:** 2027-01-01 · **Status:** staging · **Hub:** https://skm-lab.pages.dev/builds/tools/epf-admin-charge-calculator/

---

## 1. The one-line pitch

On 29 December 2026 the Ministry of Labour and Employment fixed EPF administrative charges at 0.50% of wages with a ₹500 monthly floor — with effect from 29 June 2026 — and this page turns a payroll manager's monthly PF wage bill into the charge, the floor and the seven months of arrears the retrospective date creates.

## 2. Who it is for and what they type

The owner or accountant of a small establishment that runs an EPF payroll, who has just read a headline about "EPF admin charges 0.50%, minimum ₹500" and needs to know what their own establishment pays this month and whether the months since June are owed. Searcher language: "epf admin charges calculator", "pf admin charges 0.5% of wages", "epf administrative charges minimum 500 per month", "pf admin charges retrospective 29 june 2026".

## 3. Page structure, section by section

| # | Section | What is in it | Why it is there |
|---|---|---|---|
| 1 | Masthead | Kicker "skmtools · EPF administrative charges, 29 June 2026 onwards"; a rotated stamp reading "S.O. 6992(E) · w.e.f. 29 Jun 2026"; H1; a three-line subhead that states the rule, the floor and the promise | The notification number and the effective date answer "is this current and is it real" before the eye reaches the subhead |
| 2 | Fact strip (4 cells) | 0.50% of wages per month · ₹500 monthly floor per establishment · ₹75 floor for a non-functional establishment with no contributory member · 29 June 2026, the date it applies from | Four numbers that answer the question with no calculator. Every one sourced below |
| 3 | Calculator | Inputs: PF wages for the month (₹), establishment type (functional / non-functional with no contributory member), arrears counted to (month picker, June 2026 – March 2027, default December 2026). Output: monthly charge as the hero figure; then 0.50% × wages, the floor, how much the floor bites by, twelve months at this wage bill, months since 29 June 2026, arrears over those months | Three inputs, one answer, the arithmetic printed under it |
| 4 | Workline | `0.50% × ₹3,00,000 = ₹1,500 · floor ₹500 · charge = max(₹1,500, ₹500) = ₹1,500 · 7 months × ₹1,500 = ₹10,500 · 12% employer = ₹36,000 · 0.50% EDLI = ₹1,500` | Never show a result without the substituted line |
| 5 | Verdict line | One sentence that names which rule is doing the work: the floor (wages below ₹1,00,000), the percentage (above ₹1,00,000), or the ₹75 minimum (non-functional) | Turns a number into a reading, and names the crossover point: 0.50% of ₹1,00,000 is exactly ₹500 |
| 6 | The employer's whole monthly EPFO bill | Four rows: employer 12% (8.33% EPS + 3.67% EPF) · EDLI 0.50% · administrative charges · total 13% | Context so the ₹500 is not mistaken for the whole EPFO cost — and it is where the "admin charge is employer-side" fact lands |
| 7 | The arrears register | One row per month from June 2026 to the chosen month: month, charge, running total, and a total row | The retrospective is the story. A month-by-month register is the shape a payroll manager reconciles against |
| 8 | Published examples table | Five rows: ₹50,000 → ₹500 · ₹80,000 → ₹500 · ₹2,00,000 → ₹1,000 · ₹3,00,000 → ₹1,500 (tinted) · non-functional → ₹75 | This is the proof the calculator is right. Each row is a number a named publisher printed between 29 and 31 December 2026 |
| 9 | FAQ (6 `details` blocks) | Is it a new charge or the same one under a new scheme · why 29 June when it was published 29 December · per employee or per establishment · does it come out of my salary · the ₹75 floor · does the notification set a due date, interest or penalty | Answers the six follow-up questions a searcher types next, including the one the Hindi coverage led with |
| 10 | Method and sources | The formula in words, then seven dated sources with links | Checkability is the product |
| 11 | Footer | Self-test line, then "Arithmetic only — not financial or compliance advice. Administrative charges are paid by the employer and are not deducted from employee wages." | The risk line, printed |

## 4. The data table (columns and sources)

| Column | Value used on the page | Source | Date |
|---|---|---|---|
| Rate | 0.50% of wages, per month | S.O. 6992(E), Ministry of Labour and Employment | 28 Dec 2026, gazetted 29 Dec 2026 |
| Floor — other establishments | ₹500 per month per establishment | same notification | 28 Dec 2026 |
| Floor — non-functional, no contributory member | ₹75 per month | same notification | 28 Dec 2026 |
| Effective date | With effect from 29 June 2026 | same notification; Business Standard, 30 Dec 2026 | 29 Dec 2026 |
| Notification superseded | S.O. 2011(E) dated 21 May 2018 | same notification | 21 May 2018 |
| Legal basis | Paragraph 29(1), Employees' Provident Funds Scheme, 2026 (in force 29 June 2026 under the Code on Social Security, 2020) | same notification | 29 Dec 2026 |
| File number / signatory | F. No. S-65011/01/2026-SS-II · Tejaswi S. Naik, Joint Secretary | Gazette text | 29 Dec 2026 |
| Gazette identifier | CG-DL-E-29122026-279129 | Gazette Tracker, full text | 29 Dec 2026 |
| Is the rate new? | No — 0.50% and both minima are unchanged from the earlier scheme; only the legal basis moved | CalcGuru, 31 Dec 2026 | 31 Dec 2026 |
| Employee-side effect | No change to the employee's mandatory PF contribution or take-home pay; admin charges are an employer-side payment | Business Standard, 30 Dec 2026 | 30 Dec 2026 |
| Worked example ₹50,000 | 0.50% = ₹250 → ₹500 payable | corplawupdates | 29 Dec 2026 |
| Worked example ₹80,000 | 0.50% = ₹400 → ₹500 payable | leapbusiness | 29 Dec 2026 |
| Worked example ₹2,00,000 | 0.50% = ₹1,000 → ₹1,000 payable | corplawupdates | 29 Dec 2026 |
| Worked example ₹3,00,000 | 0.50% = ₹1,500 → ₹1,500 payable | NDTV India, 29 Dec 2026 (as recorded on the card) | 29 Dec 2026 |
| Employer contribution | 12% of PF wages = 8.33% EPS + 3.67% EPF | EPFO FAQ contribution table, reproduced in the skmtools EPF ₹25,000 ceiling calculator | 30 Dec 2026 |
| EDLI | 0.50% of PF wages | same | 30 Dec 2026 |
| EPF wage ceiling | ₹25,000 a month from 17 September 2026, S.O. 5109(E) | Ministry of Labour and Employment; Financial Express | 17 Sep 2026 |
| Due date, interest, penalty for a shortfall | The notification states none | S.O. 6992(E) text read in full | 29 Dec 2026 |
| Demand signal | 'कर्मचारी भविष्य निधि संगठन' at #5 on Google Trends India, 1,000+ searches, 1 Jan 2027 07:10 IST — a band, not a count | Trends24 aggregation of Google Trends IN, read 1 Jan 2027 09:00 IST — third-party estimate | 1 Jan 2027 |

**Deliberately not on the page:** any interest rate, any penalty figure, any "you should file" line, and any claim that an arrears demand has been issued. None of those is in the notification.

## 5. Copy blocks

**H1:** What 0.50% of your PF wage bill is — and the seven months of arrears behind it.

**Subhead:** The Ministry of Labour and Employment fixed EPF administrative charges at 0.50% of wages, with a ₹500 monthly floor (₹75 for a non-functional establishment), with effect from 29 June 2026. Enter your monthly PF wages and this page prints the charge, whether the floor or the percentage is doing the work, and the arrears the retrospective date creates.

**Quotable line (for a journalist to lift in one sentence):** S.O. 6992(E), dated 28 December 2026 and gazetted on 29 December, fixes EPF administrative charges at 0.50% of wages with a minimum of ₹500 a month per establishment — and makes that charge apply from 29 June 2026, seven months before anyone read the notification.

**Second quotable line:** At a monthly PF wage bill of ₹3,00,000 the charge is ₹1,500; at ₹80,000 it is still ₹500, because 0.50% of ₹80,000 is ₹400 and the floor is ₹500.

**Third quotable line:** The floor stops mattering at exactly ₹1,00,000 of monthly PF wages — 0.50% of ₹1,00,000 is ₹500.

**Call to action:** "Check your December PF wage bill against the notification — then run a free visibility audit" (routes to the skmtools audit enquiry).

**Micro-copy under the inputs:** "PF wages are the wages on which provident fund is computed for the month — one establishment's whole wage bill, not one employee's salary. Nothing you type leaves this page."

**Risk line, printed in the footer:** "Arithmetic only — not financial or compliance advice. Administrative charges are paid by the employer and are not deducted from employee wages."

## 6. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`EPF Admin Charge Calculator, 0.50% and the ₹500 Floor | What Your Establishment Pays`

**Meta description (152 chars):**
`From 29 June 2026 an employer pays EPF administrative charges of 0.50% of PF wages, at least ₹500 a month (₹75 for a non-functional establishment). Enter your monthly PF wage bill to get the charge, the floor, and the arrears back to June 2026.`

**H1:** as above.
**URL:** `/epf-admin-charge-calculator/`
**Compact keywords (the searcher's own words):** epf admin charges calculator · epf administrative charges 0.5% of wages · pf admin charges minimum 500 per month · epf admin charges retrospective 29 june 2026 · pf admin charges 75 non-functional establishment · epf admin charges arrears check.
**Demand evidence:** Google Trends India, 1 Jan 2027 07:10 IST — 'कर्मचारी भविष्य निधि संगठन' at #5 with 1,000+ searches (Trends24 aggregation of Google Trends IN, read 1 Jan 2027 09:00 IST). Third-party estimate: a band, not an absolute count. No keyword-tool volume was obtained for this set — do not print a number for it.

## 7. Schema markup

Emit three JSON-LD blocks on the production page:

```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "EPF Admin Charge Calculator — 0.50% of wages, ₹500 floor",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Any",
  "isAccessibleForFree": true,
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
  "datePublished": "2027-01-01",
  "dateModified": "2027-01-01",
  "about": {
    "@type": "Legislation",
    "name": "Ministry of Labour and Employment notification S.O. 6992(E), Employees' Provident Funds Scheme, 2026",
    "legislationDate": "2026-12-28",
    "legislationIdentifier": "CG-DL-E-29122026-279129"
  },
  "citation": [
    "https://gazettetracker.com/g/CG-DL-E-29122026-279129",
    "https://www.business-standard.com/finance/personal-finance/govt-fixes-epf-admin-charges-at-0-50-new-rules-and-rs-500-fee-explained-126123000523_1.html"
  ]
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "Is the EPF admin charge of 0.50% a new charge?",
      "acceptedAnswer": { "@type": "Answer", "text": "The rate is not a fresh increase. 0.50% with a ₹500 monthly floor was already the position under S.O. 2011(E) dated 21 May 2018. S.O. 6992(E) fixes the same charge under the Employees' Provident Funds Scheme, 2026 and supersedes the 2018 notification." } },
    { "@type": "Question", "name": "Why does a notification published on 29 December 2026 apply from 29 June 2026?",
      "acceptedAnswer": { "@type": "Answer", "text": "The Employees' Provident Funds Scheme, 2026 came into force on 29 June 2026 under the Code on Social Security, 2020, and the charge is fixed under that Scheme with effect from 29 June 2026. The gap is what creates a reconciliation exercise for June to December 2026." } },
    { "@type": "Question", "name": "Is the ₹500 minimum per employee or per establishment?",
      "acceptedAnswer": { "@type": "Answer", "text": "Per establishment. The notification sets a minimum of ₹500 per month per establishment for other establishments, and ₹75 per month for a non-functional establishment with no contributory member." } },
    { "@type": "Question", "name": "Are EPF administrative charges deducted from my salary?",
      "acceptedAnswer": { "@type": "Answer", "text": "No. Administrative charges are an employer-side statutory payment to the EPFO. Business Standard reported on 30 December 2026 that the notification does not change the employee's mandatory provident fund contribution or take-home pay." } },
    { "@type": "Question", "name": "What is the EPF administrative charge on ₹3,00,000 of monthly PF wages?",
      "acceptedAnswer": { "@type": "Answer", "text": "₹1,500 a month — 0.50% of ₹3,00,000, which is above the ₹500 floor. Over the seven months from 29 June 2026 to December 2026 that is ₹10,500." } },
    { "@type": "Question", "name": "Does S.O. 6992(E) set a due date, interest or penalty?",
      "acceptedAnswer": { "@type": "Answer", "text": "No. The notification fixes a rate and two monthly minima and states no due date, no interest and no penalty." } }
  ]
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "skmtools", "item": "https://skmtools.pages.dev/" },
    { "@type": "ListItem", "position": 2, "name": "EPF admin charge calculator", "item": "/epf-admin-charge-calculator/" }
  ]
}
```

## 8. Internal links (and the money path)

| Link | Anchor text | Why |
|---|---|---|
| skmtools free-tool index | "all free tools" | Keeps the visit on the hub |
| skmtools audit enquiry | "run a free visibility audit" | The money page. Click path: search → calculator → CTA → audit enquiry form |
| SKM-Studio tools index | "SKM Studio tools" | Brand surface and hiring page |
| Related build: `builds/tools/epf-25000-ceiling-calculator/` | "the EPF ₹25,000 ceiling calculator" | The employee-side sibling. Same payer, same month, same payroll — and the FAQ that answers "is this why my payslip changed" links straight to it |
| Related build: `builds/tools/aadhaar-fee-clock/` | "the Aadhaar fee clock" | Same "what does this rule cost me this month" shape |
| Related build: `builds/tools/play-trader-status-checker/` | "the Google Play trader status checker" | Same audience: an Indian small business that has to get a compliance question right this week |
| skmstudioservices.pages.dev enquiry form | "get the payroll page built for you" | Second money page — the SMB web/SEO enquiry form |

## 9. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| Business Standard — personal finance desk (author of the 30 Dec 2026 story) | Broke the notification and answered the employee question; they do not have a calculator | The one-line quotable + the ₹3,00,000 example |
| Mint — Money desk | Covers EPF rule changes with worked examples every time | The ₹80,000 row: 0.50% is ₹400, the charge is ₹500 |
| Outlook Money — retirement | Ran the minimum-charge story on 30 Dec 2026 | The seven-month arrears register |
| corplawupdates.in | Published the ₹50,000 and ₹2,00,000 worked examples on 29 Dec 2026 — this page reproduces both | Credit line and the link; they are a compliance publisher that links tools |
| CalcGuru | Its 31 Dec 2026 piece makes the sharpest point — the rate did not change, the legal basis did | The "is this a new charge" FAQ, quoted to them |
| TaxGuru / CAclubindia newsletters | Payroll consultants answer "what do I pay for June–December" for clients all January | The arrears register and the note that the notification sets no due date |
| ClearTax, Zoho Payroll, Razorpay Payroll blogs | Rank on "pf admin charges" and link to tools they trust | The published-examples table as the citation |
| r/IndiaTax, r/IndiaInvestments, r/IndiaBusiness | January is "what did this notification change" season | A plain answer with the notification number, no link spam |
| Small payroll YouTube channels (Hindi) | Demand is on the Hindi EPFO term, not the English one | A 45-second screen recording of the calculator |
| NDTV India's personal-finance desk | Carried the ₹3,00,000 → ₹1,500 worked example on 29 Dec 2026 | The same example, now with the arrears total beside it |

## 10. Build notes

- Self-contained: one HTML file, no external requests on load, no webfonts, no libraries. Dark mode via `prefers-color-scheme`. Source links are plain `<a href>` and load nothing.
- The formula is in `meta.json`. The substituted arithmetic is printed under the answer on the page.
- **Self-test, 1 January 2027 (Node, 16 assertions): 16 of 16 passed.** The calculator reproduces every published example — ₹50,000 → ₹500, ₹80,000 → ₹500, ₹2,00,000 → ₹1,000, ₹3,00,000 → ₹1,500 — plus the ₹75 non-functional floor, the ₹1,00,000 crossover where 0.50% exactly meets the floor, the ₹0-wage case where the ₹500 minimum still applies, the month count (June 2026 = 1 month, December 2026 = 7), the arrears (₹10,500 to December 2026, ₹12,000 to January 2027) and the context rows (12% = ₹36,000, EDLI = ₹1,500, total = ₹39,000).
- **Do not add** a due date, an interest figure, a penalty, or a "you should pay now" line. The notification states none of them.
- **Promote step:** rebuild as an inline island on skmtools `/epf-admin-charge-calculator/`, keep the register-grid tokens (`designs/layouts/epf-admin-charge-calculator/`), take title, meta and the three JSON-LD blocks from this spec, strip `noindex` on the production copy only, add the reciprocal link from the EPF ₹25,000 ceiling calculator and from every existing salary/tax tool page, and re-date the page if the rate or either floor changes.
