# Build spec — EV charger capacity index

**Concept:** How many chargers can actually charge a car — India EV capacity index
**Notion card:** https://app.notion.com/p/423d732a925f8173ba58e41935e7298a
**Target site:** EVchargersnearme (primary), mapsnearme (operator listings), skmtools (CPO audit)
**Target URL:** `/ev-charging-capacity-index/` on evchargersnearme
**Tier:** T1 (emerging) · **Window:** 21 days · **Publish by:** 13 December 2026
**Built:** 4 December 2026 · **Hub:** https://skm-lab.pages.dev/builds/tools/ev-charger-capacity-index/
**Build type:** tool (a calculator — it takes inputs and computes an output)

---

## 1. The one-sentence pitch

India counts 67,702 public EV chargers, but only 545 of them are rated 120–240 kW — the band that charges a car — so this page converts the government's count into capacity: enter a city's station count and it computes how many cars that network can actually top up in a day.

## 2. Why now

- 20 Nov 2026 — Union heavy industries minister H D Kumaraswamy, at SIAM's first National EV Charging Day, said progress "must be measured by the number of operational stations rather than those merely sanctioned or installed" (Deccan Herald, 20 Nov 2026). A PMO adviser at the same event said some public stations run below 1% utilisation (PTI, 20 Nov 2026).
- 20 Nov 2026 — BHEL's count and class split published: 67,702 chargers; more than half under 30 kW; 545 at 120–240 kW; 26 above 240 kW (Mint, 20 Nov 2026).
- 3 Dec 2026 — Chandigarh began auditing all 36 of its stations for operational status, utilisation and revenue before approving ~15 more (TOI Chandigarh, 3 Dec 2026). A city that admits it does not know its own utilisation is the story.
- The count is refreshed roughly monthly, so the page has a natural refresh cycle and a reason for journalists to cite it again.

## 3. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 1 | Header | Establish the number and the tension | Kicker with build date; H1 with the 67,702 vs "can charge a car" split; lede that promises a calculation, not an essay; byline naming BHEL and Mint with dates |
| 2 | The count (stat strip) | Give the four numbers a journalist will quote | 67,702 / >50% under 30 kW / 545 at 120–240 kW / 26 above 240 kW, each with source + date inline |
| 3 | The calculator | The reason the page exists | Inputs: stations, points per station, operational rate, connector-fit rate, usable hours, average kW, kWh per top-up, registered electric cars. Presets: Chandigarh, India national, blank. Outputs: cars per day, usable points, energy per day, days to cycle the fleet, cars per 1,000 registered, combined weight badge |
| 4 | Show the arithmetic | Make the output auditable on screen | Five lines, each with the substituted numbers and the result |
| 5 | National board | Count share vs power share | Three charger classes with count, share of count, assumed kW, kW capacity, share of power |
| 6 | Why the count lies | The city-level worked example | Chandigarh: 36 stations, 16 swapping stations, 32 with fast chargers, ~₹1 crore revenue May 2024–Nov 2025, audit under way, 15 more proposed |
| 7 | Method | The five steps and what the tool is not | Steps 1–5 with the weights named; three boxes: what this is not, what it is for, how to break it |
| 8 | FAQ | Win the AI answer and the featured snippet | Six questions, each answer 2–3 sentences with a date |
| 9 | Sources | Auditability | Seven lines, each publication + date |

## 4. The data table

