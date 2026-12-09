# Build spec — The 50-km promise, priced in minutes

**Slug:** `highway-charge-stop-cost`
**Build type:** `tools` (a calculator)
**Target site:** EVchargersnearme
**Target path:** `/highway-charge-stop/`
**Tier:** T1 (emerging) · **Window:** 21 days from the 1–4 December 2026 announcement
**Publish by:** 2026-12-15 · **Hard stop:** 2026-12-22
**Source trend:** https://www.thehindubusinessline.com/economy/logistics/nhev-to-set-up-271-charging-stations-across-5500-km-of-national-highways/article71776304.ece (4 Dec 2026)
**Concept (Notion card):** 271 airport-like charging hubs on 5,500 km — the corridor map before a single one opens (EVchargersnearme) — score 38/45

---

## 1. The one-sentence pitch

India just announced 271 airport-like charging hubs every 50 km across 5,500 km of highway; this page prices one of those stops in minutes, on the charger a driver will actually meet.

**Forced-connection sentence:** This works because EVchargersnearme already owns the "where is the nearest charger" query for a driver on the road, and the NHEV announcement is the first time the network's *spacing* — not its existence — has been the news.

---

## 2. Page structure, section by section

| # | Section | Content | Job |
|---|---|---|---|
| 1 | Masthead | Kicker `NHEV 3G network · 271 hubs · announced 1–4 December 2026`; H1; standfirst; four-item meta strip (source, data, build date, runs offline) | Answers "how much should I trust this" before the first claim |
| 2 | Milestone plates | Four yellow NH kilometre-stone plates: 271 / 5,500 km / ₹12,900 cr / 50 km, each carrying its own source and date | The news, in four numbers, each attributable |
| 3 | The calculator | Left column: 11 inputs. Right column: the hero number (minutes added per stop), a verdict chip, a corridor ruler, six KPIs, a guard note | The reason the page exists. Live arithmetic, no submit button |
| 4 | Three-charger comparison | Same 26 kWh at 15 kW / 60 kW / 120 kW on-corridor, with the installed-base share for each tier | Makes the point that power, not battery, is the variable |
| 5 | Step ledger | Nine rows: step, formula, value — all recomputed live | Lets a reader audit the hero number without scrolling away |
| 6 | Network arithmetic | 271 ÷ 5,500 = one per 20.3 km vs the stated 50 km; ₹12,900 cr ÷ 271 = ₹47.6 cr per hub inside the ₹28–66 cr range; 10.0 hubs per city | The second-order numbers nobody else has computed |
| 7 | Installed-base bar | 73.2% under 30 kW / 23.7% / 2.3% / 0.8% / 9 chargers above 240 kW | The context that makes the calculator's default honest |
| 8 | Method | What is arithmetic, what is assumption, what the page refuses to forecast | The AI-visibility and trust layer |
| 9 | Sources | Seven dated entries, each with a link | The citation block a journalist lifts |
| 10 | CTA | "Find chargers near you" → EVchargersnearme | The money path |
| 11 | Footer | Build date, staging status, "arithmetic only, no forecasts" | Brand safety |

**Design:** NH kilometre-stone. Concrete-grey ground with faint lane rules, yellow milestone plates with a black border and a black base band, mono numerals, one green (corridor / on-plan) and one red (the sub-30 kW penalty) accent, no third colour. Full design record at `designs/layouts/highway-charge-stop-cost/design.md`.

---

## 3. The data table

Every figure that appears on the page, with its source and date. Third-party compilations are labelled.

