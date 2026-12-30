# Build spec — RRB ALP CBT-1 cut-off gap board

**Slug:** `rrb-alp-cbt1-cutoff-gap` · **Type:** tools · **Site:** examstatus · **Tier:** T0 · **Score:** 38/45 · **Verdict:** SHIP NOW
**Built:** 2026-12-30 · **Publish by:** 2027-01-05 · **Hard stop:** 2027-01-13 (the scorecard window closes that day)
**Source trend:** Times of India, 29 Dec 2026 — RRB ALP CBT 1 result 2026 declared
**Notion card:** https://app.notion.com/p/446d732a925f818ba90cc2a8678b2527
**Hub URL:** https://skm-lab.pages.dev/builds/tools/rrb-alp-cbt1-cutoff-gap/

---

## 1. What the page is

A dated result board with one calculator. The reader has a CBT-1 normalised score and wants two things: *am I through*, and *what happens next*. The page answers both from numbers the Railway Recruitment Boards printed on 29 December 2026, and shows the subtraction.

The forced-connection sentence: examstatus already holds the RRB result and scorecard-window pages, so it can credibly claim the cut-off arithmetic the moment the boards publish it.

---

## 2. Page structure, section by section

| # | Section | Job | Copy anchor |
|---|---|---|---|
| 0 | Eyebrow + H1 + lede | Say what day it is and what was declared | "The RRB ALP CBT-1 result board" |
| 0b | Warning flag | "Zone-wise, still being published" — six of 21 boards out | quote Education Times, 30 Dec 2026 |
| 1 | Split-flap strip, 4 cells | The four dates that matter, before any reading | 29 Dec 2026 · 15 days · 2–3 Feb 2027 · 14,627 |
| 2 | **Calculator** (3 inputs → gap) | The one job | "Your cut-off gap" |
| 3 | The 15× rule table | Prove the shortlist is not arbitrary | CEN 01/2026 para 12.2 |
| 4 | Zone cut-off table | The raw printed numbers | 6 boards × 6 communities |
| 5 | What happens next | Dates, with the word "tentative" intact | scorecard 30 Dec–13 Jan |
| 6 | FAQ, 6 questions as `<details>` | Answer the search box, not the article | "Is the list in merit order?" |
| 7 | Method + self-test strip | Show the formula and the 10 passing assertions | gap = score − cut-off |
| 8 | Sources, 6 dated links | Every number checkable in one click | TOI, Education Times, qmaths, CEN, Pareeksha |

---

## 3. The calculator

**Inputs**

| Input | Type | Values | Default |
|---|---|---|---|
| RRB | select | Ajmer, Bilaspur, Gorakhpur, Guwahati, Muzaffarpur, Thiruvananthapuram | Ajmer |
| Category | select | UR, EWS, OBC, SC, ST, EXSM | UR |
| CBT-1 normalised score | number, 0–100, step 0.01 | free | 70 |

**Formula (as printed on the page)**

```
gap          = your normalised score − the cut-off printed for your board and category
ratio        = shortlisted for CBT-2 ÷ revised posts (Annexure B1)
cap used %   = shortlisted ÷ (15 × revised posts) × 100
days left    = 2027-01-13 − today (IST)     [scorecard window closes]
days to CBT2 = 2027-02-02 − today (IST)
floor check  = score ≥ 40 (UR, EWS) / 30 (OBC, SC) / 25 (ST); EXSM follows the community floor
```

Weights: there are no weights. The page is subtraction and division — no index, no score, no ranking.

**Sample run (stated on the page):** RRB Ajmer, UR, score **70.00** → 70.00 − 73.1758 = **−3.1758** (below the cut-off by 3.18 marks). Ratio 10,650 ÷ 718 = **14.83×**; cap used 10,650 ÷ 10,770 = **98.9%**; days left on the scorecard 14; days to CBT-2 34.

**Self-test:** 10 assertions, all passing on 30 Dec 2026 — gap=0 at each printed cut-off, the −3.1758 sample, Muzaffarpur EWS returning null, the ratio and cap arithmetic, both day counts, and the 2,627 revised posts across the six published boards.

---

## 4. The data table (every cell sourced)

