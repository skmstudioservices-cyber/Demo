# Build spec — CAT 2026 score to percentile band

**Site:** examstatus (`https://examstatus.india-in.workers.dev`)
**Target path:** `/cat-2026-score-to-percentile/`
**Tier:** T0/T1 · **Window:** 25 days to the result, then a permanent annual page
**Verdict:** SHIP NOW · **Score:** 38/45

## Why this page exists

CAT 2026 ran today, 29 November, in three shifts. Between now and the provisional answer key (expected 1–3 December) roughly 2–3 lakh candidates will search for one thing: *what does my score mean*. Every coaching site answers with a single confident percentile. None of them can know it, because IIM Indore ranks the cohort only after normalising across shifts and sections.

The gap this page fills: **a calculator that refuses false precision.** It returns a band, prints the interpolation, names the source of every anchor, and explains IIM Indore's own rank formula in the same breath. That refusal is the linkable idea — a journalist can quote it in one sentence: "the only CAT percentile tool that tells you its own error bar."

## Page structure

1. **Header** — kicker "CAT 2026 · 29 November · three shifts", H1, one-line subhead naming the band promise.
2. **Disclaimer block** — above the fold, before any number. Says what the page is not.
3. **Input panel** — three fields (VARC, DILR, QA), live recalculation on input, no submit round trip.
4. **Result** — total marks, estimated percentile, band, and four arithmetic lines (section sum, bracketing anchors, position between them, interpolation, half-gap).
5. **Anchor table** — every anchor with its gap to the next, and the active row highlighted.
6. **Why it is a band** — IIM Indore's formula, the normalisation order (form → section → rank), and the explicit statement that no outside party knows N.
7. **Dates panel** — answer key, objection window, final key, result, each with a live day count.
8. **FAQ** — four questions, FAQPage schema.
9. **Sources footer** — four named sources with dates.

## Data table

| Column | Values | Source | Date |
|---|---|---|---|
| Overall score anchor | 26, 31, 33, 36, 42, 48, 58, 78, 90, 100, 110 | Careers360, expected Slot 1 table | 28 Nov 2026 |
| Expected percentile at anchor | 60, 70, 75, 80, 85, 90, 95, 99, 99.5, 99.9, 99.95 | Careers360 | 28 Nov 2026 |
| Marking | +3 correct, −1 incorrect, 0 unattempted and TITA | Careers360 | 28 Nov 2026 |
| Percentile method | 100 × (N − r) / N, after form and section normalisation | IIM Indore, *Normalisation of CAT scores in 2026* PDF | 26 Nov 2026 |
| Shift timings | 08:30–10:30, 12:30–14:30, 16:30–18:30 IST; 120 min, 40 min a section, no switching | Times Now | 28 Nov 2026 |
| Answer key | 1–3 Dec (expected) | Moneycontrol, Shiksha | 29 Nov 2026 |
| Response sheet and objection | 4–8 Dec; ₹1,200 per question | Careers360 | 28 Nov 2026 |
| Result | third week of December, or January 2027 | NDTV Profit, Careers360 | 28 Nov 2026 |

**One honest gap to keep visible:** the source table also lists 97th percentile at 80–85 marks, which is higher than its own 99th-percentile row (78–82). The anchor set above drops that row as out of order and the page says so. Do not quietly repair it — the inconsistency is evidence for the page's whole argument.

## Copy blocks

- **H1:** Your score, turned into a percentile band
- **Subhead:** Put your three section scores in. You get an estimated overall percentile, the band around it, and the arithmetic written out — because the exact number cannot exist until IIM Indore ranks the whole cohort.
- **Quotable line:** *"No score-to-percentile table in the market can be exact, because the percentile is computed from a rank among a cohort whose size and spread IIM Indore has not published."*
- **CTA:** Add your three scores to the examstatus CAT tracker and get the answer-key date by SMS.
- **Disclaimer:** This is not IIM Indore's percentile. IIM Indore publishes the method, not the score distribution.

## SEO

- **Title:** `CAT 2026 Score to Percentile Calculator | See Your Band Before the Answer Key` (74 chars)
- **Meta description:** `Put your VARC, DILR and QA marks in and get an estimated CAT 2026 percentile band, with the marking arithmetic and the source of every anchor shown. Not an official percentile.` (168 chars)
- **URL:** `/cat-2026-score-to-percentile/`
- **Schema:** `WebApplication` (applicationCategory: EducationalApplication, offers price 0 INR) + `FAQPage` + `Dataset` wrapper around the anchor table with `datePublished` 2026-11-29 and the Careers360 attribution.
- **AI visibility:** one quotable statistic in the first 150 words (the ±0.25 band on the 84-mark sample); a method paragraph naming the normalisation order; the anchor table as an HTML table, not an image; `llms.txt` entry with the page summary and the disclaimer sentence.

## Internal links

- examstatus CAT hub → this page (primary)
- This page → examstatus `/cat-2026-answer-key/` (build the moment the key lands)
- This page → examstatus `/cat-colleges-cutoff/` (money page, coaching and B-school affiliate)
- This page → examcentrenearme (already live, sample data) for the "which centre was I at" long tail

## Outreach list

| Who | Why they would cite it |
|---|---|
| Careers360, Shiksha, Collegedunia education desks | They publish the anchor tables this page audits; a tool that names the error bar is a defensible quote |
| r/CATpreparation, r/Indian_Academia | The band-not-number framing answers the daily "is 84 enough" post |
| Pagalguy and InsideIIM | Both run percentile-predictor threads every December |
| MBA coaching Telegram channels (IMS, TIME, CL city groups) | They need a free calculator to share the week the key drops |
| Education beat reporters at Moneycontrol and NDTV Profit | Already covering the answer-key date; a tool link fits the update story |

## Money layer

Free, no gate — the calculator is the top of the funnel. The click path: result panel → "add your score to the examstatus tracker" (email capture) → `/cat-colleges-cutoff/` where coaching and B-school affiliate sits. Two adjacent offers: a paid ₹199 "objection review" checklist for questions candidates want to challenge, and a sponsored slot for one coaching brand on the cutoff page only.
