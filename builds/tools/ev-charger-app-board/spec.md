# Build spec — EV charger app board

**Slug** `ev-charger-app-board`
**Type** `tools` (a checker: it computes a price you can act on)
**Concept (Notion)** One app, eight networks — which app actually pays at the EV charger you are standing at (EVchargersnearme) · score 39/45 · T0 · SHIP NOW
**Target site** EVchargersnearme (near-me cluster) · first landing path `/ev-charging-cost/`
**Built** 2026-12-14 · **Publish by** 2026-12-16 · **Hard stop** 2027-06-30
**Hub** https://skm-lab.pages.dev/builds/tools/ev-charger-app-board/

---

## 1. What the page is

Fourteen charging networks publish a DC price in India. Six of them have a payment app that can be confirmed in a dated source. Nobody answers the only question a driver standing at a plug actually has: **given the app I already have, what does this charge cost me, and what would it cost at the next network down the road?**

The page answers it in one screen: enter battery, state of charge and city, get every network priced for the *same* energy, ranked in rupees, with the app you must install to pay at each one.

This is a **purchase-intent** page, not an article. The searcher is about to spend money on electricity in the next ten minutes.

---

## 2. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 1 | Header | Establish the question and the scale in one screen | Kicker, H1, subhead, three KPIs: ₹17.99 median DC price (5,776 chargers, 18 Sep 2026), ₹13.20–₹27.00 spread, 14 networks priced |
| 2 | The board | The tool | Inputs: city, battery kWh, SoC from, SoC to, charger kW, GST toggle. Outputs: kWh bought, cheapest network and price, spread to dearest, minutes; then the ranked table with app column |
| 3 | How the number is built | Make the arithmetic inspectable | Six numbered steps, each with its formula |
| 4 | Network → app matrix | The half nobody publishes | 16 rows: network, app, how you pay, verified / unverified tag |
| 5 | The two numbers that disagree | Trust signal, and the reason to cite the page | Jio-bp's own 7,000+ claim next to the register's 495 stations |
| 6 | Sources | Every figure dated | Eight sources, full URLs |
| 7 | FAQ | Capture the long tail | Six questions, including GST, tapering, missing networks |
| 8 | Footer | Provenance and limits | Offline claim, no-input-stored claim, not-a-charging-service disclaimer |

**Visual direction.** Blueprint: light drafting-grid background, slate ink, amber accent for labels and terracotta for warnings, Georgia headlines against monospace labels. Two themes via `prefers-color-scheme`. No CDN, no font request, no image — the page opens with no network.

---

## 3. The data table

Every cell is a published station price, not an estimate. `—` means fewer than three stations of that network list a price in that city, and the board falls back to the all-India median, tagged in the row.

**DC fast price, ₹/kWh, median per network, as listed on 18 Sep 2026. Source: ChargeDekho, `https://chargedekho.in/prices/`**

| Network | Delhi NCR | Bengaluru | Mumbai | Hyderabad | Chennai | Pune | Ahmedabad | Jaipur | All India |
|---|---|---|---|---|---|---|---|---|---|
| BPCL HelloBPCL | 17.49 | 14.00 | 17.99 | 17.99 | 14.00 | 17.99 | 18.49 | 17.99 | 16.99 |
| Statiq | 21.99 | 21.99 | 18.99 | 13.00 | 22.49 | 21.99 | 19.24 | 20.49 | 17.99 |
| GMR | 16.50 | 16.51 | 16.52 | 16.52 | — | 16.51 | 16.52 | 16.52 | 16.52 |
| ChargeZone | 22.00 | 22.00 | 23.00 | 22.00 | 22.50 | 24.50 | 22.00 | — | 22.00 |
| GoEgo | — | — | — | — | — | — | — | — | 20.00 |
| BLT | — | 24.58 | — | — | — | — | — | — | 21.19 |
| REIL | — | 18.00 | — | 18.00 | — | — | — | — | 18.00 |
| GLIDA (Fortum) | 21.99 | 18.99 | 21.99 | 19.99 | — | 21.99 | 19.99 | 19.99 | 19.99 |
| EESL | 13.20 | — | — | — | 20.00 | — | 20.00 | — | 17.99 |
| chargeMOD | — | — | — | — | — | — | — | — | 21.11 |
| ePlug | 22.00 | — | — | — | — | — | — | 22.00 | 20.00 |
| YoCharge | 15.00 | — | — | 21.99 | — | — | 20.00 | 18.48 | 21.00 |
| TCZ | 22.00 | 22.00 | 22.00 | — | — | — | — | — | 22.00 |
| Kia | 27.00 | 24.00 | 27.00 | 21.00 | 21.00 | — | 21.00 | — | 21.00 |

