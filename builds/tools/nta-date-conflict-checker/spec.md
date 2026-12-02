# Build spec — NTA date conflict checker

**Slug:** `nta-date-conflict-checker`
**Type:** `tools` (a checker that computes)
**Concept (Notion):** The NTA date ledger — one table for the three dates NTA publishes for the same exam
**Target site:** `examcentrenearme` (primary) + `examstatus` (secondary)
**Target path:** `/nta-exam-date-conflict-checker/`
**Tier:** T1 · **Score:** 39/45 · **Verdict:** SHIP NOW · **Window:** 45 days
**Built:** 2026-12-02 · **Publish by:** 2026-12-09 · **Hard stop:** 2026-12-20
**Source trend:** NTA Examination Calendar PDF, 26 Oct 2026 — https://nta.ac.in/Download/Notice/Notice_20261026114247.pdf

---

## 1. The one-sentence pitch

NTA publishes a different exam date on its own calendar, its own bulletin and its own exam page, and nobody has put the three side by side — this page does, and it scores the disagreement.

## 2. Why this page exists (the forced-connection test)

**This works because `examcentrenearme` already answers "where is my exam centre", and a centre is useless if the candidate is planning around the wrong date.** The site's standing is exam logistics, not education policy: it holds the district-level centre pages and the travel decision that follows a date. This page is the step before it — which day do I actually book for.

## 3. Page structure, section by section

| # | Section | What is on it | Why |
|---|---|---|---|
| 1 | Headline block | H1, subhead, dateline (built date, sources-fetched date, "no prediction") | The dateline is the trust device: it says every number was read on a stated day |
| 2 | Exam switcher | Three tabs — CSIR-UGC NET (DCI 75), JEE Main S1 (59), UGC-NET (49) — each showing its score | Three exams prove this is a method, not a one-off page about one exam |
| 3 | Verdict panel | Big DCI number, band label, the sentence that states how many days are agreed, and the agreed days themselves | The answer, in the first viewport, in words a candidate can act on |
| 4 | Score breakdown | Four bars, each with its weight, its raw input and its contribution | Shows the arithmetic. A number nobody can check is a claim, not a tool |
| 5 | The ledger | Every dated source, newest first: date, source label, the dates it publishes, owner tag | This is the linkable table. A journalist can screenshot it |
| 6 | Date strip | One row per source over a shared day axis, agreed days in olive | The conflict becomes visible before a single number is read |
| 7 | "Add a fourth source" | A form: paste dates, set a date, recompute live | Proves the model generalises and keeps the page alive when NTA issues a new notice |
| 8 | The formula | The DCI equation and a worked example with live numbers substituted | The AI-visibility and journalist surface: quotable and checkable |
| 9 | What the score means | Four bands, 0–24 / 25–49 / 50–74 / 75–100, with the action for each | Turns a score into a decision |
| 10 | Method and limits | States that NTA has not reconciled the sources, that the newest notice wins, that this is a reading aid and not a probability | The legal and editorial safety rail |
| 11 | Sources | Every document with its own date and a link | Attribution, line by line |
| 12 | Centre CTA | "Now find the centre" → the city's centre page | The money step |

## 4. The data table

Four columns, every cell sourced. This is the table the build renders, and the table the spec hands to Data Collector for refresh.

| Column | Type | Where it comes from | How to refresh |
|---|---|---|---|
| Exam | text | NTA examination calendar, 26 Oct 2026 | Re-read the calendar PDF at nta.ac.in |
| Source label | text | The document's own title and its own date | Copy verbatim; never paraphrase a date |
| Published dates | list of ISO dates | The document body. Ranges expand to every calendar day covered | Re-read the document; a corrigendum replaces the set, it does not add to it |
| Owner | enum `NTA` / `You` | Who issued the document | Fixed per row |

### The rows, as built (all fetched 2 Dec 2026)

| Exam | Source | Source date | Dates published |
|---|---|---|---|
| CSIR-UGC NET Dec 2026 | Information Bulletin | 2026-10-07 | 19, 22, 27 Dec 2026 |
| CSIR-UGC NET Dec 2026 | Examination Calendar PDF | 2026-10-26 | 19, 22, 27 Dec 2026 |
| CSIR-UGC NET Dec 2026 | nta.gov.in/notices calendar | 2026-09-16 | 20–21 Dec 2026 |
| UGC-NET Dec 2026 | Public Notice (registration opens) | 2026-10-08 | 14–19 Dec 2026 |
| UGC-NET Dec 2026 | Corrigendum to Information Bulletin | 2026-10-17 | 14–18 and 21 Dec 2026 |
| UGC-NET Dec 2026 | Examination Calendar PDF | 2026-10-26 | 14–18 and 21 Dec 2026 |
| UGC-NET Dec 2026 | nta.gov.in/notices calendar | 2026-09-16 | 14–19 Dec 2026 |
| JEE (Main) 2027 S1 | nta.gov.in/exams/jee | 2026-09-16 | 22–30 Jan 2027 |
| JEE (Main) 2027 S1 | nta.gov.in/notices calendar | 2026-09-16 | 22–30 Jan 2027 |
| JEE (Main) 2027 S1 | Information Bulletin | 2026-10-24 | 20, 21, 22, 23, 24, 28 Jan 2027 |
| JEE (Main) 2027 S1 | JEE (Main) 2027 FAQ | 2026-11-13 | 20, 21, 22, 23, 24, 28 Jan 2027 |