| Column | Value | Source | Date |
|---|---|---|---|
| Result declared | 29 Dec 2026, zone-wise | Times of India | 29 Dec 2026 |
| CBT-1 held | 3–5 Nov 2026 | CEN 01/2026; Education Times | 30 Dec 2026 |
| Scorecard window | 30 Dec 2026, 15 days → closes 13 Jan 2027 | Times of India | 29 Dec 2026 |
| CBT-2 | 2–3 Feb 2027 (tentative) | Times of India | 29 Dec 2026 |
| Vacancies | 14,627 revised from 11,127 | RRB Amendment/Corrigendum No. 1, Annexure B1 | 10 Nov 2026 |
| Shortlisting rule | 15× vacancies, board-wise and community-wise | CEN 01/2026 para 12.2 | 2026 |
| Qualifying floor | UR/EWS 40%, OBC/SC 30%, ST 25% | Pareeksha, checked 13 Nov 2026 | 13 Nov 2026 |
| Boards published | 6 of 21 by the morning of 30 Dec | Education Times | 30 Dec 2026 |
| Ajmer shortlist / cut-off | 10,650 · UR 73.1758, SC 56.57223, ST 53.0419, OBC 60.44444, EWS 40.06429, EXSM 30.22979 | Education Times + qmaths | 30 Dec 2026 |
| Bilaspur | 8,917 · UR 58.21862, SC 43.06208, ST 46.20344, OBC 30.00425, EWS 40.02927, EXSM 40.44444 | Education Times + qmaths | 30 Dec 2026 |
| Gorakhpur | 1,580 · UR 81.867, SC 67.53194, ST 62.19716, OBC 74.71415, EWS 50.52611, EXSM 35.85595 | Education Times + qmaths | 30 Dec 2026 |
| Guwahati | 10,085 · UR 75.82489, SC 61.23669, ST 58.36475, OBC 69.16453, EWS 40, EXSM 40.15226 | Education Times + qmaths | 30 Dec 2026 |
| Muzaffarpur | 667 · UR 40.2846, SC 30.02899, ST 30.77774, OBC 30.15358, EXSM 58.07243 (EWS not printed) | Education Times + qmaths | 30 Dec 2026 |
| Thiruvananthapuram | 966 · UR 72.31111, SC 58.64606, ST 40.44444, OBC 52.89054, EWS 40.88889, EXSM 37.59377 | Education Times + qmaths | 30 Dec 2026 |
| Revised posts per board | Ajmer 718, Bilaspur 722, Gorakhpur 105, Guwahati 676, Muzaffarpur 342, Thiruvananthapuram 64 | Corrigendum Annexure B1 | 10 Nov 2026 |

**Open conflict to resolve before publish:** Muzaffarpur's shortlist (667) is 1.95× its 342 revised posts — 13% of the 15× cap — while every other board sits at 82–101%. Either the list is partial or the vacancy base differs. The page flags this row in amber rather than hiding it. Data Collector: read the Muzaffarpur notice PDF.

---

## 5. Copy blocks

**H1:** The RRB ALP CBT-1 result board

**Subhead (lede):** Railway Recruitment Boards declared the CBT-1 result for Assistant Loco Pilot on 29 December 2026 and printed a zone-wise cut-off with it. Enter your board, your category and your normalised score: the page prints the gap to the cut-off, the size of the CBT-2 field, and the days you have left to download your scorecard.

**Quotable line (the one a journalist repeats):** "Across the six boards that had published, the CBT-2 shortlist ran at 82% to 101% of the 15× cap the CEN allows — 32,865 candidates for 2,627 posts."

**Call to action:** Check your zone's cut-off → enter your normalised score → save your scorecard before 13 January.

**Risk line (must sit near the calculator):** Not an official record. Every figure is re-keyed from the boards' 29 December sheets; verify against your own RRB's PDF. Nothing on the page predicts a candidate's result.

---

## 6. SEO

**Title (58 chars):** `RRB ALP CBT 1 Cut Off 2026 — Your Zone's Gap in One Number`

**Meta description (148 chars):** `RRB ALP CBT-1 result is out. Enter your RRB, category and normalised score: the gap to the cut-off printed on 29 Dec 2026, the 15x ratio, days left.`

**URL:** `/rrb-alp-cbt-1-cut-off-2026/`

**Compact keywords (target set):** `rrb alp cbt 1 cut off 2026` · `rrb alp scorecard download` · `rrb alp cbt 2 exam date` · `rrb alp cut off zone wise` · `rrb alp cbt 1 result 2026` · `rrb alp result pdf`. Demand: Trendomap India, 30 Dec 2026, 08:33 IST — "RRB ALP CBT 1 Result 2026" at 10K+ searches, +1000% (Google Trends data, third-party estimate).