| Column | Definition | Source | Date |
|---|---|---|---|
| Public chargers, all India | Installed public charge points, including battery-swapping stations | BHEL, nodal agency under PM E-DRIVE, reported by Mint | 20 Nov 2026 |
| Chargers under 30 kW | Share stated as "more than half" | BHEL via Mint | 20 Nov 2026 |
| Chargers 120–240 kW | 545 | BHEL via Mint | 20 Nov 2026 |
| Chargers above 240 kW | 26 | BHEL via Mint | 20 Nov 2026 |
| Earlier count for the trend line | 67,657 (7 Aug 2026); 67,657 "as of October 2026" in a second Mint piece | BHEL via Mint | 31 Aug 2026, 20 Oct 2026 |
| EV registrations FY26 | 2.55 million, from 2.04 million in FY25 | VAHAN, via Mint | 20 Nov 2026 |
| PM E-DRIVE charging outlay | ₹2,000 crore of a ₹11,900 crore scheme; target 72,300 stations; ₹904 crore sanctioned for 8,610 stations | PTI / Deccan Herald | 20 Nov 2026 |
| Chandigarh stations | 36 charging stations, 16 battery-swapping stations, 32 sites with fast chargers | Tribune | 23 Mar 2026 |
| Chandigarh revenue | ~₹1 crore May 2024–Nov 2025; ~₹25.95 lakh lease rent | Tribune | 23 Mar 2026 |
| Chandigarh audit | All 36 stations under review for operational status, utilisation, revenue; ~15 more proposed by CREST; report to UT chief secretary | TOI Chandigarh | 3 Dec 2026 |
| Chandigarh electric cars | 3,147 registered in the 12 months to Oct 2026; 48.6% of EV registrations; +126% YoY | VAHAN, compiled by Vehicle Stats India | 15 Nov 2026 |
| Utilisation | "Below 1%" at some public stations | Tarun Kapoor, PMO adviser, via PTI | 20 Nov 2026 |

**Assumption columns (must stay labelled as assumptions on the page):** points per station (default 4), operational rate (85%), connector-fit rate (75%), usable hours (8), average kW (30), kWh per top-up (30), and the three class power assumptions (15 / 150 / 300 kW).

## 5. Copy blocks

**SEO title (≤60 characters target):**
`EV Chargers in India: 545 Can Charge a Car | Check Your City`

**H1:** India has 67,702 public EV chargers. How many can actually charge a car?

**Subhead:** The government's own number counts everything from a 3 kW scooter socket to a 240 kW car bay. This page turns the count into capacity.

