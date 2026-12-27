# Build spec — My NTA Profile deadline clock

- **Slug:** `my-nta-profile-deadline-clock`
- **Type:** tools (checker + deadline clock)
- **Target site:** examstatus → `/cuet-pg-2027/nta-profile/`
- **Tier:** T1 (emerging) · **Verdict:** SHIP NOW · **Score:** 38/45
- **Window:** 20 days · **Publish by:** 2027-01-08 · **Hard stop:** 2027-01-11 (CUET-PG deadline)
- **Source trend:** https://timesofindia.indiatimes.com/india/nta-introduces-lifetime-registration-for-its-exams/articleshow/137048881.cms (26 Dec 2026)

---

## 1. Page structure, section by section

1. **Masthead** — kicker, H1, lede, five dated stamp facts (notice 24 Dec 2026 · opened 21 Dec 2026 · deadline 11 Jan 2027 11:50 pm · late fee ₹500 · exam from 2 Mar 2027).
2. **The clock** — three live numbers (days to deadline, days to the 7-day dashboard flag, days to exam start) computed from a "read as of" date input.
3. **What My NTA Profile is / is not** — two-column comparison; the "is not" side carries the single most-quoted correction (profile ≠ application).
4. **Readiness score out of 100** — five checkboxes, weighted, with a score bar and a verdict band.
5. **Dated schedule table** — nine CUET-PG 2027 milestones with days-left computed per row and the source per row.
6. **Formula and weights** — the arithmetic re-printed, and a weight table that totals 100.
7. **Self-check** — nine PASS/FAIL cases computed in the page.
8. **FAQ** — six `<details>` questions.
9. **Sources** — seven dated items.

---

## 2. Data table (columns and sources)

| Column | Value | Source | Date |
|---|---|---|---|
| Notice | "Introduction of My NTA Profile – One Registration for Every NTA Examination" | nta.ac.in notice board | 24 Dec 2026 |
| Registration opened | 21 Dec 2026 | NTA public notice | 21 Dec 2026 |
| Application deadline | 11 Jan 2027, 11:50 pm IST | TOI / Jagran Josh / Careers360 | 22 Dec 2026 |
| Late window | 12–15 Jan 2027, ₹500 late fee | TOI / Jagran Josh | 22 Dec 2026 |
| Correction window | 16–18 Jan 2027 | TOI / Jagran Josh | 22 Dec 2026 |
| City intimation slip | 10 Feb 2027 | TOI / Jagran Josh | 22 Dec 2026 |
| Admit card | 23 Feb 2027 | TOI / Jagran Josh | 22 Dec 2026 |
| Exam begins | 2 Mar 2027 onwards (tentative) | NTA notice / Careers360 | 21–22 Dec 2026 |
| Exams covered | JEE Main, NEET-UG, CUET, UGC-NET named; open now for CUET-PG 2027; fresh CUET-UG, NEET-UG, UGC-NET | TOI | 26 Dec 2026 |
| JEE Main 2027 session-1 | existing applications not migrated | TOI | 26 Dec 2026 |
| NEET-UG 2027 | bulletin Feb 2027, registration Feb–Mar 2027, exam first Sunday of May 2027 | NTA NEET page (reviewed 16 Sep 2026) | 16 Sep 2026 |
| Dashboard flag | flags deadlines within 7 days | TOI | 26 Dec 2026 |
| Profile is not the application | NTA says separate application + fee per exam | NDTV / Careers360 | 25 Dec 2026 |
| Login path | mobile OTP (Indian / NRI with Aadhaar); email OTP (NRI without Aadhaar, OCI, foreign) | AglaSem / NDTV Profit | 25–26 Dec 2026 |
| NEET profile compulsory? | notice says "advised", not compulsory; no last date, no fee | Career Paathshala (reading of the 24 Dec notice) | 26 Dec 2026 |
| Exam subjects | 109 subjects (CUET-PG 2027) | News18 | 22 Dec 2026 |
| Demand signal | "NEET" 2,000+ searches, +500%, from 27 Dec 03:00 IST | Trendomap Google Trends IN — **third-party estimate** | 27 Dec 2026 |
| Demand (measured) | no first-party volume for "my nta profile" — unmeasured | Search Console | — |

---

## 3. Copy blocks

**Headline (H1):** My NTA Profile: one registration, and the 15 days it gates

**Subhead:** NTA's notice of 24 December 2026 opens a single profile for every NTA exam. It is not the application. The CUET-PG 2027 form it feeds closes on 11 January 2027 at 11:50 pm. Check the clock, then check your five readiness items.

**Quotable line (the one a journalist or an AI answer repeats):**
> Creating a My NTA Profile is not applying for an exam — NTA says a separate application and fee are still needed for each exam, and the CUET-PG 2027 form closes on 11 January 2027 at 11:50 pm.

**Call to action:** Check your readiness score above. Then open the CUET-PG 2027 application on exams.nta.gov.in before 11 January 2027, 11:50 pm — a ₹500 late fee applies from 12 January.

**Secondary CTA (money page):** See the full CUET-PG 2027 dates, admit card and result tracker on examstatus.

---

## 4. SEO

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`My NTA Profile 2027 | CUET-PG Deadline Clock and Readiness Check`

**Meta description (154 chars):**
`NTA's My NTA Profile is one registration for every NTA exam. See the CUET-PG 2027 deadline clock, the ₹500 late-fee window and your readiness score.`

**Compact keywords targeted:**
- my nta profile
- nta lifetime registration
- my nta profile registration
- cuet pg 2027 registration last date
- neet ug 2027 registration
- exams.nta.gov.in profile

