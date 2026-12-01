# Build spec — IIT 6,000-seat ladder

**Concept:** 6,000 new IIT seats in Robotics, Physical AI and Space — the 2027 seat map (Newsjack Pipeline card, 40/45, T1, SHIP NOW, due 5 Dec 2026)
**Type:** tool — a calculator that turns an announced capacity into a per-year, per-category, per-campus seat count
**Slug:** `iit-6000-seat-ladder`
**Target site:** examstatus
**Target path:** `/iit-6000-new-seats-2027/`
**Built:** 2026-12-01 · **Publish by:** 2026-12-05 · **Hard stop:** 2027-06-30 (the JoSAA 2027 seat matrix replaces this model)

## Why this shape, not a news post

Every outlet covered the announcement on 24–26 November 2026 with the same table: 6,000 seats, 5,000 and 1,000, split by level. Four days later India Today added the only fact that changes a student's plan — the undergraduate route is JEE, and all 6,000 seats are additional to the existing intake. Nobody has published what the numbers mean in a single year, for a single category, at a single campus.

That is the gap this page fills. It is not another announcement story; it is the arithmetic the announcement implies, with every assumption on the surface and a slider for the one number the foundation did not publish.

The page also refuses the thing every competitor page does: predict cutoffs. The card's risk line forbids it, and the honest answer is that the JoSAA 2027 matrix in June is the first real evidence.

## Page structure

1. **Masthead** — kicker `examstatus · IIT seat map 2027`; H1 in the searcher's words; standfirst carrying the three published facts (6,000 seats, 8–10 years, first cohorts 2027); a four-source freshness stamp directly under it (foundation statement 24 Nov 2026, JEE route 28 Nov 2026, NTA bulletin 24 Oct 2026, JEE Advanced date 13 Nov 2026). The stamp sits in the masthead, not the footer.
2. **Four-tile stat strip** — 6,000 total · 3,000 undergraduate · 23 IITs · live countdown to JEE Main Session 1. The fourth tile is the live number that makes the page screenshot-able.
3. **The calculator** — level, domain, category, phase-in period, year. Output: seats in your category that year, seats at your level, seats per partner IIT (÷6), seats per IIT across all 23, share of today's 18,826, full build-out capacity. A standing "not a cutoff" note pinned to the bottom of the result panel.
4. **The seat ladder** — a ten-bar chart, one per year 2027–2036, with the selected year in cobalt. The bars are what makes the ramp visible: 250 seats in year one against 2,500 at full build-out.
5. **How the number is made** — the weight table: every figure, its weight, and its source, with the two assumptions in bold.
6. **Known / not announced** — two columns. This is the section that earns the citation, because it is the only place on the web that states plainly that the host IITs and the JoSAA route are unpublished.
7. **The fixed dates** — timeline with live day counts to city slip, admit cards, Session 1, Session 2, JEE Advanced.
8. **The one decision left** — Session 1 registration closed 26 Nov 2026; Session 2 registration is the remaining action. CTA to NTA and jeeadv.ac.in.
9. **FAQ** — six questions in the searcher's words, marked up as FAQPage.
10. **Sources** — every figure, with publication and date, third-party compilations labelled as such.

## The model

| Input | Weight or rule | Source |
|---|---|---|
| Total announced seats | 6,000 | Mehta Family Foundation statement, 24 Nov 2026 |
| Domain split | Robotics & Physical AI 5,000 · Space Engineering & Technology 1,000 | Same statement |
| Level split, Robotics | B.Tech 2,500 · Master's 1,200 · PhD 1,300 | Same statement |
| Level split, Space | B.Tech 500 · Master's 300 · PhD 200 | Same statement |
| Year share of the ramp | seats(year) = level_total × (year_index ÷ phase_years), capped at level_total | **Assumption.** Foundation says "phased over eight to ten years" with no schedule. Model spreads evenly; the reader picks 8 or 10. |
| Category share | Open 7,655 · EWS 1,880 · OBC-NCL 5,071 · SC 2,818 · ST 1,402 out of 18,826 | JoSAA 2026 seat matrix, 23 IITs, compiled 7 Oct 2026. **Assumption:** new seats follow the same structure. |
| Per-campus divisor | ÷6 existing partner IITs, or ÷23 all IITs | India Today 28 Nov 2026; JoSAA 2026 |
| Baseline | 18,826 IIT seats in 2026 (18,160 in 2025) | JoSAA 2026 matrix; Telegraph India 4 Jun 2026 |

