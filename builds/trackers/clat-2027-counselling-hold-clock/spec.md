# Build spec — CLAT UG 2027 counselling hold clock

**Slug:** `clat-2027-counselling-hold-clock`
**Build type:** `trackers` — a page holding a running number (days on hold, days to each dated milestone)
**Concept:** CLAT UG 2027 — the writ petition, the grievance committee barred from hearing the answer key, the 28 December counselling close and the 7 January first list (examstatus)
**Notion card:** https://app.notion.com/p/43cd732a925f811ba046dbac924ee370
**Target site:** `examstatus` — path `/clat/counselling-hold-2027/`
**Tier:** T0 breaking · **Score:** 39/45 · **Verdict:** BUILD NEXT (card) / shipped as the merged spine
**Built:** 2026-12-24 · **Publish by:** 2027-01-06 · **Hard stop:** 2027-02-28 (roll to the revised counselling calendar the moment the Consortium publishes one)
**Hub URL:** https://skm-lab.pages.dev/builds/trackers/clat-2027-counselling-hold-clock/

---

## 1. The forced-connection sentence

This works because `examstatus` can credibly claim the counselling clock — the dates, the hold, and the arithmetic between a disputed question and a rank — for the roughly one lakh candidates whose admission is currently frozen by a court order.

## 2. The one quotable statistic

> **Counselling has been on hold since 21 December 2026, when the Consortium told the Delhi High Court it would not proceed. The original calendar still shows registration closing on 28 December 2026 and the first allotment list on 7 January 2027 — the same day the court next hears the petitions. Five disputed questions are worth 6.25 marks, and at 95 marks that is the difference between rank 15,000 and rank 6,563.**

Every number in that sentence is in §4 with a source and a date, or computed by the page and reproduced in §5.

## 3. Page structure, section by section

| # | Section | What it does | Why it is there |
|---|---|---|---|
| 1 | Masthead | Kicker (cycle / status / as-of date), H1, dek, and a HOLD flag with its source | A reader in a WhatsApp group needs the status word and the date it was confirmed, in one glance |
| 2 | The board | Four computed tiles: days since the court bound the Consortium, days to 28 December, days to 7 January, grievance-portal state | The running number. This is what makes it a tracker rather than an article, and what earns the repeat visit |
| 3 | The dated ledger | Ten rows: every dated event, its status (done / hold begins / held / fixed / not published), and a source per row | The spine. A candidate can check any single date without reading prose |
| 4 | Five High Courts | Court, petitioner, relief sought, source. Header states these are pleas, not findings | The genuinely new fact since the last CLAT card, and the one a journalist will lift |
| 5 | The calculator | Marks in, disputed questions in; new marks, estimated rank, ranks gained, percentile, gap to the two seat lines | Purchase intent: "how many marks do I need" is the query, and the answer is arithmetic, not opinion |
| 6 | The band table | Five computed rows: rank before, rank after +6.25, places gained, ranks per mark | The table people paste into group chats. Also the AI-answer unit |
| 7 | Self-test | Twelve checks printed on page load, with pass/fail | Lets a sceptical reader verify the model without reading the script |
| 8 | Method and limits | The formula in symbols; three explicit "what this page does not claim" blocks | The section that makes it citable instead of arguable |
| 9 | FAQ | Six questions in native `<details>`, no script | FAQ schema target, and the six queries this page is built to answer |
| 10 | Sources | Eleven dated entries | Attribution hygiene |
| 11 | Footer | Build date, self-contained statement, non-affiliation line | Legal hygiene: not affiliated with the Consortium or any court |

## 4. The data table

### 4a. The dated spine

| Date | Event | Status | Source | Published |
|---|---|---|---|---|
| 6 Dec 2026 | Exam held; nearly one lakh candidates, 27 institutions | done | The Hindu | 2026-12-21 |
| 18 Dec 2026 | Final answer key and results published; Grievance Redressal Committee constituted under former SC judge M.R. Shah | done | The Hindu | 2026-12-21 |
| 20 Dec 2026 | First writ petition filed in the Delhi High Court | done | Indian Express | 2026-12-21 |
| 21 Dec 2026 | Delhi HC records the Consortium's statement that it will not proceed with counselling; binds the respondent; lists for 7 Jan 2027 | hold begins | The Hindu | 2026-12-21 |
| 22 Dec 2026 | Consortium notice: registration kept on hold as directed; Supreme Court consolidation sought | on hold | Consortium notice, via LiveLaw | 2026-12-22 |
| 24 Dec 2026, 5 pm | Grievance submission deadline; committee may not consider correctness of the final key | closing | Indian Express | 2026-12-21 |
| 28 Dec 2026 | Counselling registration was due to close | held | The Hindu | 2026-12-21 |
| 7 Jan 2027 | Delhi HC next hearing | fixed | The Hindu | 2026-12-21 |
| 7 Jan 2027 | First seat allotment list was due | held | The Hindu | 2026-12-21 |
| — | Revised counselling calendar | not published | Consortium notice | 2026-12-22 |

