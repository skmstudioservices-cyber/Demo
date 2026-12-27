# Build spec — CUET PG 2027 registration document checker

**Slug:** `cuet-pg-2027-document-checker` · **Type:** tools (checker) · **Host:** examstatus
**Concept:** CUET PG 2027 registration opens this week — the document checklist that fails at step 2 (examstatus)
**Tier:** T2 · **Score:** 38/45 · **Verdict:** BUILD NEXT → built 27 December 2026
**Window:** publish by 8 January 2027 · hard stop 11 January 2027, 11:50 pm IST (registration closes)
**Source trend:** https://www.hindustantimes.com/education/competitive-exams/cuet-pg-2027-registration-begins-at-nta-gov-in-exams-cuet-pg-direct-link-exam-dates-here-101797919294223.html (22 Dec 2026), NTA public notice dated 21 December 2026.

---

## 1. Page structure, section by section

| # | Section | Job | Content | Computed? |
|---|---|---|---|---|
| 0 | Header | Answer in the first screen | Kicker, H1 ("CUET PG 2027 closes on 11 January. Your form dies at step one, not at the fee."), 90-word sub, seven-fact stamp strip with the live day count | stamp strip: days left |
| 1 | The clock | Put the reader in a window | Big day count to 11 January 23:50 IST, phase badge (Regular / Late +₹500 / Correction / Closed) | yes: `floor((closes − now)/86400000)` in IST |
| 2 | The document checker | The asset | 10 weighted items, Have / Missing / N/A each, verdict band, printed arithmetic | yes: weighted readiness score out of 100 |
| 3 | What the form will cost | Purchase intent: money | Category select + papers 1–5 → fee line by line, late fee included when the clock is inside 12–15 January | yes: `base + max(0, papers−2) × extra + late` |
| 4 | Photo & signature upload check | The most common silent rejection | Type two file sizes in KB → PASS / too small / too large | yes: band test 10–200 KB and 4–30 KB |
| 5 | Every date, with its source | Cite-ability | 8-row dated table, each row carrying its source and date | no |
| 6 | The documents, and the rule behind each | Reference table | 10 rows: document, why, spec/rule, source, date | no |
| 7 | FAQ | FAQPage schema + long tail | 5 questions, each answered from a dated source | no |
| 8 | Self-check + footer | Proof the arithmetic holds | Self-check line (weights = 100, General 3 papers = ₹2,100, 21 Dec → 11 Jan = 21 days, 10 items), sources, no-data-leaves note | yes, on load |

**Order rule:** the trend (dates) is first, the tool is second, the fee is third. Never lead with the fee.

---

## 2. The data table

### 2.1 Dates

| Event | Date (IST) | Source | Date of source |
|---|---|---|---|
| Registration opens | 21 December 2026 | NTA public notice, 21 Dec 2026 — carried by Times of India and Jagran Josh | 22 Dec 2026 |
| Last date to submit form and pay fee | 11 January 2027, 11:50 pm | NTA notice — Times of India, Jagran Josh | 22 Dec 2026 |
| Late submission with ₹500 late fee | 12–15 January 2027, 11:50 pm | NTA notice — Adda247, Education Post | 22 Dec 2026 |
| Correction window | 16–18 January 2027, 11:50 pm | NTA notice — Times of India | 22 Dec 2026 |
| Exam city intimation slip | 10 February 2027 | NTA notice — Adda247 | 22 Dec 2026 |
| Admit card download | 23 February 2027 | NTA notice — Adda247 | 22 Dec 2026 |
| Examination begins | 2 March 2027 | NTA notice — Education Post, AglaSem | 22 Dec 2026 |
| Result | To be notified | NTA notice | 22 Dec 2026 |

NTA labels every one of these **tentative**. The page says so in section 1 and in the FAQ.

### 2.2 Fee (up to two test papers, then per extra paper)

| Category | Up to 2 papers | Each extra paper | Source | Date |
|---|---|---|---|---|
| General | ₹1,400 | ₹700 | Times of India, Adda247 (NTA notice 21 Dec 2026) | 22 Dec 2026 |
| Gen-EWS / OBC-NCL | ₹1,200 | ₹600 | same | 22 Dec 2026 |
| SC / ST / Third Gender | ₹1,100 | ₹600 | same | 22 Dec 2026 |
| PwD / PwBD | ₹1,000 | ₹600 | same | 22 Dec 2026 |
| Outside India | ₹7,000 | ₹3,500 | same | 22 Dec 2026 |
| Late fee | ₹500, 12–15 January only | — | Adda247, Education Post | 22 Dec 2026 |

