# Build spec — Madhyamik 2027 date sheet and the days-left checker

**Slug:** `wb-board-2027-date-checker`
**Type:** `tools` (a checker that computes)
**Target site:** `examcentrenearme` → `/west-bengal/madhyamik-2027-routine/`
**Companion:** `examstatus` → `/wbbse/madhyamik-2027-result/` (the result clock that takes over on 16 March 2027)
**Concept (Notion):** West Bengal Madhyamik and HS 2027 — Nabanna approved on 3 December: Madhyamik 2 to 16 March, HS 19 March to 12 April (WBBSE)
**Score:** 38/45 · **Verdict:** BUILD NEXT · **Tier:** T2 · **Window:** 90 days
**Built:** 29 Dec 2026 · **Publish by:** 15 Jan 2027 · **Hard stop:** 2 Mar 2027 (first paper)

---

## 1. Why this page exists now

The dates are no longer a proposal. WBBSE published the revised Madhyamik programme on **8 December 2026** (Notification No. EMU/C/35) and WBCHSE published the Semester IV routine on **9 December 2026** (Notification No. L/Secy/09/2026). Two boards, 20 dated papers, one sitting day per paper, and a known 15-day shift caused by the Census 2027 second phase (25 January – 28 February 2027, Telegraph India, 9 Dec 2026).

The search demand is date-shaped: "madhyamik 2027 exam date", "wbbse madhyamik routine 2027", "hs exam date 2027 west bengal", "madhyamik exam centre near me". A student or parent types the paper, not the board. The asset answers per paper: the date, the time, the days left, the gap since the last paper, and the hours that fit in before it.

**Forced-connection sentence:** examcentrenearme can credibly claim the West Bengal board-exam date sheet because its district pages are the page a West Bengal candidate already opens to find their centre, and this is the calendar that sits on top of it.

---

## 2. Page structure, section by section

| # | Section | What it carries | Why |
|---|---|---|---|
| 0 | Header | Kicker "WBBSE Madhyamik 2027 · WBCHSE HS Semester IV 2027"; H1 with a live day count; subhead; stamp row with both notification numbers and the build date | The H1 is the query and the number in it moves with the reader's date |
| 1 | Proof strip (3 cells) | 10,79,322 candidates · 2,721 centres · days to the first paper (live) | Three facts a journalist can quote, all dated |
| 2 | The checker | Date input, board toggle (Madhyamik / HS Sem IV), paper select, hours-a-day slider → six computed outputs and one plain-English verdict line | The tool. Everything below recomputes from the same date |
| 3 | Madhyamik date sheet | 8 rows: date, day, paper, time, days left (live), gap | The table is the citation target |
| 4 | HS Semester IV date sheet | 12 rows: date, day, papers, days left, gap | Same shape, second board |
| 5 | The numbers | 6 cells: candidates, centre split, schools enrolled, the old-to-new date move, the census window, the late-enrolment deadline | Turns the page from a calendar into a data page |
| 6 | Method | The formula block, mono, with a worked example | A checker that prints its own arithmetic is the thing that gets quoted |
| 7 | Sources | 8 dated links, official first | No figure without a date |
| 8 | FAQ | 5 questions in `<details>` | FAQPage schema, and the long tail |
| 9 | Footer | Build date, what the page does not do, internal links | Boundary line: dates only, no eligibility advice |

---

## 3. The data table

### 3.1 Madhyamik 2027 — WBBSE Notification No. EMU/C/35, 8 December 2026

| Date | Day | Paper | Time |
|---|---|---|---|
| 2 Mar 2027 | Tue | First Language | 10:45–14:00 |
| 3 Mar 2027 | Wed | Second Language | 10:45–14:00 |
| 5 Mar 2027 | Fri | History | 10:45–14:00 |
| 8 Mar 2027 | Mon | Geography | 10:45–14:00 |
| 12 Mar 2027 | Fri | Mathematics | 10:45–14:00 |
| 13 Mar 2027 | Sat | Physical Science | 10:45–14:00 |
| 15 Mar 2027 | Mon | Life Science | 10:45–14:00 |
| 16 Mar 2027 | Tue | Optional Elective Subjects | varies by subject |