**Benchmarks from the same source, same date:** median of 5,776 DC prices all-India ₹17.99/kWh; middle half of stations ₹14.99–₹21.00; AC median ₹16.95 across 1,203 stations; home charging ₹6–₹8/kWh.

**Register counts, read 14 Dec 2026. Source: ChargeDekho, `https://chargedekho.in/networks/`**

| Network | Kind | Stations | Car chargers | Cities | DC ₹/kWh | AC ₹/kWh |
|---|---|---|---|---|---|---|
| IndianOil | Oil company | 7,906 | 1,841 | 518 | — | — |
| BPCL HelloBPCL | Oil company | 6,302 | 4,786 | 515 | 16.99 | 14.00 |
| Tata Power EZ Charge | Charging network | 1,883 | 1,883 | 288 | — | — |
| Statiq | Charging network | 1,774 | 1,746 | 350 | 17.99 | 21.49 |
| ChargeZone | Charging network | 626 | 626 | 181 | 22.00 | — |
| Jio-bp pulse | Charging network | 495 | 491 | 91 | — | — |
| GLIDA (Fortum) | Charging network | 229 | 229 | 51 | 19.99 | — |

**Operator self-claims, 9 Sep 2026. Source: EV Auto India**

| Network | Claimed size | Where strong | Typical DC tariff | Payment model |
|---|---|---|---|---|
| Tata Power EZ Charge | 5,600+ public stations, ~92% claimed uptime | Widest spread; metros, malls, Tata dealers | ₹14–24, most sites ₹15–20 | Prepaid wallet, RFID |
| Statiq | 10,000+ chargers across 1,000+ cities (includes partner units) | North India, NCR, Rajasthan, Uttarakhand | ₹16–20 own DC units | Wallet, UPI top-up |
| ChargeZone | 2,200+ fast points in 58+ cities | Mumbai–Ahmedabad, Delhi–Jaipur, Bengaluru–Chennai | ₹18–22 at highway hubs | Wallet |
| Jio-bp pulse | 7,000+ points for cars, fleets, buses | Maharashtra, NCR, forecourts, expressway hubs | ₹24 standard; ₹18.25–20.25 on subscription | Wallet + subscription |
| Zeon | 500+ points at 300+ locations | South India highways | ₹18–22 | Wallet; also listed on Statiq and Tata.ev |

**Payment and app sources.** IONAGE customer story (chargers integrated into helloBPCL app); BPCL announcement 20 Sep 2024 (3,100+ stations, 900 fast on 120 corridors); ChargeBuddy (no single app covers every network); NextCharge 24 Jul 2026 (GLIDA, formerly Fortum Charge & Drive); Saurenergy 1 Apr 2025 (18% GST on public charging services, ₹10–15 commercial vs ₹5–8 domestic per unit).

**What is deliberately missing.** Eight priced networks have no verified payment app. They are marked `unverified` on the page rather than guessed. This is the Data Collector job (see §8).

---

## 4. Copy blocks

**H1** Which app pays at the charger you are standing at

**Subhead** Fourteen charging networks list a DC price in India. None of them shares an app. Enter your battery, your state of charge and your city — the board prices the same charge at every network that publishes a tariff there, ranks them by rupees, and names the app you have to install to pay.

**The quotable line (one sentence a journalist can lift)**
> Across 5,776 public DC chargers in India that publish a price, the median is ₹17.99 a unit and the dearest network in the same city charges 2.05 times what the cheapest does for the same electron (ChargeDekho, 18 Sep 2026).

