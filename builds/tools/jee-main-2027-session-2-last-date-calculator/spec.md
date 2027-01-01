# Build spec — JEE Main 2027 Session 2 last-date calculator

**Slug:** `jee-main-2027-session-2-last-date-calculator`
**Type:** tools (a calculator)
**Target site:** examstatus
**Target URL path:** `/jee-main-2027-session-2-last-date/`
**Tier:** T2 (future-dated, date known) · **Score 37/45** · **Verdict: BUILD NEXT** (picked from the Notion Newsjack Pipeline, Draft, due 2 Jan 2027)
**Window:** 40 days · **Publish by:** 2027-01-04 · **Hard stop:** 2027-02-03 (application closes, 11:50 pm IST)
**Source trend:** NTA, JEE (Main) 2027 Information Bulletin, published 24 October 2026 — Session 2 dates at a glance (p.5), fee table (p.6) — https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/202610241890224107.pdf
**Notion card:** https://app.notion.com/p/425d732a925f811d8ac9cde74f3d9801
**Prototype:** `index.html` (this folder) — self-contained, opens offline, 30-assertion self-test passes on load.

## One-line pitch

NTA's bulletin puts the JEE Main 2027 Session 2 form at 5 January to 3 February 2027 — examstatus turns that into one page that prints the days left to every milestone and the exact fee a candidate owes on the day they read it.

## The forced-connection sentence

This works because examstatus is the portfolio's exam-deadline and result-clock site, and the Session 2 application window is the one JEE date a candidate is searching for right now.

## The trend, with dates

| Fact | Source | Date |
|---|---|---|
| Session 2 application form: 5 January 2027 to 3 February 2027 (up to 11:50 pm) | NTA JEE (Main) 2027 Information Bulletin, p.5 | 24 Oct 2026 |
| Fee must be paid successfully by 3 February 2027, 11:50 pm | same, p.5 | 24 Oct 2026 |
| Late application with an extra ₹500: 4 to 7 February 2027 (11:50 pm); the late fee is uniform for all categories | same, p.5 | 24 Oct 2026 |
| Correction in particulars: 8 to 10 February 2027 (11:50 pm) | same, p.5 | 24 Oct 2026 |
| City intimation slip 12 March 2027; admit card from 25 March 2027 | same, p.5 | 24 Oct 2026 |
| Exam: 2, 3, 4, 5, 6 and 7 April 2027 | same, p.5 | 24 Oct 2026 |
| Fee table by category, gender, papers and centre (in India / outside India) | same, p.6 | 24 Oct 2026 |
| A Session 1 applicant applies for Session 2 with the same application number; a Session 2-only candidate registers when the form opens | same, Session 2 instructions | 24 Oct 2026 |
| The Session 2 schedule is tentative; NTA says a separate public notice will follow | NTA notice of 24 Oct 2026, as summarised by NextMarks | 24 Oct 2026 |
| Session 1 exam: 20, 21, 22, 23, 24 and 28 January 2027; city slip 30 December 2026; admit card 13 January 2027 | same, p.5 | 24 Oct 2026 |
| Session 2 registration dates confirmed in the exam press on 31 Dec 2026 – 1 Jan 2027 | Shiksha (31 Dec 2026), Times Now (1 Jan 2027), PW (1 Jan 2027) | 31 Dec 2026 – 1 Jan 2027 |

## Page structure, section by section

