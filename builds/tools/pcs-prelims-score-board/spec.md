# Build spec — PCS Prelims 2026 score board (examstatus)

**Trend:** UPPSC PCS Preliminary Examination 2026 held Sunday 6 December 2026 across 75 districts — 8,79,234 registered, 3,28,240 appeared, 1,978 centres, 728 posts (Hindustan Times, 6 Dec 2026; NDTV, 5 Dec 2026; Live Hindustan, 28 Nov 2026).
**Site:** examstatus · **Type:** Portfolio asset · **Verdict:** SHIP NOW · **Score:** 40/45 · **Tier:** T0
**Prototype:** `index.html` — self-contained, opens offline, makes no network request.

---

## 1. Page structure, section by section

| # | Section | What it does | Why it is there |
|---|---|---|---|
| 1 | Header + clock strip | Four tiles: registered, appeared, turnout %, appeared-per-seat. Each tile names its source under the number. | The four numbers are the page's whole reason to exist, and nobody has published them together. Gives the reader the "one new fact" in under three seconds. |
| 2 | Calculator card | Two panels — Paper I (correct, wrong, target) and Paper II (correct, wrong) — with six live outputs below: score/200, CSAT score, accuracy on attempts, blanks, cost per wrong answer, accuracy needed for the target. | The tool is the asset. Every input is a number the reader already has from their response sheet, so nothing needs a login, an upload or a paper key. |
| 3 | Verdict strip | Colour-coded: CSAT cleared / CSAT failed / above target accuracy / below target accuracy. | The four states a reader can actually be in. A calculator that only prints a number gets one visit; one that tells you which of four situations you are in gets bookmarked. |
| 4 | The three rules | Guess EV = 0.0000 exactly; break-even accuracy = 25%; required accuracy p = (9S/A + 4)/16, with the sample worked in the open. | This is the AI-quotable block and the journalist's sentence. Three short results, each with its own arithmetic. |
| 5 | The odds table | 728 posts, 8,79,234 registered, 3,28,240 appeared, 37.33% turnout, 1,207.7 registered per post, 450.9 appeared per post, 1,978 centres, 75 districts — with source and date per row. | The linkable data table. It carries the disputed centre count (1,975 vs 1,978) with both named, which is what makes it citable rather than copyable. |
| 6 | The marking table | Paper I: 150 Q, 200 marks, +1.33 / −0.44 / 0. Paper II: 100 Q, 200 marks, +2.00 / −0.67 / 0, qualifying at 33%. | The arithmetic reference a reader returns to for the next four months, and the page's reason to rank for "UPPSC prelims marking scheme". |
| 7 | The calendar | Exam held; key 9–12 Dec (expected); objection window about a week (not announced); result late Jan–mid Feb 2027 (expected). Status column separates "held" from "expected". | Every competing page states an unannounced date as fact. This one visibly does not, which is the trust position examstatus sells. |
| 8 | FAQ — six questions | Score formula, is guessing worth it, how many to attempt, last year's cutoff, does Paper II help rank, when is the key. | The six queries typed in the first hour after a paper, answered in the searcher's own words. |
| 9 | CTA | One link out, to the examstatus result and cutoff pages. | The only commercial element on the page. |
| 10 | Sources footer | Six dated sources, each with the claim it supports, plus a "checked against sources 6 December 2026" stamp. | The page has to survive being read by someone who sat the exam and disagrees. |

**Rules the page obeys:** no predicted cutoff, no predicted rank, no percentageile, no unannounced date presented as announced, no mention of the reservation dispute or any political party (see §7).

---

## 2. The data table (columns and sources)