Processing charges and GST are extra and are **not** computed. OBC-NCL must be on the central list; a state-list OBC certificate is filed as General (Adda247, 22 Dec 2026).

### 2.3 Documents

| Document | Rule / spec | Source | Date |
|---|---|---|---|
| My NTA Profile | One-time account at exams.nta.gov.in; CUET PG registration runs through it | Careers360 | 26 Dec 2026 |
| MeriPehchaan / DigiLocker / APAAR identity | Log in with own DigiLocker, JanParichay or e-Pramaan credentials; name and DOB must match Class 10 | NTA advisory, 14 Dec 2026 | 14 Dec 2026 |
| Aadhaar | Accurate, valid, Re-KYC through DigiLocker before the form | NTA advisory | 14 Dec 2026 |
| Photograph | JPG/JPEG, 10–200 KB, 200×230 px, 200 DPI, white background, 80% face visible incl. ears, no mask | Shiksha, Careers360 | 24 Dec 2026 / 14 Dec 2026 |
| Signature | JPG/JPEG, 4–30 KB, 140×60 px, 200 DPI | Shiksha, Careers360 | 24 Dec 2026 / 14 Dec 2026 |
| Class 10 certificate / marksheet | Name and date of birth proof; must match the form | NTA advisory | 14 Dec 2026 |
| Class 12 marksheet / certificate | Educational qualification | Shiksha | 24 Dec 2026 |
| Graduation marksheets, degree or provisional certificate | Undergraduate academic details | Shiksha | 24 Dec 2026 |
| Category certificate (SC/ST/OBC-NCL/EWS) | Reservation category; OBC-NCL central list only | Shiksha, Adda247 | 24 Dec 2026 / 22 Dec 2026 |
| UDID / disability certificate | PDF, 50–300 KB, PwD/PwBD only | Shiksha | 24 Dec 2026 |

Also on the page, sourced: 109 subjects (AglaSem, 22 Dec 2026); documents shared through the DigiLocker login rather than uploaded by hand (Careers360, 22 Dec 2026); NTA advises the correction facility may not cover the photograph and signature (Shiksha, 24 Dec 2026).

### 2.4 The weights (the scoring model)

| # | Item | Weight | Blocker? | Basis |
|---|---|---|---|---|
| 1 | My NTA Profile created | 20 | yes | Registration cannot start without it |
| 2 | Identity linked, name + DOB match Class 10 | 20 | yes | The step the NTA advisory of 14 Dec 2026 is written about |
| 3 | Aadhaar accurate, Re-KYC done | 12 | no | NTA advisory, 14 Dec 2026 |
| 4 | Photograph in spec | 10 | no | Correction may not cover it |
| 5 | Signature in spec | 8 | no | Correction may not cover it |
| 6 | Class 10 certificate | 8 | no | The name/DOB proof |
| 7 | Class 12 marksheet | 6 | no | Qualification details |
| 8 | Graduation marksheets + degree | 6 | no | UG details |
| 9 | Category certificate | 6 | no | Conditional — N/A if General |
| 10 | UDID / disability certificate | 4 | no | Conditional — N/A if not PwD |
| | **Total** | **100** | | |

`score = 100 × (sum of weights of items marked Have) ÷ (sum of weights of items not marked N/A)`

Verdict bands: any blocker missing → **Will fail at step 1** · score 100 → **Ready to submit** · 90–99.9 → **Almost ready** · 70–89.9 → **Not yet** · below 70 → **Not ready**.

---

## 3. Copy blocks

**H1 (headline)**
> CUET PG 2027 closes on 11 January. Your form dies at step one, not at the fee.

**Subhead**
> NTA moved CUET PG registration to a one-time My NTA Profile verified through MeriPehchaan, DigiLocker or APAAR. A candidate whose name does not match the Class 10 certificate cannot reach the form at all. Tick what you actually hold: the page scores your file out of 100, prices your fee and counts the days.

**The quotable line (for a journalist to lift)**
> Of the ten things NTA asks a CUET PG 2027 candidate for, two are blockers: without a My NTA Profile and a MeriPehchaan-linked identity that matches the Class 10 certificate, the application form never opens — whatever the fee.

**Secondary quotable line**
> The fee is ₹1,400 for a General candidate picking three papers, and ₹2,100 once a third paper is added; the ₹500 late fee starts on 12 January 2027, the day after the form closes.

**CTA (primary)**
> Check your file now → *tick the ten documents*

**CTA (secondary, the money path)**
> Set the alert for the registration close date → examstatus CUET PG 2027 hub