Source: WBBSE notification EMU/C/35, 8 Dec 2026 (wbbse.wb.gov.in PDF). First 15 minutes (10:45–11:00) are reading time only.
Optional elective timings: Sewing and Needle Craft 10:45–15:00; Music Vocal and Instrumental 10:45–13:00; Computer Application 10:45–13:30; all vocational subjects 10:45–12:30; rest 10:45–14:00. Physical Education and Social Service, and Work Education: date to be announced.
First languages: Bengali, English, Gujarati, Hindi, Modern Tibetan, Nepali, Odia, Gurumukhi (Punjabi), Telugu, Tamil, Urdu, Santali.

### 3.2 HS Semester IV 2027 — WBCHSE Notification No. L/Secy/09/2026, 9 December 2026

| Date | Day | Papers |
|---|---|---|
| 19 Mar 2027 | Fri | Bengali (A), English (A), Hindi (A), Nepali (A), Urdu, Santhali, Odia, Telugu, Punjabi |
| 20 Mar 2027 | Sat | English (B), Bengali (B), Hindi (B), Nepali (B), Alternative English |
| 24 Mar 2027 | Wed | Physics, Nutrition, Education, Accountancy |
| 25 Mar 2027 | Thu | All vocational subjects |
| 29 Mar 2027 | Mon | Mathematics, Business Mathematics and Business Statistics, Basic Mathematics for Social Sciences, Agriculture (AGRI), Journalism and Mass Communication, Sanskrit, Persian, Arabic |
| 30 Mar 2027 | Tue | Computer Science, Modern Computer Application, Environmental Studies, Environmental Science, Health and Physical Education, Music, Visual Arts |
| 31 Mar 2027 | Wed | Statistics, Psychology, Commercial Law and Preliminaries of Auditing, History |
| 1 Apr 2027 | Thu | Cyber Security, Artificial Intelligence, Data Science, Sociology, Artificial Intelligence and Data Science, Fisheries and Aquaculture |
| 8 Apr 2027 | Thu | Philosophy |
| 9 Apr 2027 | Fri | Chemistry, Geography, Human Development and Resource Management, Business Studies |
| 10 Apr 2027 | Sat | Economics, Anthropology, Science of Well Being, Applied Artificial Intelligence |
| 12 Apr 2027 | Mon | Biological Science, Political Science, Costing and Taxation |

Time: 10:00–12:15 (2 h 15 m), except Visual Arts, Music and vocational subjects, 10:00–11:30 (1 h 30 m).

### 3.3 The number columns

| Column | Where the number comes from |
|---|---|
| Candidates 10,79,322 | Millennium Post, 8 Dec 2026; Indian Express, 8 Dec 2026 |
| Compartmental / private 1,56,325 | Millennium Post, 8 Dec 2026 |
| First-time candidates 9,22,997 | 10,79,322 − 1,56,325, computed |
| Centres 2,721 | Indian Express, 8 Dec 2026; split 948 main + 1,773 sub from Millennium Post, 8 Dec 2026 (948 + 1,773 = 2,721) |
| Schools enrolled 9,320 | Anandabazar, 21 Dec 2026 (first enrolment window closed 19 Dec 2026) |
| Late enrolment 22–31 Dec 2026, 4 pm | Anandabazar, 21 Dec 2026; WBBSE notification DS(C)/179/26 |
| Old dates 15–25 Feb 2027 | Indian Express, 8 Dec 2026 |
| Census phase 25 Jan – 28 Feb 2027 | Telegraph India, 9 Dec 2026 |
| Test paper 28 Dec 2026, ~7,000 questions, 124 schools | Telegraph India, 28 Dec 2026 |
| Admit cards: at least 10 days before the exam | WBBSE circular EMU/C/34 |
| Result aim: within three months | SwaVid, 9 Dec 2026, reporting the board president's press meet of 8 Dec 2026 |

