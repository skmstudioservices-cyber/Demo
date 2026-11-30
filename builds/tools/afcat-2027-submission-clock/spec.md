# Build spec — AFCAT 01/2027 Submission Clock

- **Slug:** `afcat-2027-submission-clock`
- **Build type:** `tools` (a checker/calculator)
- **Target site:** `examcentrenearme` (primary) → `examstatus` (`/afcat/`) as the alert capture
- **Target URL path:** `/afcat-2027-submission-clock/`
- **Tier:** T2 (future-dated, date known)
- **Score:** 38 / 45 · Verdict SHIP NOW
- **Window:** 62 days at proposal; hard stop 11 December 2026, 23:30 IST (the application close). Post-deadline the page converts to an exam-day planner with a 31 January 2027 hard stop.
- **Publish by:** 2026-12-03 (the value of the page collapses after 8 December — see §7)
- **Source trend:** Indian Air Force AFCAT 01/2027 notification — https://careerairforce.gov.in/iaf-news-and-updates (11 Nov 2026)

---

## 1. Why this page exists

AFCAT 01/2027 is the only defence-officer exam inside the portfolio's 90-day window. Applications opened 12 November 2026 and shut at 23:30 IST on 11 December 2026. The exam is 31 January 2027.

The searches that follow that news are not "what is AFCAT". They are operational: *when exactly does it close, can I still edit, how many cities can I pick, am I the right age.* Those are decision searches, they arrive in a two-week spike, and no near-me site in the portfolio owns a single one of them.

`examcentrenearme` has the standing to answer the last mile of that question — which centre, how far, when to leave — because its whole product is exam centres mapped city by city. That is the forced connection: **examcentrenearme maps exam centres, and AFCAT's deadline-and-centre question is the highest-intent query its city pages cannot currently answer.**

## 2. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 0 | Masthead + stamp strip | Establish authority and the date, above the fold | Kicker, H1, standfirst, five-cell date stamp (open / close / exam / admit card / posts) |
| 1 | Live countdown | The reason to stay on the page | Days/hours/minutes to 11 Dec 2026 23:30 IST, ticking, with a closed state |
| 2 | Tool 1 — submission-risk clock | The linkable asset | 0–100 risk score from three weighted inputs, plus a start-by clock time; arithmetic printed |
| 3 | Tool 1 explainer | Make the method quotable and checkable | Weight table (T=45, D=30, P=25) with the formula in plain text |
| 4 | Tool 2 — age-band gate | Answers "am I eligible" without coaching | DOB input → three sourced DOB windows, ticked or crossed |
| 5 | Tool 3 — leave-by planner | The near-me bridge | Travel minutes + buffer → leave-at time, arrival time, late flag against the 09:00 cut-off |
| 6 | Dated reference tables | The citable spine | Key dates, fee arithmetic, exam pattern |
| 7 | 104-centre archive (collapsed) | Long-tail city queries | 2026 cycle city list, explicitly labelled last year's |
| 8 | FAQ (7 questions) | Schema + AI-answer surface | Last date, editability, city changes, age, AFSB, mode, where to apply |
| 9 | Sources | Trust | Nine dated sources |
| 10 | Footer disclaimer | Brand safety | Not affiliated; official portal only |

## 3. The data table and where every number comes from