### 4b. The petition ledger

| Forum | Petitioner | Relief sought | Source | Published |
|---|---|---|---|---|
| Delhi HC | Vijayendra Pratap Singh, father of a minor candidate | Revision of the final key; interim stay on counselling; alleges 6.25 marks lost and a materially altered rank | Indian Express | 2026-12-21 |
| Delhi HC | An aspirant, Set C Q6, 38, 82, 88, 101 | Correction of five answers; contends keys changed after the objection window closed | Hindustan Times | 2026-12-21 |
| Delhi HC | Keshav Malpani, 12 Minutes to CLAT | Independent expert review; fresh key with explanations; fresh exam if defects are widespread | Hindustan Times | 2026-12-22 |
| Punjab & Haryana HC | A candidate's mother | Correction of four answers (Set A Q38, 44, 72, 109); revision of merit list, or expert-panel reference | Bar & Bench | 2026-12-22 |
| Patna HC | Abhishek Gunjan and two candidates | Five answers disputed; variation of up to 6.25 marks | Bar & Bench | 2026-12-22 |
| Two further HCs | Not named in the reports read | Same subject matter; Consortium told the Delhi HC that five HCs are seized of it | The Hindu / PTI | 2026-12-21 |

### 4c. The marks-to-rank anchors

All six are published points. None is invented, and none is carried over from memory.

| Marks | AIR | Source | Published | Kind |
|---|---|---|---|---|
| 109 | 466 | New Indian Express (named candidate, via law professor Virender Sindhu) | 2026-12-18 | Reported, single candidate |
| 101 | 7,147 | New Indian Express (named candidate Liyanshi Jain, Madhya Pradesh) | 2026-12-18 | Reported, single candidate |
| 100 | 8,500 | The Hindu — "around 8,500 candidates scored above 100 marks" | 2026-12-19 | Reported, aggregate |
| 96 | 13,300 | Careers360 — "at 96 marks, students have reported AIRs between 13,000 and 13,600" (midpoint) | 2026-12-18 | Reported, range |
| 95 | 15,000 | The Hindu — candidates expecting a top-5,000 rank at 95 marks received ranks around 15,000 | 2026-12-19 | Reported, social-media compilation |
| 77 | 40,000 | Careers360 — "77 marks: approximately 40,000 rank" | 2026-12-18 | Reported, approximate |

### 4d. The constants

| Constant | Value | Source | Published |
|---|---|---|---|
| Swing per disputed question | 1.25 marks | Derived: +1.00 correct − (−0.25) wrong. Cross-checked against the 6.25 marks pleaded for five questions | 2026-12-22 (Bar & Bench) / 2026-12-21 (Indian Express) |
| Candidates | "nearly one lakh" | The Hindu | 2026-12-21 |
| All-India general UG seats | 1,594 | Careers360, CLAT seat matrix from the 2026 fifth allotment list | 2026-12-18 |
| Total UG seats in the pool | 3,809 | Careers360 | 2026-12-18 |
| Objection fee | ₹500 per question | The Hindu | 2026-12-21 |
| 2026-cycle comparison (95 marks → rank 554) | Third-party reconstruction | LawPrep Tutorial compilation | 2026-12-09 |

**Do not add:** any seat count, cut-off or closing rank the owner cannot date. Do not print a closing rank as a 2027 cut-off; 2027 counselling has not produced one.

## 5. The formula, stated once, with its weights

```
swing      = 1.00 − (−0.25)                    = 1.25 marks per disputed question
newMarks   = marks + 1.25 × n                  n = questions that flip in your favour
log₁₀(AIR) = log₁₀(AIR₁) + (m − m₁) × [log₁₀(AIR₂) − log₁₀(AIR₁)] ÷ (m₂ − m₁)
percentile = (1 − AIR ÷ 100,000) × 100
gain       = rank(marks) − rank(newMarks)
seatNeed(r)= inverse of the same log-linear line
```