| # | Figure | Value | Source | Date | Label |
|---|---|---|---|---|---|
| 1 | 3G energy stations planned | 271 | The Hindu BusinessLine | 2026-12-04 | Reported |
| 2 | E-Highway network length | 5,500 km | The Hindu BusinessLine | 2026-12-04 | Reported |
| 3 | Cities / states covered | 27 cities / 14 states | Hindustan Times | 2026-12-04 | Reported |
| 4 | Project cost | ₹12,900 crore (≈ $1.381 bn) | NamasteCar; BusinessLine | 2026-12-01 / 2026-12-04 | Reported |
| 5 | Planned hub spacing | one every 50 km on the Golden Quadrilateral | Hindustan Times | 2026-12-04 | Reported |
| 6 | Investment per station | ₹28–66 crore | BW Auto World; NamasteCar | 2026-12-01 | Reported |
| 7 | Real-estate adviser / DBOT mandate | JLL, with Right of First Offer | The Hindu BusinessLine | 2026-12-04 | Reported |
| 8 | Trial corridors and lengths | Delhi–Agra 225 km (2020); Delhi–Jaipur 272 km (2022); Chennai–Trichy 332 km (2024); 829 km total | NamasteCar | 2026-12-01 | Reported |
| 9 | E-highway upgradation rate | 12,000 km at ₹1 crore per km, PPP annuity | NamasteCar (quoting Abhijeet Sinha) | 2026-12-01 | Reported, attributed |
| 10 | Public charging stations, India | 52,718 | PIB, Ministry of Heavy Industries (BHEL portal) | 2026-07-21 | Official |
| 11 | Of those, with a car fast charger | 16,561 (31.4%) | PIB | 2026-07-21 | Official |
| 12 | Stations as on 31 Mar 2026 | 52,718 | Lok Sabha USQ 1956 | 2026-07-30 | Official |
| 13 | EV chargers counted | 67,657 (incl. 1,139 battery-swap) | Rubix Sectoral Insights, Vayana | 2026-08 | Third-party compilation of BHEL / MHI data |
| 14 | Non-swap chargers by rating | <30 kW 48,709 (73.2%); 30–60 kW 15,753 (23.7%); 61–120 kW 1,513 (2.3%); 121–240 kW 534 (0.8%); >240 kW 9 | Rubix / Vayana | 2026-08-07 | Third-party compilation |
| 15 | Chargers above 60 kW | 2,056 (3.1%) | computed from #14 | — | Our arithmetic |
| 16 | Hubs per 1,000 km | 49.3 | computed from #1, #2 | — | Our arithmetic |
| 17 | Average spacing across the whole network | 20.3 km | computed from #1, #2 | — | Our arithmetic |
| 18 | Average cost per hub | ₹47.6 crore | computed from #1, #4 | — | Our arithmetic |
| 19 | Hubs per city | 10.0 | computed from #1, #3 | — | Our arithmetic |
| 20 | Highway charger spacing today | ~91% of national highway length has a charger roughly every 50 km | MeraEV | 2026-07-31 | Third-party estimate, disputed by the outlet itself |
| 21 | Highway fast-charger counts, top routes | NH48 652 (+41%); NH44 574 (+70%); NH66 240 (+45%); NH16 227 (+92%); NH65 213 (+46%) | Mint, citing ExpWithEVs | 2026-01-25 | Third-party data provider |

**Not on the page, deliberately:** hub power rating (NHEV has not published one), hub opening dates (none published), tariff (none published), the Allahabad High Court proceedings on the PCS examinations (unrelated, and off-limits under brand safety), and any state-level or district-level route sheet (does not exist publicly).

---

## 4. The arithmetic

```
leg1    = R × (s − r) / 100                      km before the first stop
legN    = R × (t − r) / 100                      km between stops after a charge
stops   = ceil((D − leg1) / legN)                zero if D ≤ leg1
energy  = B × (t − r) / 100                      kWh added per stop
charge  = energy ÷ (P × η) × 60                  minutes at the plug
detour  = d ÷ 40 × 60                            minutes off the corridor, at 40 km/h
stop    = charge + o + detour                    minutes per stop
drive   = D ÷ v × 60                             minutes driving
total   = drive + stops × stop                   minutes door to door
per100  = stops × stop ÷ D × 100                 minutes added per 100 km
```

**Weight of each input.** The hero number is `stop`, and the inputs split into three groups by how they move it:

| Input | Weight in `stop` | Why |
|---|---|---|
| Charger power `P` | **Inverse, and the largest lever.** `charge` is exactly ∝ 1/P. Halving P doubles `charge`. | From 60 kW to 15 kW, `charge` goes 28.9 → 115.6 min |
| Efficiency `η` | Inverse, same term as P. `η = 0.90` adds 11.1% to `charge` versus a perfect cable | 26 kWh ÷ (60 × 0.90) = 0.4815 h |
| Charge window `t − r` | Linear through `energy`, so through `charge` | 80 − 15 = 65 points of battery |
| Battery `B` | Linear through `energy` | 40 kWh × 0.65 = 26 kWh |
| Detour `d` | Additive, 1.5 min per km | 8 km → 12.0 min |
| Overhead `o` | Additive, 1:1, once per stop | 6 min |
| Range `R`, start `s`, reserve `r`, target `t` | Change the **stop count** only, never the per-stop minutes | They set `leg1` and `legN` |
| Speed `v` | Touches `drive` only, never `stop` | 272 ÷ 80 × 60 = 204 min |

