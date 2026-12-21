# Build spec — The fog leave-by clock

**Concept:** The fog leave-by clock — how much earlier to leave when visibility is 50 m (restareanearme)
**Notion card:** score 38/45, T0, SHIP NOW, window 5 days, Draft → In build
**Target site:** restareanearme · target path `/fog-leave-by-clock/`
**Build type:** tools (a calculator)
**Built:** 22 December 2026 · **Publish by:** 24 December 2026 · **Hard stop:** 31 December 2026
**Source trend:** Business Today, 20 December 2026 — "Fog blankets north India, snow covers hills: IMD warns of flight, rail disruptions till Dec 25" (https://www.businesstoday.in/india/story/fog-blankets-north-india-snow-covers-hills-imd-warns-of-flight-rail-disruptions-till-dec-25-574555-2026-12-20)

---

## 1. What this page is

A calculator, not an article. A driver on NH-48 at 05:00 in December has one question: **if I leave now, when do I arrive, and how many stops can I still take?** Google Maps answers the first half with a number that assumes clear roads. This page answers both halves with the visibility that is actually outside.

The asset is the speed cap. Google's time is a free-flow number; fog removes it. The page converts visibility into a maximum average speed, then into minutes, then into a leave-by time.

**The one-sentence claim a journalist can quote:** at 50 m visibility the Delhi–Jaipur run is 2 h 11 m longer than Google's estimate (274 km, Google 4 h 40 m → 6 h 51 m).

---

## 2. Page structure, section by section

| # | Section | Content | Why it is there |
|---|---|---|---|
| 1 | H1 + lede | "Google says 4 h 40 m. At 50 m visibility it does not." + one-line explanation | States the gap the page closes, in the searcher's own terms |
| 2 | Input panel | Corridor presets (Delhi–Jaipur, Delhi–Agra, own route), distance, normal drive time, visibility slider 0–1,000 m, departure time, deadline, stops, minutes per stop | Everything the arithmetic needs, nothing else |
| 3 | Output panel (hero) | Leave-by time as the largest element; band pill; normal time, fog time, extra minutes, arrival, stops that still fit; a warning below 200 m and a stronger one below 50 m | One number first, arithmetic underneath |
| 4 | Band table | Arrival at 50 m, 100 m and 200 m from the same departure | The IMD bands are how the forecast is written; the table lets a reader pick the band they were warned about |
| 5 | Formula block | The six lines of arithmetic and the weights, in monospace | The page prints its own method; nothing is hidden |
| 6 | Method steps | Four numbered steps from Google's speed to the leave-by time | A reader can check the sum by hand |
| 7 | Sources table | Every input, its value, its source and its date | No figure without a date |
| 8 | FAQ | 4 questions, `FAQPage` schema | Captures "is the expressway open", "is it safe to drive" |
| 9 | Footer | Staging note, the no-safety-claim line | Brand safety, and honesty about what the model is |

---

## 3. The computation

```
v_free   = distance ÷ (normal_minutes ÷ 60)          km/h, Google's own average
v_cap(V) = 90                        if V ≥ 200 m
         = 40 + (V − 50) ÷ 3         if 50 ≤ V < 200 m
         = 0.8 × V, floor 10 km/h    if V < 50 m
v_use    = min(v_free, v_cap)
fog_min  = distance ÷ v_use × 60
extra    = fog_min − normal_min
arrival  = depart + fog_min + stops × minutes_per_stop
leave_by = deadline − fog_min − stops × minutes_per_stop − 15
```

**Weights and where each one comes from**

| Weight | Value | Basis |
|---|---|---|
| No-penalty ceiling | 200 m | TRL LR958 motorway fog study: traffic speeds "substantially unaffected until the driver's visibility distance falls below about 200 m" |
| Top cap | 90 km/h | The cap only binds when Google's own average is above it; it never raises a speed |
| Cap at 50 m | 40 km/h | Our calibration. Deliberately below the 64 km/h a dry-road stopping-distance solve allows at 50 m with a 1.5 s reaction time and μ = 0.7, so the tool never recommends the physical maximum |
| Slope 50→200 m | linear, 50 km/h over 150 m | Interpolation between the two anchored points; TRL found a linear drop below 200 m |
| Below 50 m | 0.8 × V, floor 10 km/h | Keeps the function continuous at 50 m (40 km/h) and finite at 0 m |
| Arrival buffer | 15 min | Ours — parking and the last kilometre |

**Worked sample (the one printed in the build index):** Delhi–Jaipur, 274 km, Google 280 min, visibility 50 m, 1 stop of 20 min, leave 05:00, deadline 12:30.
v_free = 274 ÷ 4.6667 = 58.71 km/h. v_cap(50) = 40. v_use = 40. fog_min = 274 ÷ 40 × 60 = 411.0 min. extra = 411 − 280 = 131 min (2 h 11 m). leave_by = 750 − 411 − 20 − 15 = 304 min = **05:04**. Arrival = 300 + 411 + 20 = 731 = **12:11**. Stops that fit = floor((750 − 300 − 411) ÷ 20) = floor(1.95) = **1**.

---

## 4. Data table, with sources

| Column | Value / unit | Source | Date |
|---|---|---|---|
| Corridor | Delhi–Jaipur (NH-48 / NE-4), 274 km | TravelAdda highway toll & fuel guide | 12 Nov 2026 |
| Corridor | Delhi–Agra (Yamuna Expressway), 233 km | TravelAdda highway toll & fuel guide | 12 Nov 2026 |
| Normal drive time | Delhi–Jaipur 4 h 40 m (Google) | Notion card, quoting Google Maps | 20 Dec 2026 |
| Normal drive time | Delhi–Agra 3 h 20 m, mid of the published 3–4 h range | Holiday Mitra distance calculator | undated page, checked 22 Dec 2026 |
| Visibility band | <50 very dense · 50–199 dense · 200–499 moderate · 500–999 shallow · ≥1,000 none | Hindustan Times, quoting IMD | 21 Dec 2026 |
| Observed disruption | 184 departures delayed, 33 cancelled by 11:00; RVR 1,600–2,000 m; 42 trains late | CNBC TV18 | 17 Dec 2026 |
| Observed disruption | Visibility 400 m at 02:30, 500 m at 05:30 (Safdarjung); 1,200 m at Palam; 62 flights delayed | Hindustan Times | 21 Dec 2026 |
| Zero-visibility stations | Ambala, Bareilly, Bahraich, Gorakhpur, Babatpur, Azamgarh, Patna, Purnia at 05:30 | Business Today (IMD 08:35 bulletin) | 20 Dec 2026 |
| Warning window | East UP very dense fog 20–25 Dec; West UP 20–21 and 24–25; Bihar to 25 Dec; WB–Sikkim 21–23 Dec; Odisha 20–23 Dec | Business Today | 20 Dec 2026 |
| Speed–visibility relation | Speeds substantially unaffected above ~200 m, linear fall below | TRL LR958, UK Transport and Road Research Laboratory | 1978 (method still cited) |
| Airport operations baseline | IGI more than 900 flight operations a day | Kulkarni et al., *Atmosphere* 10(4):198 | 12 Apr 2019 |
| Fog cost baseline | 653 h of dense fog 2011–16 → 351 cancellations, 398 diversions, 567 delays, ≈$3.9 m | Kulkarni et al., *Atmosphere* 10(4):198 | 12 Apr 2019 |

**Not yet in the table — the Data Collector's job:** rest areas, dhabas and fuel pumps per corridor with distance from origin, `opening_hours`, free/paid, toilets. Source: OpenStreetMap extracts in `global-spatial-vault`. The page must not publish a corridor table until those rows exist.

---

## 5. Copy blocks

**SEO title (57 characters):** `Fog Leave-By Calculator | How Early to Leave in Fog`

**Meta description (154 characters):** `Enter your corridor and today's visibility. The clock returns your leave-by time, the minutes fog adds and the rest stops that still fit before you are late.`

**H1:** Google says 4 h 40 m. At 50 m visibility it does not.

**Subhead:** Set the corridor and the visibility outside. The clock returns the time you have to leave, the minutes the fog adds to the drive, and how many rest stops still fit before you are late. It runs entirely in this page.

**The quotable line:** At 50 m visibility the Delhi–Jaipur run is 2 h 11 m longer than Google's estimate — 6 h 51 m instead of 4 h 40 m.

**Call to action (under the output panel, added at promotion):** `Find the rest stops on this corridor →` linking to the NH-48 corridor page on restareanearme.

**Risk line, printed in the footer:** This page never states that a road is safe. It takes the visibility you type in and returns arithmetic.

---

## 6. Schema markup

`WebApplication` for the calculator, `FAQPage` for the four questions, `Dataset` for the corridor table once it exists. `SoftwareApplication` is deliberately not used — the page is free and needs no aggregateRating.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Fog leave-by clock",
      "applicationCategory": "TravelApplication",
      "operatingSystem": "Any (browser)",
      "isAccessibleForFree": true,
      "description": "Converts visibility in metres into a maximum average driving speed, then into a leave-by time for Indian highway corridors.",
      "featureList": ["Leave-by time", "Extra minutes by visibility band", "Rest stops that fit before a deadline"],
      "publisher": {"@type": "Organization", "name": "restareanearme"}
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "Is this a forecast?", "acceptedAnswer": {"@type": "Answer", "text": "No. It takes the visibility you enter and returns arithmetic. When the visibility changes, change the input."}},
        {"@type": "Question", "name": "Why is 200 m free and 50 m so expensive?", "acceptedAnswer": {"@type": "Answer", "text": "The speed cap falls from 90 km/h at 200 m to 40 km/h at 50 m and keeps falling below that, so a slightly slower drive at 200 m becomes more than double at 50 m."}},
        {"@type": "Question", "name": "Does this tell me a road is safe?", "acceptedAnswer": {"@type": "Answer", "text": "No. It never says a road is safe and never raises your speed above what you entered."}},
        {"@type": "Question", "name": "Where do the rest stops come from?", "acceptedAnswer": {"@type": "Answer", "text": "Not yet in this build. The corridor tables with distance, opening hours and toilets come from OpenStreetMap opening_hours data on the four corridors."}}
      ]
    }
  ]
}
```

---

## 7. Internal links

| Link | Anchor | Why |
|---|---|---|
| restareanearme `/nh-48-delhi-jaipur/` | Find rest stops on NH-48 | The money page — corridor listings |
| restareanearme `/yamuna-expressway-delhi-agra/` | Rest stops on the Yamuna Expressway | Second corridor money page |
| dhabanearme | Dhabas on this corridor | Same audience, 20 minutes later |
| petrolpumpsnearme | Fuel before the fog stretch | Cross-sell at the same moment |
| tirenearme | Tyre shops on the corridor | Winter tyre and pressure check before a slow drive |
| toiletsnearme | Toilets that are open before 07:00 | The stop question the clock creates |
| railwaystationnearme | Trains that skip the drive | The alternative when visibility is under 50 m |

---

## 8. Outreach list — named, with the reason each one would care

| Who | Why they would run it |
|---|---|
| **Hindustan Times, Delhi desk** | Ran the 21 Dec visibility story (400 m, 62 flights delayed). This gives their readers the road half of the same morning. |
| **CNBC TV18 aviation desk** | Published the 17 Dec counts (119 → 184 delays, 33 cancellations, 42 trains late). The clock turns their count into a driver's decision. |
| **The Daily Jagran, Delhi** | Ran 184 delays and 33 cancellations with the Safdarjung visibility series. A quote-ready number is what they lack. |
| **News18 Delhi** | Ran the IndiGo fog advisory. Their audience is the stranded passenger deciding whether to drive instead. |
| **Business Today weather desk** | Source of the 20 Dec IMD warning to 25 Dec. A utility built on their bulletin is a natural follow-up. |
| **Navdeep Dahiya (weather analyst, X)** | Quoted by Zee News on 18 Dec forecasting the next dense-fog phase. He posts visibility numbers his followers then have to act on. |
| **Delhi Traffic Police advisory account (X)** | Posts corridor advisories on dense-fog mornings; a leave-by number is the missing half of the advisory. |
| **r/delhi** | The 05:00 "should I drive to Jaipur today" thread recurs every December. Post the tool, not the article. |
| **r/india, r/IndiaSpeaks** | Same question at national scale during the 20–25 Dec warning window. |
| **Team-BHP travel forum** | Long-form highway trip reports on NH-48 and the Yamuna Expressway; members plan departures to the minute. |
| **Delhi–Jaipur cab operators' associations** | They field the question by phone every fog morning; a link saves them the explanation. |
| **Down To Earth (transport)** | Covers fog economics; the 2019 *Atmosphere* loss figures plus a live calculator is a usable package. |

---

## 9. Promotion notes

1. Strip the staging kicker, the `noindex` meta and the footer staging line.
2. Add the site header and footer, the corridor CTA under the output panel, and the corridor table once the Data Collector lands it.
3. Publish `/fog-leave-by-clock/` and link it from every corridor page and from the restareanearme homepage winter block.
4. Refresh the visibility default each morning of the warning window from the IMD bulletin, with the bulletin's own timestamp in the sources table.
5. After 25 December, keep the page live as a seasonal tool and re-date the sources table for the January fog spell.
