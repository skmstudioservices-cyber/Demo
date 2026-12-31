# Build spec — JEE Main 2027 Session 1 exam city travel board

**Slug:** `jee-main-2027-exam-city-travel-board`
**Type:** tools (a calculator)
**Target site:** examcentrenearme
**Target URL path:** `/jee-main-2027-exam-city-travel-board/`
**Tier:** T2 (future-dated, date known) · **Score 38/45** · **Verdict: SHIP NOW**
**Window:** 14 days · **Publish by:** 2027-01-01 · **Hard stop:** 2027-01-13 (admit card day)
**Source trend:** NTA released the JEE Main 2027 Session 1 city intimation slip on 30 December 2026 — The Indian Express live blog, updated 30 Dec 2026 21:00 IST — https://indianexpress.com/article/education/jee-main-2027-city-intimation-slip-out-live-updates-session-1-download-link-jeemain-nta-nic-in-11026493/
**Prototype:** `index.html` (this folder) — self-contained, opens offline, 16-assertion self-test passes.

## One-line pitch

NTA opened the JEE Main 2027 Session 1 city intimation slip on 30 December 2026 — examcentrenearme turns the allotted city and date into "how far is your exam city, and what time must you leave home".

## The forced-connection sentence

This works because examcentrenearme already holds the exam-centre page shape (a shipped AFCAT 01/2027 centre-distance shell) and the 30 December slip is the date its audience starts typing the city name.

## The trend, with dates

| Fact | Source | Date |
|---|---|---|
| NTA released the JEE Main 2027 Session 1 advance city intimation slip at jeemain.nta.nic.in | The Indian Express live blog | 30 Dec 2026 |
| 14,20,542 candidates registered for Session 1 | NTA notice, reported by The Indian Express | 30 Dec 2026 |
| Exam days: 20, 21, 22, 23, 24 and 28 January 2027; Paper 1 in two shifts (9 am–12 noon, 3–6 pm) | Business Standard | 30 Dec 2026 |
| Admit card on 13 January 2027 | Shiksha | 30 Dec 2026 |
| Slip carries application number, name, parents' names, gender, DOB, category, paper, allotted date, allotted city and state, medium | Business Standard | 30 Dec 2026 |
| Slip does NOT carry centre address, shift or reporting time — those are on the admit card | The Economic Times | 30 Dec 2026 |
| The slip cannot be used to enter the examination centre | The Indian Express | 30 Dec 2026 |
| Candidates reported link-1 errors; NTA had two official links active | Shiksha | 30 Dec 2026 |
| Helpline 011-40759000, 011-69227700, 18001804747; jeemain@nta.ac.in | NTA JEE (Main) 2027 FAQ (PDF) | read 31 Dec 2026 |
| City-centre coordinates for 82 Indian cities | Hindustan Times Labs `india_cities.csv` | read 31 Dec 2026 |
| "jee mains city intimation slip 2027": 50,000+ searches, +900% in 24 hours | groundsocial.dev Google Trends India dataset — **third-party estimate** | 30 Dec 2026 |

## Page structure, section by section

1. **Top band** — `NTA · JEE (MAIN) 2027 · SESSION 1` / `City intimation slip: 30 Dec 2026` / `Board built 31 Dec 2026`. The reader is told the date of every claim before anything else.
2. **Header** — kicker `Exam City Travel Board · examcentrenearme`; H1; subhead; a four-cell stamp strip: 14,20,542 registered · 6 exam days · 13 Jan 2027 admit card · 20 Jan 2027 first paper. Every cell carries its own source line.
3. **Section 01 — the board (above the fold on desktop)** — inputs on the left, result ticket on the right. Inputs: home city (82-city select), exam city from the slip (82-city select), exam date (the six Session 1 dates), shift (Shift 1 / Shift 2 / "not on my slip yet — show both"), plus a collapsed *Assumptions* panel with the four editable weights. Result: route strip (home — distance — exam city), a large leave-by clock, a band pill, a one-sentence verdict, and a printed arithmetic block (six numbered steps).
4. **Section 02 — the ten exam cities nearest your home city** — a real HTML table recomputed on every input change: rank, city, state, straight-line km, road km, travel time, band.
5. **Section 03 — what the city slip says and what it does not** — two columns, the "says" list sourced to Business Standard, the "does not say" list sourced to The Economic Times and The Indian Express; the two official NTA links and the helpline.
6. **Section 04 — the 82-city coordinate table** — inside a `<details>`; city, state/UT, latitude, longitude, sourced to Hindustan Times Labs.
7. **Section 05 — method and sources** — the formula in prose, the assumption defaults, then nine numbered sources, each with a date and a link.
8. **Section 06 — FAQ** — seven `<details>` questions; the first is open.
9. **Self-test strip** — 16 assertions run on load and printed as "16 of 16 assertions passed".
10. **Footer** — built date, staging note, "this is a distance and timing calculator, not NTA advice".