**Do not add** a candidate count for HS Semester IV — none was sourced in this run.

---

## 4. Copy blocks

**Headline (H1):** Madhyamik 2027: 73 days to Mathematics

**Subhead:** Both West Bengal 2027 date sheets are now official notifications, not proposals. Pick your paper and the page computes the days you have left, the gap since your last paper, and the study hours that fits in.

**The quotable line:** "The 2027 Madhyamik date sheet has eight sitting days, 2 to 16 March; 10,79,322 candidates registered, at 2,721 centres — and the paper with the widest gap before it is Mathematics on 12 March, four days after Geography."

**Call to action:** Pick your paper above, or open the West Bengal exam-centre page for your district.

**Boundary line (must appear on the page):** "Dates only — this page does not tell anyone whether they are eligible, which centre they will sit at, or what they should study."

---

## 5. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Madhyamik 2027 Exam Date Checker | Days Left to Your Paper`

**Meta description (155 characters):**
`Madhyamik 2027 runs 2 to 16 March, HS Semester IV 19 March to 12 April. Pick your paper and see the date, the days left and the study hours you have.`

**H1:** Madhyamik 2027: 73 days to Mathematics
**Primary keyword:** madhyamik 2027 exam date
**Secondary:** wbbse madhyamik routine 2027 · madhyamik 2027 date sheet · hs exam date 2027 west bengal · wbchse semester 4 routine 2027 · madhyamik exam centre near me · madhyamik 2027 admit card date

**No search-volume figure is printed** — no named volume source was obtained for these phrases on 29 Dec 2026. Search Console has no row for them: examcentrenearme is not in the 83-property Search Console list.

