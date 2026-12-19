# Build spec — CLAT 2027 rank inflation calculator

**Slug:** `clat-2027-rank-inflation`
**Type:** tools (a calculator)
**Concept:** CLAT 2027 rank inflation — what one mark is worth, and which NLU a 95 actually buys (examstatus)
**Notion card:** https://app.notion.com/p/43bd732a925f8180a8d8f63cebff69f2
**Target site:** examstatus — path `/clat/rank-vs-marks-2027/`
**Tier:** T0 breaking · **Score:** 39/45 · **Verdict:** SHIP NOW
**Built:** 2026-12-19 · **Publish by:** 2026-12-22 · **Hard stop:** 2026-12-31 (roll to the revised result if one is ordered)

---

## 1. The forced-connection sentence

This works because examstatus can credibly claim the arithmetic between a mark and a rank on CLAT 2027, in a week when 8,500 candidates scored above 100 and nobody has published a ladder.

## 2. The one quotable statistic

> **One mark at 95 was worth about 1,270 ranks in CLAT 2027. In the 2026 cycle, 95 marks bought rank 554. This cycle it buys rank 15,000 — 13,406 places outside the last all-India general seat.**

Every number in that sentence is sourced in §4 and computed by the page.

## 3. Page structure, section by section

| # | Section | What it does | Why it is there |
|---|---|---|---|
| 1 | Masthead | Kicker (cycle, results date, build date), H1, dek | A journalist needs the date of the model and the date of the result in one glance |
| 2 | Calculator | Marks input (0–120, 0.25 steps), slider, seven presets, live result panel: estimated AIR, ranks per mark, percentile, 2026 rank at the same marks, inflation multiple, and a seat-line sentence | The whole reason the page exists. One input, six computed outputs, no dead controls |
| 3 | The ladder chart | SVG, rank on a log scale, marks on the line. Six published anchors plotted, model line, 1,594 seat line, the reader's position | Makes "rank inflation" visible rather than argued. Also the image a journalist screenshots |
| 4 | What one mark is worth, band by band | Nine computed rows from 80 to 112 marks: rank, marginal value of one mark, percentile, 2026 rank, gap to the seat line | The reference table people paste into group chats |
| 5 | The seat line moved 17 marks | 1,594 and 3,809 seats, marks needed this cycle vs last: 105.4 vs 88.1 for the general line, 102.8 vs 81.6 for all UG seats | The number that makes the story about seats, not feelings |
| 6 | What each NLU's last seat now costs | Ten NLUs, 2026 general closing rank, marks needed for that rank in 2027 vs 2026, and the shift | Answers "which NLU does a 95 buy" honestly — via the rank, not via a guessed cut-off |
| 7 | Self-test | Eight checks printed on load: six anchors reproduced exactly, two published claims reproduced as inequalities | Lets a sceptical reader verify the model without reading the code |
| 8 | Method and sources | The formula in words and symbols, the percentile and seat assumptions, seven dated sources, the attribution paragraph | The section that makes the page citable rather than arguable |
| 9 | FAQ | Five questions, native `<details>`, no script | FAQ schema target and the "is 95 good" query |
| 10 | Footer | Build date, self-contained statement, non-affiliation line | Trust and legal hygiene |

## 4. The data table

Marks-to-rank anchors. **All six are published points; none is invented.**

| Marks | AIR | Source | Published | Kind |
|---|---|---|---|---|
| 109 | 466 | New Indian Express (named candidate example, via law professor Virender Sindhu) | 2026-12-18 | Reported, single candidate |
| 101 | 7,147 | New Indian Express (named candidate Liyanshi Jain, Madhya Pradesh) | 2026-12-18 | Reported, single candidate |
| 100 | 8,500 | The Hindu — "around 8,500 candidates scored above 100 marks" | 2026-12-19 | Reported, aggregate |
| 96 | 13,300 | Careers360 — "at 96 marks, students have reported AIRs between 13,000 and 13,600" (midpoint) | 2026-12-18 | Reported, range |
| 95 | 15,000 | The Hindu — "many candidates expecting ranks within top 5,000 after scoring 95 marks received ranks around 15,000" | 2026-12-19 | Reported, social-media compilation |
| 77 | 40,000 | Careers360 — "77 marks: approximately 40,000 rank" | 2026-12-18 | Reported, approximate |

