# Build spec — Delhi Outdoor Window

**Concept:** Delhi's outdoor window — the hour-by-hour go/no-go for a run, a walk or a school drop
**Target site:** airqualitynearme
**Target URL:** `/delhi/outdoor-window/`
**Build type:** tool (calculator)
**Tier:** T0 · **Window:** 90 days · **Score:** 39/45 · **Verdict:** SHIP NOW
**Source trend:** Hindustan Times morning brief, 27 Nov 2026 — <https://www.hindustantimes.com/india-news/ht-morning-news-brief-november-27-parliament-special-session-delimitation-trump-jensen-huang-chess-championship-ramayana-movie-delhi-aqi-101795750073142.html>
**Built:** 28 Nov 2026 · **Publish by:** 5 Dec 2026 · **Hard stop:** 31 Dec 2026 (the arithmetic is season-agnostic; the traffic is not)

---

## 1. The one-sentence pitch

Delhi publishes a concentration every hour; nobody publishes the dose — this page turns AQI into the minutes you actually have outside.

## 2. Why this page exists

Every Delhi AQI page, including the ones ranking today, answers "what is the number". None answers "so how long can I be out there". The number is the same for a person asleep indoors and a person running at Rajpath. The dose is not. That gap is the whole page.

The forced connection: airqualitynearme already holds the city reading and the station map. It is the only kind of site that can credibly say "here is the reading, and here is what it costs you" — a general news site has the reading but no reason to keep a calculator on it.

## 3. Page structure, section by section

| # | Section | Job | Notes |
|---|---|---|---|
| 1 | Masthead | State the reading and the promise | Kicker, H1, dek, three stamps: CPCB 252 · 9 am 28 Nov 2026, GRAP-1, method line |
| 2 | The calculator | The asset | Two panes: inputs left, readout right. Prefilled to today's official CPCB figure |
| 3 | The window table | The comparison nobody publishes | Same air, four breathing rates, minutes to budget |
| 4 | The band table | Prove AQI is not linear | Slopes per band, plus multiple of the WHO guideline |
| 5 | Four limits | Trust | Mass-budget caveat, cigarette caveat, PM2.5-leads caveat, not-medical-advice |
| 6 | FAQ | Capture long-tail queries | Six questions, each an H3 the searcher typed |
| 7 | Sources | E-E-A-T and the AI-answer quotable | Every figure, publication, date |
| 8 | Money block | Route to purchase | Air purifier room-size page, mask fit guide, newsletter |

Section 2 must be the first thing in the viewport after the masthead. Do not put an ad or a newsletter box above it.

## 4. Inputs, formula and weights

**Inputs**

| Input | Control | Range | Default |
|---|---|---|---|
| Reading | number field + unit toggle | AQI 0–500, or PM2.5 0–1000 µg/m³ | 252 (CPCB, 9 am, 28 Nov 2026) |
| Activity | 4 presets | 6 / 20 / 35 / 55 L per minute | Walking, 20 L/min |
| Duration | slider | 5–240 min, step 5 | 45 min |

**Formula**

1. AQI → PM2.5, piecewise linear on CPCB's PM2.5 sub-index breakpoints:
   `PM = PM_lo + (AQI − AQI_lo) × (PM_hi − PM_lo) / (AQI_hi − AQI_lo)`
2. Dose: `µg inhaled = PM2.5 (µg/m³) × VE (m³/min) × minutes`
3. Cigarette-equivalent: `dose ÷ 528` (Berkeley Earth: 22 µg/m³ × 24 m³/day)
4. WHO day budget: `15 µg/m³ × 24 m³ = 360 µg`
5. Window: `360 ÷ (PM2.5 × VE)`

**Weight of each input — all three are exponents of 1.0, so all three are linear and multiplicative**

