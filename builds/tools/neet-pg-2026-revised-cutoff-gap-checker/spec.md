# Build spec — NEET-PG 2026 revised cut-off gap checker

**Slug:** `neet-pg-2026-revised-cutoff-gap-checker`
**Type:** tools (a checker that computes from two inputs)
**Target site:** examstatus — `/neet-pg-2026-revised-cutoff/` (landing page) with the checker at `/neet-pg-2026-revised-cutoff/gap-checker/`
**Tier:** T0 (breaking) · **Verdict:** SHIP NOW · **Score:** 41/45
**Source trend:** https://indianexpress.com/article/education/neet-pg-2026-cut-off-reduced-qualifying-percentile-marks-general-obc-sc-st-pwbd-natboard-edu-in-11029187/ (1 Jan 2027)
**Primary source:** NBEMS notice dated 31 December 2026, natboard.edu.in
**Window:** 30 days · publish by 2027-01-05 · hard stop 2027-01-09 (Round 3 allotment result)

---

## 1. Page structure, section by section

| # | Section | What goes in it | Why it is there |
|---|---|---|---|
| 0 | Notice band | `examstatus · NEET-PG 2026` left, `NBEMS notice of 31 December 2026` right, double rule under | Frames the page as a notice reader, not a blog post. Gives the date of the governing document above the fold. |
| 1 | H1 + lede | H1 carries the three numbers (226 · 209 · 191) and the size of the cut (10 percentile points). Lede carries the date of the notice, the MoHFW letter date, and the one instruction ("put your own marks in"). Four stamps: built date, ranks unchanged, not an eligibility decision, not an official NBEMS page | The answer is the headline. A searcher who never scrolls still gets the numbers and the date. |
| 2 | Three-cell ledger | 226/209/191 · 10 percentile points · ~20,000 vacant seats | Three numbers, each with the source and date inside its label. The vacancy figure is what explains the cut. |
| 3 | **The checker** | Two inputs (marks out of 720, category select) + four preset chips. Result panel: margin in marks, a rotated rubber stamp (BELOW THE LINE / NEWLY QUALIFIED / QUALIFIED BEFORE TOO), a one-sentence verdict, five-row readout (revised cut-off, old cut-off, marks gained, marks per percentile point, percentile points above/below the line), then the substituted arithmetic | The whole reason the page exists. The arithmetic is printed under the result, not hidden. |
| 4 | Honesty note | Provisional candidature, Face ID / biometric, cut-off is not a closing rank and not a seat | Flagged box directly under the calculator. Brand-safety and legal shield. |
| 5 | The published table | All three category rows: old percentile, old cut-off, revised percentile, revised cut-off, marks between, marks per percentile point. The last two columns are tinted and labelled as this page's own arithmetic | The only sourced table on the page. The derived columns are visibly separated from the board's own. |
| 6 | Who is newly eligible | Three-band table per category in marks: already qualified / newly qualified / still below. Two worked examples in prose | This is the question the searcher actually has and the notice does not answer in words. |
| 7 | Round 3 ladder | Seven dated milestones, 31 Dec 2026 → 16 Jan 2027, status tags (done / today) and the 6 January 2:00 pm registration close in bold | The deadline is the conversion driver. Every date is MCC's 1 January 2027 schedule. |
| 8 | FAQ | Seven `<details>` blocks | FAQPage schema source. Answers the exact queries. |
| 9 | Sources | Ten dated entries, each naming the outlet, the date and what it supplied | Every figure on the page is traceable. |
| 10 | Self-test strip | 17 assertions computed in JS and printed on the page | Lets the owner and a reader check the arithmetic without devtools. |
| 11 | Footer | What the page is not; the date every figure comes from; the date MCC's schedule can still change | Closes the loop on the caveat. |

---

## 2. The data table

### 2.1 The NBEMS cut-off table (primary data, all three rows)