**Sample input, fully worked.** Delhi–Jaipur, 272 km (the 2022 NHEV trial corridor); 300 km real highway range; 40 kWh usable; start 100%; reserve 15%; charge to 80%; 60 kW charger; η = 0.90; 8 km round-trip detour; 6 min overhead; 80 km/h.

```
leg1   = 300 × (100 − 15) / 100        = 255.0 km
legN   = 300 × (80 − 15) / 100         = 195.0 km
stops  = ceil((272 − 255) / 195)       = ceil(0.0872) = 1
energy = 40 × (80 − 15) / 100          = 26.0 kWh
charge = 26 ÷ (60 × 0.90) × 60         = 28.889 min
detour = 8 ÷ 40 × 60                   = 12.0 min
stop   = 28.889 + 6 + 12               = 46.889 min
drive  = 272 ÷ 80 × 60                 = 204.0 min
total  = 204 + 1 × 46.889              = 250.889 min  (4 h 10.9 m)
per100 = 46.889 ÷ 272 × 100            = 17.24 min per 100 km
```

At 15 kW, same trip, same 26 kWh: `charge = 26 ÷ (15 × 0.90) × 60 = 115.556 min`; `stop = 133.556 min`; `total = 337.556 min` (5 h 37.6 m). **86.667 minutes — 1 h 26.7 m — more, for one stop.**

At 120 kW on the corridor (`d = 0`): `charge = 14.444 min`; `stop = 20.444 min`; `total = 224.444 min`. The spread between the worst and best case on one stop is **113.1 minutes**.

---

## 5. Copy blocks

**Headline (H1)**
> The 50-km promise, priced in minutes

**Subhead / standfirst**
> India plans 271 airport-like charging hubs every 50 km across 5,500 km of highway. This page works out what a charging stop actually costs you on the trip you are taking — and how much of that cost comes from the charger you find, not the car you drive.

**The quotable line (the one a journalist lifts)**
> 73% of India's chargers are under 30 kW, and on one 272-km Delhi–Jaipur run the difference between the charger you find and the one you want is 1 hour 27 minutes.

**Second quotable line (for the data desk)**
> 271 hubs across 5,500 km is one every 20.3 km on average, not the 50 km the plan states.

**Verdict chips (live, four states)**
> One charge covers it · Shorter than a coffee queue · A coffee stop · A sit-down meal · Half a working day, per stop

**Call to action**
> **Planning the trip itself?** The arithmetic above tells you what a stop costs. The charger list tells you where it is — city by city, with the connector type and the opening hours, from the open map data. → *Find chargers near you*

**Method disclaimer (footer)**
> Arithmetic only. No forecasts, no advice.

---

## 6. SEO

**Target keyword:** highway EV charging stop time India

**SEO title** (58 characters):
> Highway EV Charging Stop Time India | Minutes, Not Guesswork

**Alternate title, if the site prefers the news first** (61 characters):
> 271 EV Charging Hubs, 50 km Apart | What One Stop Costs You

**Meta description** (154 characters):
> 271 airport-like EV hubs are planned every 50 km across 5,500 km of Indian highway. Work out what one charging stop costs your trip, and why charger power decides it.

**H1:** The 50-km promise, priced in minutes

**URL:** `/highway-charge-stop/`

**Compact keywords and their demand evidence.** No search-volume tool was pulled for this run. Treat every phrase below as a keyword *hypothesis* to check in Search Console or a keyword tool before the page is promoted — not as a measured figure.

| Phrase | Why it should exist | Evidence status |
|---|---|---|
| highway ev charging stop time india | the page's own subject | unmeasured — check |
| ev charging time calculator | the tool intent | unmeasured — check |
| 271 ev charging stations india | the news query | unmeasured — check |
| nhev 3g charging station | the scheme name | unmeasured — check |
| ev charging stations on golden quadrilateral | the geographic query | unmeasured — check |
| delhi to jaipur ev charging stops | corridor intent, matches the sample | unmeasured — check |
| 50 km ev charger highway india | the spacing claim | unmeasured — check |

**Search Console note:** EVchargersnearme has no flagged query footprint in the portfolio's 1 Nov – 2 Dec 2026 pull, and it is not on the "no measurable footprint — do not plan traffic-led assets" list either. This is therefore a **create-demand** page, not a harvest page. Judge it on links and on branded queries in the first 60 days, not on organic clicks in week one.