**Schema markup (JSON-LD):** WebApplication + FAQPage + BreadcrumbList.

```json
{
  "@context":"https://schema.org",
  "@graph":[
    {"@type":"WebApplication","name":"My NTA Profile deadline clock","url":"https://examstatus.example/cuet-pg-2027/nta-profile/","applicationCategory":"EducationalApplication","operatingSystem":"Web","description":"Computes days to the CUET-PG 2027 deadline and a weighted readiness score for My NTA Profile.","datePublished":"2026-12-27","dateModified":"2026-12-27"},
    {"@type":"FAQPage","mainEntity":[
      {"@type":"Question","name":"Is My NTA Profile the same as the CUET-PG 2027 application?","acceptedAnswer":{"@type":"Answer","text":"No. NTA says creating a profile is not applying. You still submit a separate CUET-PG 2027 application and pay the fee. The deadline is 11 January 2027, 11:50 pm."}},
      {"@type":"Question","name":"When does CUET-PG 2027 registration close?","acceptedAnswer":{"@type":"Answer","text":"11 January 2027 at 11:50 pm. A late window runs 12-15 January 2027 with a Rs 500 late fee. The correction window is 16-18 January 2027."}},
      {"@type":"Question","name":"Which exams does My NTA Profile cover?","acceptedAnswer":{"@type":"Answer","text":"NTA names JEE Main, NEET-UG, CUET and UGC-NET. It is open now for CUET-PG 2027 and covers fresh registrations for CUET-UG, NEET-UG and UGC-NET. Existing JEE Main 2027 session-1 applications are not migrated."}},
      {"@type":"Question","name":"Is My NTA Profile compulsory for NEET-UG 2027?","acceptedAnswer":{"@type":"Answer","text":"The 24 December 2026 notice does not say so; it advises candidates to create one and gives no last date or fee. NEET-UG 2027's bulletin is listed for February 2027."}}
    ]},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":"examstatus","item":"https://examstatus.example/"},
      {"@type":"ListItem","position":2,"name":"CUET-PG 2027","item":"https://examstatus.example/cuet-pg-2027/"},
      {"@type":"ListItem","position":3,"name":"My NTA Profile","item":"https://examstatus.example/cuet-pg-2027/nta-profile/"}
    ]}
  ]
}
```

---

## 5. Internal links (money pages)

- `/cuet-pg-2027/` — the CUET-PG hub (registration → admit card → result → counselling).
- `/cuet-pg-2027/admit-card/` — admit-card page (live from 23 Feb 2027).
- `/cuet-pg-2027/result/` — result tracker.
- `/neet-ug-2027/` — NEET-UG 2027 registration page (bulletin Feb 2027).
- `/ugc-net/` — UGC-NET fresh registration.
- `/jee-main-2027/` — JEE Main session 1 (note: not migrated to the profile).

**Click path:** clock board → readiness score → CUET-PG 2027 application page → email/WhatsApp alert on the deadline.

---

## 6. Named outreach list

| Outlet / community | Why they would care |
|---|---|
| The Times of India — education desk (Manash Pratim Gohain, byline on the 26 Dec story) | Ran the lifetime-registration explainer; would cite a dated deadline clock. |
| Careers360 | Covers CUET-PG dates weekly; a ready table with days-left is a linkable asset. |
| AglaSem News (Anand Meena) | Published the "profile is not the form" warning; the checklist matches their angle. |
| Jagran Josh | Publishes the CUET-PG 2027 schedule table; our days-left column is additive. |
| NDTV Education | Covered the launch on 25 Dec; a reader-ready tool follows the news. |
| r/Indian_Academia | Students ask "is profile enough for CUET PG" — answer with the checklist, not a link drop. |
| r/CUETards | The same deadline question, in the applicant's own words. |
| Quora — CUET PG 2027 topics | Answer the "last date" and "documents" questions with the table. |
| CUET-PG coaching Telegram / WhatsApp groups | Share the deadline card (₹500 late-fee row is the shareable hook). |
| Local coaching-centre noticeboards (Delhi, Pune, Lucknow) | A one-page forward card with the six dates. |

---

## 7. The arithmetic (for the record)

```
days_left = ceil((milestone - today) / 86,400,000)
flag_date = deadline - 7 days            // NTA dashboard flags deadlines within 7 days
R = 30*profile + 25*id_match + 15*phone_kept + 15*aadhaar_mobile + 15*application_paid
band: R>=90 Ready to apply | R>=70 Almost | R>=40 At risk | else Not ready
fee: today<=11 Jan 2027 -> Rs 0 | to 15 Jan -> Rs 500 late fee | to 18 Jan -> correction only | else closed
```

Weights: profile 30 · ID match 25 · phone kept 15 · Aadhaar mobile 15 · application paid 15 = 100. These are our checklist heuristic, not an NTA score.

**Sample run:** today 2026-12-27, profile created = yes (30), ID match = no (0), phone kept = yes (15), Aadhaar mobile = yes (15), application paid = no (0) → R = 30 + 0 + 15 + 15 + 0 = **60 → "At risk"**; days to deadline = **15**; days to flag = **8**; days to exam = **65**; band = **On time — ₹0 late fee**. All five ticked → R = 100 → "Ready to apply".

---

## 8. Promotion note

Lift `index.html` into examstatus at `/cuet-pg-2027/nta-profile/`, strip the staging bar and the `noindex` meta, add the site header/footer, drop in the JSON-LD above, and link it from the CUET-PG 2027 hub and every CUET-PG page. Refresh trigger: any NTA notice that changes a date (edit the MILESTONES array and the deadline constants at the top of the script — the clock, the table and the self-check all move together).
