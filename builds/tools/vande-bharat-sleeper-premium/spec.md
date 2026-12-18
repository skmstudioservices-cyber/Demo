# Build spec — Vande Bharat Sleeper: berth maths and premium check

**Slug:** `vande-bharat-sleeper-premium` · **Build type:** tools (calculator) · **Tier:** T1 · **Score:** 38/45 · **Verdict:** BUILD NEXT (built this run as the highest-scored non-overdue, brand-safe Draft card)
**Target site:** railwaystationnearme · **Target path:** `/vande-bharat-sleeper-berths-and-fares/`
**Built:** 18 December 2026 · **Publish by:** 2027-01-15 · **Hard stop:** 2027-06-16 (window 180 days)
**Source trend:** Mathrubhumi, 8 December 2026 — <https://english.mathrubhumi.com/news/india/vande-bharat-sleeper-trains-occupancy-passenger-demand-2026-aw17i8ly> (PIB release of 5 December 2026 is the primary document behind it)

---

## 1. The angle, in one sentence

Every outlet reported "112% occupancy" as "sold out"; this page does the division that shows what a load factor above 100% actually is — leg-wise berth resale against a fixed 823 berths — and then prices the 60–96% fare premium per hour saved.

**Forced connection:** this works because railwaystationnearme already publishes a page for every intermediate halt on the three routes, and the reason the load factor passes 100% is precisely that passengers board and alight at those halts.

**Why it is uncrowded:** the fare stories (PTI, Telegraph, Financial Express, November 2026) stop at "60–96% costlier". The occupancy stories (PIB, TOI, HT, December 2026) stop at "112%". Nobody has put the two together into one arithmetic page, and nobody has explained that 122% on Mumbai–Bengaluru is 181 second-use boardings per run.

---

## 2. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 1 | Masthead | Dates the page before it makes a claim | `railwaystationnearme · berth maths` left, `18 December 2026 · staging build` right, double rule + perforation strip |
| 2 | Hero | Answer the query in the first line | H1 "112% occupancy is not a full train"; standfirst carrying 112%, 823 berths, the Kalaburagi resale example, no RAC / no Tatkal |
| 3 | Stat strip | Four numbers, each sourced under itself | 823 berths · 6,31,078 passengers · 112% overall · 122% Mumbai–Bengaluru |
| 4 | The chart | Turn the load factor into boardings | Three-row table: service, start date, load, boardings per run, berths reused, what it means at the counter |
| 5 | The check | The interactive asset | Route/class selector (nine sourced fares), editable fares, times, load factor and the reader's hourly value; output = premium ₹, premium %, hours saved, ₹ per hour, break-even fare, boardings, PE score /100 with a band, plus the printed arithmetic |
| 6 | Instrument note | Disclose the model | Amber callout: PE is our own instrument, weights stated, band is PTI's for one route and class, simplification declared |
| 7 | Fare ladder | The purchase-intent table | Bengaluru → nine stops in 3A/2A/1A with 3A as % of full fare (computed) |
| 8 | FAQ | The five real questions | 112% ≠ oversold; no RAC/Tatkal; how much more; how many hours; will five trains fix it |
| 9 | Sources | Ten numbered sources with dates | PIB ×2, TOI, PTI/Telegraph, CNBC-TV18, Indian Express, NDTV, ET, RailwayHelper (labelled third-party), Livemint |
| 10 | Footer | Staging disclosure | What this becomes on the site; what the score is not |

---

## 3. The data table, with a source for every column