| Input | Weight | What it means |
|---|---|---|
| PM2.5 concentration | 1.0 | Doubling the reading doubles the dose, exactly |
| Ventilation rate | 1.0 | Running (55 L/min) is 9.2× sitting (6 L/min) for the same minutes |
| Duration | 1.0 | Doubling the time doubles the dose |
| AQI → PM2.5 slope | not constant | 0.6, 0.6, 0.3, 0.3, 1.3, 1.0 µg per AQI point across the six bands. This is the only non-linear step in the chain |

**Worked sample (also the meta.json sample_run)**

Input: AQI 252, Running (0.055 m³/min), 45 minutes.

- PM2.5 = 90 + (252 − 200) × 0.3 = **105.6 µg/m³**
- Dose = 105.6 × 0.055 × 45 = **261.36 µg**
- Cigarette-equivalent = 261.36 ÷ 528 = **0.50**
- Share of WHO day = 261.36 ÷ 360 = **72.6%**
- Window = 360 ÷ (105.6 × 0.055) = **62 minutes**

## 5. The data table

| Column | What it holds | Source | Date |
|---|---|---|---|
| Reading | Delhi AQI, current | CPCB via Business Standard | 28 Nov 2026, 9 am |
| Previous three days | 226 / 224 / 220 | CPCB 4 pm bulletins via Indian Express | 27, 26, 25 Nov 2026 |
| Station spread | CRRI Mathura Road 333 high, Lodhi Road 148 low | CPCB via Business Standard | 28 Nov 2026 |
| Governing pollutant | PM2.5 leads at 49 of 58 stations; middle station 247 | CPCB via HT Delhi dashboard | 24 h to 9 am, 28 Nov 2026 |
| Stage | GRAP-1; mixing depth 1,100 m; wind NE ≤10 km/h | IITM EWS Delhi | 28 Nov 2026, 11:00 IST |
| City mean vs worst monitor | 264 vs 346 | CPCB via Swechha snapshot | 28 Nov 2026, 12:00 IST |
| Consumer-app reading | 454 at 6:51 am | AQI.in via Livemint | 28 Nov 2026 |
| AQI breakpoints | 6 bands, PM2.5 0–350 | CPCB NAQI table; NAAQS notification | 18 Nov 2009 |
| WHO guideline | 15 µg/m³ 24-h, 5 µg/m³ annual | WHO global air quality guidelines, Table 0.1 | 2021 |
| India NAAQS | 60 µg/m³ 24-h, 40 µg/m³ annual | CPCB notification | 18 Nov 2009 |
| Cigarette ratio | 22 µg/m³ per day ≈ 1 cigarette | Muller & Muller, Berkeley Earth | posted 17 Dec 2015, updated 16 Jun 2023 |
| Mass-based alternative | 10,000–40,000 µg per cigarette | Arden Pope / EPA comparison, as summarised in the published critique | 17 Nov 2018 |
| Ventilation | 5–10 L/min rest, 90–100 L/min max exercise | Mayo Clinic Proceedings | Apr 2021 |

## 6. Copy blocks

**H1 (SEO title)** — `Delhi AQI Outdoor Window | How Many Minutes You Can Actually Be Outside`

**H1 (on page)** — How many minutes outside before today's air is used up

**Subhead** — Delhi's AQI is a concentration. Your day is a dose. This turns one into the other.

**The quotable line** (for a journalist to lift in one sentence) — *At Delhi's 9 am reading of 252 on 28 November 2026, a 45-minute run inhales about 261 micrograms of PM2.5 — 73% of the WHO's entire 24-hour guideline, in one session.*

**Second quotable line** — *Between AQI 300 and 400, PM2.5 climbs 1.3 micrograms per AQI point; between 100 and 200 it climbs 0.3. The index is not a ruler.*

**Meta description** (156 chars) — `Enter Delhi's AQI, pick walking or running, and see the PM2.5 you inhale, the cigarette-equivalent, and the minutes left in your WHO 24-hour budget.`

**CTA, primary** — See the minutes you have left
**CTA, secondary** — What to do about it: purifier size, mask fit
**CTA, email** — Get the Delhi reading and the window every morning at 7

## 7. Schema markup