**CTA (tertiary)**
> Check whether your paper still exists → the CUET-PG 2027 paper checker

---

## 4. SEO

**Title (formula: `Target Keyword | Benefit or Searcher's Outcome`)**
`CUET PG 2027 Registration Last Date | Check Your Documents Before 11 January` (72 chars)

**Meta description (148 chars)**
`CUET PG 2027 registration closes 11 January 2027, 11:50 pm IST. Tick the 10 documents NTA asks for and get your readiness score, fee and days left.`

**URL:** `/cuet-pg-2027-document-checker/` on examstatus

**H2s (target phrase first):**
- CUET PG 2027 last date — the clock
- CUET PG 2027 documents required — the checker
- CUET PG 2027 application fee — what you will pay
- CUET PG 2027 photograph and signature size — will it upload
- CUET PG 2027 important dates — every date with its source
- CUET PG 2027 registration — questions

**Compact keywords targeted**

| Keyword | Demand evidence | Source |
|---|---|---|
| cuet pg 2027 registration date | "cuet pg 2027 registration updates" 500+ | Google Trends IN, 17 Dec 2026, third-party estimate (trandboli.com) |
| cuet pg exam date 2027 | 1,000 | GlyphSignal, 17 Dec 2026, third-party estimate |
| cuet pg 2027 application form | no first-party volume; NTA notice 21 Dec 2026 makes the demand certain | Notion card, 23 Dec 2026 |
| cuet pg 2027 documents required | no measured volume yet — the page is written for the 11 January surge | Notion card, 23 Dec 2026 |
| cuet pg correction window 2027 | no measured volume | Notion card, 23 Dec 2026 |
| cuet pg application fee 2027 | no measured volume | Notion card, 23 Dec 2026 |

**Demand caveat:** examstatus had **zero** Search Console impressions in the 1 Nov – 2 Dec 2026 window. This is a demand-building page, not a traffic harvest. Measure it by whether the CUET PG hub page starts collecting impressions.

---

