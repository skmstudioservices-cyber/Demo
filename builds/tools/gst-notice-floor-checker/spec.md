# Build spec — The GST threshold checker

**Concept (Notion card):** The GST amendment Bills land in Parliament on 21 December — the ₹10,000 notice floor, the ₹5 crore prosecution line, and the one thing that does not change until notification (skmtools)
**Card:** https://app.notion.com/p/43bd732a925f814aa650fbd933334df6
**Build type:** tools (checker)
**Slug:** `gst-notice-floor-checker`
**Hub URL:** https://skm-lab.pages.dev/builds/tools/gst-notice-floor-checker/
**Target site:** skmtools → `/gst-notice-floor-checker/`
**Tier:** T2 (upcoming, date known) · **Score:** 39/45 · **Verdict:** SHIP NOW
**Built:** 24 December 2026 · **Publish by:** 27 December 2026 · **Hard stop:** 1 April 2027 (the CGST commencement date — the page becomes a "what is now in force" page then, not a forecast)
**Source trend:** https://www.livemint.com/news/india/gst-amendment-bills-2026-central-gst-amendment-bill-11797853345223.html (Livemint, 21 December 2026)

---

## 1. What the page is

A checker, not an essay. A small-business owner with a GST notice in hand types one number — the tax involved — and the page returns four answers: whether a notice can still be issued, whether prosecution is possible, the maximum imprisonment, and the room left under the new ₹5 crore line. It prints the arithmetic under the answer so the reader can redo it by hand.

The news is the hook, the arithmetic is the asset. Every number on the page comes from the three amendment Bills and is dated.

**Status as of build day, 24 December 2026:** the Central, Integrated and Union Territory GST (Amendment) Bills, 2026 were introduced in the Lok Sabha on 21 December 2026 and **passed the Lok Sabha by voice vote on 24 December 2026** (The Hindu, 24 Dec 2026; Economic Times, 24 Dec 2026; Business Standard, 24 Dec 2026). Rajya Sabha, presidential assent and commencement notification are still to come. The page must say so, in that order, above the fold.

---

## 2. Page structure, section by section

| # | Section | Content | Purpose |
|---|---|---|---|
| 0 | Header | Kicker "GST Amendment Bills 2026 · Lok Sabha passed 24 December 2026"; H1; subhead; a serial line "free tool, runs entirely in this page" | The answer to the query in the first screen |
| 1 | Where the Bills stand | Four tiles: introduced 21 Dec 2026 · passed by Lok Sabha 24 Dec 2026 · days to IGST commencement (1 Jan 2027, live from the device clock) · days to CGST/UTGST commencement (1 Apr 2027) | A dated status clock. A Bill is not a law, and the page says so first |
| 2 | The threshold checker | One ₹ input, five preset chips (₹8,000 · ₹3 lakh · ₹30 lakh · ₹6 crore · ₹12 crore), a verdict band, six outputs, a log-scale threshold ruler, and the printed arithmetic | The computation. Everything above the fold on desktop |
| 3 | What changes, row by row | The eight-provision table, today vs after, with a commencement column | The reference table a journalist can lift |
| 4 | What has not changed yet | Section 69 is still in the Act until 1 April 2027; the Finance Minister's instruction not to arrest in the intervening period; the 31 December 2026 GSTR-9/9C deadline is unaffected | The honesty block. Stops the page from claiming a change that has not commenced |
| 5 | FAQ | Six questions, marked up as FAQPage | Answer-engine surface |
| 6 | Sources, with dates | Ten numbered sources, each with its publication and date; a "Not advice" footer | The trust argument |

### The computation