---

## 7. Schema markup

Three blocks. Replace `https://evchargersnearme.pages.dev` with the live host at promotion.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "The 50-km promise — highway EV charging stop cost",
      "url": "https://evchargersnearme.pages.dev/highway-charge-stop/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "browserRequirements": "Runs offline, no account",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "description": "Calculates the minutes a highway EV charging stop adds to a trip from range, battery size, state of charge, charger power, detour and overhead."
    },
    {
      "@type": "Dataset",
      "name": "India highway EV charging network and installed-base figures, December 2026",
      "description": "271 planned 3G energy stations across 5,500 km, 27 cities, 14 states, at a project cost of INR 12,900 crore, set against the installed base of 66,518 non-battery-swap chargers counted on 7 August 2026.",
      "temporalCoverage": "2026-07/2026-12",
      "spatialCoverage": { "@type": "Place", "name": "India" },
      "creator": { "@type": "Organization", "name": "SKM Studio" },
      "isBasedOn": [
        "https://www.thehindubusinessline.com/economy/logistics/nhev-to-set-up-271-charging-stations-across-5500-km-of-national-highways/article71776304.ece",
        "https://www.vayana.com/wp-content/uploads/2026/09/Rubix-Sectoral-Insights-EV-Charge-Point-Operator-Sep-2026.pdf",
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287125"
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How long does an EV charging stop take on an Indian highway?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "On a 272-km Delhi–Jaipur run with a 40 kWh battery charged from 15% to 80%, the 26 kWh added takes 28.9 minutes on a 60 kW charger, 115.6 minutes on a 15 kW charger and 14.4 minutes on a 120 kW charger. Adding a 6-minute overhead and an 8-km detour, the stop costs 46.9, 133.6 and 20.4 minutes respectively."
          }
        },
        {
          "@type": "Question",
          "name": "How many public EV chargers does India have?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "52,718 public charging stations on the BHEL portal as of 21 July 2026, of which 16,561 have a fast charger for cars (PIB, Ministry of Heavy Industries). A separate count of 7 August 2026 found 66,518 non-battery-swap chargers, 73.2% of them rated under 30 kW."
          }
        },
        {
          "@type": "Question",
          "name": "How far apart will the 271 new charging hubs be?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The plan states one hub every 50 km on the Golden Quadrilateral routes. Across the whole 5,500-km network, 271 hubs averages one every 20.3 km, which implies the remaining hubs sit on branches off the Golden Quadrilateral. NHEV has not published the route sheet."
          }
        },
        {
          "@type": "Question",
          "name": "When will the 271 hubs open?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No opening date has been published. EoDB appointed JLL as real-estate adviser on 1 December 2026 for the design, build, operate and transfer stages, and named 16 highway sites for feasibility assessment. No hub is built."
          }
        }
      ]
    }
  ]
}
```

---

## 8. Internal links and the money path

| Link | Anchor text | Where it goes | Why |
|---|---|---|---|
| Primary CTA | Find chargers near you | `evchargersnearme.pages.dev` | The conversion step: the calculator creates the question, the city page answers it |
| In-body, section 6 | city-by-city charger list | `/delhi/`, `/jaipur/`, `/chennai/` | Passes the corridor intent to the city pages |
| In-body, section 7 | India's charger mix | a future `/charger-mix/` reference page | The one table a journalist will cite; park until the calculator earns traffic |
| Cross-portfolio | public charging in your city | `mapsnearme` listing for CPOs | Secondary monetisation: a charge-point operator claims its listing |
| Cross-portfolio | what a charger costs to install | `skmtools.pages.dev/audit/` | Tertiary; only if a home-charger installation lead form exists |

**Conversion path:** calculator → corridor or city page → the charger list with connector and hours → either a "claim this listing" CTA for a CPO (paid) or an affiliate/lead hand-off to a charging-network app. No email gate: the page's job is the link, not the address.

**Two adjacent offers this audience would pay for**
1. A **corridor report** — the same arithmetic run across the 20 busiest intercity corridors, sold as a PDF to fleet and logistics operators. The calculator is the free sample.
2. A **CPO listing tier** on mapsnearme — charger operators pay to appear first on the corridor pages their chargers sit on. The calculator supplies the traffic, the directory supplies the inventory.

**Follow-ups that keep the page alive**
1. When NHEV publishes hub power or the route sheet, refresh the three-charger comparison with the real number.
2. Convert the page into an annual "state of the highway charger" board each December.
3. Add a `llms.txt` to EVchargersnearme if it has none — the page is written to be quotable by an AI answer, and the crawler rules must allow it.

---

## 9. Outreach list

Named, with why each would care. Every one of these has covered the NHEV announcement or the charging-infrastructure beat in the last 90 days.

| Outlet / person | Why they would cite this | Angle to lead with |
|---|---|---|
| **Rishi Ranjan Kala**, The Hindu BusinessLine (bylined the 4 Dec 2026 NHEV story) | Broke the ₹12,900 crore number; a per-hub and per-km read of it is a natural follow | "Your 271-hub story works out to ₹47.6 crore a hub and one station every 20.3 km — inside your own ₹28–66 crore range" |
| **Sagar Bais**, NamasteCar (1 Dec 2026, trial table) | Published the 829-km trial table this page uses as its presets | "I turned your three trial corridors into a stop-time calculator; Delhi–Jaipur comes out at 47 minutes on a 60 kW unit and 134 on a 15 kW one" |
| **Ayaan Kartik**, Mint (25 Jan 2026, highway charger growth) | Already reports route-level charger counts from ExpWithEVs | "Corridor counts plus charger power equals stop time — here is the missing half of your route table" |
| **MeraEV editorial** (31 Jul 2026, "corridor reality check") | Made the same argument about "a charger" doing heavy lifting | "You said a 50-km gap can hide a 15 kW point; here is what that costs in minutes" |
| **BW Auto World** mobility desk (1 Dec 2026) | Covered the JLL mandate | The DBOT and RoFO detail plus the arithmetic |
| **NDTV Auto / NDTV India** (5 Dec 2026, Hindi) | Ran the 50-km story for a consumer audience | A Hindi one-paragraph summary plus the calculator link; the page needs a Hindi head-term variant |
| **Team-BHP** (EV ownership forum) | The most-cited Indian forum for real-world highway range and charging complaints | Post the Delhi–Jaipur worked example as a forum post with the calculator, not as a link drop |
| **r/IndiaEVs**, **r/CarsIndia** | Owner-to-owner range discussion | Same worked example; answer three existing threads before posting one |
| **Tata Power EV charging** (FY26 report, 1,160+ points across 254 corridors) | Owns the largest highway fast-charging footprint and benefits from a page that prices power | "Your 254 corridors are the data spine for a stop-time benchmark; want the arithmetic?" |
| **Statiq** (Akshit Bansal, quoted in Mint on corridor spacing) | Publicly argues for "realistic spacing, redundancy, predictable availability" | The 20.3-vs-50 km arithmetic directly supports that argument |

**Do not contact:** any outlet to argue about the Allahabad High Court proceedings on the PCS examinations. Unrelated, and off-limits.

---

## 10. Risk and brand safety

- **Low risk.** EoDB, NHEV, JLL and the Ministry are all named positively. No allegation, no named individual's conduct.
- **Never say "live", "open" or "built".** No hub exists. Every mention is "announced", "planned" or "proposed". This is the single most likely error in a rewrite.
- **Never state hub power.** NHEV has published none. The 120 kW plate is labelled as an assumption, twice.
- **Do not touch the Allahabad High Court matter** concerning the UPPSC PCS examinations. It surfaced in the same week's news, is an ongoing case with no connection to EV charging, and brand safety rules it out.
- **Label the third-party compilation.** The 66,518-charger breakdown is Rubix/Vayana's compilation of BHEL and Ministry figures, not an official count. Say so.
- **The 91% figure is contested by the outlet that published it.** If used at all, use it with MeraEV's own caveat. It is currently not used on the page.
- **No investment or purchase advice.** The page prices a stop. It does not say which car to buy or which operator to use.
- **Currency:** ₹ throughout; the dollar figure appears once, as a direct quote from the announcement.

---

## 11. Promotion checklist

1. Move `index.html` to `evchargersnearme` as `/highway-charge-stop/`, drop the `noindex` meta.
2. Add the three JSON-LD blocks from section 7.
3. Rewrite the CTA to point inward at the city pages rather than outward at the site root.
4. Add the URL to `sitemap.xml` and to `llms.txt`.
5. Keep the sources block verbatim — it is the reason a journalist will cite the page.
6. Leave the design record in place; a design must survive its build.
