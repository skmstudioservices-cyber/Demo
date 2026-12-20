# Build spec — Haridwar Kumbh 2027: the eleven snan days and your depart-by time

**Slug** `haridwar-kumbh-snan-board` · **Type** tracker · **Target site** templesnearme → `/haridwar/kumbh-2027-snan-dates/`
**Tier** T2 (upcoming, date known) · **Score** 39/45 · **Verdict** SHIP NOW · **Built** 20 December 2026, 12:30 IST
**Publish by** 11 January 2027 (three days before the first snan) · **Hard stop** 20 April 2027 (mela closes)
**Source trend** https://haridwarkumbh.uk.gov.in/ — official site, Snan and Events, checked 19 December 2026

---

## The one-line pitch

Eleven bathing days, four Amrit Snans, one ghat — and a clock that works backwards from the day you pick to the hour you have to leave home.

**The quotable statistic:** two of the eleven bathing days sit two days apart (6 and 8 March) and two more sit one day apart (14 and 15 April), so a four-night stay around either pair covers two snans for one journey — a fact no travel site has published as a computed table.

---

## Why this is not just another Kumbh date list

Every travel site republishes the same eleven dates, usually with the wrong count of Amrit Snans and no arithmetic. Three things make this page the one a journalist, a hotel or a railway-helpline desk links to:

1. **The provisional flag is on the page, not in a footnote.** The official Uttarakhand site lists eleven days and four Amrit Snans but carries no dated notice; the mela administration's April 2026 announcement named ten days and three. This page states both and says which one it prints.
2. **It computes a departure time, not a date.** A reader types their own travel hours and gets a depart-by clock. Nothing is guessed for them, so the page never has to claim a train duration it cannot source.
3. **The pairs table.** Two snans within three days of each other is the single most useful fact for anyone with limited leave, and it is derived, not typed.

---

## Page structure, section by section

### 1. Eyebrow strip
`Haridwar · Uttarakhand · 14 Jan – 20 Apr 2027 · Dates checked 19 Dec 2026`. The check date is stamped from the page's own run date as well, so a stale copy is visible.

### 2. H1 + lede
H1 names the asset. The lede carries the two facts that decide everything: four of eleven are Amrit Snans, and no dated government notice has been found.

### 3. Hero — countdown + four KPI cells
- **Left:** days to the next snan, the date, the occasion, the day type. Computed from the array against the reader's clock, so it is right tomorrow without an edit.
- **Right:** four cells — bathing days (11), Amrit Snans (4), mela length (96 days), ghats (1). The first three are computed from the array; the fourth is a fact from the source.

### 4. The depart-by clock (the reason the page exists)
Inputs: which snan (select, all eleven, each labelled with its days-away), door-to-door travel hours (number, default 5.5), nights you can stay (number, default 4).
Outputs: the depart-by date and time in IST, days to the snan, days until you must leave, the arrival buffer applied, the 05:00 target, the arrival date, the last usable day, and the chips for every snan inside the stay.

### 5. The eleven-row table
Columns: Date · Occasion · Type · Days away · Gap from previous · What it means for travel. Filters: all eleven, Amrit only, next three, pairs within three days. The next snan row is tinted; past rows dim.

### 6. Getting to Har Ki Pauri
Four cards — train (Haridwar Junction, ~2 km), bus (main bus stand, ~1.5 km), car (mela parking grounds, not the ghat), facilities (OSM records, refreshed on the near-me schedule). Each card links to the matching near-me property.

### 7. One trip, two snans
Cards generated from the gaps: 6 and 8 March (2 days), 14 and 15 April (1 day).

### 8. Which day should you actually go
Four cards, all calendrical: the ritual (Amrit Snans), no procession (ordinary snans), travelling from far (14 January needs a 13 January arrival), waiting (7 and 15 April).

### 9. Provisional warning block
The April 2026 list versus the official site's current list, both dated, and the plain statement that no reconciling notice exists and bathing times are unannounced.