```
INPUT   A  = tax involved (CGST + SGST/UTGST + IGST + cess), ₹      weight 1.0
        D  = today, from the device clock (UTC date)

CONSTANTS (Bill text, December 2026)
        notice floor            Tn       = 10,000
        prosecution threshold   Tp_now   = 1,00,00,000   Tp_after = 5,00,00,000
        general penalty cap     Pn_now   = 25,000        Pn_after = 10,000
        imprisonment cap        I_now(A)  = 0 if A <= 1 cr; 3 yrs if 1 cr < A <= 5 cr; 5 yrs if A > 5 cr
                                I_after(A)= 0 if A <= 5 cr; 2 yrs if 5 cr < A <= 10 cr; 5 yrs if A > 10 cr

EXPOSURE GATES (each weight 1.0, unweighted sum out of 3; 1 = the consequence still applies)
        today           N1 = [A > 0]  N2 = [A > 1,00,00,000]  N3 = [A > 1,00,00,000]
        after 1 Apr 27  E1 = [A >= 10,000]  E2 = [A > 5,00,00,000]  E3 = [A > 5,00,00,000]
        exposure = N1 + N2 + N3  →  E1 + E2 + E3

ROOM   = max(0, 5,00,00,000 − A)
PENALTY SAVING = 25,000 − 10,000 = ₹15,000 (fixed, every case)
DAYS_IGST = 1 Jan 2027 − D      DAYS_CGST = 1 Apr 2027 − D
```

Every input enters at weight 1.0, unscaled. No interest, no late fee, no penalty is added to A — PIB's FAQ of 9 October 2026 says the ₹10,000 threshold is read on tax including cess only.

**Sample run, stated:** A = ₹30,00,000 (₹30 lakh), D = 24 December 2026.
N1 = 1 (A > 0), N2 = 0 (₹30 lakh < ₹1 crore), N3 = 0 → **exposure today 1/3**.
E1 = 1 (₹30,00,000 ≥ ₹10,000), E2 = 0, E3 = 0 → **exposure after 1 April 2027 1/3**.
Imprisonment 0 yrs → 0 yrs. Room under the ₹5 crore line = 5,00,00,000 − 30,00,000 = **₹47,00,000**. Days to 1 Jan 2027 = **8**; days to 1 Apr 2027 = **98**.

**Sample run, the headline case:** A = ₹3,00,00,000 (₹3 crore). N1+N2+N3 = 1+1+1 = **3/3 today**; E1+E2+E3 = 1+0+0 = **1/3 after**; imprisonment cap 3 yrs → 0 yrs; room = ₹2,00,00,000.

---

## 3. The data table, with sources

| # | Provision | Today | After the Bills | Commences | Source + date |
|---|---|---|---|---|---|
| 1 | Arrest power, s.69 CGST | Officers may authorise arrest for specified offences | Section 69 omitted; references removed from IGST and UTGST | 1 Apr 2027 | PRS Bill summary, 21 Dec 2026; Business Standard, 21 Dec 2026 |
| 2 | Prosecution threshold, s.132 | Above ₹1 crore | Above ₹5 crore | 1 Apr 2027 | PRS, 21 Dec 2026; Financial Express, 24 Dec 2026 |
| 3 | Imprisonment slabs | ₹2–5 cr: up to 3 yrs; above ₹5 cr: up to 5 yrs | ₹5–10 cr: up to 2 yrs; above ₹10 cr: up to 5 yrs; minimum 6-month term removed; court may impose fine alone | 1 Apr 2027 | PRS, 21 Dec 2026; Business Standard, 21 Dec 2026 |
| 4 | General penalty, s.125 | Up to ₹25,000 | Up to ₹10,000 | 1 Apr 2027 | Business Standard, 21 Dec 2026; DD News, 24 Dec 2026 |
| 5 | Notice floor, s.73/74/74A | No floor (₹1,000 proviso under s.74A only) | No notice where tax involved is below ₹10,000, aggregated across CGST, SGST, IGST, UTGST and cess; exactly ₹10,000 is inside the threshold; interest, late fee and penalty excluded | 1 Apr 2027 | PIB FAQ, 9 Oct 2026; The Bar Bulletin, 24 Dec 2026 |
| 6 | Late fee, proviso to s.47(1) | Late fee payable on a late s.39(1) return | No late fee where turnover ≤ ₹5 crore in the preceding year and the return is filed by the last day of the month it is due | 1 Apr 2027 | CAclubindia, 24 Dec 2026; LiveLaw Biz, 21 Dec 2026 |
| 7 | Blocked credit, s.17(5)(b) | ITC blocked on outdoor catering, life and health insurance | Those three unblocked; club membership and fitness centres stay blocked | 1 Apr 2027 | CAclubindia, 24 Dec 2026 |
| 8 | New s.75(14) | Notices challenged for covering several tax periods | Validated retrospectively from 1 July 2017; fresh notice within 3 months of the order or from 1 April 2027, whichever is later | 1 Apr 2027 | Bill text clause 22 (TaxGuru copy); CAclubindia, 24 Dec 2026 |
| 9 | Pre-deposit, penalty-only appeal | No cap | Capped at ₹20 crore (proviso to s.107(6)) | 1 Apr 2027 | A2Z Taxcorp, 22 Dec 2026; CAclubindia, 24 Dec 2026 |
| 10 | Commencement | — | CGST and UTGST amendments 1 April 2027; IGST amendments 1 January 2027, except e-commerce operator and arrest provisions, also 1 April 2027 | — | Business Standard, 21 Dec 2026; Mint, 21 Dec 2026 |
| 11 | State side | — | State legislatures must amend their own SGST Acts | — | Mint, 21 Dec 2026 |
| 12 | Finance Minister's statements | — | Notices guided by the minimum-threshold principle; existing disputes and outstanding notices to be settled on the ₹10,000 cap; CGST officers already instructed not to arrest in the intervening period, State officers sensitised | 24 Dec 2026 | The Hindu, 24 Dec 2026 |