Comparison ladder, CLAT 2026 cycle (third-party reconstruction — labelled as such on the page):

| Marks | AIR 2026 | Source | Published |
|---|---|---|---|
| 100 | 185 | LawPrep Tutorial, "CLAT Marks vs Rank: Previous 3 Years' Comparison" | 2026-12-09 |
| 95 | 554 | same | 2026-12-09 |
| 90 | 1,224 | same | 2026-12-09 |
| 85 | 2,412 | same | 2026-12-09 |

Seats:

| Figure | Value | Source | Published |
|---|---|---|---|
| All-India general UG seats | 1,594 | Careers360, CLAT NLU seat matrix (from the CLAT 2026 fifth allotment list) | 2026-12-18 |
| Total UG seats in the CLAT pool | 3,809 | same | 2026-12-18 |
| UG seats, headline | "around 4,000" | New Indian Express | 2026-12-18 |
| Candidates appeared | "nearly one lakh" | New Indian Express | 2026-12-18 |

NLU general closing ranks, final round 2026 (third-party compilation, LawPrep Tutorial, 2026-12-09): NLSIU 120 · NALSAR 168 · WBNUJS 343 · NLU Jodhpur 364 · GNLU 398 · NLIU Bhopal 459 · RMLNLU Lucknow 799 · HNLU Raipur 806 · RGNUL Patiala 1,141 · CNLU Patna 1,235.

Context, quoted not computed: four UG and three PG answers changed in the final key (The Indian Express, 2026-12-18); provisional key released 9 December; grievance portal 5 pm 18 December to 5 pm 24 December, committee chaired by Justice M.R. Shah, notification states the committee will not consider the correctness of the final answer keys (Careers360, 2026-12-19); exam held 6 December 2026 (New Indian Express, 2026-12-18).

## 5. The formula, stated once

Rank is interpolated in log space between adjacent anchors:

```
log10(AIR) = log10(AIR1) + (m - m1) * [log10(AIR2) - log10(AIR1)] / (m2 - m1)
```

Log space, not linear: a straight line between 109→466 and 101→7,147 predicts a negative rank at 120.

The value of one mark at score *m*:

```
one_mark(m) = ( rank(m - 1) - rank(m + 1) ) / 2
```

Symmetric on purpose, so one noisy anchor cannot move the number.

Percentile = `(1 - AIR / 100000) * 100`, with 1,00,000 from the "nearly one lakh appeared" report.

Inverse (marks for a rank) is the same interpolation solved for *m*; used for the seat-line and NLU tables.

## 6. Copy blocks