1. **Top band** — `NTA · JEE (Main) 2027 · Session 2` / `Bulletin 24 Oct 2026` / `Ledger built 2 Jan 2027`. Every claim on the page is dated before the headline.
2. **Header** — kicker `Deadline ledger · examstatus`; H1; subhead; a four-cell strip: 5 Jan (opens) · 3 Feb (closes 11:50 pm IST) · ₹500 (late fee, 4–7 Feb) · 2–7 Apr (exam, six days). Each cell carries its bulletin page reference.
3. **Section 01 — the ledger (above the fold on desktop)** — inputs left (as-of date, category, gender, papers, centre), result right: phase pill, the big days number, a one-sentence verdict, four fact cells (payable, base fee, late fee, next milestone) and a six-step printed arithmetic block.
4. **Section 02 — the milestone calendar** — a real HTML table recomputed on every change: milestone, date(s), "from your date" state (in N days / live today, day N of M / passed N days ago), source. The live row is highlighted.
5. **Section 03 — the fee table** — two tables exactly as the bulletin prints them: centres in India and centres outside India, seven candidate rows each.
6. **Section 04 — the weights** — a five-row table: input, weight, evidence. Every weight is read off the bulletin's table; the one additive term is the flat late fee.
7. **Section 05 — says / does not say** — two columns; the linkable block for an exam-news story.
8. **Section 06 — method and sources** — the formula in prose and seven numbered sources, each with a date and a link.
9. **Section 07 — FAQ** — six `<details>` questions; the first is open.
10. **Self-test strip** — 30 assertions run on load, printed as "30 of 30 assertions passed".
11. **Footer** — built date, staging note, "this is arithmetic on published dates, not NTA advice".

## The computation

The fee is a table lookup, not a formula:

```
base   = FEE[centre][papers][category][gender]        (bulletin p.6 — the two tables on the page)
late   = 500 if 2027-02-04 <= as_of <= 2027-02-07 else 0
payable = base + late
phase  = before   if as_of <  2027-01-05
         open     if 2027-01-05 <= as_of <= 2027-02-03
         late     if 2027-02-04 <= as_of <= 2027-02-07
         correction if 2027-02-08 <= as_of <= 2027-02-10
         closed   if as_of >  2027-02-10
days(m, a) = (date(m) − date(a)) / 86,400,000   (whole dates, IST)
```

**Weights, stated plainly:** the fee table is the whole weighting.

| Input | Weight | Evidence |
|---|---|---|
| Category | General 1.00 · Gen-EWS/OBC-NCL 0.90 · SC/ST/PwD/PwBD 0.50 | ₹1,000 / ₹900 / ₹500 — one paper, male, centre in India |
| Gender | Female 0.80 × male for General, EWS and OBC; 1.00 for SC/ST/PwD and third gender | ₹800 against ₹1,000; ₹500 against ₹500 |
| Papers | 2.00 × one paper, except Gen-EWS/OBC-NCL male at 2.22 × | ₹1,000 → ₹2,000; ₹900 → ₹2,000 |
| Centre | 5.00 × for General and SC/ST; 4.50 × for Gen-EWS/OBC-NCL male | ₹1,000 → ₹5,000; ₹900 → ₹4,500 |
| Late fee | flat +₹500, every category, 4–7 Feb 2027 only | Bulletin p.5: "uniform for all categories of candidates" |

Third gender sits in the SC/ST/PwD/PwBD row of the bulletin, so the page reads that row whatever category is selected.

**Worked sample (the default state of the page, 2 January 2027):** General, male, one paper, centre in India, as of 2027-01-02.
`base = 1,000` → `late = 0` (2 Jan is outside 4–7 Feb) → `payable = 1,000 + 0 = ₹1,000` → phase `before` → days to open = 5 Jan − 2 Jan = **3** → days to close = 3 Feb − 2 Jan = **32** → days to first exam day = 2 Apr − 2 Jan = **90**.
Second sample: Gen-EWS/OBC-NCL male, two or more papers, centre in India, as of 2027-02-05 → `base = 2,000`, `late = 500`, `payable = ₹2,500`, phase `late`, days left = 7 Feb − 5 Feb = **2**.
Self-test: 30 of 30 assertions pass on load (2 Jan 2027), covering all 18 fee-table rows used by the selects, three day counts, seven phase boundaries and two late-fee dates.

## Data table — columns and sources

**Table A, the milestone calendar (hard-coded, one row per milestone):**

| Column | Source |
|---|---|
| Milestone | NTA JEE (Main) 2027 Information Bulletin, p.5 |
| Date (IST) | same, p.5 — Session 2 block |
| From your date | computed at runtime against the as-of date |
| Source | bulletin page + publication date |

**Table B, the fee table (hard-coded, 14 rows × 2 centres):** candidate category, gender, one-paper fee, two-or-more-papers fee — NTA JEE (Main) 2027 Information Bulletin, p.6, published 24 October 2026.

