# Build spec — Aadhaar Fee Clock

**Concept:** Aadhaar Fee Clock — which update is still free, and until when
**Site:** aadhaarcenternearme.pages.dev (with a second placement on aadhaar-seva-kendra-near-me.pages.dev)
**Type:** tool — a calculator with a deadline clock
**Tier:** T2 upcoming · **Window:** 35 days · **Publish by:** 24 December 2026 · **Hard stop:** 31 December 2026
**Verdict:** SHIP NOW · **Score:** 40/45 · **Built:** 28 November 2026

---

## 1. What the page has to do

Three Aadhaar services are free on 28 November 2026 and each one stops being free on a different date:

| Service | Free until |
|---|---|
| Email address update, through the Aadhaar mobile app | 31 December 2026 |
| Document (proof of identity / address) upload on the myAadhaar portal | 14 June 2027 |
| Biometric update for a child aged 7 to 15 | 30 September 2027 |

No single page in the Indian personal-finance press puts all three on one clock, and none lets a reader price their own combination. Mint's 25 November 2026 piece names only the email waiver. UIDAI's own fee chart names all three but buries them in footnotes and one PDF still carries the pre-2026 PVC card price.

So the page is not a news rewrite and not a fee-table dump. It is a **fee clock**: three countdowns, one calculator that applies the combination rules, and the full chart underneath as the reference layer. Trend first, answer second, tool as the payoff, centre finder as the conversion.

The one sentence a journalist can quote: *"Aadhaar's email update is free until 31 December 2026 — and it is the only one of the three waivers that dies this year."*

---

## 2. Page structure, section by section

| # | Section | Content | Job |
|---|---|---|---|
| 1 | Masthead | Kicker "Aadhaar fee clock", H1, dek, freshness stamp ("Fees checked 28 November 2026") | Match the query, prove the page is current |
| 2 | The clock | Three cards: service, days left, closing date, what it costs after | The shareable asset; the reason for a screenshot |
| 3 | The calculator | Age band, six service toggles, two channel choices, visit date → total, line-by-line bill, verdict, "cost of waiting" | The reason to link, bookmark and return |
| 4 | The stand-alone warning | Callout: a free child biometric update cannot be clubbed with anything, or it becomes ₹125 | The one fact that saves the reader money |
| 5 | The fee chart | 12 rows, UIDAI's own rates, inclusive of GST, with the end date in its own column | Reference layer; the table an AI answer or a journalist lifts |
| 6 | FAQ | 7 questions, matching the People-Also-Ask set | Featured snippet + FAQPage schema |
| 7 | Sources | Seven dated links, including the two UIDAI PDFs and the Mint piece | Trust, and AI-citation hygiene |
| 8 | Footer | Not affiliated with UIDAI; no data collected; makes no network requests | Legal and privacy hygiene |
| 9 | Conversion rail (site version only) | "Find the nearest centre that takes walk-ins" → centre finder; appointment link | The money step, placed after the answer, never before |

**Do not** put a centre-list block or an ad unit above section 3. The free answer is the trust event; the centre is the next step, not the price of admission.

---

## 3. Data table — columns and sources

Every row was read off the source named, on 28 November 2026.

| # | Service | Channel | Fee (incl. GST) | Waiver ends | Source |
|---|---|---|---|---|---|
| 1 | Aadhaar enrolment | Any centre | Free | — | UIDAI, Aadhaar Seva Kendra charges page |
| 2 | Biometric update, first time, age 5–7 | Centre | Free | Standing rule | UIDAI, same page |
| 3 | Biometric update, first or second time, age 15–17 | Centre | Free | Standing rule | UIDAI, same page |
| 4 | Biometric update, age 7–15 | Centre | Free | 30 Sep 2027, then ₹125 | UIDAI, same page (waiver first notified PIB, 4 Oct 2025) |
| 5 | Biometric update, all other cases | Centre | ₹125 | — | UIDAI, same page; OM dated 19 Sep 2025 |
| 6 | Demographic update with a biometric update | Centre | Free | Standing rule | UIDAI, same page |
| 7 | Demographic update on its own | Centre | ₹75 | — | UIDAI, same page |
| 8 | Email address update | Aadhaar mobile app | Free | 31 Dec 2026, then ₹75 | UIDAI fee chart PDF; Mint, 25 Nov 2026 |
| 9 | PoI/PoA document update | myAadhaar portal | Free | 14 Jun 2027, then ₹75 | UIDAI, Aadhaar Seva Kendra charges page |
| 10 | PoI/PoA document update | Centre | ₹75 | — | UIDAI, same page |
| 11 | Aadhaar PVC card, printed and posted | myAadhaar | ₹75 | — (₹50 before 1 Jan 2026) | UIDAI OM dated 12 Dec 2025 |
| 12 | Colour printout of Aadhaar on A4 | Centre | ₹40 | — | UIDAI, Aadhaar Seva Kendra charges page |