| Field | Value | Source | Source date |
|---|---|---|---|
| Posts | 284 tentative (36 Flying, 124 GD Technical, 108 GD Non-Technical, 16 GATE) | Jagran Josh; FormSarthi | 12 Nov 2026; 20 Nov 2026 |
| Applications open | 12 Nov 2026, 11:00 IST | Jagran Josh; Times of India | 12 Nov 2026 |
| Applications close | 11 Dec 2026, 23:30 IST | SSBCrack Exams | 17 Nov 2026 |
| Exam | 31 Jan 2027 (Sunday), 10:00–12:00 | APDSC; CollegeChalo | 12 Nov 2026 |
| Admit card | 27 Jan 2027, 11:00 IST | SSBCrack Exams | 17 Nov 2026 |
| Reporting / last entry | 08:00 / 09:00 | APDSC | 12 Nov 2026 |
| Answer key window | 3 Feb 2027 10:00 – 5 Feb 2027 10:00 | CollegeChalo | 12 Nov 2026 |
| Course begins | January 2028, Air Force Academy, Dundigal | Jagran Josh | 12 Nov 2026 |
| Fee | ₹550 + 18% GST = ₹649 (arithmetic on the sourced base) | SSBCrack Exams; CollegeChalo | 17 Nov 2026 |
| Age windows (as on 1 Jan 2028) | Flying 2 Jan 2004–1 Jan 2008 · CPL holders 2 Jan 2002–1 Jan 2008 · Ground Duty 2 Jan 2002–1 Jan 2008 | SSBPsych | 12 Nov 2026 |
| Exam pattern | 100 questions, 300 marks, 2 hours, English, −1 per wrong answer | FormSarthi; SSBPsych | 20 Nov 2026; 12 Nov 2026 |
| Cities | 104 centres in the 2026 cycle; five preferences per candidate; no centre change after allotment | Jagran Josh; Careers360 | 13 Jan 2026; 11 Jan 2026 |
| City list for 2027 | **MISSING** — publishes with the city intimation slip, and the centre appears on the admit card | — | — |

**Not modelled, deliberately:** height, vision, percentage minimums. Published sources disagree — height is given as 162 cm by one outlet and 162.5 cm by another, and the 60% graduation bar was in the 01/2026 notification but absent from 02/2026. The page says so rather than picking a figure.

## 4. Copy blocks

**H1 (on-page):** The submission clock for AFCAT 01/2027 — and the hour you must start the form

**SEO title (58 chars):** `AFCAT 2027 Last Date | Will Your Form Make 11 Dec?`

**Meta description (154 chars):** `AFCAT 01/2027 closes 11 Dec at 23:30. Score your submission risk out of 100, get the exact time to start the form, check your age band and plan exam day.`

**Subhead / standfirst:** Applications close at 23:30 IST on Friday, 11 December 2026. The notification says edits are not possible after payment and withdrawal is not allowed. So the only question that matters is whether your form is finished in time.

**The quotable line (for a journalist or an AI answer):**
> A three-step form with three steps still pending needs 80 minutes of clear time before the 11 December 23:30 close — which means starting at 22:10, not 23:00.

**Call to action (primary):** Score my submission risk
**CTA (secondary, capture):** Get the admit-card and city-slip alert on WhatsApp
**CTA (tertiary, money page):** Find your exam centre city by city

## 5. Schema markup

- `WebApplication` — name, applicationCategory `UtilitiesApplication`, operatingSystem `Any`, `offers.price` 0, `isAccessibleForFree` true
- `FAQPage` — the seven FAQ questions and answers verbatim
- `BreadcrumbList` — Home → Exam centres → AFCAT 01/2027
- `Event` — the exam, `startDate` 2027-01-31T10:00:00+05:30, `eventStatus` Scheduled, `location` India. Use `Event` **only** on the exam-day variant; the application page should not carry it.
- `HowTo` for the submission checklist (optional; adds a step list to AI answers)

## 6. Internal links (in, out, and where they point)

**Into this page** — from the examcentrenearme city pages for Delhi NCR, Bengaluru, Hyderabad, Pune, Lucknow, Jaipur, Chandigarh, Guwahati, Patna and Kochi (the ten largest AFCAT city clusters), in a "Defence exams at this centre" block.

**Out of this page:**
- `/cities/` — the centre index (money page)
- `examstatus` `/afcat/` — the result and admit-card tracker (money page)
- `/exam-day-checklist/` — the generic reporting-time guide
- Official portal `afcat.edcil.co.in` (external, `rel="nofollow noopener"`)

## 7. The decay plan

The asset is worth most between 1 and 11 December. Three scheduled states:

1. **12 Nov – 8 Dec:** full tool as built. Promote now.
2. **9 Dec – 11 Dec 23:30:** the risk clock becomes the hero; the eligibility gate stays; add a "final 48 hours" banner.
3. **After 23:30 on 11 Dec:** the countdown flips to closed, the risk tool is replaced by "what happens next" (admit card 27 Jan, city slip, exam day), and the leave-by planner becomes the primary tool. Retitle to *AFCAT 01/2027 exam day: your centre, your leave-by time*. Keep the URL.

