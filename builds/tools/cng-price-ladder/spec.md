# Build spec — The CNG price ladder

**Concept (Notion card):** The CNG price ladder — every hike since January, and what 1 December adds (cngpumpsnearme)
**Build type:** tool (calculator on a data table)
**Target site:** cngpumpsnearme → `/cng-price-hike-december-2026/`
**Tier / window:** T3 recurring, 60 days → publish by **14 December 2026**, hard stop **29 January 2027**
**Score:** 40/45 · Verdict: BUILD NEXT (promoted to SHIP NOW this run — the December revisions are still landing)
**Staging:** https://skm-lab.pages.dev/builds/tools/cng-price-ladder/

---

## 1. What the page is for

One sentence: *what the 1 December CNG revision costs me a month, and is CNG still worth it where I live.*

The searcher is not looking for news. They are standing at a pump, or about to choose between a CNG and a petrol variant, and they want a rupee figure for their own distance. The page gives the figure, then hands them the nearest pump that sells at that rate.

The ladder is the linkable object. The calculator is the reason to stay. The pump directory is the reason the page earns.

---

## 2. Page structure, section by section

| # | Section | What it holds | Job |
|---|---|---|---|
| 0 | Masthead | Kicker "The fuel rate card · CNG, December 2026"; H1; dek naming the three repeat hikers (Jaipur third in two months, Vadodara second in a month); dateline "rates as published 1–11 Dec 2026" | Establish a record, not a forecast. The dateline is the trust signal. |
| 1 | The answer | The one big number: ₹ saved per km in the default city (Mumbai), with the hike cost a month, the hike cost a year and the break-even kilometres as three side tiles | A visitor who never scrolls still leaves with a number |
| 2 | Calculator | City select → CNG ₹/kg, petrol ₹/l, hike ₹/kg, km/month slider, km/kg, km/l, CNG premium. Outputs: ₹/km each fuel, monthly bill each fuel, monthly saving, hike cost a month and a year, hike as % of bill, break-even km and months, two bars, and a substituted-arithmetic line | The interactive asset. Every input editable, nothing hidden |
| 3 | The ladder | 17 rows, lowest rate first: city, supplier, CNG ₹/kg, change on 1 December, petrol ₹/l, as-published date. Vadodara appears three times, once per supplier | The table a journalist cites and a reader screenshots |
| 4 | The arithmetic | The worked formula in mono, next to three short prose blocks: why the hike is smaller than it reads; what the page does not price | Kills the "where did this come from" objection |
| 5 | FAQ | Five questions, `<details>` blocks, each answer sourced | Wins the featured snippet and feeds FAQPage schema |
| 6 | Sources | Eight dated links, then a build stamp | Every number traceable to a URL and a date |

The Vadodara callout sits under the ladder: three suppliers, one city, ₹6.45 spread on the same day. It is the strongest single fact on the page and the one an editor will quote.

---

## 3. The data table

Columns exactly as they appear on the page. Every row carries the date the rate was published.

| City | Supplier | CNG ₹/kg | Change on 1 Dec | Petrol ₹/l | As published | Source |
|---|---|---|---|---|---|---|
| Delhi / NCR | Indraprastha Gas | 86.98 | 0.00 | 102.12 | 1 Dec 2026 | Goodreturns 1 Dec; PPAC 7 Dec |
| Mumbai / MMR | Mahanagar Gas | 91.50 | +1.50 | 111.21 | 1 Dec 2026 | Goodreturns 1 Dec; PPAC 7 Dec |
| Vadodara | Vadodara Gas | 92.50 | +2.00 | — | 1 Dec 2026 | Gujarat News 3 Dec |
| Rewari | — | 93.59 | 0.00 | — | 1 Dec 2026 | Goodreturns 1 Dec |
| Vadodara | Gujarat Energy | 93.76 | — (₹5 mid-Nov) | — | mid-Nov 2026 | Gujarat News 3 Dec |
| Ahmedabad | Adani Total Gas | 98.47 | — | 102.15 | 1 Dec 2026 | Jagran Josh 1 Dec; India Today 11 Dec |
| Vadodara | Adani Total Gas | 98.95 | — (5 Nov) | — | 5 Nov 2026 | Gujarat News 3 Dec |
| Pune | MNGL | 99.00 | +1.25 | 113.17 | 1 Dec 2026 | Jagran Josh 1 Dec; India Today 11 Dec |
| Jalandhar | Adani Total Gas | 100.00 | — | — | 1 Dec 2026 | Jagran Josh 1 Dec |
| Chennai | — | 101.50 | +2.00 | 107.77 | 1 Dec 2026 | Goodreturns 1 Dec; PPAC 7 Dec |
| Faridabad / Haryana | Adani Total Gas | 102.60 | — | — | 1 Dec 2026 | Jagran Josh 1 Dec |
| Jaipur | Torrent Gas | 103.50 | +2.00 | 112.49 | 1 Dec 2026 | Goodreturns 1 Dec; India Today 11 Dec |
| Mathura | — | 106.00 | +2.00 | — | 1 Dec 2026 | Goodreturns 1 Dec |
| Unnao | Green Gas | 107.00 | +2.00 | — | 1 Dec 2026 | Jagran Josh 1 Dec |
| Ayodhya / Sultanpur | Green Gas | 108.00 | +2.00 | — | 1 Dec 2026 | Jagran Josh 1 Dec |
| Lucknow / Agra | Green Gas | 110.00 | +2.00 | 102.23 | 1 Dec 2026 | Jagran Josh 1 Dec; India Today 11 Dec |
| Hyderabad | — | 115.00 | 0.00 | 116.15 | 11 Dec 2026 | Goodreturns 11 Dec; India Today 11 Dec |