**Context rows for the copy, not the table:** 78 Aadhaar Seva Kendras in the first phase, alongside more than 66,000 Aadhaar Kendras run by banks, post offices, BSNL and state governments (UIDAI, Aadhaar Seva Kendra page, checked 28 Nov 2026); 13,352 Aadhaar enrolment-cum-update centres run by the Department of Posts (India Post, updated 23 Nov 2026); two appointment bookings per person per month (UIDAI, same page); ASK open seven days, 9:30 am to 5:30 pm, last token 5:30 pm.

**Demand evidence, first-party:** aadhaarcenternearme.pages.dev recorded 16 impressions and 0 clicks across 12 queries in the 90 days to 27 November 2026 (Google Search Console, pulled 28 Nov 2026). The queries include "aadhaar center near me" (4 impressions, average position 29.8), "aadhaar correction office near me" (position 12.0), "aadhaar update center near me open now" (position 8.0) and "nearest biometric centre for aadhar card" (position 65). Demand exists at the site; it is a ranking problem, not an intent problem. A fee answer is the natural entry point that the centre page cannot win on its own.

---

## 4. The computation

$$\text{Total} = \sum_{\text{line}} \text{fee}(\text{service},\ \text{channel},\ \text{age band},\ \text{visit date})$$

Six service lines, each with a standard fee and a charged fee:

| Line | Standard | Charged |
|---|---|---|
| Email address | ₹75 | ₹0 if channel = app and date ≤ 2026-12-31, else ₹75 |
| Name / DOB / gender / address | ₹75 | ₹0 if a paid biometric update is also selected, else ₹75 |
| Mobile number | ₹75 | ₹0 if a paid biometric update is also selected, else ₹75 |
| Document (PoI/PoA) | ₹75 | ₹0 if channel = portal and date ≤ 2027-06-14, else ₹75 |
| Biometric | ₹125 | ₹0 for 5–7 and 15–17 always; ₹0 for 7–15 until 2027-09-30; ₹125 otherwise; n/a under 5 |
| PVC card | ₹75 | ₹75 |

Two derived outputs:

- **Waiver value** = Σ(standard − charged). This is the number the page leads with.
- **Cost of waiting** = total computed with the visit date set to 1 October 2027, after every window has shut, minus the total today.

Weighting: no line is weighted. Each line is a flat published fee, so the total is a straight sum and every rupee in it is traceable to a row of UIDAI's chart. The only branching is the two combination rules, both of which are UIDAI's, not ours.

**Sample run, stated input:** adult, email update through the Aadhaar app, address change, document upload on myAadhaar, biometric update at a centre; visit date 28 November 2026.

- Email: standard ₹75 → charged ₹0 (within the 31 Dec 2026 waiver) — saves ₹75
- Address: standard ₹75 → charged ₹0 (rides with the paid biometric update) — saves ₹75
- Document: standard ₹75 → charged ₹0 (within the 14 Jun 2027 portal waiver) — saves ₹75
- Biometric: standard ₹125 → charged ₹125
- **Total ₹125.** Standard bill ₹350. Waiver value ₹225. The same set on 1 October 2027 costs ₹275, so waiting costs ₹150.

**Second sample, the trap:** child aged 9, biometric update plus address change, 28 November 2026. Biometric ₹0 (free to 30 Sep 2027), address ₹75 as a separate transaction → **₹75**. Clubbed into one request the biometric becomes a paid ₹125 update and the address rides free → **₹125**. The page prints both numbers.

---

## 5. Copy blocks