**Rejected figures — do not use.** An earlier version of the card carried a ₹40 crore pre-deposit cap; the proviso to s.107(6) caps it at **₹20 crore**. The card also described the late-fee waiver as "Section 39(1)"; the proviso is inserted in **section 47(1)** and applies to returns under s.39(1).

---

## 4. Copy blocks

**H1 (headline):** Will the new GST Bill cancel your notice? Put your amount in.

**Subhead:** The three amendment Bills passed the Lok Sabha on 24 December 2026. Four numbers in them change who gets a notice, who gets prosecuted, and how long a sentence can be. This page tests your amount against all four and prints the arithmetic.

**The quotable line (for a journalist, in one sentence):** From 1 April 2027 no GST notice can be issued on a tax demand below ₹10,000, prosecution starts only above ₹5 crore instead of ₹1 crore, and the general penalty cap falls from ₹25,000 to ₹10,000 — and all of it is still a Bill until it is notified.

**Second quotable line:** The arrest power in section 69 is gone from the statute only on 1 April 2027; until then the Finance Minister's instruction not to arrest is policy, not law.

**Call to action (primary):** Put your own figure through the checker → then "Get the GST deadline calendar by email" → skmtools business visibility audit.
**Call to action (secondary):** Read the eight-provision table.

**Verdict bands (as built):**
- A < ₹10,000 → "Below the notice floor" — from 1 April 2027 no notice under s.73/74/74A.
- ₹10,000 ≤ A ≤ ₹1 crore → "Below both lines" — a notice is still possible; prosecution was never on the table.
- ₹1 crore < A ≤ ₹5 crore → "Prosecution drops away" — the case this page exists for.
- A > ₹5 crore → "Still above the line" — prosecution continues; imprisonment cap falls to 2 years up to ₹10 crore.

---

## 5. SEO

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`GST notice ₹10,000 limit and ₹5 crore prosecution threshold | Check your amount`

**Meta description (155 characters):**
`The GST Amendment Bills 2026 set a ₹10,000 notice floor and a ₹5 crore prosecution line. Put your tax amount in and see which threshold it clears.` (155)

