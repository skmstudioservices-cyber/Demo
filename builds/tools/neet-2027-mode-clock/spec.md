# Build spec — NEET UG 2027: the mode decision clock

**Slug:** `neet-2027-mode-clock`
**Type:** tools (a calculator that prints its own arithmetic, plus a dated clock)
**Concept (Notion):** NEET UG 2027 — the mode decision clock: 7 to 10 days from 11 December, so a CBT-or-paper call lands by 21 December (examstatus)
**Card:** https://app.notion.com/p/433d732a925f8144b8b6c543f7af1b7b
**Tier:** T0 breaking · **Score:** 38/45 · **Verdict:** SHIP NOW
**Built:** 12 December 2026 · **Publish by:** 16 December 2026 · **Hard stop:** 21 December 2026 (the minister's own ten-day limit, counted from 11 December)
**Target site:** examstatus → `https://examstatus.pages.dev/neet-ug-2027-mode-clock/`
**Money page:** examstatus NEET notification and result page → examcentrenearme city and centre pages → bulletin-day alert signup.

---

## 1. Why this page exists, in one sentence

On 11 December 2026 the Union Education Minister put a date on the question 22.79 lakh medical aspirants are asking — a mode decision "within a week or 10 days" (Business Standard, 11 Dec 2026) — and nobody has published the arithmetic that decides it: how many computer-based centres a NEET that size actually needs.

## 2. The quotable line

> At JEE Main's own 2026 density of 198 candidates per centre-shift, one day of computer-based NEET for 22,79,000 candidates needs 5,756 centres — 316 more than the 5,440 the paper exam used in June 2026. CBT does not shrink the venue count at this scale; it changes what has to be inside each venue.

## 3. Page structure, section by section

| # | Section | What it does | Why it is there |
|---|---|---|---|
| — | Masthead | Headline carries the deadline ("the call is due by 21 December"), kicker carries the status ("mode of examination: yet to be announced"), live clock chip on the right | The searcher arrives mid-story; the first forty words must say *not decided, here is when* |
| 01 | The answer, before the calculator | The 5,756 / +316 sentence, then four tiles: centres required, gap, load per paper centre, days left | The number first, the tool second. Most visitors never scroll past this |
| 02 | The arithmetic | Five editable inputs (candidates, seats a centre, shifts a day, exam days, paper baseline) and a ledger that prints every line of the division | This is the linkable asset: it lets a journalist re-cost the exam for any candidate count or shift plan, not just today's |
| 03 | The same exam, drawn as centres | A square-per-25-centres field: grey for the paper network, red for the extra rooms | Makes 316 rooms visible in a way a sentence cannot. It is a count, not a map |
| 04 | What is actually on record | Six rows, each tagged not notified / dated window / published / not delivered / considered only, with source and date | Separates statements from decisions — the single honesty test this story demands |
| 05 | The clock | Six dated points from the 3 May exam to the 21 December limit | Gives the page a spine after the decision lands, and a slip record if it does not |
| 06 | Three answers, three costs | Paper / full CBT / choose-your-mode, each with its centre count and its failure mode | The decision's shape, so the page survives whichever way it goes |
| 07 | The numbers behind the calculator | Nine dated figures, including how the 198 is derived | The audit trail a journalist or a Reddit moderator will ask for |
| 08 | FAQ | Six questions in the searcher's own words | Schema target; wins the featured snippet and the AI answer |
| 09 | Sources | Ten dated links | Non-negotiable: the whole page is arithmetic on other people's numbers |
| — | Footer | Method paragraph, "what this page is not" | The page does arithmetic, it does not advise on preparation |

## 4. The data table

| Column | Value used | Source | Date |
|---|---|---|---|
| NEET-UG 2026 candidates | 22,79,000 | Indian Express, https://indianexpress.com/article/education/neet-ug-2026-re-exam-live-updates-analysis-guidelines-admit-cards-neet-nta-ac-in-10744090/ | 21 Jun 2026 |
| NEET-UG 2026 centres | 5,440 | CNBC-TV18 / PTI, https://www.cnbctv18.com/education/after-paper-leak-row-neet-ug-re-test-begins-with-cctv-and-jammers-nationwide-19929275.htm | 21 Jun 2026 |
| NEET-UG 2026 cities | 551 in India + 14 abroad | Indian Express (as above) | 21 Jun 2026 |
| NEET-UG 2026 rooms | 95,000, all CCTV-monitored | The Hindu BusinessLine, https://www.thehindubusinessline.com/news/education/neet-ug-re-exam-nta-says-fully-prepared-for-smooth-and-secure-conduct/article71126694.ece | 20 Jun 2026 |
| NEET-UG 2026 languages | English + 12 Indian languages | The Hindu BusinessLine (as above) | 20 Jun 2026 |
| Decision window | "within a week or 10 days" | Business Standard, https://www.business-standard.com/india-news/centre-to-decide-on-online-neet-format-in-10-days-says-pralhad-joshi-126121101266_1.html | 11 Dec 2026 |
| Notification status | mode listed as "Yet to be announced" | Times of India, https://timesofindia.indiatimes.com/education/news/neet-ug-2027-to-be-conducted-without-glitches-says-pralhad-joshi-online-exam-decision-likely-in-7-10-days/articleshow/136656874.cms | 11 Dec 2026 |
| 2027 candidate expectation | ~22 lakh, up from over 20 lakh in 2025 | Times of India (Education Times), https://www.educationtimes.com/news/centre-to-decide-on-neet-ug-2027-exam-mode-within-10-days-cbt-shift-under-review/articleshow/136675024.cms | 12 Dec 2026 |
| Nilekani task force | constituted July 2026; tenure extended to January 2027 | Business Standard (as above); Careers360, https://news.careers360.com/neet-ug-2027-cbt-centre-decision-7-10-days-union-education-minister-joshi-paper-leak-nandan-nilekani-task-force | 11–12 Dec 2026 |
| Radhakrishnan Committee | recommended CBT, and hybrid until infrastructure is ready | TOI (Education Times, 12 Dec 2026); Dainik Jagran, https://www.jagran.com/news/national-neet-ug-2027-exam-mode-pralhad-joshis-update-on-cbt-vs-pen-paper-40449643.html | 26 Nov 2026 |
| JEE Main 2026 S1 appeared | 13,04,653 | NTA press release, http://nta.ac.in/Download/Notice/Notice_20260216182125.pdf | 16 Feb 2026 |
| JEE Main 2026 S1 centres | 658 in 326 cities | NTA press release (as above) | 16 Feb 2026 |
| JEE Main 2026 S1 shifts | 10 (five days × two) | NTA press release, https://www.nta.ac.in/Download/Notice/Notice_20260420194021.pdf | 20 Apr 2026 |
| **Derived** seats per centre-shift | 13,04,653 ÷ 658 ÷ 10 = **198.3** | computed | 12 Dec 2026 |
| 2027 applications expected | from February 2027 (2026 cycle opened 8 February) | Dainik Jagran (as above) | 26 Nov 2026 |

## 5. The formula and its weights

```
capacity_per_centre = seats_per_centre × shifts_per_day × exam_days
centres_required    = ceil(candidates ÷ capacity_per_centre)
gap_vs_paper        = centres_required − paper_centres_2026
load_per_centre_shift = candidates ÷ (centres_required × shifts_per_day × exam_days)
```

| Input | Default | Weight in the result | Where the default comes from |
|---|---|---|---|
| Candidates | 2,279,000 | direct multiplier — doubling it doubles the centres | NEET-UG 2026 re-test pool, Indian Express, 21 Jun 2026 |
| Seats a centre | 198 | direct divisor — halving it doubles the centres | derived from NTA's JEE Main 2026 Session 1 numbers |
| Shifts a day | 2 | direct divisor | JEE Main 2026 pattern (9:00–12:00, 15:00–18:00) |
| Exam days | 1 | direct divisor | NEET's current single-day, single-shift format |
| Paper centres 2026 | 5,440 | baseline for the gap only; does not affect the count | CNBC-TV18 / PTI, 21 Jun 2026 |

**Sample run, stated in full:** 2,279,000 ÷ (198 × 2 × 1) = 2,279,000 ÷ 396 = 5,755.05 → **5,756 centres**; 5,756 − 5,440 = **+316** (+5.8%); load 2,279,000 ÷ (5,756 × 2) = **198.0** candidates per centre-shift. At 300 seats and one day: 3,799. Over two days: 2,878. Over three days: 1,919.

## 6. Copy blocks

**Headline (H1):** Online or offline: the call is due by 21 December

**Subhead:** On 11 December 2026 the Union Education Minister said the Centre would decide "within a week or 10 days" whether NEET-UG moves to computer-based testing. This page holds that clock, and computes what a computer-based NEET would actually need — centres, seats and shifts — from NTA's own published numbers.

**Kicker:** NTA · NEET-UG 2027 · mode of examination: yet to be announced

**The quotable line:** see section 2.

**Primary CTA:** *Tell me when the bulletin prints the mode* — one field, email, no other ask. Sits directly under the calculator, never inside it.

**Secondary CTA:** *See exam centres near you* → examcentrenearme city page.

## 7. SEO

**Title (57 characters, formula `Target Keyword | Benefit or Searcher's Outcome`):**
`NEET UG 2027 Online or Offline | The Decision Clock`

**Meta description (154 characters):**
`The government says it will decide NEET UG 2027's mode within 7-10 days of 11 December 2026. The clock, the record, and how many CBT centres 22.79 lakh candidates need.`

**H1:** Online or offline: the call is due by 21 December

**Compact keywords targeted:** neet 2027 online or offline · neet ug 2027 exam mode · neet cbt 2027 · neet 2027 computer based test · neet ug 2027 notification date · neet 2027 exam centres

**Demand evidence:** no first-party Search Console data — examstatus had zero query impressions in the 1 Nov – 2 Dec 2026 window (portfolio.md, 5 Dec 2026). No third-party volume figure was obtained; none is printed. The attention signal is publication-based: Business Standard, TOI, Education Times, Careers360, Medical Dialogues and Dainik Jagran all carried the story between 11 and 12 December 2026.

## 8. Schema

Three blocks, all valid standalone:

1. `Article` — headline, datePublished 2026-12-12, dateModified (re-emit on every refresh), author, publisher, `about` pointing at the exam, `citation` array of the ten sources.
2. `FAQPage` — the six questions in section 08, verbatim.
3. `Dataset` on the calculator block — `name` "NEET-UG 2027 computer-based centre requirement", `variableMeasured` for the five inputs, `temporalCoverage` 2026, `isBasedOn` the NTA JEE Main releases, and a `distribution` pointing at the HTML table in section 07.

Add `dateModified` to `Article` every time the clock is refreshed. If the decision lands, the page keeps the same URL and the headline changes to the decided mode.

## 9. Internal links (out)

| Anchor text | Destination | Why |
|---|---|---|
| NEET UG 2027 notification and result clock | examstatus `/neet-ug/` | The money page: this page is its upstream |
| NEET exam centres near you | examcentrenearme city pages | The near-me step after "which mode" is answered |
| NEET UG 2027 bulletin watch — February 2027 | examstatus `/neet-ug-2027-bulletin/` | Downstream, not a duplicate: that page tracks the bulletin, this one tracks the mode |
| JEE Main's two-shift day | examstatus `/jee-main-shifts/` | Shows the pattern the CBT maths borrows |
| What a 5,440-centre exam looks like | examcentrenearme `/neet-2026-centres/` | The paper baseline, as a list |

**Inbound links to add on promotion:** the NEET notification page (top of body), the examstatus homepage band, and the February bulletin page once it exists.

## 10. Outreach list

| Who | Why they would care | The one line to send |
|---|---|---|
| **Careers360** (education desk) | Published "NEET UG 2027 in CBT or not? Decision within 10 days" on 12 Dec and has no calculator | "Here is how many centres a CBT NEET needs at JEE Main's own density: 5,756, or 316 more than June." |
| **Times of India — Education Times** | Ran the 12 Dec mode story and the 11 Dec minister quotes | "The mode story has an infrastructure number in it. We computed it from NTA's JEE Main release." |
| **Medical Dialogues** | Carried the 12 Dec decision story for a practitioner audience | Same line, plus the shift/day trade-off table |
| **ThePrint education desk** | Broke the 24 Nov candidate-choice report; the arithmetic is the follow-up they did not run | "You reported the choice-of-mode option. Here is what each mode costs in centres." |
| **Dainik Jagran** | Reported the 26 Nov "three to four days" claim — the slip record is theirs to own | "The window has slipped once already; here is the dated record." |
| **r/JEENEETards and r/NEETard** | Weekly "will I get a centre near me" threads; the calculator answers them | Post the centre-field image, link in the first comment |
| **Two NEET YouTube channels (100k+ subs)** | A 90-second screen recording of the calculator is a whole video | Offer the embed, no strings |
| **Any outlet covering the Nilekani report in January 2027** | They will need the infrastructure number the moment the report lands | Pre-brief two education reporters in the last week of December |

## 11. Money layer

- **Click path:** mode query → this page → "tell me when the bulletin prints the mode" → bulletin-day page → examcentrenearme centre list → (if outstation) hotelnearme.
- **Gating:** free page, free arithmetic, email capture only on the alert. The arithmetic must stay free or it will not be cited.
- **Adjacent offers:** a ₹99 "NEET 2027 bulletin alert + nearest centre list" email tier; a clearly-labelled sponsorship slot from a coaching institute beside the centre field, never inside the ledger.
- **Follow-ups that keep it alive:** decision-day refresh (same URL); a February 2027 bulletin page; an annual "how many centres does NEET need" page that re-runs the same formula each cycle.

## 12. Risk line

Education and eligibility is a sensitive niche (brand-safety.md). The mode is quoted as "yet to be announced" and never asserted. The seven-to-ten-day window is attributed to the minister with its date and venue. No outcome is predicted, and no preparation advice is given beyond "the syllabus does not change with the mode". If the window closes with no announcement, the page records the slip instead of rolling the date forward. The 198-seat figure is labelled an estimate derived from NTA's JEE Main release, not an NTA statement about lab capacity.

## 13. Promote

Move `index.html` to examstatus `/neet-ug-2027-mode-clock/`, drop the `noindex` meta, add the three JSON-LD blocks from section 8, add the five internal links and the two inbound links, add the URL to `sitemap.xml` and `llms.txt`, and set a 21 December 2026 reminder: if no decision has landed, the update is the slip record, not a new date.