### Computed output, as built

| Exam | Days in union | Days agreed by all | Gap | DCI |
|---|---|---|---|---|
| CSIR-UGC NET Dec 2026 | 5 | 0 | 8 days | **75** |
| JEE (Main) 2027 S1 | 11 | 4 | 10 days | **59** |
| UGC-NET Dec 2026 | 7 | 5 | 7 days | **49** |

## 5. The formula

```
DCI = 40·S + 25·G + 20·O + 15·P

S = (|union| − |intersection|) / |union|              weight 40
G = min(last − first, 14) / 14                         weight 25
O = sources whose set ≠ the newest NTA set ÷ (NTA sources − 1)   weight 20
P = 1 − min(days to first date, 60) / 60               weight 15
```

**Worked sample — CSIR-UGC NET December 2026, computed on 2 December 2026:**

- Union = {19, 20, 21, 22, 27 Dec} = 5 days. Intersection = ∅ = 0 days.
- S = (5 − 0) / 5 = 1.0000 → 40 × 1.0000 = **40.00**
- Gap = 27 Dec − 19 Dec = 8 days. G = min(8, 14) / 14 = 0.5714 → 25 × 0.5714 = **14.29**
- NTA sources = 3. Newest = calendar PDF, 26 Oct. Disagreeing = 1 (the notices page). O = 1 / 2 = 0.5000 → 20 × 0.5000 = **10.00**
- Days to 19 Dec from 2 Dec = 17. P = 1 − 17/60 = 0.7167 → 15 × 0.7167 = **10.75**
- **DCI = 40.00 + 14.29 + 10.00 + 10.75 = 75.04 → 75** ("No common ground")

## 6. Copy blocks

**H1 (SEO-facing):**
> NTA publishes the same exam date twice, and the two do not match

**Subhead:**
> A bulletin says 20 January. The exam page on the same domain says 22 January. This page lists every dated NTA source for three live exams, works out which dates every source agrees on, and scores how bad the disagreement is.

**The quotable line (for the journalist, and for the AI answer):**
> CSIR-UGC NET December 2026 has no date that both official NTA pages agree on: the calendar of 26 October 2026 says 19, 22 and 27 December; the notices page still says 20–21 December.

**CTA (primary):**
> Find the exam centre near you — enter your city and see the district centres, timings and what to carry.

**CTA (secondary, on-page):**
> Got a newer NTA notice? Paste its dates into the box above and the index recomputes.

**Footer line:**
> Formula and weights are printed above, in full. Nothing on this page is a prediction.

## 7. SEO

**Title (formula: `Target Keyword | Benefit or Searcher's Outcome`):**
`NTA exam calendar 2027 dates | Check which days every official source agrees on`

**Meta description (152 characters):**
`NTA lists three different dates for the same exam. Compare the bulletin, the calendar and the exam page side by side, and see which days they all agree on.`

**H1:** as above. **URL:** `/nta-exam-date-conflict-checker/`

**Compact keywords targeted** (no volume figure is printed for any of these — no named source was queried this run):

| Keyword | Intent | Note |
|---|---|---|
| nta exam calendar 2027 pdf | find the official document | High volume, low buying intent; the page earns the link, not the click |
| jee main 2027 exam date official | confirm before booking travel | Highest intent on the page |
| jee main session 1 20 or 22 january | the exact confusion | Near-zero volume, near-perfect match |
| ugc net december 2026 exam date | confirm before admit card | High intent, 12 days out |
| csir ugc net december 2026 19 22 27 | confirm before travel | High intent, 17 days out |
| nta notice date change | catch a revision | The repeat-visit query |

**Schema:** `WebApplication` (the tool) + `FAQPage` (the FAQ block) + `BreadcrumbList`. Markup in section 9.

## 8. Internal links (the money path)

| From | To | Anchor | Why |
|---|---|---|---|
| This page | `examcentrenearme` city pages (`/delhi/`, `/mumbai/`, `/patna/` …) | "exam centres in <city>" | The centre is the next question after the date |
| This page | `examstatus` `/jee-main-2027/` | "JEE Main 2027 application and result timeline" | Where the alerts live |
| This page | `examstatus` `/ugc-net-december-2026/` | "UGC-NET December 2026 dates and admit card" | The dated sibling page |
| `examcentrenearme` city pages | This page | "check the official exam date first" | Puts the checker one click from every centre page |
| `examstatus` exam pages | This page | "do the official dates agree?" | Same |