**The quotable line (for a journalist's one sentence):**
"Only 0.84% of India's 67,702 public EV chargers sit in the 120 kW-plus band that charges a car, and those 571 chargers hold about 8.2% of the network's power."

**Second quotable line (city-level):**
"Chandigarh's 36 public stations could top up 734 cars a day if 85% of their points worked and 75% suited a car — the whole year's new electric cars every 4.3 days."

**Call to action:** "Put your city's station count in the box. If the answer is under seven days, the network can cycle the fleet weekly; if it is over thirty, more stations will not fix it until the working ones are fixed."

**Meta description (155 characters):**
`India has 67,702 public EV chargers but only 545 rated for cars. Enter your city's station count and see how many cars its network can really charge in a day.`

## 6. Schema markup

Two blocks, in this order: `Dataset` (so the table is eligible for dataset surfaces and AI answers can lift the numbers) and `FAQPage` (six questions). Add `WebApplication` only once the calculator is the page's primary content on the live site.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dataset",
      "name": "India public EV charger capacity index, December 2026",
      "description": "Public EV charger counts by power class for India, with a computed usable-capacity index per city. Charger counts from BHEL via Mint, 20 November 2026.",
      "temporalCoverage": "2026-08-07/2026-11-20",
      "datePublished": "2026-12-04",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "creator": {"@type": "Organization", "name": "EV Chargers Near Me"},
      "variableMeasured": [
        {"@type": "PropertyValue", "name": "Public EV chargers, India", "value": 67702, "unitText": "chargers"},
        {"@type": "PropertyValue", "name": "Chargers rated 120-240 kW", "value": 545, "unitText": "chargers"},
        {"@type": "PropertyValue", "name": "Chargers rated above 240 kW", "value": 26, "unitText": "chargers"}
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "How many public EV chargers does India have?", "acceptedAnswer": {"@type": "Answer", "text": "67,702, according to BHEL data reported by Mint on 20 November 2026."}},
        {"@type": "Question", "name": "How many of them can charge an electric car quickly?", "acceptedAnswer": {"@type": "Answer", "text": "545 are rated 120-240 kW and 26 are above 240 kW. More than half the network is under 30 kW, which suits two- and three-wheelers. Source: BHEL via Mint, 20 November 2026."}},
        {"@type": "Question", "name": "How many charging stations does Chandigarh have?", "acceptedAnswer": {"@type": "Answer", "text": "36 charging stations and 16 battery-swapping stations, 32 of the 36 with fast chargers (Tribune, 23 March 2026). The UT administration began auditing all 36 on 3 December 2026."}},
        {"@type": "Question", "name": "Why is an installed charger not a working charger?", "acceptedAnswer": {"@type": "Answer", "text": "The union heavy industries minister said on 20 November 2026 that progress must be measured by operational stations, and a PMO adviser said some public stations run below 1% utilisation."}}
      ]
    }
  ]
}
```

## 7. Internal links

| Anchor | Destination | Why |
|---|---|---|
| "fast charger near you" | evchargersnearme city page for the reader's city (Delhi, Mumbai, Bengaluru, Chandigarh, Jaipur, Pune first) | The calculator answers "is there capacity"; the map answers "where is the nearest one" |
| "charge-point operators in this city" | mapsnearme → charger-operator listing | The money page: operator profile with a "claim this charger" form |
| "audit your own charger network" | skmtools → charge-point operator audit | Paid or lead-gen offer for CPOs and municipal bodies |
| "CNG pump price ladder" | cngpumpsnearme | Cross-sell for the same "fuel/energy near me" reader |
| "how much a charge costs" | evchargersnearme cost-per-km page (build alongside) | The next question after "can I charge" |

## 8. Named outreach list

| Who | Where | Why they would cite it |
|---|---|---|
| Manas Pimpalkhare | Mint (wrote the BHEL charger-count story, 20 Nov 2026) | His story carries the counts; this page carries the capacity arithmetic his story implies |
| Deepak Yadav | Times of India, Chandigarh (broke the 3 Dec audit) | His city is the worked example — 36 stations, 734 cars a day |
| Dushyant Singh Pundir | Tribune, Chandigarh (36 stations, ₹1 crore revenue) | The revenue-per-station figure he reported is one column of the index |
| Ajith Athrady | Deccan Herald (minister's "operational not installed" story) | The page is the minister's argument in a calculator |
| ET Auto / ETAuto.com | auto.economictimes.indiatimes.com | Runs city-level EV infrastructure stories weekly |
| EVreporter | evreporter.com | Newsletter for charge-point operators; the connector-fit weight is their daily problem |
| Mercom India | mercomindia.com | Publishes EV charging market data; would link a free capacity index |
| JMK Research | jmkresearch.com | Sells EV reports; a free index is a credible citation for them |
| OMI Foundation | omifoundation.org (EV dashboard) | Their dashboard counts chargers; this adds the working/usable split |
| CEEW | ceew.in | Cites charger-to-vehicle ratios in policy notes |
| IndiaSpend / Dataful | indiaspend.com, dataful.in | Data journalism desks that need a city-level worked example |
| Vehicle Stats India | vehiclestats.in | Already publishes the Vahan EV series; a reciprocal link is natural |

## 9. Prototype notes

- One file, no external requests, opens offline from the filesystem.
- Computes live on every input change; the arithmetic block re-renders with the substituted numbers so any output can be checked by eye.
- Presets: Chandigarh (36 stations, 3,147 electric cars), India national (16,926 stations × 4 points = 67,704 points), blank.
- Formula: `cars/day = stations × points × operational × connector-fit × hours × kW ÷ kWh per top-up`.
- Sample run: 36 × 4 = 144 points; × 0.85 = 122.4; × 0.75 = 91.8; × 8 h × 30 kW = 22,032 kWh; ÷ 30 kWh = **734 cars/day**; 3,147 ÷ 734.4 = **4.3 days** to cycle the fleet.

## 10. Promotion path

1. Ship at `/ev-charging-capacity-index/` on evchargersnearme with the calculator above the fold.
2. Generate a city variant per top-20 city, pre-filling station count and Vahan EV stock — the template is already one URL parameter away.
3. Add a monthly refresh job: pull the BHEL count, append to the trend line, change the `datePublished` and the byline date.
4. Keep the operator listing page (`mapsnearme`) as the only commercial block on the page.

**Owner note:** Never marked Shipped or Approved by the agent. The owner promotes.