## 8. Outreach list — named, with why

| Who | Why they would link | Ask |
|---|---|---|
| **SSBCrack Exams** (ssbcrackexams.com) | Already publishes a "last date to apply" page with a manual day count; this gives them a computed clock and a citable formula | Send the formula and the 80-minute figure |
| **SSBPsych** (ssbpsych.com) | Holds the most precise eligibility tables for 01/2027 — the DOB windows on this page cite them | Offer the age-band gate as an embed |
| **NCA Academy** (ncaacademy.com) | Runs a 27 Nov update page on the same notification and links out to tools | Offer the leave-by planner for their students |
| **FormSarthi** (formsarthi.com) | Published the exam pattern; a planning tool is a natural next click | Offer a reciprocal link |
| **CollegeChalo** (collegechalo.com) | News-desk style AFCAT coverage, dates-first | Pitch the fee arithmetic and the start-by rule |
| **r/IndianDefence** and **r/IndianAirForce** | Where candidates actually ask "last date kya hai" in the final week | Answer, don't spam: one comment with the computed start-by time |
| **Defence aspirant Telegram channels** (e.g. AFCAT preparation groups) | The final-week audience | One post, the start-by table |
| **Careers360 defence desk** | Maintains the AFCAT city-slip page and needs a centre-planning tool | Data offer on the 104-centre archive |

## 9. AI visibility plan

- **The one quotable statistic:** the 80-minute, start-by-22:10 rule for a three-step-pending form. It is original, arithmetic, and repeatable.
- **Method paragraph:** keep §3 of the page ("How the score is built") in plain text, not an image — it is what an AI answer will lift.
- **Table:** the key-dates table stays a real `<table>` with a dated source column.
- **Schema:** `WebApplication` + `FAQPage` + `BreadcrumbList`.
- **Crawlability:** the tool must render its default state server-side or pre-hydration so a crawler sees a number, not a blank. Ship a static default risk value in the HTML and let JS overwrite it.
- **`llms.txt`:** add a line for `/afcat-2027-submission-clock/` with the one-sentence description and the formula, once the page is live on the target site.

## 10. Money layer

- **Click path:** search → risk clock → "find your centre city" → `/cities/` city page → hotel and travel affiliate blocks.
- **Gating:** free, no email. The alert capture is a soft secondary CTA — the risk score must be visible without it, because a gated score is not linkable.
- **Follow-ups that keep it alive:** (a) admit-card and city-slip tracker on 27 Jan 2027; (b) AFCAT 02/2027 refresh in May 2027 with the same URL pattern and a new slug; (c) a standing "defence exam centre calendar" hub that links every defence exam the portfolio covers.
- **Two adjacent paid ideas:** a ₹99 "centre-distance report" for candidates travelling from another state; a sponsored slot for verified AFSB-preparation coaches — **not** on this page (defence recruitment, see risk), only on a separate commercial page.

## 11. Risk line

Low. Defence recruitment. Publish only dates that the notification or a dated report carries, never coach, never predict cut-offs or selection, and never place a coaching affiliate on the page. State plainly that the page is not affiliated with the Indian Air Force. Every DOB window is attributed to the outlet that published it, and the percentage-minimum conflict is disclosed rather than resolved by guesswork.

## 12. Remaining work, in order

1. **Data Collector** — re-verify all nine dates against the notification PDF on `afcat.edcil.co.in` before promotion; the build currently rests on secondary reports. Due 2 Dec 2026.
2. **Data Collector** — on 27 January 2027, pull the 2027 city list the day the city intimation slip publishes, and replace the 2026 archive.
3. **Design** — adapt the paper-and-navy tokens in `designs/layouts/afcat-2027-submission-clock/` to the examcentrenearme stack; keep the printed-arithmetic block, it is the trust device.
4. **Dev** — publish to `examcentrenearme` at `/afcat-2027-submission-clock/`, strip `noindex, nofollow` on the production copy only, add the schema in §5, and add the reciprocal links from the ten city pages in §6.