**Schema (JSON-LD, paste in the page head):**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dataset",
      "name": "Madhyamik 2027 and HS Semester IV 2027 date sheet (West Bengal)",
      "description": "Subject-wise examination dates for WBBSE Madhyamik Pariksha 2027 (2-16 March 2027) and WBCHSE Higher Secondary Semester IV 2027 (19 March-12 April 2027), with the day gap between consecutive papers.",
      "isBasedOn": [
        "https://wbbse.wb.gov.in/ReadWriteData/Notification/134411866796147999.pdf",
        "https://wbchse.wb.gov.in/routine/"
      ],
      "dateModified": "2026-12-29",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "creator": { "@type": "Organization", "name": "examcentrenearme" }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Has the Madhyamik 2027 date been changed again?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. The last change is WBBSE notification EMU/C/35 of 8 December 2026, which replaced the earlier 15-25 February window with 2-16 March 2027." } },
        { "@type": "Question", "name": "Why did both West Bengal boards move the 2027 exams to March?",
          "acceptedAnswer": { "@type": "Answer", "text": "The Census 2027 second phase runs from 25 January to 28 February 2027 in Bengal. Teachers who would be invigilating are on enumeration duty, so both boards moved their exams past 1 March." } },
        { "@type": "Question", "name": "How many papers does Madhyamik 2027 have?",
          "acceptedAnswer": { "@type": "Answer", "text": "Eight sitting days: first language, second language, History, Geography, Mathematics, Physical Science, Life Science and the optional elective, one paper a day." } },
        { "@type": "Question", "name": "When are the Madhyamik 2027 admit cards?",
          "acceptedAnswer": { "@type": "Answer", "text": "WBBSE has not published a date. Its circular says schools receive admit cards at a camp office at least 10 days before the exam, and students collect them from their school." } },
        { "@type": "Question", "name": "What is the longest gap between two HS Semester IV 2027 papers?",
          "acceptedAnswer": { "@type": "Answer", "text": "Seven days, between the 1 April 2027 papers and Philosophy on 8 April 2027." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "/" },
        { "@type": "ListItem", "position": 2, "name": "West Bengal", "item": "/west-bengal/" },
        { "@type": "ListItem", "position": 3, "name": "Madhyamik 2027 routine", "item": "/west-bengal/madhyamik-2027-routine/" }
      ]
    }
  ]
}
```

---

## 6. Internal links (the money path)

| From | To | Anchor |
|---|---|---|
| This page, after the Madhyamik table | `examcentrenearme` /west-bengal/kolkata/ | "Madhyamik 2027 exam centre in Kolkata" |
| This page, after the HS table | `examcentrenearme` /west-bengal/howrah/ | "exam centre in Howrah" |
| This page, district block | `examcentrenearme` /west-bengal/north-24-parganas/ and /west-bengal/darjeeling/ | "North 24 Parganas centres" |
| This page, results block | `examstatus` /wbbse/madhyamik-2027-result/ | "Madhyamik 2027 result date clock" |
| This page, footer | `examcentersindia` /west-bengal/ | "All West Bengal exam centres" |
| This page, footer | `digipincode-india` WB pincode pages | "Find the pincode of your centre" |
| This page, method block | `skmtools` date tools | "More date checkers" |

**Money path:** search → this checker → district exam-centre page → listing lead form (coaching centre, stationery, tuition) on the district page. The checker earns the visit; the district page takes the enquiry. Nothing on this page is gated.

---

## 7. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| Anandabazar (education desk) | Broke the late-enrolment window on 21 Dec; covers WBBSE daily | The 8-row date sheet + the days-left table as a screenshot |
| The Telegraph India — Edugraph | Ran the test-paper story on 28 Dec; needs the calendar next to it | The HS gap arithmetic (7 days, 1 Apr → 8 Apr) |
| The Indian Express Kolkata | Published the 10,79,322 candidate count on 8 Dec | The centre arithmetic: 948 main + 1,773 sub = 2,721 |
| Times of India — Education | Published the WBCHSE Semester IV routine on 10 Dec | The HS table with day gaps |
| Millennium Post Bengal | Published the 948 / 1,773 centre split on 8 Dec | The candidates-minus-compartmental figure: 9,22,997 first-timers |
| UNI India, East | Broke the 8 Dec announcement | The days-left board as a dated graphic |
| Shiksha, Careers360, Testbook, Jagran Josh | Aggregators that rewrite the routine each year and link out to the source | The notification numbers (EMU/C/35, L/Secy/09/2026) and the PDF |
| SwaVid, AglaSem, NewsPlainly, PadhoDost | Small education desks already citing the notifications | The 63-day count to the first paper, dated |
| r/westbengal, r/Kolkata, r/Indian_Academia | Students ask "how many days left" every week from January | The checker link, posted as an answer not an advert |
| Bengal Teachers' & Staffers Association (and other teachers' bodies quoted by TOI on 19 Nov) | They argued the 2-day gap is too short | The gap column: the shortest gap is 1 day, the widest 4 |
| Bengali coaching-centre blogs and YouTube channels | They publish the routine and need a dated table | The embeddable table |

---

## 8. Build notes and limits

- Self-contained: no fonts, no images, no scripts fetched. `external_requests: []`.
- The page recomputes from the date input on every change; the self-check runs 18 assertions on load and prints the pass count.
- A paper dated before the chosen "today" renders greyed and contributes nothing to "papers left".
- The page never states an eligibility rule, a centre, a seat count or a result date.
- Refresh trigger: any new WBBSE or WBCHSE notification. The board reserves the right to change a date "with due intimation" — the source PDF is the authority, and this page must be re-read against it before promotion and again on 1 February 2027.
- After 16 March 2027 this page stops earning: hand the traffic to `examstatus` /wbbse/madhyamik-2027-result/ and rebuild the same checker for 2028.