**Click path:** date-confusion searcher → this page → their city's centre page → travel/stay affiliate (hotel near centre, train) and the examstatus alert signup.

## 9. Schema markup

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://examcentrenearme.example/nta-exam-date-conflict-checker/#app",
      "name": "NTA date conflict checker",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "browserRequirements": "Requires JavaScript",
      "description": "Compares every dated NTA source for an exam and reports which exam dates every source agrees on.",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "datePublished": "2026-12-02",
      "dateModified": "2026-12-02"
    },
    {
      "@type": "FAQPage",
      "@id": "https://examcentrenearme.example/nta-exam-date-conflict-checker/#faq",
      "mainEntity": [
        { "@type": "Question", "name": "Why does NTA show two different dates for the same exam?",
          "acceptedAnswer": { "@type": "Answer", "text": "Different NTA documents are updated at different times and none of them is withdrawn. The examination calendar PDF dated 26 October 2026 and the examination page last reviewed 16 September 2026 carry different date sets for the same paper." } },
        { "@type": "Question", "name": "Which NTA date should I trust?",
          "acceptedAnswer": { "@type": "Answer", "text": "The newest dated document for that specific exam, and then the admit card, which carries the centre, date and shift. This page does not decide which date is correct; it shows how far apart the published dates are." } },
        { "@type": "Question", "name": "Is there any date both official NTA sources agree on for CSIR-UGC NET December 2026?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. The examination calendar dated 26 October 2026 lists 19, 22 and 27 December 2026; the notices page last reviewed 16 September 2026 lists 20 and 21 December 2026. The two sets share no date." } },
        { "@type": "Question", "name": "What is the NTA date conflict index?",
          "acceptedAnswer": { "@type": "Answer", "text": "A 0 to 100 score built from four inputs: the share of published days not agreed by every source (weight 40), the gap between the first and last published day capped at 14 days (weight 25), the number of NTA sources that differ from the newest NTA document (weight 20), and how close the exam is (weight 15)." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://examcentrenearme.example/" },
        { "@type": "ListItem", "position": 2, "name": "NTA date conflict checker" }
      ]
    }
  ]
}
</script>
```

## 10. Outreach list (named)

| Who | Why they would care | What to send |
|---|---|---|
| **The Indian Express — Education Desk** | Already covers each NTA revision separately (corrigendum story, 17 Oct 2026; CSIR schedule story, 20 Nov 2026). A side-by-side of three live conflicts is a new story for them | The CSIR finding: no shared date between two NTA pages |
| **Hindustan Times — Competitive Exams** | Broke the 16 Sep calendar ("JEE Main Session 1 from Jan 22"); their readers are now seeing 20 Jan in the bulletin | One line: the bulletin and FAQ contradict the story they published |
| **Careers360** | Runs a live UGC-NET date page and a JEE Main date page; both would link a checker that resolves the contradiction | Embed offer: free, no login, no tracking |
| **Jagran Josh** | Published the 26 Oct revised-calendar table; the conflict is downstream of their own coverage | The three-exam table as a screenshot |
| **EdexLive** | Covers NTA notices at notice-level detail; would cite the ledger for a "NTA's own pages disagree" piece | The full source list with dates |
| **Testbook / Adda247 current-affairs desks** | Their daily current-affairs posts restate NTA dates and inherit the error | The index, plus the "add a source" demo |
| **r/JEENEETards, r/UGC NET, r/IndianAcademia** | Students asking "is it 20 or 22 January" right now; the honest answer is "here is what each document says" | A plain-text answer with the table, not a link drop |
| **Quora — "JEE Main 2027 exam date"** | High-intent question that will be re-asked weekly until January | The agreed-days line as the answer body |
| **Telegram exam-alert channels (JEE Main / CSIR NET update channels)** | Fast distribution to the exact audience, and they re-post tables | A one-image card of the date strip |

Rule for every pitch: no allegation that NTA is wrong. The story is that the documents disagree and nobody has reconciled them.

## 11. Refresh plan (keeps the page alive)

1. **Weekly to 20 Dec 2026** — re-read the three NTA pages, add any new notice as a source row, update the dateline.
2. **After each exam** — move the row to a "resolved" state: which date actually ran, and whether the agreed days were the real ones. That becomes the credibility asset for the next cycle.
3. **Next cycle** — the same tool, new exam set. The DCI history across cycles is the dataset worth citing.

## 12. Risks and guardrails

- **Never say NTA is wrong.** The page reports that documents differ and that NTA has not reconciled them. That is a statement about the pages, not about the agency's competence.
- **Never predict.** No "likely date", no probability. The index measures disagreement, not likelihood.
- **Stale rows are the real risk.** A source row that is no longer current must be marked with its own date; the dateline must move whenever the data does.
- **Do not use a range as a set without expanding it.** "22–30 January" is nine days, not one.