### 10. Method block
The formula, printed. The buffer is named as the only judgement in the model.

### 11. FAQ — ten questions
Phrased as typed: dates, Amrit Snan list, the 15 March dispute, venue, bathing times, how early for an Amrit Snan, two snans in one trip, station to ghat, driving and parking, Nashik.

### 12. Sources, then footer
Four numbered sources with dates and full URLs.

---

## The data table

| # | Date (2027) | Occasion | Type | Source | Checked |
|---|---|---|---|---|---|
| 1 | Thu 14 January | Makar Sankranti | Snan | Official Haridwar Kumbh site, Snan and Events | 19 Dec 2026 |
| 2 | Sat 6 February | Mauni Amavasya | Snan | Official site; PTI via Business Standard, 15 Apr 2026 | 19 Dec 2026 |
| 3 | Thu 11 February | Basant Panchami | Snan | Official site; PTI, 15 Apr 2026 | 19 Dec 2026 |
| 4 | Sat 20 February | Magh Purnima | Snan | Official site; PTI, 15 Apr 2026 | 19 Dec 2026 |
| 5 | Sat 6 March | Mahashivratri | **Amrit Snan** | Official site; PTI, 15 Apr 2026 | 19 Dec 2026 |
| 6 | Mon 8 March | Phalguna Amavasya | **Amrit Snan** | Official site; PTI, 15 Apr 2026 | 19 Dec 2026 |
| 7 | Mon 15 March | Dev Doli | **Amrit Snan** | Official site only — absent from the April 2026 list | 19 Dec 2026 |
| 8 | Wed 7 April | Nav Samvatsar | Snan | Official site; PTI, 15 Apr 2026 | 19 Dec 2026 |
| 9 | Wed 14 April | Mesh Sankranti (Pramukh) | **Amrit Snan** | Official site; PTI, 15 Apr 2026 | 19 Dec 2026 |
| 10 | Thu 15 April | Ram Navami | Snan | Official site | 19 Dec 2026 |
| 11 | Tue 20 April | Chaitra Purnima | Snan | Official site; PTI, 15 Apr 2026 | 19 Dec 2026 |

**Counts, computed:** 11 bathing days, 4 Amrit Snans, mela length 96 days (14 Jan → 20 Apr), gaps between consecutive days 23, 5, 9, 14, 2, 7, 23, 7, 1, 5. Pairs within 3 days: 6→8 March (2), 14→15 April (1).

**Facility data needed from the Data Collector, not yet in the build:** Haridwar Junction and Haridwar bus stand OSM records; toilets, parking and medical camps within 2 km of Har Ki Pauri; the mela sector map from the official site's documents page.

---

## Copy blocks

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome)**
`Haridwar Kumbh 2027 Snan Dates | 11 bathing days and your depart-by time`

**Meta description (158 chars)**
`All eleven Haridwar Kumbh 2027 bathing days, four Amrit Snans, and a depart-by clock that works backwards from the snan you pick. Checked 19 December 2026.`

**H1**
`The eleven bathing days of Haridwar Kumbh 2027`

**Dek**
`Four of them are Amrit Snans. The official Uttarakhand site lists all eleven; no dated government notice listing them has been found, so treat every row as provisional. Pick a snan day and this page works backwards to the time you have to leave home.`

**Quotable line (outreach email and schema description)**
`Two of the eleven Haridwar Kumbh 2027 bathing days sit two days apart — 6 and 8 March — and two more sit one day apart, 14 and 15 April, so a four-night stay around either pair covers two snans for one journey.`

**CTA**
`Pick your snan day and get the hour you have to leave.`

---

## Schema markup