| Column | Value | Source | Date |
|---|---|---|---|
| Posts advertised | 728 (raised from 500 in advertisement A-1/E-1/2026) | Live Hindustan | 28 Nov 2026 |
| Registered candidates | 8,79,234 | NDTV; Live Hindustan | 5 Dec 2026; 28 Nov 2026 |
| Appeared | 3,28,240 | Hindustan Times | 6 Dec 2026, 17:49 IST |
| Turnout | 37.33% — **computed**: 328,240 ÷ 879,234 | this page | 6 Dec 2026 |
| Registered per post | 1,207.7 — **computed**: 879,234 ÷ 728 | this page | 6 Dec 2026 |
| Appeared per post | 450.9 — **computed**: 328,240 ÷ 728 | this page | 6 Dec 2026 |
| Centres | 1,978 (NDTV's morning copy said 1,975 — both named on the page) | Hindustan Times; NDTV | 6 Dec 2026; 5 Dec 2026 |
| Districts | 75 | Hindustan Times | 6 Dec 2026 |
| Increase over last year's sitting | about 60,000 | Hindustan Times (UPPSC figure) | 6 Dec 2026 |
| Paper I marking | 150 questions, 200 marks, +1.33, −0.44, blank 0 | UPPSC advertisement A-1/E-1/2025, Appendix 2 | published 20 Feb 2025 |
| Paper II marking | 100 questions, 200 marks, +2.00, −0.67, qualifying 33% | same | same |
| Merit basis | Paper I only | same | same |
| Answer key, 2024 cycle | 25 Dec 2024, three days after the paper | answerwriting.com cycle table | undated page, read 6 Dec 2026 |
| Answer key, 2025 cycle | 18 Oct 2025, six days after the paper | same | same |
| Result, 2024 / 2025 | 28 Feb 2025 (68 days) / 1 Dec 2025 (50 days) | same | same |
| 2025 general cutoff band | 105–115 of 200 — **third-party estimate, not official** | Legacy IAS | 12 Oct 2025 |

**Data Collector task (nothing blocks the build):** UPPSC does not release prelims cut-offs, so the page carries no official cutoff at all. If a paid Data Collector pass is wanted, the only number worth adding is the official 2024 prelims cut-off from the UPPSC result PDF, if one exists — and it must be sourced to that PDF or left out.

---

## 3. Copy blocks

**H1 (headline):**
> Your PCS Prelims score out of 200 — and the 451 people standing where you are

**Subhead:**
> Paper I decides the merit list. Enter two counts and this page gives you your score out of 200, your CSAT pass check, the accuracy you needed to reach any target, and what a guess is actually worth.

**The quotable line** (the sentence a journalist or an AI answer lifts):
> Only 37.3% of the 8.79 lakh candidates registered for UPPSC PCS Prelims 2026 actually sat the paper — 3,28,240 people for 728 posts, or 451 candidates per seat among those who turned up.

**Second quotable line** (the arithmetic one):
> Under UPPSC's one-third negative marking, a blind guess across four options is worth exactly 0.0000 marks — ¼ × 4/3 equals ¾ × 4/9 — so guessing neither helps nor hurts, and 25% accuracy is the break-even point for attempting anything.

**CTA (primary):**
> Check your PCS Prelims result and cutoff page →

**CTA (secondary, on the staging prototype only):**
> See the other builds →

**Micro-copy for the calculator, in the reader's words:**
> Correct of 150 · Wrong of 150 · Target score out of 200, optional

---

## 4. SEO

**SEO title** (formula: `Target Keyword | Benefit or Searcher's Outcome`):
> PCS Prelims 2026 Score Calculator | Your Paper I Marks Out of 200

**Meta description** (155 chars):
> UPPSC PCS Prelims 2026: enter your correct and wrong counts for your score out of 200, your CSAT pass check and the accuracy a 120 needed. Dated sources.

**Compact keywords** (purchase-intent and post-exam-intent, in the searcher's words):

| Keyword | Demand evidence | Source |
|---|---|---|
| uppsc pcs prelims 2026 score calculator | Direction only — no keyword tool run this session. The query shape is proven by the cycle pages that rank for "UPPSC Prelims Marks Calculation" (Jagran Josh, 14 Oct 2025) | Jagran Josh, 14 Oct 2025 |
| pcs prelims marks calculation 150 questions | Same page ranks on the exact arithmetic; 150-question shape is fixed by the advertisement | Jagran Josh, 14 Oct 2025 |
| uppsc prelims cutoff 2026 expected | High — every cycle page publishes an "expected cutoff" table (Shiksha, Legacy IAS) | Shiksha, 11 Oct 2025; Legacy IAS, 12 Oct 2025 |
| uppsc pcs answer key 2026 date | High — Testbook, Indian Express and Aglasem all maintain a live answer-key page | Testbook, read 6 Dec 2026 |
| uppsc prelims negative marking 1/3 | Steady, evergreen — the question peaks on exam day | Jagran Josh, 14 Oct 2025 |
| pcs prelims kitne question attempt kare | Direction only — the Hindi query shape, unmeasured this session | — |

*No search-volume figure is printed here because no keyword tool was run in this session. Any volume added later must name its tool and date and be labelled a third-party estimate.*

---

## 5. Schema markup (JSON-LD, to paste into the promoted page)

```json
[
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "PCS Prelims 2026 Score Calculator",
    "url": "https://examstatus.in/uppsc-pcs-prelims-2026-score/",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "Any",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
    "description": "Converts UPPSC PCS Prelims 2026 correct and wrong counts into a Paper I score out of 200, a CSAT pass check and the accuracy required for a target score.",
    "isAccessibleForFree": true
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "How is the PCS Prelims score calculated?",
        "acceptedAnswer": { "@type": "Answer", "text": "Paper I: (correct x 4/3) - (wrong x 4/9), out of 200. Paper II: (correct x 2) - (wrong x 2/3), out of 200, qualifying at 33% or 66 marks. Only Paper I counts for the merit list." } },
      { "@type": "Question", "name": "Is guessing worth it under one-third negative marking?",
        "acceptedAnswer": { "@type": "Answer", "text": "It is worth exactly zero. Four options and a one-third penalty means 1/4 x 4/3 equals 3/4 x 4/9, so the expected value of a blind guess is 0.0000 marks on both papers." } },
      { "@type": "Question", "name": "How many questions should I have attempted?",
        "acceptedAnswer": { "@type": "Answer", "text": "There is no fixed number. You needed 25% or better accuracy on everything you attempted to beat leaving it blank. The accuracy needed for S marks from A attempts is (9S/A + 4)/16." } },
      { "@type": "Question", "name": "What was the UPPSC PCS Prelims cutoff last year?",
        "acceptedAnswer": { "@type": "Answer", "text": "UPPSC does not publish prelims cut-offs with the result. Third-party estimates put the 2025 general-category band at roughly 105 to 115 out of 200; that is an estimate, not a Commission figure." } },
      { "@type": "Question", "name": "Does a good Paper II score help my rank?",
        "acceptedAnswer": { "@type": "Answer", "text": "No. Paper II is qualifying only at 33%, or 66 of 200. Merit is determined on Paper I alone, but appearing in both papers is mandatory." } },
      { "@type": "Question", "name": "When will the UPPSC PCS Prelims 2026 answer key come?",
        "acceptedAnswer": { "@type": "Answer", "text": "UPPSC has not announced a date. The 2024 key came three days after the paper and the 2025 key six days after, which points to 9 to 12 December 2026 as an expected window, not an announced one." } }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "name": "UPPSC PCS Prelims 2026 field, as published",
    "description": "Posts, registered candidates, appeared candidates, turnout, centres and districts for the UPPSC PCS Preliminary Examination held 6 December 2026, with a source and date per row.",
    "temporalCoverage": "2026-12-06",
    "creator": { "@type": "Organization", "name": "examstatus" },
    "variableMeasured": ["posts", "registered", "appeared", "turnout", "centres", "districts"]
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://examstatus.in/" },
      { "@type": "ListItem", "position": 2, "name": "UPPSC PCS 2026", "item": "https://examstatus.in/uppsc-pcs-2026/" },
      { "@type": "ListItem", "position": 3, "name": "Prelims score calculator" }
    ]
  }
]
```

---

## 6. Internal links (money pages, in priority order)

| Link | Anchor text | Why |
|---|---|---|
| `/uppsc-pcs-2026/` | UPPSC PCS 2026 — dates, result and cutoff | The hub. Carries the ads and the alert signup. Every visit to the calculator should end here. |
| `/uppsc-pcs-result-2026/` | PCS Prelims result date | The next spike in the same query family; the calculator page is the natural feeder. |
| `/uppsc-pcs-cutoff/` | PCS Prelims cutoff, category by category | The highest-intent page in the set, and the one that must visibly carry "estimate" on every row. |
| `/uppsc-pcs-mains-2027/` | PCS Mains 2027 | The 728 who clear go here; the other 3.27 lakh come back next cycle. |
| `examcentrenearme` district pages | PCS exam centre in <district> | Secondary entry from the 1,978-centre search, for the readers still looking for their centre. |

**Conversion path:** search "pcs prelims score" → calculator → score + verdict → hub page → result alert signup (email) → result day traffic → cutoff page.

---

## 7. Brand safety and the risk line

- **Excluded on purpose:** the reservation/quota dispute around this examination and any political figure's statement about it. `config/brand-safety.md` rules out communal, caste and political controversy, and none of it is needed for the arithmetic. The page says nothing about either.
- **No unannounced date is stated as fact.** The answer key and result are labelled "expected, not announced" in the table itself, not only in a footnote.
- **No named person's conduct is characterised anywhere.**
- **Fake-key warning without naming a site.** Several "answer key" pages carried a key dated 26 November 2026, ten days before the paper existed. The page states the principle — a key dated before 6 December 2026 cannot be a key — without accusing a publisher.
- **No cutoff printed as official.** UPPSC does not publish prelims cut-offs; the only band on the page is attributed to Legacy IAS and labelled an estimate.

---

## 8. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| **Answerwriting.com** (UP PCS answer-writing site) | Already publishes a PCS Prelims answer-key cycle table — the exact table this page extends with a calculator | The 37.33% turnout figure and the 25% break-even rule |
| **Legacy IAS** (Prayagraj coaching, publishes UPPSC analysis) | Publishes expected-cutoff bands; a page that refuses to print a cutoff but prints the field arithmetic is a natural citation | The "451 per seat" number, with the computation |
| **Shiksha** (exam section) | Runs a UPPSC cutoff page that explicitly says UPPSC does not release prelims cut-offs | The marking table with the advertisement PDF citation |
| **Jagran Josh** | Ranked for "how to calculate UPPSC Prelims marks"; a calculator is a better answer than an article | The required-accuracy formula |
| **Testbook** (UPPSC answer-key page) | Maintains a live key page with "to be announced" status — the same trust position | The 9–12 December expected window, clearly labelled expected |
| **Aglasem / Career** | Tracks UPPSC answer-key process in detail, including the sealed-envelope format | The objection-window pattern table |
| **r/UPPSC and r/UPSC** | Exam-day score threads, where everyone posts their counts and nobody has the formula | The 25% break-even rule as a plain post, no link-drop |
| **FreeJobAlert-style Telegram exam channels** | Fast redistribution on result and key days | The turnout statistic, as a one-image card |
| **Local UP district news pages** (Amar Ujala, Live Hindustan district editions) | Covered the 1,978 centres on exam day; a follow-up with the appeared figure is a short story | The 3.28 lakh vs 8.79 lakh gap |

---

## 9. Promote

Copy `builds/tools/pcs-prelims-score-board/` to examstatus at `/uppsc-pcs-prelims-2026-score/`, remove the `noindex` meta, add the JSON-LD from §5, add the URL to `sitemap.xml`, link it from `/uppsc-pcs-2026/` in the first screen, and point the CTA at the result page. Rebuild the calendar table on the day UPPSC posts the key, and again on result day. The page must show the date it was last checked; the stamp in the footer is that field.

---

*Never marked Shipped or Approved by the agent. The owner promotes.*