**Second quotable line (the conflict)**
> Jio-bp pulse tells the market it runs 7,000-plus charging points. The public register can see 495 of its stations, 491 of them for cars (EV Auto India, 9 Sep 2026; ChargeDekho register, read 14 Dec 2026).

**CTA (primary)** Price my charge
**CTA (secondary, under the table)** Installing the cheap network's app is the whole saving. Find the nearest one.

**Risk line shown on the page** Public EV charging is a service taxed at 18% GST. Some networks quote a rate that already includes it and some do not; tick the switch only if yours quotes before tax.

---

## 5. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome)**
`EV charging cost per unit by network and city | Which app to pay with at the plug`

**Meta description (158 characters)**
`Price the same charge at 14 Indian EV charging networks. Enter your battery and city, get rupees per network ranked, and the app you need to pay at each one.`

**Primary keyword** ev charging cost per unit india
**Compact keyword set, with demand evidence**

| Keyword | Evidence | Source and date |
|---|---|---|
| ev charging cost per unit india | The competitor page ranking on this term publishes a full network-by-city table, which means the intent is being served and is winnable with a better tool | ChargeDekho `/prices/`, 18 Sep 2026 |
| ev charging price per kwh by city | Same page carries eight city columns — the query shape the market has settled on | ChargeDekho, 18 Sep 2026 |
| which app for tata power charger | App-choice intent; six network apps confirmed in dated sources | EV Auto India, 9 Sep 2026 |
| ev charging app india | "There isn't one app that does everything" — the answer the query wants | ChargeBuddy |
| jio-bp pulse price per unit | ₹24 standard, ₹18.25–20.25 on subscription — a named-network price query | EV Auto India, 9 Sep 2026 |
| ev charging cost per km india | Downstream query the same audience types; answered by the home-vs-public block | Saurenergy, 1 Apr 2025 |
| chargezone vs statiq price | Comparison intent between two of the big three | Voltazip, 5 Oct 2026 |

**No first-party demand figure exists for this site.** `evchargersnearme` is not in the 1 Nov – 2 Dec 2026 Search Console pull with a usable footprint, and the 5 Dec 2026 portfolio flags it accordingly. The first data job is a Search Console query pull for this property before any traffic forecast is written. No volume number is printed here because none was obtained.

---

## 6. Schema markup

Ship as one JSON-LD `@graph`:

1. `WebApplication` — name, `applicationCategory: "UtilitiesApplication"`, `operatingSystem: "Any"`, `offers: {price: "0", priceCurrency: "INR"}`, `isAccessibleForFree: true`.
2. `Dataset` — the price table. `temporalCoverage: "2026-09-18"`, `creator` → ChargeDekho as the underlying register, `license` noted as third-party, `variableMeasured: "DC fast charging price in INR per kWh, median per network"`. This is the node that gets the page cited.
3. `FAQPage` — the six FAQ answers, verbatim from the page.
4. `BreadcrumbList` — EV Chargers Near Me → EV charging cost.

Do **not** mark up `HowTo`. The six-step method is explanatory, not a task the reader performs.

---

## 7. Internal links

| Anchor text | Destination | Why |
|---|---|---|
| EV charging stations near me | `/` on EVchargersnearme | The parent query; the tool is the answer page for a subset of it |
| EV chargers in Bengaluru | `/bengaluru/` | City page carrying the same 15-city structure |
| CNG pumps near me | `cngpumpsnearme` | The undecided buyer comparing fuels; the strongest adjacent conversion |
| Petrol pump near me | `petrolpumpsnearme` | Same forecourt audience |
| What a full charge costs, by car | `builds/tools/winter-ev-range` and the battery table | Adjacent tool on the same audience |
| EMI on an EV loan | `skmtools` EMI tool | Money page downstream of a purchase decision |

---

## 8. Outreach list, named