**Target keywords (from the card, with the demand evidence it carries):**
- gst arrest powers removed / section 69 cgst omitted — Bill introduced 21 Dec 2026
- gst prosecution limit 5 crore — Bill text, 21 Dec 2026
- gst notice below 10000 not issued — Bill text, 21 Dec 2026
- gst late fee waiver 5 crore turnover — Bill text, 21 Dec 2026
- gst amendment bill 2026 summary / kya badla — Mint explainer, 21 Dec 2026
- gst itc on health insurance allowed — Bill text, 21 Dec 2026
- gst 75(14) retrospective notice validation — Moneycontrol, 21 Dec 2026
- No third-party volume estimate was obtained for this build. Do not quote one. (`gst` was a top-10 trending India query on 18 December 2026 with a 5,000 traffic score — GlyphSignal, 18 Dec 2026, a third-party estimate carried on the card.)

**URL:** `/gst-notice-floor-checker/` · **Canonical:** self · **Robots:** index, follow once promoted (noindex on the hub only).

---

## 6. Schema

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "GST threshold checker — notice floor and prosecution line",
      "url": "https://skmtools.pages.dev/gst-notice-floor-checker/",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Any",
      "isAccessibleForFree": true,
      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"},
      "description": "Tests a GST tax amount against the four thresholds in the GST Amendment Bills 2026: the ₹10,000 notice floor, the ₹5 crore prosecution line, the ₹10,000 general penalty cap and the imprisonment slabs."
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "Does the new ₹10,000 floor cancel a notice I already have?",
         "acceptedAnswer": {"@type": "Answer", "text": "The Bills insert a threshold in sections 73, 74 and 74A and apply it to pending notices and appeals, with amounts already paid not refundable. Whether a particular notice falls inside it depends on the notice, the tax involved and the commencement notification. This is not advice on a live notice."}},
        {"@type": "Question", "name": "Is the arrest power gone from today?",
         "acceptedAnswer": {"@type": "Answer", "text": "No. The Bill omits section 69 of the CGST Act and the CGST and UTGST amendments commence on 1 April 2027. The Finance Minister told the Lok Sabha on 24 December 2026 that Central GST officers have been instructed not to make arrests in the intervening period."}},
        {"@type": "Question", "name": "Exactly ₹10,000 — is the threshold met?",
         "acceptedAnswer": {"@type": "Answer", "text": "Yes. PIB's FAQ of 9 October 2026 says the threshold is met where the tax involved, including applicable cess, is ₹10,000 or more, read on the aggregate of CGST, SGST/UTGST, IGST and cess."}},
        {"@type": "Question", "name": "Do interest, late fee and penalty count towards the ₹10,000?",
         "acceptedAnswer": {"@type": "Answer", "text": "No. PIB's FAQ says the threshold is determined on the amount of tax including cess; interest, late fee and penalty are not included."}},
        {"@type": "Question", "name": "Does my turnover decide the late fee waiver?",
         "acceptedAnswer": {"@type": "Answer", "text": "Partly. The proviso to section 47(1) waives the late fee on a return under section 39(1) where aggregate turnover in the preceding financial year did not exceed ₹5 crore and the return is filed by the last day of the month it was due. Interest under section 50 still runs."}},
        {"@type": "Question", "name": "What happens to a notice that covered several tax periods?",
         "acceptedAnswer": {"@type": "Answer", "text": "New section 75(14) validates it retrospectively from 1 July 2017, with a three-month time limit for a fresh notice after an order is set aside, running from the end of the quarter the order is received or from 1 April 2027, whichever is later."}}
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "skmtools", "item": "https://skmtools.pages.dev/"},
        {"@type": "ListItem", "position": 2, "name": "GST threshold checker", "item": "https://skmtools.pages.dev/gst-notice-floor-checker/"}
      ]
    }
  ]
}
```

The prototype in this folder already carries the FAQPage and WebApplication JSON-LD inline in the same content; add the BreadcrumbList at promotion.

---

## 7. Internal links (to money pages and adjacent assets)

| From | To | Anchor |
|---|---|---|
| This page | skmtools business visibility audit | "Get the business visibility audit" — primary CTA |
| This page | skmtools GST deadline calendar (email capture) | "GST filing-deadline calendar" |
| This page | builds/tools/gstr9-late-fee-clock (existing GSTR-9 / 9C late-fee clock) | "the GSTR-9 and GSTR-9C late-fee clock" |
| This page | builds/tools/advance-tax-75-board | "advance-tax instalment board" |
| This page | builds/tools/advance-tax-425-interest | "interest under section 234C" |
| This page | builds/tools/emi-repricing-clock (adjacent rate page) | "if the rate changes, the EMI reset date" |

Do not link the near-me cluster from this page: the story ends in a statute, not in a place.

---

## 8. Outreach list (named)

| Who | Why they would care | What to send |
|---|---|---|
| **CAclubindia** (editorial desk) | Published a clause-by-clause summary on 24 Dec 2026 — the audience is the exact reader of this page | The threshold ruler as an image plus the one-line method |
| **TaxGuru** (editorial) | Hosted the Bill PDF and the 57th Council analysis, 10 Oct 2026 | The eight-provision table, offered as a corrected reference (₹20 crore pre-deposit, s.47(1) proviso) |
| **Taxmann** (news desk) | Covered the CBIC ₹10,000 circular | The checker as a free tool for their readers |
| **LiveLaw Biz** | Ran the Bill explainer on 21 Dec 2026 | The "₹3 crore case" worked example |
| **The Bar Bulletin** | Published the clause-by-clause analysis, 24 Dec 2026 | The correction on the ₹20 crore cap |
| **PRS Legislative Research** | Owns the Bill page the page cites | Link back; offer the "before/after in one table" |
| **A2Z Taxcorp LLP** | Published key highlights, 22 Dec 2026 | The checker |
| **Desk of a GST practitioner on X / LinkedIn** (e.g. practitioners who post clause threads each session) | They answer "will my notice die" all week | The ₹8,000 and ₹3 crore worked examples |
| **r/IndiaTax, r/IndiaBusiness** (community) | Practical Q&A on notices | Post the tool, not an article; answer in the thread |
| **Startup India / MSME newsletters** | Turnover-≤-₹5-crore late fee waiver is their reader | The late-fee row and the waiver example |
| **The Hindu business desk** | Broke the passage on 24 Dec 2026 | The "what has not changed yet" paragraph — the section 69 point |

---

## 9. Money layer

- **Money page:** skmtools business visibility audit. Click path: checker → "see where your business is missing from local search" → audit enquiry. Second path: GST deadline calendar → email capture → audit.
- **Gate:** free, no email for the checker. Email capture only on the deadline calendar. The arithmetic is the trust builder; gating it would kill the link.
- **Adjacent offers:** a paid GST deadline calendar with WhatsApp reminders; a ₹-priced "notice response checklist" report; a niche newsletter for small-business compliance.
- **Follow-ups after the trend decays:** re-date the page on 1 January 2027 (IGST provisions in force) and on 1 April 2027 (CGST in force) — same page, new "now in force" band; a second checker for the late-fee waiver (turnover + filing date → fee waived yes/no).

---

## 10. Risk and handoff

**Risk line (from the card):** tax content. Section numbers, thresholds and dates must match the Bill text. No advice framing, no filing instructions, no claim that a provision is already in force. Say 1 January 2027 for IGST and 1 April 2027 for CGST/UTGST on the page itself.

**Routing after this build:**
1. **Data Collector** — verify the eight rows against the Bill on sansad.in and against the 57th GST Council recommendations of 8 October 2026, and re-check the two commencement dates when the Rajya Sabha vote lands.
2. **Design** — take the layout into the skmtools house design (this page is the hub prototype).
3. **Dev** — publish to skmtools `/gst-notice-floor-checker/`, add the schema in section 6, add the URL to sitemap.xml and llms.txt, add the internal links in section 7.

**Handoff order:** Data Collector first (the numbers are the asset), then Writer (the draft below is publish-ready but must carry the verified figures), then Dev.