| Category | Old percentile | Old cut-off (of 720) | Revised percentile | Revised cut-off (of 720) | Source | Date |
|---|---|---|---|---|---|---|
| General / EWS | 50th | 262 | 40th | 226 | NBEMS notice; Indian Express; Careers360 | 31 Dec 2026 |
| General PwBD | 45th | 244 | 35th | 209 | NBEMS notice; Indian Express; Careers360 | 31 Dec 2026 |
| SC / ST / OBC (incl. PwBD of these) | 40th | 226 | 30th | 191 | NBEMS notice; Indian Express; Careers360 | 31 Dec 2026 |

Derived columns (this page's own arithmetic, labelled as such on the page):
- **Marks between** = old cut-off − revised cut-off → 36 · 35 · 35
- **Marks per percentile point** = marks between ÷ 10 → 3.6 · 3.5 · 3.5

### 2.2 Context rows

| Figure | Value | Source | Date |
|---|---|---|---|
| Percentile cut applied in every category | 10 percentile points | NBEMS notice (MoHFW letter U-110011/02/2026-MEC, FTS 8436819, dated 30.12.2026) | 31 Dec 2026 |
| PG seats vacant after two rounds | ~20,000 | PTI, via ThePrint / India Today / The Hindu BusinessLine | 25 Dec 2026 |
| of which All India Quota | ~12,000 | PTI, official sources | 25 Dec 2026 |
| of which state quota | ~8,000 | PTI, official sources | 25 Dec 2026 |
| Rank change | None — 24 Sep 2026 result notification stands | NBEMS notice, clause 4 | 31 Dec 2026 |
| Candidature | Purely provisional; Face ID / biometric verification where required | NBEMS notice, clause 5 | 31 Dec 2026 |
| Prior-cycle relaxation | NEET-PG 2025 cut to 7th / 5th / zero percentile (103 / 90 / −40 of 800) in Jan 2026 | PTI | 25 Dec 2026 |
| Additional candidates made eligible by the previous relaxation | 95,913 | NBEMS affidavit to the Supreme Court, February 2026, via ThePrint | 1 Jan 2027 |
| AIQ vacancies, Round 2 → Round 3 | 9,621 → 2,988 | Centre's submission to the Supreme Court, via ThePrint | 1 Jan 2027 |
| Private clinical fees | ₹40–50 lakh a year; non-clinical ₹2–3 lakh | ThePrint | 1 Jan 2027 |

### 2.3 The MCC Round 3 schedule

| Step | Date and time (MCC server clock) | Source | Date |
|---|---|---|---|
| Institute verification of tentative seat matrix | 1 Jan 2027 | MCC schedule, Round 3 | 1 Jan 2027 |
| Registration | 1 Jan → 6 Jan 2027, 2:00 pm | MCC schedule | 1 Jan 2027 |
| Payment facility | until 5:00 pm, 6 Jan 2027 | MCC schedule | 1 Jan 2027 |
| Reset / unlock registration | until 11:00 am, 6 Jan 2027 | MCC schedule | 1 Jan 2027 |
| Choice filling | 2 Jan → 7 Jan 2027, 11:30 am | MCC schedule | 1 Jan 2027 |
| Choice locking | 5:00 pm 6 Jan → 11:30 am 7 Jan 2027 | MCC schedule | 1 Jan 2027 |
| Allotment processing | 7–8 Jan 2027 | MCC schedule | 1 Jan 2027 |
| Seat allotment result | 9 Jan 2027 | MCC schedule | 1 Jan 2027 |
| Reporting at allotted institution | 10–16 Jan 2027 | MCC schedule | 1 Jan 2027 |
| Joined-candidate verification | 18–19 Jan 2027 | MCC schedule | 1 Jan 2027 |
| PwD Primary Assessment Board portal closes | 6:00 pm, 5 Jan 2027 | MCC latest news | 1 Jan 2027 |
| PwD Appellate Board portal closes | 6:00 pm, 6 Jan 2027 | MCC latest news | 1 Jan 2027 |

**Not collected, and the page says nothing about it:** a state-wise vacant seat split (no public state-level table exists), a percentile-to-rank converter (NBEMS publishes no percentile-to-rank table), and any per-college closing rank.

---

## 3. Copy blocks

**H1 (on-page):**
> 226 · 209 · 191 — NBEMS cut the NEET-PG 2026 cut-off by 10 percentile points

**Sub-head (lede):**
> On 31 December 2026 the National Board of Examinations in Medical Sciences lowered the qualifying percentile for NEET-PG 2026 in every category, following a letter from the Union Health Ministry dated 30 December 2026. General and EWS candidates now need 226 marks out of 720, not 262. Put your own marks in below: the page tells you whether you were already qualified, whether you are newly eligible, and by how many marks.

**The quotable line (for a journalist to lift in one sentence):**
> The 10-percentile cut moved the General/EWS NEET-PG 2026 threshold 36 marks — from 262 to 226 out of 720 — which works out at 3.6 marks per percentile point.

**Second quotable line:**
> A General candidate on 240 marks was 22 marks short of the old NEET-PG 2026 cut-off and is 14 marks above the new one.

**Call to action (primary):**
> Enter your marks → see your margin → register for Round 3 before 2:00 pm on 6 January 2027.

**Call to action (secondary, on the ladder):**
> Round 3 registration closes at 2:00 pm IST on 6 January 2027. Payment closes at 5:00 pm.

**The honesty line (must stay on the page):**
> This is arithmetic on the NBEMS table of 31 December 2026. It is not a decision on your eligibility. NBEMS says candidature is purely provisional, subject to the NEET-PG 2026 Information Bulletin and Face ID or biometric verification wherever required.

---

## 4. SEO

**Title (formula: `Target Keyword | Benefit or Searcher's Outcome`):**
```
NEET-PG 2026 revised cut-off 226 / 209 / 191 | Check your marks against the new threshold
```
(68 characters — the hub copy is 118; trim to the above for the examstatus page.)

**Meta description (154 characters):**
```
NBEMS cut the NEET-PG 2026 cut-off by 10 percentile points on 31 Dec 2026: 226 General, 209 PwBD, 191 SC/ST/OBC. Enter your marks to see if you are newly eligible.
```

**Compact keywords this page targets (purchase-intent, in the searcher's words):**
1. `neet pg 2026 revised cut off` — the head term; every national outlet filed on it on 31 Dec 2026 – 1 Jan 2027
2. `neet pg cut off 226 marks` — the number-led query
3. `neet pg 40 percentile 226 marks general` — the category-led query
4. `neet pg 191 marks sc st obc cut off` — the SC/ST/OBC band
5. `neet pg newly eligible round 3 registration` — the action query, highest intent
6. `neet pg round 3 counselling registration last date` — the deadline query
7. `neet pg cut off reduced 10 percentile` — the news-shaped query

**Demand evidence:** no Search Console query pull was run this cycle; Search Console is connected but was not queried for this card. The demand claim rests on editorial volume, not a volume figure — at least nine national outlets and four aggregator sites filed on the 31 December notice between 31 Dec 2026 and 1 Jan 2027 (Indian Express, India Today, New Indian Express, Careers360, Education Times, ThePrint, PTI, NDTV Profit, Shiksha, Medical Dialogues, AglaSem). **No search-volume number is printed on the page, and none should be quoted until Search Console returns one.**

**Schema (JSON-LD, to be added on the examstatus page):**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "NEET-PG 2026 revised cut-off gap checker",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any browser",
      "url": "https://examstatus.in/neet-pg-2026-revised-cutoff/gap-checker/",
      "description": "Enter your NEET-PG 2026 marks and category to see whether you clear the revised NBEMS qualifying cut-off of 226 / 209 / 191 out of 720.",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "isAccessibleForFree": true
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the NEET-PG 2026 cut-off after the revision?",
          "acceptedAnswer": { "@type": "Answer", "text": "Out of 720: General and EWS 226 marks at the 40th percentile (was 262 at the 50th); General PwBD 209 marks at the 35th percentile (was 244 at the 45th); SC, ST and OBC including PwBD candidates of those categories 191 marks at the 30th percentile (was 226 at the 40th). Source: NBEMS notice dated 31 December 2026." }
        },
        {
          "@type": "Question",
          "name": "Does the NEET-PG 2026 rank change after the cut-off revision?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. The NBEMS notice of 31 December 2026 states there is no change in the NEET-PG 2026 rank published in the result notification dated 24 September 2026." }
        },
        {
          "@type": "Question",
          "name": "When does NEET-PG 2026 Round 3 registration close?",
          "acceptedAnswer": { "@type": "Answer", "text": "Registration for Round 3 of All India Quota PG counselling opened on 1 January 2027 and closes at 2:00 pm IST on 6 January 2027. Payment closes at 5:00 pm the same day. Source: MCC Round 3 schedule dated 1 January 2027." }
        },
        {
          "@type": "Question",
          "name": "Why was the NEET-PG 2026 cut-off lowered?",
          "acceptedAnswer": { "@type": "Answer", "text": "About 20,000 postgraduate medical seats were vacant after two rounds of counselling, around 12,000 under the All India Quota and about 8,000 under state quotas, according to official sources quoted by PTI on 25 December 2026." }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://examstatus.in/" },
        { "@type": "ListItem", "position": 2, "name": "NEET-PG 2026", "item": "https://examstatus.in/neet-pg-2026/" },
        { "@type": "ListItem", "position": 3, "name": "Revised cut-off", "item": "https://examstatus.in/neet-pg-2026-revised-cutoff/" }
      ]
    }
  ]
}
```

**Internal links (in priority order):**
1. `/neet-pg-2026/` — the hub page; the breadcrumb parent and the primary internal link
2. `/neet-pg-2026-counselling-round-3/` — the MCC schedule page (create if it does not exist)
3. `/neet-pg-2026-college-prediction/` — the money page; link from the "newly eligible" band table
4. `/neet-pg-2026-cutoff/` — the earlier, pre-revision cut-off page; add a dated note at the top pointing here
5. `/neet-pg-2026-score-vs-rank/` — the rank page, if it exists
6. `/neet-pg-2026-seat-matrix/` — the seat-matrix page, if it exists

**Outbound links:** natboard.edu.in (the notice), mcc.nic.in (the schedule). Both `rel="noopener"`, no `nofollow`.

---

## 5. Named outreach list

| Who | Why they would care | What to send them | Priority |
|---|---|---|---|
| **ThePrint — Sneha Richhariya** | Wrote the 1 January 2027 explainer on why 20,000 PG seats have no takers; the piece already quotes the exact three cut-offs | The 3.6-marks-per-percentile-point line and the newly-eligible band table | 1 |
| **Medical Dialogues — Divyani Paul** | Published the revised Round 3 schedule on 1 January 2027; their readers are the newly eligible candidates | The deadline ladder and the gap checker | 2 |
| **Careers360 news desk** | Filed the category-wise old/new table on 31 December 2026 | The checker as an embeddable widget | 3 |
| **AglaSem News** | Filed the Round 3 schedule and noted MCC's notices carry no instruction for newly qualified candidates | The same gap, with the NBEMS clause 4 and 5 quotes | 4 |
| **Education Times (Times of India) — Divyansh Kumar** | Broke the MoHFW approval on 31 December 2026 | The marks-per-point derivation | 5 |
| **Indian Medical Association — Junior Doctors Network (Dr Dhruv Chauhan)** | Quoted by ThePrint on 1 January 2027 arguing a 10-percentile drop may still leave seats unfilled | The vacant-seat arithmetic and the prior-cycle comparison (95,913 additional candidates) | 6 |
| **FAIMA (Dr Manish Jangra)** | Quoted by ThePrint on the same day on where vacancies sit (pre- and para-clinical in government colleges) | Same | 6 |
| **r/IndianMedSchool, r/NEET_PG** (community threads) | The audience is literally the newly eligible candidates | A plain answer with the three numbers and the 6 January 2:00 pm deadline, no link-dropping | 7 |
| **Shiksha / CollegeDekho news desks** | Both ran the cut-off story on 31 December 2026 | The checker, offered as a widget | 8 |
| **Small exam blogs** (NEET-PG focused, under 50k monthly) | They will link a working checker they can embed | Embed snippet + the self-test strip as a trust signal | 9 |

**Outreach rule:** every email leads with the number and the date, never with the link. "NBEMS cut 10 percentile points on 31 December. At 3.6 marks a percentile point that is 36 marks off General's threshold." The link goes last.

---

## 6. Money layer

**Money page and click path**
1. Searcher lands on `/neet-pg-2026-revised-cutoff/gap-checker/` from "neet pg 2026 revised cut off" or "neet pg newly eligible round 3"
2. Reads their margin in the checker
3. Clicks the "newly eligible" band table → `/neet-pg-2026-college-prediction/` (the money page: state-wise and college-wise choice filling)
4. Registers for a counselling alert (email capture) before the 6 January 2:00 pm close
5. Affiliate or lead-gen on the prediction and choice-filling tools

**Gating:** the checker is free and ungated — it is the lead magnet. Email capture sits on the *alert* ("tell me when the Round 3 result is out on 9 January"), not on the answer.

**Sponsor / affiliate placement that does not damage trust:** none on the checker itself. A single "counselling guidance" affiliate block below the FAQ, clearly labelled, if examstatus already runs one.

**Two adjacent business ideas for the same audience**
1. A paid **choice-filling sheet** — a ₹499 PDF per state listing the seats that were vacant after Round 2, ranked by the candidate's own marks band. The data exists (MCC seat matrix); the buyer is the newly eligible candidate with 6 days to act.
2. A **counselling alert list** — a free email/WhatsApp list that fires on every MCC notice, monetised later by a counselling-consultancy lead share.

**Follow-ups that keep the page alive after the trend decays**
1. **The 9 January result page** — swap the ladder's "today" marker to the allotment result; the checker stays.
2. **The 2027 cycle page** — same URL, new notice, refreshed in December 2027 when NBEMS publishes the 2027 cut-off. This is a T3 recurring asset.
3. **The percentile-history table** — every NEET-PG qualifying percentile from 2017 to 2026, one row per year, with the notification date. That is the evergreen version of this page and it earns links every December.

---

## 7. Risk line

**Medium.** Never state that a named candidate is eligible — quote the NBEMS thresholds and the notice date, and say only NBEMS and MCC decide. Ranks are unchanged (NBEMS, 31 Dec 2026); candidature is provisional and subject to Face ID / biometric verification (notice clause 5). Attribute the ~20,000 vacancy figure to PTI via ThePrint, 1 Jan 2027, and the 12,000 / 8,000 split to official sources quoted by PTI, 25 Dec 2026. Do not print a state-wise vacancy split — none is public. Do not claim the percentile system is ending; the committee proposal is attributed to ThePrint, 1 Jan 2027. No medical, legal or eligibility advice anywhere on the page.

---

## 8. Promotion

1. Copy `index.html` to examstatus at `/neet-pg-2026-revised-cutoff/gap-checker/`.
2. Drop `<meta name="robots" content="noindex, nofollow">`.
3. Add the WebApplication + FAQPage + BreadcrumbList JSON-LD from section 4.
4. Add the URL to the examstatus sitemap; add the dated note to `/neet-pg-2026-cutoff/` pointing here.
5. Re-verify the three cut-off figures on natboard.edu.in and the Round 3 close time on mcc.nic.in the morning it ships.
6. After 6 January 2:00 pm, change the ladder's "today" marker to the allotment result and the CTA to the 9 January result page.
7. After 9 January, convert to the percentile-history page (follow-up 3) rather than deleting it.