- `Event` for the mela as a whole: `startDate 2027-01-14`, `endDate 2027-04-20`, `location` Har Ki Pauri with `addressLocality` Haridwar and `addressRegion` Uttarakhand, `eventStatus` scheduled, and `description` carrying the word "provisional".
- One `Event` per bathing day, `name` = occasion, `startDate` = the date, `eventAttendanceMode` offline. Do **not** put a start time in `startDate` — times are not announced, and a fake `08:00` would be a fabricated fact.
- `FAQPage` on the ten questions.
- `BreadcrumbList`: Home → Uttarakhand → Haridwar → Kumbh 2027 snan dates.
- `Dataset` only if the page publishes the table as data; a `Table` inside the article is enough for now.
- Do not mark up the countdown as anything. It is a computation, not an event.

---

## Internal links to money pages

- → templesnearme Haridwar temple pages (the parent) — `/haridwar/`, `/har-ki-pauri/`
- → railwaystationnearme Haridwar Junction page (the strongest second hop; the station is 2 km away)
- → busstationnearme Haridwar stand page
- → carparkingnearme Haridwar pages (mela parking grounds)
- → toiletsnearme Haridwar pages (the mela approach roads)
- → hotelnearme Haridwar pages, **only after** the hotel listing set is refreshed — the portfolio's own audit flags hotelnearme as having no measurable Search Console footprint, so it is a second-hop link, never the conversion target.

---

## Named outreach list

| Who | Why they would care |
|---|---|
| Uttarakhand bureaus of Amar Ujala, Dainik Jagran, Hindustan (Haridwar editions) | They publish the snan list every fortnight and have no computed travel table to point readers at |
| PTI Haridwar correspondent | Broke the 15 April 2026 list; a page that tracks the ten-vs-eleven discrepancy is a reference for their next story |
| kumbhmela.info | Runs the editorial check on the official site; the only site that documents the missing dated notice — the natural first citation |
| IRCTC / railway helpline desks and the Haridwar station master's office | Asked "how early should I come" every season; a depart-by clock is a ready answer |
| Haridwar hotel and dharamshala associations | Their guests ask which day to book for; a link is a service, not an ad |
| Travel desks at NDTV, Aaj Tak, Zee Hindustan | All published the Amrit Snan list in December 2026 with three of the four days |
| r/uttarakhand, r/IndiaTravel | Where "which snan day is worth it" is actually asked |
| Temples and trusts running Haridwar dharamshalas | They print the snan calendar for pilgrims and would take a link |

---

## Money layer

- **Click path:** search "haridwar kumbh 2027 dates" → templesnearme `/haridwar/kumbh-2027-snan-dates/` → depart-by clock → railwaystationnearme Haridwar Junction page → hotel affiliate block on the Haridwar hotel pages.
- **Free with no gate.** A date list behind an email wall earns nothing; the page's job is the citation and the second hop.
- **Sponsor placement:** one hotel or dharamshala block below the pairs section, clearly labelled, never inside the table.
- **Two adjacent paid ideas:** a paid "Kumbh 2027 travel pack" (departure table for eight origin cities plus a printable itinerary) and a listing upgrade for Haridwar hotels on hotelnearme.
- **Follow-ups that keep the page alive:** a dated-notice watch (re-check the official documents page weekly until a notice appears, and stamp it on the page), a 2027-mela-closes retrospective, and the same template for Nashik Simhastha.

---

## Risk line

Dates are provisional. The page must say so, cite the official site, and never present a date as confirmed by the mela administration. No crowd-size, crowd-safety, stampede or death framing anywhere — the page publishes no crowd estimate at all, and says the administration publishes those, not us. Bathing times are not announced; the 05:00 target is labelled a planning assumption. Religious content stays descriptive and neutral.

---

## Promote

Port into templesnearme's Astro template as `/haridwar/kumbh-2027-snan-dates/`, with the eleven dates in a content collection so the dated-notice watch updates one file. Keep the depart-by clock client-side (no API, no data cost). Add eleven date sub-pages only after the main page has an impression, and reuse the same clock with the date preselected.