Two blocks, JSON-LD, in the production head.

`WebApplication` — name, applicationCategory `HealthApplication`, operatingSystem `Any`, offers price 0, `isAccessibleForFree: true`.

`FAQPage` — the six questions from the draft, verbatim. Do not add questions the page does not answer on-screen.

Do not add `MedicalWebPage` or `HealthTopicContent`. This is arithmetic, not a health claim, and the schema should not invite the health-content treatment.

## 8. Internal links (money pages)

| Link text | Destination | Why it earns |
|---|---|---|
| "How big a purifier your room needs" | `/delhi/air-purifier-room-size/` | Highest-intent page in the niche. The calculator creates the "my indoor air is also bad" thought |
| "Does your mask actually fit" | `/masks/fit-guide/` | Second-highest intent, and the natural next question after a dose number |
| "Today's Delhi reading, hour by hour" | `/delhi/` | Keeps the calculator page from cannibalising the live page |
| "Which station is nearest you" | `/delhi/stations/` | The caveat section's honest answer to "but my area is worse" |
| "Other cities" | `/` | Exit ramp, not a bounce |

Link the purifier page from the verdict box, not from the footer. The verdict box is read.

## 9. Outreach list

| Who | Why they would cite this | The angle to send |
|---|---|---|
| Hindustan Times Delhi pollution dashboard team | They already publish the CPCB-vs-consumer-app gap and the hourly table; this is the dose layer they do not have | "Your 279 vs CPCB's 252 explainer is the best thing written on this. Here is the next step: what the difference costs you in minutes outside" |
| Swechha India (`swechha.in/now/air`) | They publish an all-city, all-station snapshot every hour and have no per-person layer | "You have the widest reading in the country. This turns one row of it into a dose" |
| IITM-IMD Air Quality Early Warning System | They issue the GRAP stage and the mixing-depth forecast; a public-facing consumption layer is their gap, not their competitor | "Your forecast says Very Poor by 29 Nov. What does that mean for a morning run? We built the conversion" |
| Scroll.in and The Ken environment desks | Both do explanatory pieces on air-pollution metrics and would use the "AQI is not a ruler" slope table | "The 1.3 vs 0.3 slope finding, with the CPCB breakpoint table behind it" |
| r/delhi, r/india | Practical, high-traffic, allergic to NGO tone | Post the number, not the page: "AQI 252 at 9 am means 62 minutes of running before the WHO day is gone" |
| Chest physicians and pulmonologists on X who post Delhi AQI commentary | They need a number that is not "avoid going out" | "A per-session dose you can put in front of a patient" |
| Local school parent WhatsApp and Telegram groups (Delhi NCR) | The school-drop question is the highest-volume version of this query | A one-image card: the four clocks at today's reading |
| Berkeley Earth | Their ratio is the spine of the page and is correctly attributed and correctly caveated | Courtesy note; no ask |
| Delhipedia, So Delhi, LBB Delhi | City-lifestyle newsletters that cover "what to do this weekend" and need a reason to mention air | The weekend-forecast angle: Very Poor forecast for 29 Nov |

## 10. Risk line

Health-adjacent. The page must carry the not-medical-advice caveat, label the cigarette conversion as a Berkeley Earth health-equivalence estimate and show the mass-based alternative, and never imply polluted air equals smoking harm. No blame assigned to any government, farm lobby, industry or community. Delhi AQI drifts into political blame within one comment thread — stay on the arithmetic, and keep every figure dated and attributed. Do not present the 360 µg budget as a WHO threshold; it is our conversion of a WHO concentration.

## 11. Promotion

Rebuild in the airqualitynearme stack as an inline island on `/delhi/outdoor-window/`. Keep the design tokens from `designs/layouts/delhi-outdoor-window/`. Take title, meta and both schema blocks from this spec. Feed the reading from the site's existing CPCB ingest so the default is live, and stamp the hour it was read. Strip `noindex` only on the production copy. Add the reciprocal link from `/delhi/`.