**Supporting figures, each dated:**

- MGL has raised Mumbai eight times in 11 months, ₹11 in total, from ₹80.50/kg in January 2026 — Goodreturns, 1 Dec 2026.
- Vadodara Gas: +₹2 on 1 December after +₹1.50 on 1 November, ₹3.50 (3.9%) in 31 days; reason given, a cut in domestic gas allocation and costlier RLNG, whose landed price rose about 26% in a year — Gujarat News, 3 Dec 2026.
- A Vadodara rickshaw using 5 kg a day pays about ₹300 more a month — Gujarat News, 3 Dec 2026.
- Torrent Gas's Jaipur increase is its third in two months — Goodreturns, 1 Dec 2026.
- CNG has crossed ₹100/kg in several cities — Jagran Josh, 1 Dec 2026.
- Delhi was reported to be spared a ₹2 rise ahead of elections — InvestSights, 3 Dec 2026, citing The Economic Times. Report as attributed, not established.

**Data hygiene rule for the build.** Where two sources disagree, the government source wins and the disagreement stays visible on the page. Mumbai petrol was ₹111.21 on PPAC's 7 December metro table and ₹113.18 on one aggregator on 11 December; the page uses PPAC and says so in the FAQ. Never average two prices.

**What Data Collector must add before promotion:** petrol ₹/l for Rewari, Jalandhar, Mathura, Unnao, Ayodhya, Sultanpur, Faridabad and the three Vadodara suppliers' own petrol rates; the January 2026 baseline CNG rate for Delhi, Chennai and Hyderabad so the "since January" ladder is complete for every city, not only Mumbai and Vadodara.

---

## 4. Copy blocks