| Who | Why they would cite it | What to send |
|---|---|---|
| **Autocar Professional** (autocarpro.in) | Runs the BPCL–IONAGE partnership coverage; a network-by-network price table with a dated method is a ready sidebar for any charging-infrastructure story | The ₹17.99 median and the 2.05× spread, with the method paragraph |
| **ETAuto / ETAutoB2B** (auto.economictimes.indiatimes.com) | Covers every network's footprint announcement; the 7,000-claim vs 495-register gap is a story they can check | The two-numbers panel, both dates, both attributions |
| **EV Auto India** (evautoindia.co.in) | Published the six-network comparison the page builds on; a live calculator is the natural next citation | The board plus the corrected register counts |
| **ChargeDekho** (chargedekho.in) | Their register is the data spine; a tool that credits them and drives queries to them is worth a link | The board, with the source block intact |
| **Saurenergy** (saurenergy.com) | Their piece explains *why* public charging costs what it does; the calculator shows *what* | The tariff-spread number with the 18% GST note |
| **Team-BHP** — Electric Cars section | Owners post per-unit prices and argue about them weekly; a neutral ranked table settles the argument | The board link in the EV charging cost thread, no marketing language |
| **r/CarsIndia, r/indiaEV** | Same argument, same need for one number | Board link plus the method, answering a live question rather than dropping a link |
| **Voltazip** (voltazip.com) | Published the big-three comparison on 5 Oct 2026; the calculator is the interactive version | The ChargeZone-vs-Statiq numbers, both dated |
| **NextCharge India blog** | Their 2026 app guide names the apps the board verifies | The verified/unverified app table — it is the gap their guide also has |
| **YourStory / Inc42 mobility desk** | Charging-network funding and footprint stories always need a price benchmark | The median and the spread, sourced |

Outreach rule: one email per outlet, the number first, the link second, no pitch deck.

---

## 9. Money layer

- **Click path.** EV charging cost query → board → "find the nearest one" → EVchargersnearme city page → map listing → local lead (a charging host, an EV dealer, a fleet operator asking about a site).
- **Affiliate placement that does not damage trust.** Portable EV chargers and Type-2 cable kits sit *below* the FAQ, never inside the price table. The table stays editorial or the page is worthless.
- **Gating.** Free, no email wall. The asset's job is a citation and a repeat visit, not a list.
- **Two adjacent business ideas.** (a) A paid monthly tariff-refresh feed for fleet operators — the same table, delivered as CSV, is worth money to anyone running 50 vehicles. (b) A "host a charger" enquiry funnel for the near-me city pages, where a site owner wants to know what their competitor charges.
- **Follow-ups that keep it alive.** Quarterly tariff refresh (the table is a dated snapshot, so a refresh is a new publishable event); a highway-corridor version once ChargeZone and Zeon corridor prices are collected; and the "state EV supply tariff" board, which is the operator's side of the same equation.

---

## 10. Risks and what not to do

- **Never average two conflicting footprints.** The page shows 7,000 and 495 side by side and says why they differ. Averaging them would be the single most citable error on the page.
- **Never present a network's self-claim as a count.** Attribute in the sentence.
- **No tariff quoted as a promise.** Every rate carries a date, and the page says a station can reprice tomorrow.
- **No payment is taken and no charging service is offered.** The page computes; the app charges.
- **Brand safety.** No person is named, no company is accused of anything. The only tension on the page is between two published numbers, both attributed.
- **Data honesty.** Eight networks have no verified app. They say `unverified`. Do not fill the column in from memory.

---

## 11. Handoff

| Work | To | Why |
|---|---|---|
| Verify the 8 missing payment apps (GMR, GoEgo, BLT, REIL, EESL, chargeMOD, ePlug, YoCharge, TCZ, Kia) and pull Search Console queries for `evchargersnearme` | **Data Collector** | Both are data gaps, not design or writing jobs. Firecrawl plus Search Console. |
| Take the blueprint look into the near-me site template; build the city-page variant | **Design** | The hub page proves the interaction; the site needs it inside its own Astro shell. |
| Publish to `/ev-charging-cost/` on EVchargersnearme, replace staging noindex with the site's robots policy, add the JSON-LD graph, link from the city pages | **Dev** | Publishing, schema, sitemap. |

Owner promotes. This card is never marked Shipped or Approved by the agent.