| Field | Value | Source | Date |
|---|---|---|---|
| Berths per rake | 823 (611 3A + 188 2A + 24 1A) | PIB English release; BEML trainset specification sheet | 14 Jan 2026; 9 Mar 2024 |
| Overall load factor | 112% | PIB, "Six Vande Bharat Sleeper Services Record 112% Occupancy" | 5 Dec 2026 |
| Passengers carried | 6,31,078 net, 22 Jan–30 Nov 2026 | PIB | 5 Dec 2026 |
| Kamakhya load / began | 112% / Jan 2026 | PIB | 5 Dec 2026 |
| Banaras–Delhi load / began | 101% / 31 Oct 2026 | PIB | 5 Dec 2026 |
| Mumbai–Bengaluru load / began | 122% / 1 Nov 2026 | PIB | 5 Dec 2026 |
| Fare premium, Bengaluru–Mumbai | 3A 60–96%, 2A 65–78%, 1A 20–30% | PTI via Telegraph India | 2 Nov 2026 |
| Journey time | ~16h10m vs "nearly 22 hours or more" | PTI via Telegraph India | 2 Nov 2026 |
| Fares, full route | Kamakhya ₹2,435/₹3,145/₹3,855 · Varanasi–Delhi ₹1,915/₹2,470/₹3,030 · Bengaluru–Mumbai ₹2,810/₹3,630/₹4,450 | CNBC-TV18 | 5 Nov 2026 |
| Stop-by-stop fares from Bengaluru | 9 rows, 3A/2A/1A | IRCTC chart via The Indian Express | 5 Dec 2026 |
| No RAC / no Tatkal / no flexi-fare | — | NDTV | 8 Nov 2026 |
| Five more rakes | next few months | Economic Times | 17 Dec 2026 |
| Distance / stops / running days | 1,117 km, 8 intermediate stops, 6 days a week | RailwayHelper route page (third-party, labelled) | read 19 Nov 2026 |
| Timings revised | — | Livemint | 10 Dec 2026 |
| Occupancy >100% mechanism | leg-wise berth resale | Times of India (Bengaluru) | 5 Dec 2026 |

**Derived, not sourced (computed on the page and labelled as computed):** boardings per run = 823 × load; berths reused = boardings − 823; 3A as % of full fare; premium ₹ and %; ₹ per hour saved; break-even fare; the PE score.

---

## 4. The formula

```
premium        = vb_fare − alt_fare
premium_pct    = premium / alt_fare × 100
hours_saved    = alt_time − vb_time
rupees_per_hour= premium / hours_saved
break_even     = alt_fare + hour_value × hours_saved

T = min(1, hours_saved / 6)                     time saved against the 6-hour anchor
S = clamp((premium_pct − 60) / (96 − 60), 0, 1) where the premium sits in the published band
U = clamp((load − 100) / (122 − 100), 0, 1)     how hard the train is to board

PE = 100 × [ 0.50·T + 0.30·(1 − S) + 0.20·(1 − U) ]

boardings = round(823 × load / 100)
```

Weights: time 50%, fare position 30%, availability 20%. Bands: ≥70 "the premium buys time", 45–69 "borderline", <45 "you are paying above your own time value".

**Sample run (page defaults):** 3A ₹2,810 vs ₹1,756, 22.00 h vs 16.17 h, load 122%.
premium ₹1,054; 60.02%; 5.83 h saved; ₹181/h; break-even ₹3,214 at ₹250/h; T 0.9717, S 0.0006, U 1.0000; PE = 100 × (0.4858 + 0.2998 + 0) = **78.56 → 79/100**, band "the premium buys time". Boardings 1,004, of which 181 are second use.

---

## 5. Copy blocks

**Headline:** 112% occupancy is not a full train

**Subhead:** 823 berths, 112% occupancy, no RAC and no Tatkal. Turn a load factor into real boardings — and check whether the 60–96% premium buys enough hours to be worth it.

**The quotable line (for a journalist):** "A 16-coach Vande Bharat Sleeper has 823 berths; at 112% occupancy the average berth carried 1.12 passengers, because a berth freed at Kalaburagi is resold to Mumbai — on Mumbai–Bengaluru that is 181 of 1,004 boardings per run."

**CTA (above the result):** Run the check on your own route
**CTA (after the result):** Check the station you are boarding at — facilities, platforms and what is near the exit.