**H1 (page):** Which Aadhaar update is still free — and the date it stops

**Subhead / dek:** Three Aadhaar services are free right now, and each one ends on a different day. Pick the updates you actually need and this page tells you the exact rupees to carry to the centre.

**Quotable line (for the outreach email and the pull quote):** The email update is free until 31 December 2026, and it is the only one of the three Aadhaar waivers that dies this year.

**Second quotable line:** A free child biometric update is a stand-alone transaction. Club it with an address change and you have just paid ₹125 for something the government was giving away.

**CTA, primary:** Find the nearest Aadhaar centre that takes walk-ins
**CTA, secondary:** Check your fee on the calculator
**CTA, email capture:** "We will email you the week a fee changes." (site version only)

**SEO title (68 characters):** Aadhaar Update Free Till When | Exact Fee For Your Case

**Meta description (152 characters):** Three Aadhaar waivers end on three dates: email 31 Dec 2026, documents 14 Jun 2027, child biometrics 30 Sep 2027. Price your own update in 20 seconds.

**URL:** `/aadhaar-update-fees-free-till-when/` on aadhaarcenternearme.pages.dev

---

## 6. Schema markup

`FAQPage` for the seven questions, `WebApplication` for the calculator, and `HowTo` for the stand-alone biometric transaction. Paste as one `application/ld+json` block. Figures inside the schema must be updated in the same commit as the page.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Aadhaar Fee Clock",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any",
      "url": "https://aadhaarcenternearme.pages.dev/aadhaar-update-fees-free-till-when/",
      "description": "Calculates the Aadhaar update fee for a chosen combination of services, channel and age band, and shows the date each waiver ends.",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "dateModified": "2026-11-28"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Is the Aadhaar email update really free?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, in the official Aadhaar mobile app until 31 December 2026. UIDAI waived the Rs 75 demographic fee for email updates for six months from 1 July 2026. The same change at a counter costs Rs 75." } },
        { "@type": "Question", "name": "Does the email waiver make other Aadhaar updates free?", "acceptedAnswer": { "@type": "Answer", "text": "No. Name, address, date of birth, gender, mobile number and biometrics keep their own fees. The waiver covers one field, on one channel, for one period." } },
        { "@type": "Question", "name": "Is the child biometric update free until when?", "acceptedAnswer": { "@type": "Answer", "text": "For ages 7 to 15 the Rs 125 fee is waived until 30 September 2027. Updates between 5 and 7, and between 15 and 17, are free as a standing rule." } },
        { "@type": "Question", "name": "Can I change my address in the same visit as a free child biometric update?", "acceptedAnswer": { "@type": "Answer", "text": "Not in the same transaction. The free child biometric update must be stand-alone; clubbing it turns it into a Rs 125 paid update. Do the address change separately for Rs 75." } },
        { "@type": "Question", "name": "Is the document upload on myAadhaar free?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, until 14 June 2027. The same document at a centre costs Rs 75." } },
        { "@type": "Question", "name": "Why do some pages say the Aadhaar PVC card costs Rs 50?", "acceptedAnswer": { "@type": "Answer", "text": "Those pages are out of date. UIDAI raised the PVC card fee from Rs 50 to Rs 75 with effect from 1 January 2026." } },
        { "@type": "Question", "name": "Do I need an appointment for an Aadhaar update?", "acceptedAnswer": { "@type": "Answer", "text": "Booking at bookappointment.uidai.gov.in is free and allows two appointments a month per person. Aadhaar Seva Kendras are open seven days a week, 9:30 am to 5:30 pm, and take walk-ins until the last token." } }
      ]
    },
    {
      "@type": "HowTo",
      "name": "Do a free Mandatory Biometric Update for a child without paying",
      "totalTime": "PT20M",
      "step": [
        { "@type": "HowToStep", "name": "Book the MBU only", "text": "Book an appointment at bookappointment.uidai.gov.in and select the biometric update alone." },
        { "@type": "HowToStep", "name": "Say MBU only at the counter", "text": "Tell the operator the transaction is a stand-alone Mandatory Biometric Update, not combined with any other service." },
        { "@type": "HowToStep", "name": "Do other changes separately", "text": "If the address or name also needs changing, raise it as a separate request for Rs 75 rather than clubbing it." }
      ]
    }
  ]
}
```

---

## 7. Internal links (site version)

| Anchor | Target | Why |
|---|---|---|
| Find the nearest Aadhaar centre that takes walk-ins | aadhaarcenternearme.pages.dev | The conversion step, after the fee answer |
| Aadhaar Seva Kendra near me | aadhaar-seva-kendra-near-me.pages.dev | Second money page; appointment-intent queries |
| Post office Aadhaar centre near me | postofficenearme.pages.dev | 13,352 post-office centres; the cheapest walk-in |
| Bank Aadhaar update centre near me | banksnearme.pages.dev | Banks run a large share of the 66,000 kendras |
| Documents accepted as Aadhaar address proof | digipincode.india-in.workers.dev | The document line needs a proof; PIN code is the key field |
| How to book a UIDAI appointment | aadhaarcenternearme.pages.dev/book-appointment/ | Keeps the booking intent on the same domain |

Reciprocal: add a "Aadhaar update fees — which is still free" link on the centre-finder page, above the city list, so the tool is one click from 155,000 existing pages.

---

## 8. Outreach list, named

Send after publish, one email each, with the calculator link and the two-line finding.

| Who | Why they care | The hook |
|---|---|---|
| **Kirti Jha, Mint** (author of the 25 Nov 2026 "what changes for your money in December" piece) | She broke the email waiver; the other two windows are the follow-up she has not published | "Your piece named one waiver. There are three, and the other two run to June and September 2027." |
| **Finshots** (daily one-story finance newsletter) | Their format is exactly one under-covered money rule, explained | "A free Aadhaar update becomes ₹125 if the operator clubs it. Nobody has told parents." |
| **ET Wealth / ET Online personal finance desk** | Runs an Aadhaar fees explainer most quarters with stale numbers | "Your fees page still shows ₹50 for the PVC card; UIDAI raised it on 1 January 2026." |
| **Moneycontrol personal finance** | High-volume service-journalism desk, quick to cite a calculator | "A fee calculator that prices a combination, not a single service." |
| **Dainik Bhaskar** (Hindi, largest print reach) | The audience that actually queues at a kendra reads Hindi, not Mint | Translate the clock into Hindi; offer the table as a free-to-reprint graphic |
| **The Hindu BusinessLine, consumer desk** | Covers UIDAI policy with a reader-service angle | The stand-alone-transaction rule is a policy detail with a cash consequence |
| **LocalCircles** | Consumer community that escalates service complaints with numbers | "16 impressions, 12 queries, one site — the centre-finder demand is real; here is the fee layer on top" |
| **r/India, r/IndiaInvestments, r/Aadhaar-adjacent threads on r/india** | Where "how much does an address change cost" gets asked weekly | Answer the question fully, link the calculator once, no marketing |
| **Quora: "How much does Aadhaar update cost in 2026?"** | Long-lived answer that keeps earning referral traffic | Answer with the table and the three dates |
| **UIDAI-registered centre associations and CSC operators** | They field the question at the counter all day | Offer the one-page fee card as a printable PDF for the counter |

---

## 9. Risk and correction policy

- High-stakes money page. A wrong fee costs the reader real money.
- Every figure carries the UIDAI page and the date checked. The page states "checked 28 November 2026" in the masthead and repeats it in the footer.
- Never generalise the email waiver to other services. It is app-only and email-only; Mint says so explicitly and the page repeats it.
- Do not advise whether a person should update biometrics. State the fee; the decision is theirs.
- UIDAI has already moved these dates once (the 7–15 waiver was extended). Keep a corrections log and a stated 24-hour correction promise.
- Watch the stale-₹50 PVC card FAQ on UIDAI's own site: if UIDAI corrects it, the "why do some pages say ₹50" FAQ becomes obsolete and must be rewritten, not deleted silently.

---

## 10. Promotion path

1. This prototype is the staging build (`noindex, nofollow`).
2. Dev copies section 2–6 into the aadhaarcenternearme Astro page as an inline island; keep the design tokens.
3. Add the reciprocal link from the centre finder.
4. Strip `noindex` only on the production copy.
5. Publish by 24 December 2026 so there are seven clear days of the email window left to earn the spike.