**Worked sample (the one in the reply):** B.Tech, Robotics and Physical AI, Open category, ten-year ramp, 2027.
2,500 × (1 ÷ 10) = **250 seats**; 250 × (7,655 ÷ 18,826) = 250 × 0.40662 = 101.65 → **102 seats** in the Open pool; 250 ÷ 6 = **41.7** per partner IIT; 250 ÷ 23 = **10.9** per IIT nationally; 250 ÷ 18,826 = **1.3%** of today's capacity. Switch the ramp to eight years and year one becomes 313 seats, 127 in the Open pool.

## Data table and sources

| Column | Value used | Source | Date |
|---|---|---|---|
| Total seats | ~6,000 over 8–10 years | Mehta Family Foundation | 24 Nov 2026 |
| Domain split | 5,000 / 1,000 | MFF; The Indian Express | 24 Nov 2026 |
| Level split | 2,500/1,200/1,300 and 500/300/200 | MFF; Education Times (TOI) | 24–26 Nov 2026 |
| Faculty | 120+ | MFF | 24 Nov 2026 |
| First cohorts | 2027 | MFF | 24 Nov 2026 |
| Admission route | Undergraduate admissions through JEE; all seats additional | India Today | 28 Nov 2026 |
| Host IITs | Not named; distribution pending | The Indian Express; India Today | 24 & 28 Nov 2026 |
| Existing partners | IIT Madras, Kanpur, Guwahati, Roorkee, Palakkad, Indore; 8 schools/centres; 4,000+ admissions since 2019 | Careers360 | 26 Nov 2026 |
| IIT count and seats | 23 IITs, 18,826 seats (2026), 18,160 (2025) | JoSAA 2026 matrix via MatrixEdu; Telegraph India | 7 Oct 2026 / 4 Jun 2026 |
| Category split | 7,655 / 1,880 / 5,071 / 2,818 / 1,402 | JoSAA 2026 matrix via MatrixEdu (third-party compilation) | 7 Oct 2026 |
| JEE Main 2027 Session 1 | 20, 21, 22, 23, 24 and 28 Jan 2027; city slip 30 Dec 2026; admit cards 13 Jan 2027 | NTA Information Bulletin | 24 Oct 2026 |
| JEE Main 2027 Session 2 | 2–7 Apr 2027 | NTA FAQ | 19 Nov 2026 |
| JEE Advanced 2027 | 23 May 2027, IIT Delhi; top 2.5 lakh Main candidates eligible | IIT Delhi; The Hindu | 13 Nov 2026 |

## Copy blocks

- **Headline:** 6,000 new IIT seats. Here is how many reach your course, your category and your year.
- **Subhead:** The IITs are adding about 6,000 seats in Robotics, Physical AI and Space Engineering, phased over eight to ten years, with the first cohorts in 2027. The foundation published the split by level and domain. Nobody published the year-by-year schedule, so this page shows the arithmetic and lets you move the assumption yourself.
- **Quotable line (the one a journalist lifts):** "Six thousand new IIT seats sounds like a windfall until you spread it over eight to ten years: at a ten-year ramp the first B.Tech cohort in Robotics is 250 seats nationally — 42 per campus if the six existing partner IITs host it, and 102 of those seats are in the Open category."
- **CTA:** Session 1 registration closed on 26 November 2026. Session 2 registration, opening with a separate NTA notification, is the date that still matters.
- **Freshness line:** Foundation statement read 1 December 2026 (published 24 November 2026) · JEE route confirmed 28 November 2026 · NTA bulletin dated 24 October 2026 · JEE Advanced date announced 13 November 2026.

## SEO

