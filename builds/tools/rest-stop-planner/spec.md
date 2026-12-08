# Build spec — Year-end rest-stop planner

**Concept:** Year-end rest-stop planner — December is the month India drives and 1,502 searches a month already ask where to stop (restareanearme)
**Type:** tools (calculator) · **Tier:** T2 upcoming/seasonal · **Score:** 38/45 · **Verdict:** BUILD NEXT → in build
**Target site:** restareanearme.pages.dev → `/plan/` (canonical), promoted as `/plan/` from every corridor page
**Publish by:** 2026-12-18 · **Hard stop:** 2027-01-05 · **Window:** 22 days to the Christmas peak, then decays
**Source trend:** https://www.ndtvprofit.com/business/a-december-to-remember-for-hotel-industry-bookings-jump-30-40-profit-exclusive-12412767 (NDTV Profit, 3 Dec 2026)

---

## 1. The one-sentence pitch

> India has 110 working highway amenity centres for 146,000 km of national highway, and December bookings are up 30–40% — so here is the arithmetic for the stops your drive actually needs, to the minute.

A journalist can quote that sentence without checking anything beyond the two links.

## 2. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 1 | Header | Establish the gap in two numbers | Kicker `Rest area near me · December 2026`; H1 "Your December drive has a **stop budget**. Here is the arithmetic."; lede carrying 110 operational / 40–60 km spacing / +30–40% December bookings |
| 2 | Fact strip (4 cells) | The quotable numbers, above the fold | 110 operational centres (PIB, 30 Dec 2025) · 40–60 km policy spacing · +30–40% Dec hotel bookings (NDTV Profit, 3 Dec 2026) · 1,502 monthly impressions for "rest area near me" (GSC, 1 Nov–2 Dec 2026) |
| 3 | The planner | The reason the page exists | Left pane: distance, average moving speed, departure time, one/two drivers, child under 5, vehicle (ICE or EV + range), stops planned, minutes per stop. Right pane: arrival clock, plain-language verdict, rest-deficit score with bar, route strip with one pin per stop |
| 4 | Stop plan table | The output in a form a reader can screenshot | Stop # · at km · clock · what it is for · minutes; total row = drive + break → arrival |
| 5 | The method | Kills the "trust me" problem and makes the page citable | Mono block printing every input, the three weighted terms, and the substituted arithmetic |
| 6 | What the numbers say | Two short essays, 90 words each | (a) the rest network is thinner than the road is long; (b) December moves demand onto the road |
| 7 | FAQ | Answers the long tail and earns FAQPage schema | 5 questions, see §5 |
| 8 | CTA | Route to the money page | "Now find the stop, not just the minute" → restareanearme corridor pages |
| 9 | Sources footer | Every number with a URL and a date | Six sources, all dated |

**Above the fold on mobile:** H1, the lede, the arrival clock. The calculator starts at ~620 px on a 390 px-wide phone, so the answer is reachable with one thumb-scroll.

## 3. The data table (columns and sources)

| Column | Definition | Source | Date | Type |
|---|---|---|---|---|
| Operational amenity centres | WSA sites operational | MoRTH Year End Review 2025, PIB PRID 2209837 | 30 Dec 2025 | Official |
| Awarded amenity centres | WSA sites awarded | Same | 30 Dec 2025 | Official |
| Operational (June count) | Operational WSA | Patrika, quoting NHAI/NHLML | 25 Jun 2026 | Press |
| Policy spacing | 40–60 km between WSAs | MoRTH / NHLML, PPP mode | 30 Dec 2025 | Official |
| Highway length | ~146,000 km national highways | ETAuto, quoting industry | 20 May 2026 | Press |
| Lay-by direction | Truck lay-byes every 75 km | Supreme Court direction, via ETAuto | 20 May 2026 | Court direction, reported |
| December hotel bookings YoY | +30–40% | ixigo, EaseMyTrip, Bharat Hotels via NDTV Profit | 3 Dec 2026 | Company data, reported |
| ixigo December check-ins | +40% YoY | ixigo via NDTV Profit | 3 Dec 2026 | Company data |
| Christmas–New Year bookings | +28%, room rate +10% | ixigo via NDTV Profit | 3 Dec 2026 | Company data |
| EaseMyTrip holiday bookings | +38% | EaseMyTrip via NDTV Profit | 3 Dec 2026 | Company data |
| Search demand | "rest area near me" 1,502 impressions / 22 clicks / pos 4.9; "rest stop near me" 187/5; "highway rest area near me" 28; "next rest area near me" 56 | Search Console, restareanearme.pages.dev | 1 Nov – 2 Dec 2026 | First-party |