**Not in the table, on purpose:** centre address, shift, reporting time (admit card, 25 March 2027), the Session 2 result date, GST and gateway charges. The page says so in "does not say".

## Copy blocks

**Headline (H1):** JEE Main 2027 Session 2: the last date, the days left, and what the form costs

**Subhead:** NTA's JEE (Main) 2027 Information Bulletin, published 24 October 2026, puts the Session 2 application window at 5 January to 3 February 2027, 11:50 pm IST. Set a date, a category and a paper choice below: the ledger prints the days left to every milestone and the exact fee from the bulletin's own table.

**Quotable line (the sentence a journalist can lift):** *The JEE Main 2027 Session 2 form closes on 3 February 2027 at 11:50 pm, and the late window of 4–7 February costs a flat ₹500 more, whatever your category.*

**Call to action:** Set your as-of date and category → read the days left and the fee → open the examstatus JEE Main hub for the admit card and result clock.

**Proof line:** 30 of 30 self-test assertions pass on the built page; the arithmetic is printed under every result.

## SEO

**Title (formula `Target Keyword | Benefit or Searcher's Outcome`):**
`JEE Main 2027 Session 2 Last Date | Days Left and Form Fee Calculator`

**Meta description (154 chars):**
NTA's JEE (Main) 2027 bulletin sets Session 2 applications for 5 January to 3 February 2027. Set your date, category and papers: the ledger prints the days left and the exact fee.

**Compact keywords (from the Notion card, with demand evidence):**

| Keyword | Evidence | Status |
|---|---|---|
| jee main session 2 application form 2027 | card keyword; no keyword-tool or Search Console figure obtained on 2 Jan 2027 | UNVERIFIED |
| jee main 2027 session 2 last date | card keyword; examstatus recorded zero query impressions in the 28 Dec 2026 audit | UNVERIFIED |
| jee main session 2 registration date | card keyword | UNVERIFIED |
| jee main 2027 april session apply online | card keyword | UNVERIFIED |
| jee main session 2 correction window | card keyword | UNVERIFIED |
| jee main 2027 exam date | card keyword | UNVERIFIED |

No keyword tool is connected and examstatus has zero query impressions in the measured window (28 Dec 2026 audit). No volume figure is printed.