## The computation

Great-circle distance on a sphere of radius **R = 6,371 km**:

```
a = sin²(Δφ/2) + cos φ₁ · cos φ₂ · sin²(Δλ/2)
d = 2R · atan2(√a, √(1−a))
road_km      = d × road_factor            (default 1.25)
travel_min   = road_km ÷ speed_kmh × 60   (default 55 km/h)
report_by    = shift_start − report_before_min   (default 60 min)
leave_by     = report_by − travel_min − arrival_buffer_min   (default 60 min)
band         = local if d ≤ 150 km · same-day long if 150 < d ≤ 400 km · overnight if d > 400 km
overnight    = leave_by < 05:00
```

**Weights, stated plainly:** the road factor is 1.25 (weight on the straight line); the average speed is 55 km/h (weight on the road distance); the report-before and arrival-buffer allowances are 60 minutes each; the band thresholds are 150 km and 400 km; the overnight cut-off is 05:00. The four editable ones are labelled assumptions in the page — NTA publishes the reporting time only on the admit card.

**Worked sample (the default state of the page):** Patna (25.5983, 85.1351) → Ranchi (23.3513, 85.3076), Shift 1 (9:00 am), 20 January 2027.
`d = 250.46 km` → `road = 250.46 × 1.25 = 313.07 km` → `travel = 313.07 ÷ 55 × 60 = 341.5 min (5h 42m)` → `report-by = 09:00 − 60 = 08:00` → `leave-by = 08:00 − 341.5 − 60 = 01:18 (the night before)` → band: 250.46 km = same-day long → overnight flag: true. Shift 2 leave-by: 07:18 the same day.

## Data table — columns and sources

**Table A, the distance board (computed at runtime):**

| Column | Source |
|---|---|
| Home city / Exam city | user selects from the 82-city table |
| Latitude, Longitude | Hindustan Times Labs `india_cities.csv` (github.com/HindustanTimesLabs/shapefiles), read 31 Dec 2026 |
| Straight-line km | haversine, R = 6371 km |
| Road km | straight-line × 1.25 (assumption, editable) |
| Travel time | road km ÷ 55 km/h (assumption, editable) |
| Band | thresholds 150 km / 400 km (page rule) |

**Table B, the dated facts (hand-built, every row sourced):** exam days, admit card date, registered count, slip contents, slip exclusions, link behaviour, helpline — sources and dates as in the table above.

**Not in the table, on purpose:** the exam-centre list. NTA has not published Session 1 centre addresses (the admit card of 13 January 2027 carries them). The page says so rather than guessing a centre.

## Copy blocks

**Headline (H1):** Your JEE Main 2027 exam city is on the slip. Here is how far it is — and when you must leave.

**Subhead:** NTA released the Session 1 advance city intimation slip on 30 December 2026 at jeemain.nta.nic.in. The slip names your exam city and your exam date. Pick both below, add the city you will travel from, and the board returns the distance, the travel band and the leave-by clock for both shifts.

**Quotable line (the sentence a journalist can lift):** *NTA's JEE Main 2027 Session 1 city slip names the exam city for 14,20,542 registered candidates; a straight-line distance from your home city tells you whether it is a same-day trip or an overnight stay.*

**Call to action:** Pick your exam city from the slip → read your leave-by time → open the examcentrenearme city page for that city.

**Proof line:** 16 of 16 self-test assertions pass on the built page; the arithmetic is printed under every result.

## SEO

**Title (formula `Target Keyword | Benefit or Searcher's Outcome`):**
`JEE Main 2027 Exam City Slip | Distance, Travel Time and Leave-By Clock`

**Meta description (155 chars):**
NTA released the JEE Main 2027 Session 1 city intimation slip on 30 December 2026. Pick your home city and the exam city on your slip: straight-line distance, road-time estimate, travel band and the leave-by clock for both shifts.

**Compact keywords (with demand evidence):**

| Keyword | Evidence | Status |
|---|---|---|
| jee main 2027 city intimation slip | Google Trends India 30 Dec 2026: 50,000+ searches, +900% in 24 h — groundsocial.dev dataset, third-party estimate | UNVERIFIED (third-party estimate) |
| jee main 2027 exam city | same trend cluster | UNVERIFIED |
| jee main 2027 city slip download link | same trend cluster | UNVERIFIED |
| jee main admit card 13 january 2027 | next dated beat in the NTA chain | UNVERIFIED |
| jee main 2027 exam date 20 january | NTA notice dates | UNVERIFIED |
| exam centre near me | examcentrenearme head term; site has no Search Console impressions yet | UNVERIFIED |

No keyword tool is connected and examcentrenearme has zero query impressions in the 1 Nov – 2 Dec 2026 Search Console window. No volume figure is printed except the labelled third-party estimate.