---

## 6. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Vande Bharat Sleeper: 112% Occupancy Is Not a Full Train | Berth and Fare Check` (76 chars — trim to `Vande Bharat Sleeper: 112% Occupancy Is Not a Full Train | Fare Check` at 68 if the CMS caps at 70)

**Meta description (154 chars):**
`823 berths, 112% occupancy, no RAC and no Tatkal. Turn the load factor into real boardings and check whether the 60–96% fare premium buys enough hours.`

**Compact keywords (purchase intent, searcher's own words):**
1. vande bharat sleeper 3ac fare mumbai to bengaluru
2. vande bharat sleeper vs rajdhani which is better
3. vande bharat sleeper waitlist rac
4. is vande bharat sleeper worth the price
5. vande bharat sleeper stops and timings
6. bengaluru to mumbai overnight train fare comparison
7. vande bharat sleeper ticket booking kalaburagi to mumbai

Demand evidence: no Search Console figure exists for these on railwaystationnearme (the site's measured footprint is "station near me" 108 impressions and "nearest railway station from my location" 55 impressions, 1 Nov – 2 Dec 2026). No third-party volume figure is claimed. This is a create-demand page riding a national story, and it is scored as one.

**Schema:** `FAQPage` (the five questions), `WebPage` with `datePublished` 2026-12-18 and `dateModified`, `Dataset` for the fare ladder (name, spatialCoverage "IN", variableMeasured "AC 3-tier fare by stop", creator Indian Railways/IRCTC as republished), `BreadcrumbList` (Home → Railways → Vande Bharat Sleeper berths and fares).

**Internal links (from the money page):**
- Nine station pages: SMVT Bengaluru, Anantapur, Guntakal, Raichur, Yadgir, Kalaburagi, Solapur, Pune, Kalyan, CSMT Mumbai
- `/station-near-me/` hub
- The existing fog timetable page on railwaystationnearme (winter travel intent, same reader)
- One link out to IRCTC's own fare enquiry, marked external and `rel="nofollow noopener"`

---

## 7. Named outreach list

| Who | Why they would care | Ask |
|---|---|---|
| IRFCA (Indian Railways Fan Club) forum | The exact audience that checks rake composition and berth counts | Post the 823-berth arithmetic as a discussion thread, no link in the first post |
| RailPost (railpost.in) | Indian Railways trade news, covers occupancy releases | Offer the table as a citable graphic |
| Railways Explained (YouTube) | Explainer channel on Indian rail operations; leg-turnover is a natural episode | Offer the mechanism paragraph plus the chart as a source |
| Team-BHP travel forums | Trip-planning threads on the Bengaluru–Mumbai overnight choice | Answer one live thread with the ₹/hour arithmetic |
| r/IndianRailways | Where "is 112% even possible" gets asked | One answer, arithmetic only, disclosure that it is our page |
| Livemint railways desk | Already wrote the timing revision (10 Dec 2026) | Pitch the berth maths as a follow-up explainer |
| ET Infra | Ran the five-new-trains story (17 Dec 2026) | Pitch the "five rakes do not change 112%" line |
| The Indian Express data team | Published the IRCTC fare chart (5 Dec 2026) | Offer the computed premium-per-hour column as a free dataset |

---

## 8. What this becomes on the site

1. The calculator drops into the station-page template as a block, with the route preselected from the station the reader is on.
2. The fare ladder becomes a per-station table generated from the same IRCTC chart, one row per origin.
3. The PE model stays labelled as our instrument; the weights live in one JS object so they can be revised without touching copy.
4. Add a monthly refresh of the load factor when PIB publishes, with a `dateModified` stamp — the page decays quietly otherwise.

**Risks to hold:** load factor is a utilisation figure, never an availability promise; the 60–96% band is one route and one class and the page says so; timings were revised on 10 December 2026 so the page must send readers to NTES; no claim of affiliation with IRCTC or Indian Railways.