**Input weights.** One mark of raw score carries weight **1.00**. One disputed question carries weight **1.25 marks** — it returns 1.00 and removes a 0.25 penalty. Marks and questions are the only inputs; everything else is a constant or a published anchor. Rank is not linear in marks: the same 1.25 marks is worth about **1,290 places at 95** and about **626 places at 105**, because the ladder is fitted in log space.

**Worked sample, as printed by the shipped page.** `marks = 95`, `n = 5`:
- newMarks = 95 + 1.25 × 5 = **101.25**
- rank(95) = **15,000** (anchor, The Hindu, 2026-12-19)
- rank(101.25) = 10^(3.854124 + 0.25 × (−0.148217)) = 10^3.817076 = **6,563**
- gain = 15,000 − 6,563 = **8,437 places**; percentile 85.00%
- seat lines: rank 1,594 needs **105.40 marks**; rank 3,809 needs **102.84 marks**
- verdict printed: still **4.15 marks** short of the all-India general seat line

**Self-test, 12 checks, all passing on load:** six anchors reproduced exactly; 5 × 1.25 = 6.25; 1.00 + 0.25 = 1.25; 95→15,000 and 101→7,147; inverse round trip for rank 1,594; 101.25 → 6,562.502378; strict monotonicity from 77 to 109 in 0.5-mark steps.

## 6. Copy blocks

**H1:** Counselling is on hold. The clock is not.

**Dek:** On 21 December 2026 the Consortium of NLUs told the Delhi High Court it would not proceed with CLAT UG 2027 counselling, and Justice Jasmeet Singh recorded that statement and bound the Consortium to it. The original calendar still says registration closes on 28 December 2026 and the first allotment list lands on 7 January 2027 — the same day the court next hears the petitions. This page holds both clocks, and prices a disputed question at the 1.25 marks it is actually worth.

**Quotable line (for a journalist):** "The hold is on the court record, not in a coaching-institute rumour: counselling has been frozen since 21 December 2026, and the first allotment list that was due on 7 January 2027 now depends on a hearing that falls on the same day."

**Status flag:** `Counselling status: on hold — confirmed by the Consortium's own notice, 22 December 2026`

**Call to action (primary):** Check the dates in your own case — put your marks in and see what a corrected key is worth.
**Call to action (secondary):** The official source for every date is the Consortium's own site. This page tracks the court record, not the Consortium's inbox.

**Attribution block (must ship verbatim, adapted only for length):** Every allegation in the writ petitions is the petitioner's. The Consortium has not accepted any error in the final answer key, and no court has ruled on the merits. This page reports what was filed and what was said in court, as reported by the outlets named in the sources list.

## 7. SEO

**SEO title:** `CLAT UG 2027 Counselling On Hold | Days to 28 December & Your Rank After a Key Fix`

**Meta description (156 chars):** `CLAT UG 2027 counselling is on hold after the Delhi High Court's 21 December order. Live countdown to 28 December and 7 January, and what 1.25 marks a question is worth.`

**H1 target keyword:** `CLAT UG 2027 counselling` (the head term; the page owns the status word "on hold" that no official page uses)

**Secondary keywords the page answers in the FAQ:** `clat 2027 counselling last date`, `clat 2027 counselling stay`, `clat 2027 first allotment list date`, `clat 2027 answer key wrong questions`, `clat 2027 grievance portal`, `is 95 marks good in clat 2027`.

**Schema:** `WebApplication` + `FAQPage`, both already in the prototype as one `@graph`. On promotion add `Dataset` for the six anchors with `variableMeasured` of marks and all-India rank, `temporalCoverage` of 2026-12-06/2027-01-07, and `isBasedOn` pointing at the two anchor sources.

**Canonical:** `https://examstatus.<domain>/clat/counselling-hold-2027/`

## 8. Internal links (money path)