**Schema (JSON-LD, paste in `<head>` on the production copy):**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "JEE Main 2027 Session 2 Last Date Calculator",
      "url": "https://examstatus.pages.dev/jee-main-2027-session-2-last-date/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "datePublished": "2027-01-02",
      "isAccessibleForFree": true,
      "description": "Days left to every JEE Main 2027 Session 2 milestone and the exact application fee from the NTA Information Bulletin of 24 October 2026."
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "What is the last date for JEE Main 2027 Session 2?", "acceptedAnswer": {"@type": "Answer", "text": "3 February 2027, up to 11:50 pm IST, with the fee paid by the same time. Late applications run 4 to 7 February 2027 with an extra Rs 500. (JEE (Main) 2027 Information Bulletin, 24 October 2026, p.5.)"}},
        {"@type": "Question", "name": "When does the JEE Main 2027 Session 2 application form open?", "acceptedAnswer": {"@type": "Answer", "text": "5 January 2027. NTA says the Session 2 window will also be notified through a separate public notice."}},
        {"@type": "Question", "name": "How much is the JEE Main 2027 Session 2 application fee?", "acceptedAnswer": {"@type": "Answer", "text": "For centres in India, one paper: General male Rs 1,000, General female Rs 800, Gen-EWS/OBC-NCL male Rs 900, Gen-EWS/OBC-NCL female Rs 800, SC/ST/PwD/PwBD and third gender Rs 500. Two or more papers: Rs 2,000 General/EWS/OBC-NCL male, Rs 1,600 female, Rs 1,000 SC/ST/PwD/PwBD. Processing charges and GST extra. (Information Bulletin, 24 October 2026, p.6.)"}},
        {"@type": "Question", "name": "Do Session 1 applicants need a new application number for Session 2?", "acceptedAnswer": {"@type": "Answer", "text": "No. A Session 1 applicant applies for Session 2 with the same application number and pays the Session 2 fee during that window."}},
        {"@type": "Question", "name": "Can the form be corrected after 3 February 2027?", "acceptedAnswer": {"@type": "Answer", "text": "Only in the correction window, 8 to 10 February 2027, up to 11:50 pm, and only in the fields the bulletin permits."}},
        {"@type": "Question", "name": "When are the JEE Main 2027 Session 2 exam and admit card?", "acceptedAnswer": {"@type": "Answer", "text": "Exam on 2, 3, 4, 5, 6 and 7 April 2027. City intimation slip on 12 March 2027 and admit card from 25 March 2027."}}
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://examstatus.pages.dev/"},
        {"@type": "ListItem", "position": 2, "name": "JEE Main 2027 Session 2 last date", "item": "https://examstatus.pages.dev/jee-main-2027-session-2-last-date/"}
      ]
    }
  ]
}
```

## Internal links to money pages

- The page sits at `/jee-main-2027-session-2-last-date/` on examstatus and is the entry point to the JEE Main hub (`/jee-main/`), which carries the admit-card page (25 March 2027) and the result page — the money pages (exam-status alerts and the centre-near-me click path).
- Click path: Session 2 last-date query → this calculator → the JEE Main hub → admit card page (25 March) → result page (April).
- Link **in** on day one from: examstatus home; the existing JEE Main Session 1 card/page on examstatus; the examstatus application-status pages; the examcentrenearme JEE Main city page (`/jee-main-2027-centre/<city>/`) once the city slip lands on 12 March 2027.
- Cross-link out: examcentrenearme exam-centre pages; the JEE Main Session 1 city travel board at `builds/tools/jee-main-2027-exam-city-travel-board/`.

## Named outreach list

| Who | Why they would care |
|---|---|
| Careers360 (engineering desk) | Runs the JEE Main notification and last-date explainers all January; a days-left + fee calculator is a ready embed |
| Shiksha (engineering desk) | Published the Session 2 registration dates on 31 December 2026 — the calculator answers the follow-up question their readers ask in the comments |
| Times Now Education | Ran the Session 2 schedule piece on 1 January 2027; the fee table by category is the missing half of that story |
| NextMarks | Published the 24 October 2026 bulletin summary and flags the schedule as tentative — a dated calculator that says the same thing is a natural citation |
| Physics Wallah (news page) | Published the Session 2 registration explainer on 1 January 2027 |
| Marg-Darshan | Published the fee table with page references on 16 December 2026 — same data, no calculator |
| Adda247 / Testbook / Jagran Josh (exam desks) | Daily JEE date posts through January; they link the tool when the deadline nears |
| jeeinfo.in | A JEE-only reference site that already tracks the registration table |
| r/JEENEETards and r/JEE | The two large Indian JEE communities; "how many days left and how much is the fee" is a recurring post |
| JEE Telegram and WhatsApp channel admins | A screenshot of the result panel (days left + fee) is shareable in every group |
| Exam-prep YouTube channels (JEE calendar explainers) | A screen-recordable 20-second segment for the week before 3 February |

## Risks and the line

- The bulletin calls the Session 2 schedule tentative and promises a separate NTA public notice. Every date on the page is labelled tentative and linked to the bulletin; the page tells the reader to check jeemain.nta.nic.in on the day.
- Never state that a window is open or closed without the date arithmetic being shown — the arithmetic block does that.
- No centre address, shift or reporting time: those are on the admit card (25 March 2027).
- The fee shown is before GST and gateway charges; the page says so.
- No brand-safety issue: an exam calendar is not a tragedy, allegation or controversy.

## Promote step (Dev)

Rebuild on examstatus's own stack at `/jee-main-2027-session-2-last-date/`, keep the layout and palette (`designs/layouts/jee-main-2027-session-2-last-date/`), strip the noindex tag on the production copy only, add the schema above, add the internal links listed. Re-check all seven dates and the fee table against the bulletin (24 Oct 2026) and against the Session 2 public notice if NTA has issued one before publishing. After 3 February 2027 the page flips itself to the late window and after 10 February to closed — keep the URL and re-point the copy at Session 1 2028 when NTA announces it.