**Missing, and who gets it:** the NHAI state-wise annexure of awarded vs operational WSAs (Rajya Sabha Q3617, 2 Apr 2025) is published as a table on data.gov.in. Data Collector pulls it and adds a per-state count to the FAQ. Until then the page uses the national totals only.

## 4. The computation

```
drive_min     = km / speed x 60
max_leg       = 120 min (one driver) | 180 min (two drivers) | 90 min if a child under 5 is aboard
stops_needed  = max(0, ceil(drive_min / max_leg) - 1)
break_needed  = sum of modelled stops: 15 min base, 40 min if the stop's clock time falls in
                07:30-09:00, 12:30-14:30 or 19:30-21:00, +10 min if it is the nearest stop to a
                fuel mark (every 450 km), +35 min if it is an EV charge mark (every range - 40 km)
rest_deficit  = 45 x (1 - min(1, planned_stops / stops_needed))
              + 35 x (1 - min(1, planned_break_min / break_needed))
              + 20 x min(1, max(0, longest_unbroken_leg / max_leg - 1))
arrival       = departure + drive_min + planned_break_min
```

Weights: **45** stops skipped, **35** break minutes skipped, **20** longest-leg overshoot. All three cap at their weight, so the score is bounded 0–100. When `stops_needed = 0` the score is 0 by definition — the page must not nag a 120-minute drive.

## 5. Copy blocks

- **Headline (H1):** Your December drive has a stop budget. Here is the arithmetic.
- **Subhead / lede:** India has 110 operational wayside amenity centres on its national highways and expressways — 134 by the last count in June — spaced, by policy, every 40 to 60 km. Meanwhile December hotel bookings are running 30–40% above last year, with drive-to destinations leading. The stop you plan is the stop you get.
- **The quotable line:** "One working amenity centre for every 1,300 km of national highway, and the plan does not finish until FY2028-29."
- **Verdict line (dynamic):** "Under-planned. The drive wants 4 stops and 120 minutes of break; your plan has 0 and 0. Longest unbroken leg: 589 min against a 120-min limit."
- **CTA:** Now find the stop, not just the minute. → restareanearme corridor pages.
- **Risk line, printed on the page:** the stop model is a planning heuristic, not a legal or medical instruction; facility data is OSM-derived and carries a last-checked date.

## 6. SEO