| Link | Where it sits | Why |
|---|---|---|
| `/clat/rank-vs-marks-2027/` | Under the calculator, first paragraph of §5 | The rank-inflation calculator this page feeds; the anchor set is shared, so the two pages corroborate each other |
| `/clat/first-allotment-2027/` | Ledger row for 7 January | The allotment board; this page supplies the "is it still happening" answer it cannot |
| `/clat/answer-key-objection-2027/` | Under the petition ledger | The objection-window page; this page is where the objection ended up |
| `/results/` | FAQ, question 1 | examstatus's result index — the money surface for the whole cluster |
| `/cutoffs/` | Calculator verdict line | Cut-off pages carry the highest intent in the cluster |
| `/alerts/` | Footer, once | The alert signup; the only conversion that survives the trend |

## 9. Outreach list, named

| Who | Why they would cite this | The one line to send |
|---|---|---|
| **LiveLaw** (law, breaking) | They have covered every hearing; this page is the only one that turns the order into dates candidates can act on | "You reported the 21 December statement. We put the 28 December and 7 January dates on one clock, with the arithmetic on 1.25 marks a question." |
| **Bar & Bench** | Published the Punjab & Haryana and Patna petitions and the 6.25-mark figure; this page is the first to price that figure in ranks | "Your 6.25-mark figure is the whole calculator: 5 × 1.25, then the published ladder." |
| **Lawctopus** (CLAT audience, daily) | Their readers are the one lakh candidates; a dated status board is a service piece, not a take | "A hold clock with a source per row, refreshed daily — free to republish with attribution." |
| **The Hindu — education desk** | Broke the court statement and the 95→15,000 rank data; the page reuses both and credits them | "We built the marks-to-rank ladder from your 19 December data; the 95 → rank 15,000 point is the anchor that makes it work." |
| **Careers360** (exam desk) | Published the seat matrix and the 96- and 77-mark points the model is fitted on | "Your seat matrix (1,594 / 3,809) is what turns a rank into a seat-line gap. Here is the page." |
| **CLATapult / CLATalogue / LegalEdge** (coaching newsletters) | Their students are asking exactly "will counselling happen"; a calculator is a better forwardable than a paragraph | "Free embed: one line of iframe, updated status flag, no signup." |
| **r/clat** and **r/Indian_Academia** | The rank-vs-marks thread is already there; the calculator answers it with arithmetic | Post the band table, not the link, then the link in the comments |
| **Virender Sindhu** (law faculty, quoted in the rank reporting) | Already publicly analysing the key; a corroborating ladder is useful to him | "Your 109 → 466 point is one of our six anchors. Does the ladder match what you are seeing?" |

## 10. AI visibility plan

- **The quotable unit:** the single sentence in §2, plus the band table. Both are self-contained, dated and computable — the shape an AI answer lifts.
- **Method paragraph:** §5, printed on the page. Answer engines quote pages that state their own formula and its limits.
- **Structured data:** `WebApplication` + `FAQPage` + `Dataset`. The `Dataset` block is what makes the six anchors extractable.
- **Crawlability:** static HTML, no client-side rendering for the text, `<details>` FAQ readable without JS. The calculator needs JS but every number it produces is also in the band table in plain HTML.
- **`llms.txt`:** add a line for this path in `examstatus`'s `llms.txt` naming the page as the dated status source for CLAT UG 2027 counselling.
- **Refresh discipline:** the hold flag carries "last confirmed" and must be re-checked daily until the Supreme Court acts or the Consortium publishes a calendar. A stale flag is worse than no flag.

## 11. Risk line

**Medium.** Live litigation across five High Courts. Every allegation is the petitioner's, attributed to the petition and to the outlet that reported it. The Consortium has not accepted any error; no court has ruled on the merits. Never state that the answer key is wrong as fact. No prediction of outcome, no named candidate, no eligibility or legal advice. The `HOLD` flag must carry its confirmation date or be removed.

## 12. Promote

Publish at `examstatus` under `/clat/counselling-hold-2027/` with the site's own style block as the template override, drop the staging `noindex`, and add the `Dataset` JSON-LD from §7. Link the five money pages in §8. **Refresh trigger:** any Supreme Court order on consolidation, a revised counselling calendar, a Delhi HC order on 7 January 2027, or a change to the 28 December / 7 January dates — edit the four `T` constants and the ledger rows, and every tile, the band table and the self-test move with them.

**Overlap resolved.** Two earlier CLAT cards exist (the answer-key/objection clock and the first-allotment board). This build is the dated spine both of them need, and it is a tracker rather than a third explainer. On promotion, the objection page and the allotment page should link up to this one and stop restating the hold.