**Schema (JSON-LD, paste in `<head>` on the production copy):**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "JEE Main 2027 Exam City Travel Board",
      "url": "https://examcentrenearme.pages.dev/jee-main-2027-exam-city-travel-board/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "datePublished": "2026-12-31",
      "isAccessibleForFree": true,
      "description": "Distance, travel band and leave-by clock for the JEE Main 2027 Session 1 exam city printed on the NTA city intimation slip."
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "Is the JEE Main 2027 city intimation slip the admit card?", "acceptedAnswer": {"@type": "Answer", "text": "No. The city slip names the allotted exam city and exam date. The admit card, due 13 January 2027, carries the centre address, shift and reporting time and is the only document that admits you to the exam hall."}},
        {"@type": "Question", "name": "When is the JEE Main 2027 Session 1 admit card?", "acceptedAnswer": {"@type": "Answer", "text": "13 January 2027, per Shiksha's report of 30 December 2026. Download it from jeemain.nta.nic.in."}},
        {"@type": "Question", "name": "What are the JEE Main 2027 Session 1 exam dates?", "acceptedAnswer": {"@type": "Answer", "text": "20, 21, 22, 23, 24 and 28 January 2027. Paper 1 runs in two shifts, 9 am to 12 noon and 3 pm to 6 pm."}},
        {"@type": "Question", "name": "How many candidates registered for JEE Main 2027 Session 1?", "acceptedAnswer": {"@type": "Answer", "text": "14,20,542 candidates, per the NTA notice reported by The Indian Express on 30 December 2026."}},
        {"@type": "Question", "name": "Does the city slip show my exam centre?", "acceptedAnswer": {"@type": "Answer", "text": "No. It shows the city and the date only. The centre address, shift and reporting time come on the admit card."}}
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://examcentrenearme.pages.dev/"},
        {"@type": "ListItem", "position": 2, "name": "JEE Main 2027 exam city travel board", "item": "https://examcentrenearme.pages.dev/jee-main-2027-exam-city-travel-board/"}
      ]
    }
  ]
}
```

## Internal links to money pages

- The page sits at `/jee-main-2027-exam-city-travel-board/` on examcentrenearme and links out to the city pages `/jee-main-2027-centre/<city>/` for the exam city the reader selects (the money page: hotel and travel affiliate on the long-distance corridors).
- Link **in** on day one from: examcentrenearme home; the AFCAT 01/2027 centre-distance page (same shell, sibling query); any JEE-related city page; the site footer.
- Click path: city slip query → this board → city page for the allotted city → hotel/travel affiliate.
- Also link the board from the two "sessions" pages once Session 2 opens (5 Jan – 3 Feb 2027, per the Session 2 card) so the page keeps earning after Session 1 ends.

## Named outreach list

| Who | Why they would care |
|---|---|
| The Indian Express education desk | Published the live blog that carried the slip release and the 14,20,542 registration figure; a calculator is a natural companion link from that story |
| Shiksha (news desk) | Ran the slip release story and the link-1 error story on 30 December 2026 |
| Careers360 | Publishes city-intimation explainers; a leave-by calculator is a ready embed |
| Business Standard education | Broke down what the slip carries; can cite the "says / does not say" block |
| The Economic Times (new updates desk) | Ran the slip story; the leave-by arithmetic fits its "plan your travel" angle |
| NDTV Education, India Today Education, Times of India Education Times | Dated preview stories on the same event; each runs a "how to download" piece this week |
| Aglasem and Mockrooms (exam-news sites named in the source card) | Fast-follow exam-date trackers that link out to useful tools |
| r/JEENEETards and r/JEE | The two large Indian JEE communities; a leave-by calculator is an answer, not a promo |
| Quora "JEE Main 2027 exam city" questions | Direct answers with the calculator link where it is genuinely useful |
| JEE Telegram and WhatsApp channel admins | One screenshot of the route strip is shareable in every group |
| Exam-prep YouTube channels (JEE calendar explainers) | A city-distance board is a screen-recordable segment for the week before 13 January |

## Risks and the line

- Two NTA pages give different exam windows (20–24 and 28 Jan in the notice reported on 30 December; a 22–30 Jan calendar elsewhere). Publish both, name which page each came from, and say which one governs. The page uses the notice-reported dates only.
- Never invent a shift allotment or a centre address — both are on the admit card only (13 January 2027).
- The city slip cannot be used to enter the centre. The page says so.
- The Google Trends figure is a third-party estimate; label it as an estimate and name the source.
- No brand-safety issue: an exam calendar is not a tragedy, allegation or controversy.

## Promote step (Dev)

Rebuild on examcentrenearme's own Astro stack, keep the same layout and palette (`designs/layouts/jee-main-2027-exam-city-travel-board/`), strip the noindex tag on the production copy only, add the schema above, swap the 82-city table for the site's city table if it has one, and add the internal links listed above. Re-check the six exam dates against the NTA notice before publishing.