- **Title (formula: Target Keyword | Benefit or Searcher's Outcome):** `Rest Stop Planner for India's Highways | Plan Your December Drive Stops` (62 chars)
- **Meta description:** `December bookings are up 40% year on year and India has 110-134 operational highway amenity centres. Enter your distance, speed and drivers, and get the stops your drive needs, the clock time of each, and your arrival.` (218 chars — trim to 158 for the live page: "Enter your distance, speed and drivers: get the stops your drive needs, the clock time of each, and your arrival. December 2026 data.")
- **H2s:** The stop plan the drive actually needs · The method, with your numbers substituted · What the numbers say · Questions the planner answers
- **Compact keywords to target on the promoted page:** rest area near me · rest stop near me · next rest area near me · highway rest area near me · rest stop on mumbai pune expressway · where to stop driving delhi to manali

## 7. Schema markup (on the promoted page)

1. `WebApplication` — name, applicationCategory `TravelApplication`, `isAccessibleForFree: true`, `browserRequirements: "Requires JavaScript"`, offers price 0 INR.
2. `FAQPage` — the five questions in §5/§7 verbatim.
3. `Dataset` for the amenity-count table: `creator` MoRTH, `datePublished` 2025-12-30, `variableMeasured` operational and awarded WSA counts.
4. `BreadcrumbList` — Home → Rest areas → Plan your stops.
No `HowTo`: the page is a calculator, and HowTo on a calculator is markup abuse.

## 8. Internal links (money path)

| From | Anchor | To | Why |
|---|---|---|---|
| Planner result | "the amenity nearest that km mark" | corridor page for the route | the click that converts |
| Stop plan table | every stop row | city page for that town | nearest facility list |
| CTA block | "Open rest areas near me" | restareanearme home | entry for the unbounded query |
| FAQ 4 | "answered per corridor" | corridor index | distributes link equity |
| Promoted page footer | "Plan the stops" | mapsnearme listing of each amenity | lead-gen handoff |

Money page: the corridor pages. Click path: search → `/plan/` → corridor page → amenity listing → (a) affiliate where a purchase follows (fuel card, hotel, EV charging) or (b) mapsnearme listing enquiry.

## 9. Named outreach list

| Who | Why they would care | The one line to send |
|---|---|---|
| **Team-BHP** (travel & route planning sub-forum) | Members post drive plans and ask exactly this; the thread culture rewards arithmetic | "A stop-budget calculator: Delhi–Manali comes out at 4 stops, 120 minutes, arrive 16:49 from a 05:00 start." |
| **NDTV Profit autos/hospitality desk** | They published the +30–40% booking number; this is the road-side consequence | "Your December bookings story, taken to the highway: 110 amenity centres for 146,000 km." |
| **ETAuto** (highways/freight desk) | They cover WSA execution speed and the 75 km lay-by direction | "The WSA gap in one page: 510 awarded, 110 operational, spacing 40–60 km." |
| **Federation of Hotel & Restaurant Associations of India (FHRAI)** | Highway hotels and dhabas want the December drive traffic | "The stop planner shows which km marks on which corridors take the December load." |
| **Goa/Manali/Jaipur road-trip newsletters and Instagram route creators** | They publish itineraries with stop lists and no arithmetic | "Free planner; screenshot the stop table for your itinerary post." |
| **RushLane / Autocar India** (highway infrastructure) | Cover wayside amenities and expressway build-out | "110 of 700+ amenity centres are open; here is what that does to a 9-hour drive." |
| **NHAI's NHLML** (via RTI or press desk) | Correction risk: they may want the operational count updated | "We used 110 (PIB, Dec 2025) and 134 (June 2026). Send us the current number and we will date it." |
| **Small bloggers:** highway dhaba reviewers on the Delhi–Jaipur and Mumbai–Pune corridors | A stop table that links their review is free traffic | "Your Manoharpur dhaba review is at km 140 of our Delhi–Jaipur plan." |

Send to five of eight. The rest are a second wave if the page earns one citation.

## 10. Distribution

On-site page (restareanearme `/plan/`) · one YouTube short screen-recording the planner on a real Delhi–Manali plan · a Reddit answer in r/india_travel and r/IndiaDrive with the sample output, not the link first · a Team-BHP post with the Delhi–Manali table pasted inline · newsletter mention in the next SKM dispatch · corridor-page cross-links on day one.

## 11. AI visibility plan

- **One quotable statistic:** 110 operational amenity centres against 510 awarded and 700+ planned (MoRTH, 30 Dec 2025).
- **Method paragraph:** §4, printed on the page in mono, so an assistant can lift the formula with its weights.
- **Table:** the stop plan, four columns, real values, no images.
- **Schema:** WebApplication + FAQPage + Dataset (§7).
- **Crawlable structure:** static HTML for all prose; the calculator's default output is rendered server-side as text so the page has an answer without JavaScript. `llms.txt` on restareanearme listing `/plan/` with its one-line description.

## 12. Risk

Low. The facility counts are official or reported with dates. The stop model is labelled a heuristic, not a legal or medical instruction. No safety guarantee is made about any amenity. No death or crash statistic is used — the page argues from supply and demand, not from fear. OSM-derived facility data keeps its last-checked date and the page says so.

## 13. Handoff

| Job | Who | Why |
|---|---|---|
| Publish `/plan/` in Astro with server-rendered default output + schema | **Dev** | The staging page is plain HTML; restareanearme needs it in its own layout and build |
| Pull the state-wise WSA annexure, add per-state counts to FAQ | **Data Collector** | The only number on the page that is national-only today |
| Port the design tokens into restareanearme's layout | **Design** | Keeps the page looking like the site, not like the hub |

Order: Dev first (the page can ship with national totals), Data Collector second, Design in parallel.