**Schema (three JSON-LD blocks):**

```json
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
 {"@type":"Question","name":"Is the RRB ALP CBT-1 shortlist in merit order?","acceptedAnswer":{"@type":"Answer","text":"No. The boards print shortlisted roll numbers in ascending order, not in merit order."}},
 {"@type":"Question","name":"How many RRB ALP vacancies are there in CEN 01/2026?","acceptedAnswer":{"@type":"Answer","text":"14,627 after Amendment/Corrigendum No. 1 dated 10 November 2026 raised the total from 11,127."}},
 {"@type":"Question","name":"When is RRB ALP CBT-2?","acceptedAnswer":{"@type":"Answer","text":"Tentatively 2 and 3 February 2027, per the boards' 29 December 2026 notices."}},
 {"@type":"Question","name":"How long is the RRB ALP scorecard available?","acceptedAnswer":{"@type":"Answer","text":"15 days from 30 December 2026, closing on 13 January 2027."}}
]}
```

```json
{"@context":"https://schema.org","@type":"Dataset","name":"RRB ALP CEN 01/2026 CBT-1 cut-off by board and category","temporalCoverage":"2026-12-29","creator":{"@type":"Organization","name":"examstatus"},"variableMeasured":"Normalised cut-off marks out of 100, shortlisted candidates, revised vacancies","license":"https://creativecommons.org/licenses/by/4.0/","description":"Cut-off marks and CBT-2 shortlist counts as printed by six Railway Recruitment Boards on 29 December 2026, with the revised vacancy table from Amendment/Corrigendum No. 1 of 10 November 2026."}
```

```json
{"@context":"https://schema.org","@type":"WebPage","name":"RRB ALP CBT-1 cut-off gap board","datePublished":"2026-12-30","dateModified":"2026-12-30","about":{"@type":"Event","name":"RRB ALP CEN 01/2026 CBT-1 result"},"author":{"@type":"Organization","name":"examstatus"}}
```

---

## 7. Internal links (and the money path)

| Link | Anchor | Why |
|---|---|---|
| examstatus `/rrb-alp-cen-01-2026/` result page | "CEN 01/2026 result page" | the money page this feeds |
| examstatus `/rrb-alp-cbt-2/` | "CBT-2 date and admit card" | next dated page in the funnel |
| examstatus `/rrb-alp-scorecard/` | "download your scorecard" | highest-intent query of the 15-day window |
| examstatus `/rrb-alp-previous-year-cut-off/` | "last cycle's cut-offs" | comparison traffic, keeps the page alive after 13 Jan |
| examstatus job-alert signup | "get the CBT-2 date by email" | email capture — the only gated step on the page |
| examstatus `/rrb-je-cbt1-result-clock/` | "the RRB JE result clock" | sibling tracker, same audience |

**Money path:** search → this board → the CEN 01/2026 result page → the job-alert signup → test-prep affiliate (mock tests for CBT-2) on the result page. Nothing on this page is gated: the arithmetic is free, the capture sits one click later.

---

## 8. Named outreach list

| Who | Why they would care | Ask |
|---|---|---|
| Education Times (educationtimes.com) | ran the six-board cut-off table on 30 Dec | the 15× ratio table — "the shortlist is the cap, not a mystery" |
| Times of India Education desk | broke the 29 Dec declaration | the same table, plus the Muzaffarpur anomaly |
| qmaths rank page (rank.qmaths.in) | already re-publishes per-board sheets | a link to the gap calculator for their readers |
| Careerpower / Adda247 railway desk | CBT-2 prep audience | the zone table as a citation |
| Testbook Railway (testbook.com) | covers CEN 01/2026 | the 15× cap arithmetic |
| r/IndianRailways and r/GovernmentJobsIndia | where candidates ask "am I through" | one honest comment with the table, not a link drop |
| Jagran Josh education | covered the vacancy conflict (11,127 vs 14,627) | the corrigendum citation that settles it |
| A Telegram/WhatsApp RRB ALP group admin | the distribution layer for this audience | the board, shared once |

---

## 9. What not to do

- Do not publish a rank or a percentile for a candidate. RRB does not publish one; the page must not invent it.
- Do not estimate a cut-off for a board that has not printed one.
- Do not call the shortlisting final. It is provisional and gives no right to an appointment.
- Do not let the page sit past 13 January 2027 without a refresh line — the scorecard window is the whole reason for the visit.
