# Build spec — The fog window board

**Slug:** `fog-window-board`
**Type:** tools (a checker — it classifies a reading against a published minima table and counts days)
**Notion card:** [The 22 airports in DGCA's fog window](https://app.notion.com/p/434d732a925f8178896adfd2410311ec) · 38/45 · PARK · T2 · window 55 days · due 2027-01-10
**Target site:** NEW NICHE — airportnearme (not built). Interim host: `railwaystationnearme` Delhi and Mumbai pages, where the airport-to-station link is genuine.
**Target URL path:** `/delhi-airport-fog-delay-today/`
**Built:** 2027-01-01 · **Publish by:** 2027-01-10 · **Hard stop:** 2027-02-15 (the fog window closes)

---

## 1. What it is, in one sentence

A reader types the runway visual range at one of the 22 fog-response airports and the page names the approach category that reading allows, the take-off minima line it clears, and how many days of the fog season are left — from the DGCA's own tables, not from a forecast.

**The forced connection:** the portfolio's near-me template is "a place, a filter, a map, a status line", and an airport in fog is a place with a status — so the fog window is the one winter story that ends in a location.

---

## 2. Page structure, section by section

| # | Section | What is on it | Why it is there |
|---|---|---|---|
| 0 | Dateline band | Reading date (live) left; "DGCA fog window · 15 Dec 2026 – 15 Feb 2027 · not a DGCA page" right | The disclaimer belongs in the masthead, not the footer. Nobody can quote the page out of context. |
| 1 | H1 + subhead | "Can your flight land at 75 metres?" + the one-paragraph subhead | The number in the headline is the whole story: 75 m is the RVR that shut Delhi on 23 December. |
| 2 | 01 — the clock | Days left in the window (live, counted from the reader's date), day-of-window, a 62-day progress bar | Every number on the page moves with the calendar, so the page has a reason to be reopened through January. |
| 3 | 02 — the classifier | Airport select (22), RVR number field, landing/take-off toggle, sticky result panel with the category, the next band up, the take-off facility row, the season line, and an arithmetic panel | The tool. The arithmetic panel substitutes the reader's own numbers so the method can never disagree with the result. |
| 4 | 03 — the index | A weights table (RVR 0.60, season 0.40) beside the computed fog exposure index, 0–100, with its band | The one number that compresses the whole page, and it prints its own weighting so it can be argued with. |
| 5 | 04 — the list | The 22 airports, filterable by name, IATA code or state; each row loads the airport into the classifier | The linkable asset. This table is the thing a journalist cites. |
| 6 | 05 — what CAT III B means | Two paragraphs quoted from the DGCA CAR, with the paragraph numbers | The definition is the reason people search; quoting the regulation is the reason they stay. |
| 7 | 06 — the proof case | Ten dated rows from the morning of 23 December 2026, including four different delay counts from four outlets | Shows the count is unstable and the reading is not. This is the credibility block. |
| 8 | 07 — the next step | One line to the cancelled-flight refund calculator | The conversion step. Fog → cancellation → money. |
| 9 | 08 — sources | Eight numbered sources, each with a date and a URL | Non-negotiable. |
| 10 | Footer | The disclaimer restated, the design link, and the self-test strip (26 assertions, computed on load) | The page's own receipt. |

---

## 3. The data table

### 3a. The minima (the spine — DGCA's own numbers)

| Column | Value | Source | Date |
|---|---|---|---|
| Fog window start | 15 December 2026 | DGCA, quoted by Air India newsroom | 11 Dec 2026 |
| Fog window end | 15 February 2027 | DGCA, quoted by Air India newsroom; IMD at the Ministry's fog preparedness meeting (PIB) | 11 Dec 2026 / 27 Oct 2026 |
| Window length | 62 days | arithmetic | — |
| CAT I threshold | DH ≥ 200 ft, RVR ≥ 550 m | DGCA CAR Section 8, Series C, Part I, Issue II | 28 Oct 2022 |
| CAT II threshold | DH < 200 ft, RVR ≥ 300 m | same | 28 Oct 2022 |
| CAT III A threshold | DH < 100 ft or no DH, RVR ≥ 175 m | same, para 11.5.1(a) | 28 Oct 2022 |
| CAT III B threshold | DH < 50 ft or no DH, RVR 50–174 m | same, para 11.5.1(b) and Table 8 | 28 Oct 2022 |
| Lowest published CAT III B RVR | 50 m, with a fail-operational landing system | same, Table 8 | 28 Oct 2022 |
| Take-off minima ladder | 500 / 400 / 300 / 200 / 150 / 125 / 75 m by runway facility | same, Table 10 | 28 Oct 2022 |
| LVTO approval floor | No low-visibility take-off below 400 m RVR without DGCA approval | same, para 5.2 | 28 Oct 2022 |
| LVP floor | No take-off below CAT I (550 m RVR / 800 m visibility) unless low-visibility procedures are in force | same, para 5.3 | 28 Oct 2022 |

### 3b. The 22 airports

| Column | Source | Date |
|---|---|---|
| Airport name, IATA code, state | Air India Express fog-response target list, reported by New Indian Express and News18 | 12 Dec 2026 / 14 Dec 2026 |
| Fog-window status per airport | computed from the reader's date | live |

**Honesty note carried on the page:** DGCA announced the window; the 22-name list found on 1 January 2027 is the airline's, and the page says so. No DGCA-published table of 22 was found. Do not upgrade this to "DGCA's 22 airports" without the DGCA document.

### 3c. The proof case (23 December 2026, Delhi)

| Reading | Value | Time | Source | Date |
|---|---|---|---|---|
| Visibility, Palam and Noida airport | 50 m | 08:00–08:30 IST | Hindustan Times | 23 Dec 2026, 09:38 IST |
| Visibility, Palam, previous morning | 600 m | 22 Dec 2026 | Hindustan Times | 23 Dec 2026 |
| Visibility, Safdarjung | 300 m | 08:00 IST | Hindustan Times | 23 Dec 2026 |
| RVR, Palam | 75–150 m | 08:30 IST | Hindustan Times | 23 Dec 2026 |
| RVR, Noida airport | 75 m | 08:30 IST | Hindustan Times | 23 Dec 2026 |
| RVR across IGI runways | 75–175 m | morning | India Today | 23 Dec 2026, 09:33 IST |
| Delayed at IGI (Flightradar24) | 132, average 12 min | morning snapshot | Hindustan Times | 23 Dec 2026 |
| Delayed at IGI (Flightradar24) | 150+, 20+ cancelled | 11:21 IST | PTI via Telegraph India | 23 Dec 2026 |
| Delayed at IGI (Flightradar24) | 562+, 42+ cancelled | full day | The Hindu | 23 Dec 2026, 20:01 IST |
| Cancellations confirmed by airport sources | 11 | morning | The Hindu | 23 Dec 2026 |

**Data Collector job:** the per-airport CAT III ILS status for the 22. It is not in one public table. Until it exists, the page must not print a "CAT III capable: yes/no" column.

---

## 4. Copy blocks

**Headline (H1):** Can your flight land at 75 metres?

**Subhead:** India's aviation regulator calls 15 December 2026 to 15 February 2027 the fog window. Type the runway visual range at your airport and this page names the approach category that reading allows, the take-off minima line it clears, and how many days of the season are left.

**The quotable line (for a journalist, one sentence):** At 75 metres of runway visual range the DGCA's table allows a Category III B approach and nothing lower than a 125 m-rated take-off, and on 23 December 2026 that reading put 150-plus Delhi flights behind schedule by 11:21 am.

**The method paragraph (for AI answers):** The page classifies a runway visual range against the DGCA's Civil Aviation Requirements (Section 8, Series C, Part I, Issue II, 28 October 2022): 550 m and above is Category I, 300 m is Category II, 175 m is Category III A, and 50 to 174 m is Category III B. Take-off minima come from the same regulation's Table 10, which runs from 500 m with adequate visual reference in daylight to 75 m with an approved lateral guidance system. The fog exposure index is 0.60 × RVR score + 0.40 × season score, where the RVR score is 100 × clamp((550 − RVR) ÷ 500, 0, 1) and the season score is 100 × daysLeft ÷ 62.

**Call to action:** If your flight is cancelled, the refund arithmetic is a separate page — [open the cancelled-flight refund calculator](/builds/tools/dgca-cancelled-flight-refund/).

---

## 5. SEO

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Delhi airport fog delay today | Which CAT III minima your RVR clears`

**Meta description (154 characters):**
`Type the runway visual range and see which DGCA approach category it allows, the take-off minima it clears, and the days left in the 15 Dec–15 Feb fog window.`

**Compact keywords (from the card, unchanged, no volume figure claimed):**
delhi airport fog delay today · low visibility procedure delhi airport · cat iii landing minimum rvr · flight delayed due to fog delhi · which airports have fog in december · will my flight take off in fog

**Demand evidence on file:** none measured. `examstatus` has zero query impressions in Search Console for 1 Nov – 2 Dec 2026, and no portfolio site owns an airport or flight query set. A Google Trends snapshot on 23 December 2026 put "aqi" in India's trending list at the 500+ bucket from 17:20 IST, tied to the same fog story (Trends24, 23 Dec 2026) — a third-party estimate about a neighbouring query, not a volume for these phrases. **Say "no measured demand" until Search Console has a row.**

**Schema (three blocks, JSON-LD, in the head of the production page):**

```json
{"@context":"https://schema.org","@type":"WebApplication","name":"The fog window board","applicationCategory":"UtilitiesApplication","operatingSystem":"Any","url":"https://<host>/delhi-airport-fog-delay-today/","description":"Classifies a runway visual range against the DGCA's low-visibility minima and counts the days left in the 15 December 2026 to 15 February 2027 fog window.","offers":{"@type":"Offer","price":"0","priceCurrency":"INR"},"isAccessibleForFree":true}
```

```json
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
{"@type":"Question","name":"What is the DGCA fog window?","acceptedAnswer":{"@type":"Answer","text":"15 December 2026 to 15 February 2027, announced by DGCA and quoted by Air India on 11 December 2026."}},
{"@type":"Question","name":"What RVR does a CAT III B approach need?","acceptedAnswer":{"@type":"Answer","text":"A runway visual range lower than 175 m but not less than 50 m, with a decision height under 50 ft or none — DGCA CAR Section 8, Series C, Part I, Issue II, 28 October 2022, Table 8."}},
{"@type":"Question","name":"What is the minimum RVR for take-off in fog?","acceptedAnswer":{"@type":"Answer","text":"The take-off table runs from 500 m with adequate visual reference in daylight down to 75 m with an approved lateral guidance system. No low-visibility take-off below 400 m RVR is allowed without DGCA approval."}},
{"@type":"Question","name":"Which airports are in the fog plan?","acceptedAnswer":{"@type":"Answer","text":"Twenty-two, on Air India Express's fog-response list published 12 December 2026: Agartala, Amritsar, Bagdogra, Bengaluru, Bhubaneswar, Chandigarh, Dehradun, Delhi, Dibrugarh, Guwahati, Gwalior, Imphal, Jaipur, Jammu, Kolkata, Lucknow, Mangaluru, Patna, Ranchi, Srinagar, Surat and Varanasi."}}]}
```

```json
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://<host>/"},{"@type":"ListItem","position":2,"name":"Delhi airport fog delay today","item":"https://<host>/delhi-airport-fog-delay-today/"}]}
```

---

## 6. Internal links and the money path

| Link | Where | Why |
|---|---|---|
| `/builds/tools/dgca-cancelled-flight-refund/` | section 07 | The one conversion step on the page: fog → cancellation → what you are owed. |
| railwaystationnearme Delhi and Mumbai station pages | section 04, beside the airport table | The only honest host today. The airport-to-station link is real, and the station page already ranks for "station near me". |
| railwaystationnearme city pages (Lucknow, Patna, Kolkata, Jaipur, Varanasi) | same | One row per city page, same table. |
| `skmtools` audit enquiry | footer only | Weak fit; do not force it. |

**Money page:** `airportnearme` does not exist, so there is no money page today. The path the page builds is: **fog reading → cancelled flight → refund calculator → the airport page's hotel, lounge and cab lead-gen the day airportnearme is built.** Until then the asset earns links and the email list, not revenue. Say that out loud in the review.

---

## 7. Outreach list — named, with the reason

| Who | Why they would care | What to send |
|---|---|---|
| Hindustan Times Delhi desk (Saloni Bhatia) | Wrote the 23 December 09:38 IST weather story that carries the 50 m / 300 m split inside one city | The table plus the 62-day clock; the RVR-to-CAT band is the missing explainer |
| The Hindu Delhi bureau (Lavpreet Kaur) | Wrote the day-long 562-delayed count at 20:01 IST | The four-count comparison — 132 / 150+ / 562 — is a correction-shaped story |
| PTI aviation desk | Published the 11:21 IST count; wires reuse explainers | The DGCA Table 10 take-off ladder, which no outlet printed |
| India Today Delhi desk (Amit Bhardwaj) | Printed the 125 m take-off line; needs the table behind it | The full ladder from 500 m to 75 m |
| Telegraph India / My Kolkata | Ran the PTI fog story with the 32-minute average delay | The "average delay moved too" point |
| Travel Daily India and Tourism Breaking News | Trade newsletters that cover airline fog plans | The 22-airport list as a clean table |
| Aviation enthusiast forums (Indian Aviation forums, r/IndianAviation) | Will argue the CAT III B definition | The regulation's own words and paragraph numbers |
| Small travel bloggers running "Delhi fog flight" posts each December | They need a citable table, not a rewrite | A one-line embed and a link |
| IMD and PIB press desks | Publish the fog season dates every October | The season clock as an embeddable widget |

**Never** send this to an airline's press desk asking for comment. There is no allegation in it.

---

## 8. Risk line

Brand safety: low. No casualty or disaster framing; a fog delay is a schedule event, not an incident. Accuracy: moderate — **never predict a specific flight's status**, and never state that a runway is closed. A 75 m RVR reading means low-visibility procedures, not a shutdown; on 23 December departures resumed on one runway at 175 m (India Today, 23 Dec 2026). Attribute every delay and cancellation count to Flightradar24 or the airport operator **with its timestamp**, because the counts moved from 100+ to 562+ within one day. Do not name an airline as negligent. Do not print a "CAT III capable: yes/no" column until the Data Collector has a source per airport.

---

## 9. What the prototype computes (the formula, stated)

**The clock.** `daysLeft = round((2027-02-15 − today) ÷ 86 400 000)`; `dayOfWindow = round((today − 2026-12-15) ÷ 86 400 000) + 1`. Window length 62 days.

**The approach band** — a threshold lookup on the DGCA's own table: ≥550 → CAT I; ≥300 → CAT II; ≥175 → CAT III A; ≥50 → CAT III B; <50 → below the published minima.

**The take-off row** — the largest Table 10 minimum that the reading still clears: 500 / 400 / 300 / 200 / 150 / 125 / 75 m, or none below 75 m.

**The fog exposure index** — `0.60 × RVR score + 0.40 × season score`, where
`RVR score = 100 × clamp((550 − RVR) ÷ 500, 0, 1)` and `season score = 100 × daysLeft ÷ 62`.
Bands: 0–24 low, 25–49 moderate, 50–74 high, 75–100 severe. The two weights are an editorial choice made for this page, not a published model, and the page says so.

**Sample run, 1 January 2027:** RVR 75 m at Delhi → CAT III B; next band up 175 m (CAT III A), 100 m away; take-off needs the 75 m facility row; `0.60 × 95.0 + 0.40 × 72.6 = 57.0 + 29.0 = 86.0` → **index 86, severe**. Days left 45, day 18 of 62. The page's own self-test passes **26 of 26** assertions on load.