- **Title:** `IIT 6,000 New Seats 2027 | How Many Reach Your Course, Category and Year` (74 chars)
- **Meta description (156 chars):** `The IITs are adding about 6,000 seats in Robotics, Physical AI and Space Engineering from 2027. Work out how many seats reach your level, your category and your year.`
- **H1:** 6,000 new IIT seats. Here is how many reach your course, your category and your year.
- **Compact keywords targeted** (all UNVERIFIED — no keyword tool connected; validate in Search Console after publish): `iit robotics course 2027` · `iit 6000 new seats` · `physical ai course india` · `iit space technology btech` · `which iit for robotics` · `jee advanced 2027 new courses` · `iit new courses 2027 seats`
- **Schema:** `FAQPage` for the six questions, plus `Article` with `datePublished 2026-12-01`, `dateModified`, `author` and `publisher`; a `Dataset` block describing the seat table with the foundation as `creator` and JoSAA as the matrix source. Do not mark the calculator output up as an `Offer`.

## Internal links

| From | To | Anchor |
|---|---|---|
| This page | examstatus `/jee-main-2027-session-2/` | "JEE Main 2027 Session 2 dates" |
| This page | examstatus `/jee-advanced-2027/` | "JEE Advanced 2027, 23 May, IIT Delhi" |
| This page | examcentrenearme `/jee-main/centre/` | "find your JEE Main exam centre" |
| This page | examcentersindia home | "exam centre finder" |
| Reciprocal | examstatus JEE Main 2027 hub | "the 6,000 new IIT seats, mapped by year" |
| Reciprocal | examcentrenearme JEE city pages | same anchor, in the sidebar of the five biggest cities |

## Outreach list

| Who | Why they would cite it |
|---|---|
| Careers360 | Already covering the announcement; a per-year, per-category seat table is the missing artefact in their story. |
| Shiksha | Runs seat-matrix explainers; the ÷6 and ÷23 campus arithmetic is exactly their format. |
| CollegeDekho | Publishes "seats increased" pieces without arithmetic; this is the arithmetic. |
| Education Times (TOI) | Broke the 26 Nov explainer; the year-by-year ramp answers the question their piece left open. |
| India Today Education | Published the JEE-route clarification on 28 Nov; the next question is "how many seats in 2027". |
| Jagran Josh | Fast, high-volume exam desk; will cite a clean table with a date on it. |
| Physics Wallah and Allen JEE YouTube channels | Need a quotable number per video; "250 seats nationally in year one" is that number. |
| r/JEENEETards and r/Indian_Academia | Where the "will cutoffs fall" argument actually happens; the page answers it with an assumption slider instead of a guess. |
| Two small JEE blogs (e.g. JEE Main-focused Substack/newsletter writers) | Low-authority but ranking pages; a reciprocal link from a page that already ranks beats a high-DR page that ranks for nothing. |

## Money layer

- **Money page:** the examstatus JEE tracker (`/jee-main-2027/`) and the examcentrenearme city centre pages.
- **Click path:** calculator result → "check your exam city and centre" → examcentrenearme city page → centre-day checklist → the site's coaching/mock-test affiliate slot.
- **Gating:** free, no email. The tool is the link magnet; capture happens on the tracker page where the reader has a reason to return.
- **Sponsor placement:** one labelled slot below the FAQ for a robotics lab or a JEE mock-test series. Never inside the result panel.
- **Two adjacent offers:** a paid "which campus fits my rank" report once JoSAA 2027 publishes (June 2027); a niche newsletter that emails when any IIT announces a host campus for these programmes.

## Risk and brand safety

- **Low.** The story is an announcement, not an admission notification.
- Never predict cutoffs or rank thresholds. The page states that in the result panel and in the FAQ.
- Say plainly that host IITs, institute-wise distribution, JoSAA route, fees and eligibility are unpublished. Attribute that to the foundation and to India Today's 28 Nov 2026 report.
- Do not imply the foundation or any IIT has endorsed this page.
- Category shares are a third-party compilation of the JoSAA matrix; label it and point to josaa.admissions.nic.in.

## QA

- Opens offline with no network requests; system fonts only.
- The calculator's arithmetic is verified in Node against the printed worked sample (250 → 102 → 41.7 → 10.9 → 1.3%).
- Both themes checked; no horizontal overflow at 360px (the ladder scrolls inside its own container).
- `noindex, nofollow` stays on the staging copy and is stripped only on the production page.