## 5. Schema markup (paste into the promoted page's `<head>`)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "CUET PG 2027 registration document checker",
      "url": "https://examstatus.in/cuet-pg-2027-document-checker/",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any browser",
      "isAccessibleForFree": true,
      "description": "Scores a CUET PG 2027 applicant's document set out of 100, prices the application fee and counts the days to the 11 January 2027 deadline.",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "datePublished": "2026-12-27",
      "dateModified": "2026-12-27"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "What is the last date for CUET PG 2027 registration?", "acceptedAnswer": { "@type": "Answer", "text": "11 January 2027, 11:50 pm IST, for the form and the fee. A late window runs 12-15 January 2027 with a Rs 500 late fee (NTA notice dated 21 December 2026, reported by the Times of India, 22 December 2026)." } },
        { "@type": "Question", "name": "Can I correct my photograph or signature later?", "acceptedAnswer": { "@type": "Answer", "text": "Do not plan for it. The correction window is 16-18 January 2027, but NTA advises that correction of the photograph and signature may not be available (Shiksha, 24 December 2026)." } },
        { "@type": "Question", "name": "What happens if my name does not match my Class 10 certificate?", "acceptedAnswer": { "@type": "Answer", "text": "NTA's advisory of 14 December 2026 says the name and date of birth in the application must be the same as on the Class 10 certificate or marksheet." } },
        { "@type": "Question", "name": "How much is the CUET PG 2027 application fee?", "acceptedAnswer": { "@type": "Answer", "text": "Rs 1,400 for General candidates for up to two papers, Rs 700 for each extra paper; Rs 1,200 for Gen-EWS/OBC-NCL, Rs 1,100 for SC/ST/Third Gender, Rs 1,000 for PwD/PwBD, Rs 7,000 for candidates outside India (Times of India, 22 December 2026)." } },
        { "@type": "Question", "name": "How many papers are there in CUET PG 2027?", "acceptedAnswer": { "@type": "Answer", "text": "109 subjects, per the NTA notice of 21 December 2026 as reported by AglaSem on 22 December 2026." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "examstatus", "item": "https://examstatus.in/" },
        { "@type": "ListItem", "position": 2, "name": "CUET PG 2027", "item": "https://examstatus.in/cuet-pg-2027/" },
        { "@type": "ListItem", "position": 3, "name": "Registration document checker", "item": "https://examstatus.in/cuet-pg-2027-document-checker/" }
      ]
    }
  ]
}
```

---

## 6. Internal links (and the money page)

| Link | Anchor | Why |
|---|---|---|
| `/cuet-pg-2027/` — the CUET PG hub | "CUET PG 2027 dates and updates" | **Money page.** The alert signup lives here. |
| `/cuet-pg-2027-paper-checker/` | "did your paper survive the cut?" | Sibling build, same query family, 109 subjects |
| `/cuet-pg-2027-admit-card/` (to be built, Feb 2027) | "admit card date, 23 February 2027" | The next page in the same URL family |
| `/cuet-pg-2027-result/` (to be built, Apr 2027) | "result date, to be notified" | Closes the loop |
| `/cuet-pg-2027-correction-window/` (to be built, Jan 2027) | "correction window 16–18 January" | The follow-up page for the same reader 5 days later |
| examstatus home | "examstatus" | Brand link |

**Conversion path:** landing → tick the ten items → see "Not ready" → the verdict band carries the alert CTA → `/cuet-pg-2027/` → WhatsApp / email alert on the registration close date → at result time, the result page.

**Gating:** the checker is free and ungated. The email/WhatsApp alert is the only capture, and it sits *after* the score, not before it.

---

## 7. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| Indian Express education desk | Ran the 22 Dec 2026 school-assembly round-up that announced the exam start | The one-sentence quotable line + the date table |
| Hindustan Times education desk | Ran the 22 Dec 2026 "registration begins" story | The document-weight model; ask them to link the checker as the pre-form tool |
| Careers360 (university desk) | Published the My NTA Profile explainer on 26 Dec 2026 | The blocker finding: two items stop the form before the fee |
| Shiksha news | Published the documents-required list on 24 Dec 2026 | The file-size validator and the correction-window warning |
| Adda247 CUET PG team | Published fee and document tables on 22 Dec 2026 | The fee calculator; propose an embed |
| AglaSem news | Published the 109-subject notice story, 22 Dec 2026 | The paper-count link to the sibling checker |
| LawBhoomi | Wrote about the new 3-year LL.B. paper on 22 Dec 2026 | The LL.B. audience is the one genuinely new one this cycle |
| r/Indian_Academia, r/CUETards | Where candidates ask "what documents do I need" in December | The checklist answer, not a bare link drop |
| Quora topic "CUET PG 2027" | Same question, indexed | Same |
| Coaching-centre WhatsApp / Telegram groups | They forward cards to candidates at scale | The 7-fact stamp strip as an image |
| College placement / admission cells (central universities) | They answer the same question by phone each year | The printable date table |
| The Print / Scroll education | Longer explainer on the "one-time profile" shift in NTA exams | The model, not the tool |

---

## 8. Handoff routing

| Work | Owner | Why |
|---|---|---|
| Re-verify the 11 January close date on nta.gov.in the morning it ships | Data Collector | NTA dates are tentative and move; the page prints a date and must be checked against the live notice |
| Screen design + responsive pass | Design | Section 2's three-state control and the verdict band are the design; check on a 360px phone |
| Publish to examstatus at `/cuet-pg-2027-document-checker/`, drop the noindex, add schema, sitemap, links from the hub | Dev | examstatus is a Workers + D1 Astro site |
| Alert signup copy + the WhatsApp broadcast | Writer | The close-date alert is the only capture |
| Keyword tracking for the six compact keywords | SEO | Measure from 27 Dec 2026 |

---

## 9. Money layer

- **Money page:** examstatus CUET PG 2027 hub. The checker is the entry; the alert signup is the capture.
- **Click path:** Google → `/cuet-pg-2027-document-checker/` → verdict band CTA → `/cuet-pg-2027/` → WhatsApp/email alert → result page in April 2027.
- **Adjacent business ideas:** (1) a paid "document pre-check" for coaching centres — bulk upload of a student list; (2) a CUET PG 2027 alert newsletter covering the whole cycle for ₹49/month.
- **Follow-ups that keep the URL alive:** the correction-window page (16–18 January), the admit-card page (23 February), the result page (April), and an annual refresh for CUET PG 2028.
- **Sponsor / affiliate placement that does not damage trust:** none on this page. A coaching affiliate slot belongs on the hub, not on the checker.

---

## 10. Provenance

| Field | Value |
|---|---|
| Notion card | CUET PG 2027 registration opens this week — the document checklist that fails at step 2 (examstatus) |
| Card score | 38/45 |
| Built | 27 December 2026 |
| Publish by | 8 January 2027 |
| Hard stop | 11 January 2027, 11:50 pm IST |
| Hub | https://skm-lab.pages.dev/builds/tools/cuet-pg-2027-document-checker/ |
