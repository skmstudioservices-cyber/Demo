# Build spec — The five-year bill: e-auto vs CNG auto at 120 km a day

- **Slug:** `e-auto-vs-cng-auto-five-year-bill`
- **Build type:** `tools` (a calculator: it prices two vehicles over five years and solves the km/day where one overtakes the other)
- **Target site:** `evchargersnearme` — eventual path `/delhi/e-auto-vs-cng-auto/`
- **Tier:** T2 (dated rule: 1 January 2027) · **Window:** 60 days · **Score:** 38/45 · **Verdict:** SHIP NOW
- **Source trend:** Economic Times, 30 Nov 2026 — "EV push threatens India's CNG business as Delhi's new rules put 200,000 kg daily IGL sales at risk" (https://economictimes.indiatimes.com/industry/renewables/ev-push-threatens-indias-cng-business-as-delhis-new-rules-put-200000-kg-daily-igl-sales-at-risk/articleshow/136274626.cms)
- **Built:** 9 December 2026 · **Publish by:** 20 December 2026 · **Hard stop:** 1 January 2027 (after that the rule is live and the page must be rewritten as a record, not a countdown)

---

## 1. Why this page exists

Delhi's Electric Vehicles Policy 2026 was notified on 30 June 2026 and took effect on 1 July 2026. From **1 January 2027**, only electric L5 three-wheelers can be newly registered in the capital. Every auto driver replacing a vehicle in the next two years is therefore making a purchase decision under a rule that has already been written, and the search behaviour follows the money, not the politics: *e auto vs cng auto running cost*, *electric auto kitna deti hai*, *cng auto mileage per kg*.

The page answers one question with arithmetic — **what does five years cost on each side, and at what daily distance does the e-auto stop winning** — and routes the reader to the two things they need next: a charger near them, and a dealer or installer enquiry.

## 2. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 0 | Header strip | Establish the dated hook in one line | Kicker "Three-wheeler economics · Delhi NCT"; brand line; nav back to EVChargersNearMe |
| 1 | Hero | State the rule and the question | H1: the 1 January 2027 rule in plain words. Lede: the question stops being *should I switch* and becomes *what does five years cost*. Right column: day countdown to 1 Jan 2027 + three facts (CNG ₹86.98/kg, 27 km/kg, ₹8/unit) |
| 2 | Verdict band | Answer before the form | Three cells: electric five-year bill, the saving in the middle, CNG five-year bill. Each with ₹/km and ₹/month underneath |
| 3 | Calculator | Let the reader replace our numbers | Nine numeric inputs (km/day, days/month, CNG price, km/kg, tariff, km/kWh, both on-road prices, incentive) + one checkbox (scrapping) + three buttons (home charging, public charging, reset) |
| 4 | Five-year ledger | Show the shape, not just the total | Year 1–5 cumulative rows for both vehicles, battery replacement visible in year 4, five-year total row |
| 5 | Break-even scale | The quotable number | 0–120 km/day track with two markers: break-even and the reader's own km/day. Caption switches between "82 km past the line" and "N km short of the line" |
| 6 | Method block | Make the arithmetic auditable | Mono `<pre>` printing every division with the live inputs substituted |
| 7 | Sources table | Prove the numbers | 12 rows: value, source, date, link |
| 8 | FAQ | Capture the long tail | 5 collapsible questions (see §5) |
| 9 | Footer | Compliance | Staging notice, date, "arithmetic, not advice", staleness warning |

### Data table — columns and sources

The page ships one visible table (sources) and one computed table (the ledger). The ledger's columns:

| Column | Unit | Where it comes from |
|---|---|---|
| `year` | 1–5 | fixed |
| `km_driven` | km | `km_day × days_month × 12` |
| `ev_running_total` | ₹ | net on-road + (km × energy/km) + (km × 0.28496) + battery in year 4 |
| `cng_running_total` | ₹ | on-road + (km × 86.98/27) + (km × 0.57548) |
| `gap` | ₹ | CNG total − EV total |

Every constant in that table is sourced in §6 of the page and dated.

## 3. Copy blocks

**Headline (H1)**
> From 1 January 2027, Delhi will not register a new CNG auto.

**Subhead (lede)**
> Only electric three-wheelers get a fresh registration in the capital from that date, under the Delhi Electric Vehicles Policy 2026. So the question stops being *should I switch* and becomes *what does five years cost on each side*. Here is that bill, at your kilometres, with the line where the e-auto stops winning.

**The quotable line** (one sentence a journalist can lift)
> At Delhi's December 2026 prices, an e-auto is ₹3.8 lakh cheaper than a CNG auto over five years at 120 km a day — and it stays cheaper at anything above 38 km a day.

**Second quotable line** (the counter-intuitive one, best for the outreach email)
> Charge at a public station instead of at home and that 38 km a day becomes 67.

**Verdict band labels**
> Electric L5 auto — 5 years / cheaper over five years / CNG auto — 5 years

**Primary CTA** (end of calculator, and repeated after the break-even scale)
> Find a charger that fits your shift → EVChargersNearMe, city pages

**Secondary CTA** (money page)
> Buying the vehicle? Get a dealer or charger-installer quote for your district.

**Micro-copy under the form**
> Prices and policy move. Every number on this page carries its date, so you can tell when it went stale.

## 4. SEO

**Title** (formula: Target Keyword | Benefit or Searcher's Outcome)
> E Auto vs CNG Auto Running Cost | The 5-Year Bill at 120 km a Day

*Character count: 61. Target keyword sits first; the outcome ("5-year bill") is the reason to click.*

**Meta description** (154 chars)
> Delhi stops registering new CNG autos on 1 Jan 2027. Price both vehicles over five years at your daily km — and see the km/day where the e-auto stops winning.

**H1:** as above. **Slug:** `/delhi/e-auto-vs-cng-auto/`.

**Compact keywords this page targets** (from the card, with demand evidence)
| Keyword | Demand evidence | Source |
|---|---|---|
| e auto vs cng auto running cost | no volume tool pulled this run; third-party estimate unknown — page targets intent, not measured volume | — |
| electric auto rickshaw kitna deti hai | as above | — |
| e-rickshaw per km cost delhi | as above | — |
| cng auto mileage per kg | ARAI figure 27 km/kg is published by every listing; the query is the unit question | CarDekho Trucks listing, accessed 9 Dec 2026 |
| electric auto price delhi | on-road prices published by VahanView and CarDekho; the query follows the purchase | VahanView, accessed 9 Dec 2026 |

No Search Console impressions exist for `evchargersnearme` on these queries (the property has no measurable footprint in the 1 Nov – 2 Dec 2026 window). **This is a create-demand page, not a harvest page** — it earns its traffic from the outreach list in §7 and from the 1 January 2027 news cycle, not from existing rankings.

## 5. Schema markup (JSON-LD, to be added on promotion)

Three blocks, in this order, in one `<script type="application/ld+json">` array:

1. **`WebApplication`** — `name`: "E-auto vs CNG auto five-year bill calculator"; `applicationCategory`: "FinanceApplication"; `operatingSystem`: "Any"; `offers`: `{"price":"0","priceCurrency":"INR"}`; `featureList`: the five inputs and the break-even solve.
2. **`Dataset`** — `name`: "Delhi three-wheeler running-cost inputs, December 2026"; `temporalCoverage`: "2026-12-08/2026-12-09"; `variableMeasured`: CNG price ₹/kg, ARAI km/kg, on-road prices, ₹/unit, km/kWh, servicing ₹/km, battery ₹; `isBasedOn`: the 12 source URLs.
3. **`FAQPage`** — the five questions in §6 below, verbatim.

Do **not** add `HowTo` (Google retired the rich result) or `Product` (there is no product being sold on the page).

## 6. FAQ block (draft copy, verbatim)

1. **Can I still register a CNG auto in Delhi after 1 January 2027?** Not a new one. The Delhi Electric Vehicles Policy 2026 restricts new three-wheeler registrations in the capital to electric L5 vehicles from 1 January 2027. A CNG auto already registered keeps running.
2. **What is the e-auto cheaper at, per kilometre?** At Delhi's December 2026 prices, energy and servicing together are about ₹0.80/km electric against ₹3.80/km on CNG.
3. **Does the ₹50,000 incentive still apply?** L5 buyers get ₹50,000 in policy year 1, ₹40,000 in year 2, ₹30,000 in year 3, counted from notification on 30 June 2026. Purchase and registration must both be in Delhi, the model must be empanelled, and the incentive sits inside the city's overall auto permit cap.
4. **Why include public charging?** Because a driver without a home meter pays it. Public charging at about ₹28 a unit against ₹8 at home pushes break-even from 38 km a day to 67.
5. **What is left out?** Resale value, permits, post-year-one insurance, loan interest and charging time.

## 7. Internal links and money pages

| Link | Anchor | Why |
|---|---|---|
| `/delhi/` (EVChargersNearMe city page) | "chargers in Delhi" | Primary conversion: the charger map answers "where do I charge this thing" |
| `/delhi/cng-stations/` | "CNG stations in Delhi" | The reader still owns a CNG auto; keep them on site instead of losing them to a fuel-price site |
| `/calculators/charging-cost/` | "what a full charge costs" | Second calculator in the same session; feeds the same lead form |
| Money page: `evchargersnearme` dealer/installer enquiry form | "Get a charger-installer quote" | The only page on the site that takes money-adjacent intent |

Click path: trend page → break-even result → "find a charger near you" → city page → installer enquiry. Secondary: trend page → "CNG stations" → fuel-price refresh (return visit).

## 8. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| **ET Auto / ET Energyworld** (Prashant Mukherjee, Sharmistha Mukherjee — authors of the source story) | They wrote the IGL 200,000 kg story; this is the driver-side arithmetic of the same rule | One line: the 38 km/day break-even, and the 67 km/day public-charging version |
| **Delhi Auto Rickshaw Sangh** and **Bharatiya Mazdoor Sangh transport wing** | Membership is exactly the driver choosing between two vehicles before 1 Jan 2027 | A printable one-page version of the ledger |
| **ITDP India** and **WRI India Ross Center** | Their 2022 e-IPT study supplies the 17 km/kWh input; they publish TCO work and cite tools | Method paragraph + source table, asking for a correction if the input is stale |
| **CEEW** (Cost of ownership for India's road transport, June 2025) | Their 3W TCO hierarchy (EV ₹1.28/km vs CNG ₹2.35/km) is the academic version of this page | Note that this page is the driver-facing version, invite a link |
| **NIUA–CITIIS** (E-Auto Guidebook, Oct 2023) | Their servicing and battery numbers are inputs; a guidebook refresh would cite the page | Input table with the two 2023 figures flagged |
| **Down To Earth**, **Mongabay India** | Environment desks covering the CNG-to-electric transition in Delhi transport | The 67 km/day public-charging line |
| **r/delhi**, **r/india** (transport threads), **Team-BHP** 3-wheeler forum | Drivers and owners argue these numbers in public; a calculator ends the argument | Link with the sample arithmetic in the comment, not just the URL |
| **Auto dealers in Delhi NCR** (Bajaj RE and Piaggio/Bajaj e-3W dealers) | They field "kitna deti hai" every day and can embed the calculator | Embed snippet + a co-branded version |
| **Think Gas / IGL investor-relations desks** | They published the ₹28 public-charging figure and the 200,000 kg projection; the page quantifies the driver response | The public-vs-home charging table |

## 9. Build notes for Dev

- Single file, no external requests. Fonts are system stacks (mono for every number), so it renders identically offline.
- On promotion: drop `<meta name="robots" content="noindex, nofollow">`, add the three JSON-LD blocks, add to `sitemap.xml` and `llms.txt`, and set the canonical to `https://evchargersnearme.pages.dev/delhi/e-auto-vs-cng-auto/`.
- After 1 January 2027: change the H1 to the record ("Delhi stopped registering new CNG autos on 1 January 2027") and keep the calculator. Do not delete the countdown — replace it with "in force since".
- Refresh trigger: any change in the Delhi CNG price of ₹2/kg or more, any revision to the L5 incentive, or a new servicing study. The sources table is the checklist.

## 10. Risk line

No recommendation to buy either vehicle, no loan or finance guidance, no claim about which is better for the reader's business. The 17 km/kWh and 2023 servicing inputs are flagged as older than the rest and are editable. The ₹28 public-charging figure is quoted as one operator's stated number (Think Gas CEO to ET), not a market rate. Policy statements are attributed to the Delhi EV Policy 2026 and to Moneycontrol/ET Auto reporting of it, never asserted as legal advice.