**SEO title (formula: target keyword | benefit or searcher's outcome):**
`CNG Price Hike December 2026: Every City's Rate | What It Costs You Per Km`

**Meta description (151 characters):**
`Every CNG rate published after the 1 December 2026 revision, city by city, plus the calculator that turns your rate into rupees per km and rupees a month.`

**H1:** Every CNG hike since 1 November, in one ladder

**Subhead (dek):** Seventeen cities re-priced their compressed natural gas on or before 1 December 2026. In Jaipur that was the third hike in two months; in Vadodara the second in a month. This page turns your city's rate into the only number that decides anything: rupees per kilometre.

**The quotable line (for a journalist, one sentence):**
> At 25 km/kg and 18 km/l, Mumbai's ₹1.50 December CNG rise adds ₹72 a month to a 1,200 km driver — 2.38% of the ₹3,022 a month that CNG already saves over petrol.

**The second quotable line (the one an editor will use):**
> Vadodara has three CNG prices on the same day — ₹92.50, ₹93.76 and ₹98.95 — a ₹6.45 spread inside one city.

**Primary CTA:** `Find the CNG pump nearest you →` (cngpumpsnearme city page for the selected city)
**Secondary CTA:** `Compare CNG and petrol running cost for your car →` (the comparison page)
**Tertiary, low-weight:** `Check petrol prices on your corridor →` (petrolpumpsnearme)

**Micro-copy under the calculator:** *Use the figure your own car reports, not a brochure number.*
**Micro-copy under the premium field:** *The premium is the price gap between the CNG and petrol versions of the car you are considering — an example figure, not a market rate.*

---

## 5. Schema markup

Four blocks, all on the promoted page. The staging copy carries none, because it is `noindex`.

1. **WebApplication** — name, applicationCategory `FinanceApplication`, offers price 0 INR, `browserRequirements: "Requires JavaScript"`, `isAccessibleForFree: true`.
2. **Dataset** — name "CNG retail price by city, India, December 2026", `temporalCoverage: "2026-11-01/2026-12-11"`, `spatialCoverage` the 17 cities, `variableMeasured` "CNG retail price (INR per kg)", `creator` cngpumpsnearme, `license` the site's terms, and one `distribution` pointing at a downloadable CSV of the same table (Data Collector to generate).
3. **FAQPage** — the five questions in section 5, verbatim, one accepted answer each.
4. **BreadcrumbList** — Home → CNG pumps near me → CNG price hike December 2026.

Do not add `HowTo`. There is no procedure to follow.

---

## 6. Internal links

| Anchor | Destination | Why |
|---|---|---|
| "the CNG pump nearest you" | cngpumpsnearme city pages — Mumbai, Delhi, Pune, Hyderabad, Lucknow, Chennai, Jaipur, Ahmedabad | The money path. Every city on the ladder needs a city page before promotion |
| "CNG against petrol, per kilometre" | cngpumpsnearme `/cng-vs-petrol-running-cost/` (build if absent) | Second-step intent; captures "cng vs petrol cost per km" |
| "petrol prices on your corridor" | petrolpumpsnearme corridor pages | Adjacent cluster, same audience |
| "the CNG bike math" | builds/tools/cng-bike-math → cngpumpsnearme `/cng-bike-running-cost/` | Two-wheeler intent, 61.9% fewer CNG bikes sold (existing card) |
| "an EV charger near you" | EVchargersnearme city pages | The other fuel-switch decision, same searcher |
| "what a CNG kit costs to fit" | skmtools, once built | Feeds the premium field's next question |

---

## 7. Outreach list, named

| Who | Why they would care | What to send |
|---|---|---|
| **Goodreturns** (publishes the daily CNG table this page builds on) | Their table is a snapshot; the ladder is the record, and their own ₹11-in-11-months line is the hook | The Mumbai and Vadodara arithmetic, one paragraph, link to the ladder |
| **Jagran Josh** (ran the 1 December city-wise hike explainer) | They covered the hike; nobody gave the per-km consequence | The ₹72-a-month figure and the Lucknow-vs-Mumbai spread |
| **Gujarat News / DeshGujarat** (broke the Vadodara VGL hike) | The three-supplier, ₹6.45 spread in one city is their story with a table attached | The Vadodara rows only |
| **Team-BHP** (forum threads on CNG running cost, kit economics) | Members argue this exact arithmetic with brochure numbers; the page settles it | A post with the method and the break-even formula, not a link drop |
| **Autocar India** and **CarWale** running-cost desks | Their comparison tools use a national CNG rate; the ladder is city-level | The eight-city ₹/km table |
| **Rushlane / Gaadiwaadi / MotorOctane** (fast-turnaround auto blogs) | They need a fresh angle on a recurring story every month | The recurring-update offer: a monthly ladder refresh, pre-built |
| **Business Today auto desk** | Ran the 11 December city petrol table; the CNG side is missing from it | The two-source reconciliation note (PPAC vs aggregator) |
| **r/carsindia**, **r/india** fuel-price threads | The break-even number is the thing commenters ask for | Answer the question in-thread, link only when the thread asks for a source |

Pitch rule: send the number, not the link. Every one of these gets one sentence of arithmetic in the body of the message.

---

## 8. Promotion checklist

1. Data Collector fills the missing petrol rates and the January baselines; the ladder becomes 17 cities × 2 fuels complete.
2. Design captures the look (already done — `designs/layouts/cng-price-ladder/`).
3. Dev moves `index.html` to cngpumpsnearme `/cng-price-hike-december-2026/`, drops the `noindex`, adds the four schema blocks, adds the city links, adds the URL to `sitemap.xml` and `llms.txt`.
4. Dev sets a monthly cron for the ladder refresh — this is a T3 recurring asset and dies the moment it looks stale.
5. Owner promotes. The agent never marks this Shipped or Approved.

## 9. Risk line

Low. Every price is a published city rate with a date and a named distributor. Two things to hold: label the page a **record, not a forecast** — never predict the next revision; and keep the Delhi "spared ahead of elections" line attributed to InvestSights citing The Economic Times, because it is a political claim about a regulator's pricing, not a fact the page can establish. No named individual is accused of anything.