**SEO title** (formula: target keyword | benefit or searcher's outcome):
`CLAT 2027 Rank vs Marks Calculator | What 95 Marks Actually Buys`

**Meta description** (154 characters):
`Type your CLAT 2027 marks. Get an estimated AIR from six published points, the ranks one more mark buys, and how far that is from 1,594 general seats.`

**H1:** One mark is worth about 1,270 ranks at 95

**Subhead (dek):** Six published marks-to-rank points, plotted on a log ladder. Type your score and the page gives you an estimated all-India rank, the ranks one more mark buys, and how far that leaves you from the 1,594 all-India general seats.

**The quotable line:** "The paper got easier and the seat did not: at 95 marks you were 13,406 places outside the last all-India general seat, where the same score sat at rank 554 a year earlier."

**Call to action:** "Check your marks against the ladder" → input focus. Secondary: "See what each NLU's last seat now costs in marks" → §6 anchor.

**Alt line for the chart:** "Estimated CLAT 2027 all-India rank against marks, on a log scale from rank 1 to rank 1,00,000, with the six published points marked."

## 7. Schema markup

Two blocks: `WebApplication` for the tool, `FAQPage` for §9. A `Dataset` block is worth adding when the anchor table is promoted to its own URL.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "CLAT 2027 rank vs marks calculator",
      "url": "https://examstatus.example/clat/rank-vs-marks-2027/",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any modern browser",
      "isAccessibleForFree": true,
      "datePublished": "2026-12-19",
      "dateModified": "2026-12-19",
      "description": "Estimates a CLAT 2027 all-India rank from marks using six published marks-to-rank points, values one mark in ranks, and compares the result with the 2026 cycle and the 1,594 all-India general seats.",
      "about": { "@type": "Thing", "name": "Common Law Admission Test 2027" }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Is 95 marks a good CLAT 2027 score?",
          "acceptedAnswer": { "@type": "Answer", "text": "On the published points it is about rank 15,000 and the 85th percentile — roughly 13,400 places outside the last all-India general seat at 1,594. The same score sat near rank 554 in the 2026 cycle." } },
        { "@type": "Question", "name": "Why is one mark worth more ranks at 77 than at 109?",
          "acceptedAnswer": { "@type": "Answer", "text": "The distribution is denser at the top. Around 8,500 candidates scored above 100 marks (The Hindu, 19 December 2026), so a mark near 105 separates a few hundred people while a mark near 77 separates more than two thousand." } },
        { "@type": "Question", "name": "Does this calculator predict CLAT cut-offs?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. It converts ranks to marks and marks to ranks. Cut-offs depend on how many candidates accept which seat in which counselling round." } }
      ]
    }
  ]
}
```

## 8. Internal links (to the money pages)

| Anchor text | Target | Why |
|---|---|---|
| CLAT 2027 result and scorecard | `/clat/result-2027/` | The page that already ranks for the result query |
| CLAT 2027 cut-off, round by round | `/clat/cutoff-2027/` | Where a rank becomes a seat decision |
| NLU-wise closing ranks | `/clat/nlu-closing-ranks/` | The table this build feeds |
| CLAT 2027 counselling schedule | `/clat/counselling-2027/` | The next dated event; keeps the page alive after the trend |
| Exam centre pages | examcentrenearme | Not for this trend — centres are irrelevant post-exam. Listed so nobody links it by habit |

## 9. Named outreach list

| Who | Why they would care | The pitch, one line |
|---|---|---|
| Careers360 education desk | Already publishing the marks-vs-rank beat and the seat matrix this model uses | "You published the seat matrix on 18 December. We turned it and six reported score points into a ladder that prints the marks needed for each NLU's closing rank." |
| LawPrep Tutorial and LegalEdge (CLAT coaching) | Both run rank predictors and both are named in the re-test coverage | "Your 2026 ladder is one of the four comparison points. Here is what the 2027 points do to it." |
| The Hindu education desk | Published the 8,500-above-100 figure and the 1-mark-shifts-1,000-ranks claim | "Your two sentences, quantified: one mark at 95 is 1,270 ranks, and 105 to 95 is 13,175." |
| New Indian Express | Carried the named candidate at 101 marks / AIR 7,147 | "Your 7,147 case is an anchor on the ladder; the page shows what 101 would have bought last year." |
| Lawctopus and CLATalogue (student publications) | Their readers are the affected cohort and they link to tools | "A calculator you can put in front of students in one line, with every source dated." |
| LiveLaw and Bar & Bench | Covering the legal challenges | "The arithmetic behind the inflation claim, with the caveat that the allegations are the candidates'." |
| r/clat and r/Indian_Academia | Where the rank comparisons are already being posted | Post the ladder as a comment answer, not a link drop |
| Pagalguy, Shiksha and CollegeDekho CLAT forums | Rank-predictor traffic, thin on method | "Here is the method, and a self-test that fails loudly if the model is wrong." |

## 10. Promotion

Publish at `examstatus` under `/clat/rank-vs-marks-2027/`, keep the page's own `<style>` block as the site's template override, carry the noindex off only on the promoted copy. Refresh trigger: any revised result, any order on the answer key, or the first counselling round — whichever comes first. On refresh, edit the six anchors at the top of the script; the ladder, both tables, the chart and the self-test all move with them.
