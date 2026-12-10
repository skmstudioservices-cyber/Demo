# Build spec — UPPSC result date checker

**Concept:** UPPSC PCS Prelims 2026 result is stayed — the 15 December hearing clock
**Target site:** examstatus (portfolio's exam-result tracker, Workers + D1 + cron)
**Target path:** `/uppsc-pcs-2026/result-date-checker/`
**Tier:** T0 · **Window:** 14 days · **Score:** 39/45 · **Verdict:** BUILD NEXT
**Notion card:** https://app.notion.com/p/431d732a925f811bb6c1e22afd735d0b
**Primary source:** The Hindu, 7 December 2026 — https://www.thehindu.com/news/national/uttar-pradesh/allahabad-high-court-stays-single-bench-orders-cancelling-three-uppsc-recruitment-results/article71787197.ece
**Order text as quoted:** Indian Express, 8 December 2026 — https://indianexpress.com/article/cities/lucknow/allahabad-high-court-stays-uppsc-exam-result-orders-10995932/
**Built:** 10 December 2026 · **Publish by:** 12 December 2026 · **Hard stop:** 16 December 2026

---

## 1. Why this page, this week

On 7 December 2026 a Division Bench of the Allahabad High Court stayed the three single-judge orders that had cancelled the APO-2025 prelims result, the PCS-2025 prelims result and the PCS-2024 final result. The bench went further than the appeals asked: the Commission **shall not declare any further results**, though examinations already scheduled may proceed. Day-to-day hearings start 15 December 2026.

That creates a gap no page in the portfolio fills. Every result page in the market is a "result date" page, and there is no result date. So the searcher types "uppsc pcs prelims result 2026 date", lands on a page that invents one, and is misled. The honest asset is not another date — it is a checker that tells a candidate whether the date they were given can exist at all.

**The forced-connection sentence:** This works because examstatus already holds the running record of which Indian exam results are out and which are not, so it can credibly answer "is this result out yet" for UPPSC on the day the court stopped every result.

## 2. Page structure, section by section

| # | Section | Job | Word budget |
|---|---|---|---|
| 1 | Masthead + register line | State the answer in the headline: no result can be declared until 15 December. Dated build stamp so a stale page is obvious. | 55 |
| 2 | The order, boxed | Quote the operative paragraphs verbatim with the bench, the date and two independent reports. This is the page's spine and its defamation shield. | 90 |
| 3 | Three clock cards | Days to hearing · days since exam · official result dates published (0). The third card is the punchline. | 45 |
| 4 | The checker | One date input, three preset chips, verdict band, score out of 100, arithmetic printed in mono. | 120 |
| 5 | Timeline rail | Six dated rows: exam, stay, hearing, earliest credible, latest credible. Only two are predictions and both are UPPSC's own estimate. | 130 |
| 6 | Sourced ledger | Eight rows, each with date, fact and a clickable source. | 110 |
| 7 | What would change the answer | The 15 December ruling, and an explicit statement that the page takes no view on the merits. | 85 |
| 8 | How the score is calculated | The weights, the bands, and what the number is not. | 90 |
| 9 | FAQ (draft) / footer | Six questions in the draft; footer carries the method, the hub link and the "the notice wins" line. | 70 |

Order matters: order first, arithmetic second, ledger third. A candidate who reads only the boxed order still leaves with the correct answer.

## 3. Data table

| Column | What it holds | Source | Date |
|---|---|---|---|
| exam_date | 6 December 2026, PCS Prelims 2026 | Devdiscourse (1,978 centres, 75 districts, two shifts) | 7 Dec 2026 |
| hearing_date | 15 December 2026, first day-to-day hearing | The Hindu; News On AIR; Indian Express | 7–8 Dec 2026 |
| stay_date | 7 December 2026 | The Hindu | 7 Dec 2026 |
| orders_stayed | 25 Nov (APO-2025 prelims), 27 Nov (PCS-2025 prelims), 30 Nov (PCS-2024 final) | Indian Express | 8 Dec 2026 |
| eval_fast_days | 90 — UPPSC's "around three to four months", lower bound | Hindustan Times | 8 Dec 2026 |
| eval_slow_days | 120 — upper bound | Hindustan Times | 8 Dec 2026 |
| turnout_pct | 37.33% of registered candidates, lowest in a decade | Hindustan Times | 8 Dec 2026 |
| transfer_application | UPPSC's 9 December plea to move Lucknow Bench matters to Prayagraj | LiveLaw | 9 Dec 2026 |

No column is modelled. Two are arithmetic (90 and 120 days from a published date), and both are labelled as the Commission's own estimate, not a forecast.

## 4. Copy blocks

**Headline (H1):** No UPPSC result can be declared until 15 December. Check any date you were told.

**Subhead:** The Allahabad High Court stayed three orders that had cancelled UPPSC results, and told the Commission not to declare any further result until further orders. Day-to-day hearings start 15 December 2026. Type the result date you saw online and this page tells you whether it can exist yet — and prints the arithmetic.

**The quotable line (for a journalist):** *On 10 December 2026 there was no published UPPSC result date for PCS Prelims 2026 — the Commission was barred by the Allahabad High Court from declaring any result until further orders — and a free checker now scores any circulating date out of 100 against that bar and the Commission's own three-to-four month evaluation estimate.*

**Call to action:** Get the UPPSC result alert — one email or WhatsApp message the moment an official notice appears, and nothing else.

**Risk line, printed on the page:** This page takes no view on the dispute, publishes no category-wise numbers, and does not predict a verdict.

## 5. SEO

**Title (58 chars):** `UPPSC PCS 2026 Result Date Checker | Is Your Date Real?`

Formula: `Target Keyword | Benefit or Searcher's Outcome` — target keyword "UPPSC PCS 2026 result date", benefit "is your date real".

**Meta description (154 chars):** `No UPPSC result can be declared until the 15 December hearing. Type the PCS 2026 result date you saw and get a score, with every source and date printed.`

**Compact keywords targeted:**

| Keyword | Demand evidence | Source |
|---|---|---|
| uppsc pcs prelims result 2026 date | Core head term. No volume obtained — no Search Console footprint for examstatus in the 1 Nov – 2 Dec 2026 window | Portfolio audit, 30 Nov 2026 |
| uppsc result 2026 kab aayega | Hinglish variant of the same question | Card, 9 Dec 2026 |
| uppsc prelims result high court stay | The news-shaped query, this week only | Card, 9 Dec 2026 |
| uppsc pcs result 2026 expected date | The question the checker answers | Card, 9 Dec 2026 |
| uppsc result date 15 december hearing | Dated query, highest intent this week | This build |

No third-party volume figure is printed because none was obtained. That is a gap, not an estimate — Data Collector is asked for it in the handoff.

## 6. Schema markup (JSON-LD, three blocks)

```json
{
  "@context":"https://schema.org",
  "@type":"WebApplication",
  "name":"UPPSC PCS 2026 Result Date Checker",
  "applicationCategory":"UtilitiesApplication",
  "operatingSystem":"Any",
  "isAccessibleForFree":true,
  "datePublished":"2026-12-10",
  "dateModified":"2026-12-10",
  "about":{"@type":"Thing","name":"UPPSC PCS Prelims 2026 result"},
  "offers":{"@type":"Offer","price":"0","priceCurrency":"INR"}
}
```

```json
{
  "@context":"https://schema.org",
  "@type":"FAQPage",
  "mainEntity":[
    {"@type":"Question","name":"Has UPPSC declared the PCS Prelims 2026 result?",
     "acceptedAnswer":{"@type":"Answer","text":"No. As of 10 December 2026 no result has been declared, and the Allahabad High Court has barred the Commission from declaring any further result until further orders."}},
    {"@type":"Question","name":"When is the next hearing?",
     "acceptedAnswer":{"@type":"Answer","text":"15 December 2026, listed for day-to-day hearing before the Division Bench of Justices Saumitra Dayal Singh and Swarupama Chaturvedi."}},
    {"@type":"Question","name":"When can the result realistically come?",
     "acceptedAnswer":{"@type":"Answer","text":"Not before the court rules. UPPSC told the court its post-examination evaluation takes around three to four months, which from 6 December 2026 gives a window of 6 March to 5 April 2027 — a window, not a date."}}
  ]
}
```

```json
{
  "@context":"https://schema.org",
  "@type":"Dataset",
  "name":"UPPSC PCS Prelims 2026 result-date ledger",
  "temporalCoverage":"2026-12-06/2027-04-05",
  "creator":{"@type":"Organization","name":"SKM Studio"},
  "variableMeasured":["stay date","next hearing date","evaluation window"],
  "citation":["https://www.thehindu.com/news/national/uttar-pradesh/allahabad-high-court-stays-single-bench-orders-cancelling-three-uppsc-recruitment-results/article71787197.ece","https://indianexpress.com/article/cities/lucknow/allahabad-high-court-stays-uppsc-exam-result-orders-10995932/"]
}
```

## 7. Internal links to money pages

| Anchor | Destination | Why |
|---|---|---|
| "every UPPSC result, as it is declared" | examstatus `/uppsc/` hub | The parent page the checker hangs off |
| "the PCS Prelims answer-key and score board" | examstatus `/uppsc-pcs-prelims-2026/` | Same searcher, next question |
| "other exams whose results are frozen or delayed" | examstatus `/delayed-results/` | New index page — the register this build suggests |
| "job alerts for UP state services" | examstatus alert list | The conversion page |
| "which centre was yours" | examcentrenearme | Near-me cluster cross-link, only where the city page exists |

## 8. Outreach list, named

| Who | Why they would care | Ask |
|---|---|---|
| **Jagran Josh** (education desk) | Already covering the UPPSC result date daily; a checker is a better link target than a paragraph | Link to the checker from their UPPSC result page |
| **Career Power / Adda247** (UPPSC section) | Their readers are the exact audience; they publish "expected date" pages that this page can contradict with a sourced reason | Cite the checker as the "why no date exists" reference |
| **LiveLaw** | Already reporting the transfer application; the timeline of dates is a usable exhibit | Link the dated ledger |
| **The Hindu — UP bureau** | Published the stay; a follow-up on the 15 December hearing can cite the clock | Link in the follow-up piece |
| **Hindustan Times — Lucknow** | Carried the 3–4 month evaluation figure this page rests on | Link, and correct us if the figure is wrong |
| **Sarkari Result–style aggregators** (SarkariExam, FreeJobAlert) | They republish dates without sourcing; the checker is a correction tool they can embed | Offer the embed |
| **r/UPPSC, r/UPSC, r/SarkariNaukri** (Reddit) | The audience asks this question hourly | Answer with the checker, not a date |
| **Telegram UPPSC prep channels** (e.g. UPPSC Adda, PCS Pathshala) | Highest-frequency distribution for this audience | One message with the link |

No outlet is asked to change a fact. Every ask is "here is the dated record", which is why it is safe to send from a page that takes no side.

## 9. Money layer

- **Money page:** the examstatus alert list. Click path: checker verdict → "get the alert" → email or WhatsApp signup → job-alert list → sponsored exam-notification slot.
- **Gating:** the checker is free and ungated. The alert is the gate. A candidate who has just been told their date is fake is the most motivated signup the site will ever see.
- **Placement:** one affiliate/partner block below the FAQ, for exam-prep courses, clearly marked. Nothing above the order box.
- **Two adjacent business ideas:** (a) a paid "result-stay register" API for coaching institutes that need to know which results are frozen; (b) a sponsored city page for exam-centre transport, sold to coaching hubs in Prayagraj and Lucknow.
- **Follow-ups that keep it alive:** refresh on 15 December with the actual order; convert to a cross-commission "stayed results" register; annual refresh at PCS 2027.

## 10. Risks and what the page must never do

- Never state or imply a verdict, a likely outcome, or which side is right.
- Never print category-wise candidate numbers or cutoff analysis. The single-judge order's OBC/SC/ST/EWS figures are deliberately excluded.
- Attribute every procedural claim to the order or to the report that carried it.
- The 15 December date is a *listing*, not a ruling date. Say "listed for day-to-day hearing", never "verdict on 15 December".
- If the court vacates the stay, this page is wrong within the hour. It says so, in its own words, above the fold.
