# Build spec — the MLFF priority board

**Slug:** `mlff-priority-board` · **Type:** `tools` (a checker with a calculator) · **Target site:** tollplazanearme
**Target path:** `/mlff/barrier-free-toll-plazas/` (hub `/mlff/`, monthly refresh at `/mlff/<month>-<year>/`)
**Concept (Notion):** *The MLFF priority list — city-limit and high-traffic toll plazas go barrier-free first, and Bengaluru's two are named (tollplazanearme)*
**Tier:** T0 breaking · **Score:** 38/45 · **Verdict:** BUILD NEXT → built this run
**Window:** 30 days · **Publish by:** 20 December 2026 · **Hard stop:** 31 December 2026 (the IHMCL bid date; after that the story moves to the award and the page needs a new lead)
**Source trend:** The Times of India, 9 December 2026 — [High-traffic toll plazas to get priority for barrierless tolling](https://timesofindia.indiatimes.com/india/high-traffic-toll-plazas-to-get-priority-for-barrierless-tolling/articleshow/136576189.cms)

## The one-line pitch

Nine Indian toll plazas already take the fee without a barrier and two Bengaluru plazas were just put at the front of the queue — this page lists every one of them and computes what a stop costs the driver, in hours and rupees.

## The forced-connection sentence

This works because tollplazanearme can credibly claim the *plaza-level* answer to a national policy story — which plaza, which state, which is live, which is next — and no news outlet has published a per-plaza table.

## Why this page and not another news rewrite

Every outlet ran the same three paragraphs on 9 December: ministry tells NHAI to prioritise, two Bengaluru plazas named, nine already live. None of them did the three things a reader actually wants:

1. **A complete list with status.** Eleven rows, each labelled live or priority, with the state and the highway. The Rajasthan plazas are named "not published" instead of being invented.
2. **One derived number per plaza.** FY2025-26 collection divided by reported PCU a day gives rupees per PCU per day — ₹25.92 at Electronic City, ₹31.68 at Attibele. Nobody has printed that. It is a ceiling, and the page says so.
3. **The reader's own bill.** A stop is 45 seconds of your life. Multiply by your crossings and your hourly value and the barrier has a price tag. That is a number a commuter can act on, and a number a journalist can quote.

## Relationship to the existing `mlff-penalty-calculator` build

Companion, not duplicate. That page owns **penalty arithmetic** (1× within 72 hours, 2× after, 6× where intent to evade is established). This page owns **the list, the priority criteria and the time cost**, and links across to it. Canonical split to state on both pages once live: penalty questions → `/mlff/penalty/`, plaza list and time cost → `/mlff/barrier-free-toll-plazas/`. Do not let the two compete for "MLFF penalty".

## Page structure, section by section

| # | Section | Content | Why it is there |
|---|---|---|---|
| 1 | Masthead | Kicker (NHAI · MLFF · checked 19 December 2026), H1 naming both plazas and the payoff, standfirst with the 9 December directive, five stat chips (9 live, 2 priority, 1 lakh PCU, bids close 31 Dec, target Mar 2027) | The H1 answers the query; the chips give the skimmer four sourced numbers before any scroll |
| 2 | Your stop bill | Plaza select (11), crossings a month, seconds a stop, value of an hour → ₹ a year, hours a year, hours a month, seconds a year, crossings a year, plus a plaza line that changes with the selection | The interactive core. Every control changes a number; nothing is a dead button |
| 3 | Every plaza on the list | 11-row table: #, plaza, state, highway, status, PCU a day, FY26 collection, ₹ per PCU a day. Priority rows tinted; unpublished cells say "not published" | The table a journalist lifts. The honesty in the empty cells is the differentiator |
| 4 | What a two-wheeler pays | Four cards: ₹785 pass, 31.4-crossing break-even, ₹9,420 a year, ~30,000 riders, with the 76% car and 16% truck mix | The only section with no assumption of ours — pure published arithmetic, so it can be quoted safely |
| 5 | The method | Formula box, weights table, sample run printed with its own arithmetic | The E-E-A-T block and the AI-answer block |
| 6 | What the operator gets | ICRA's ₹1,500–2,000 crore, our ₹1.45 crore per-plaza midpoint, e-notices 7.1%, recovery 98.9% | The B2B half of the story; earns the trade-press link |
| 7 | Self-test | 13 arithmetic checks, PASS/FAIL, printed in the page | Proof the numbers are computed, not typed |
| 8 | Sources | Seven items, each dated, each linked | Every figure traceable |
| 9 | CTA + footer | Toll plaza near me → tollplazanearme; prototype and provenance line | The money hop |

## The data table

| Column | Values | Source | Date |
|---|---|---|---|
| Plaza name (11) | Electronic City, Attibele, Choryasi, Mundka, Gharaunda, Delhi–Jaipur ×3, Paranur, Nemili, Chennasamudram | ToI 9 Dec 2026 (nine live + two priority); ToI 11 Dec 2026 (by state) | 9–11 Dec 2026 |
| State | Karnataka ×2, Gujarat, Delhi, Haryana, Rajasthan ×3, Tamil Nadu ×3 | ToI 11 Dec 2026 | 11 Dec 2026 |
| Highway | NH-44 Hosur Road (both Bengaluru plazas); NH-48 Surat–Bharuch (Choryasi); Delhi–Jaipur highway (Rajasthan ×3); dashes elsewhere | ToI 9 and 11 Dec 2026 | 9–11 Dec 2026 |
| Status | 9 live, 2 priority | ToI 9 Dec 2026 | 9 Dec 2026 |
| PCU a day | ≥1,00,000 at each Bengaluru plaza; not published for the rest | ToI 9 Dec 2026 | 9 Dec 2026 |
| FY2025-26 indicative electronic collection | ₹94.59 crore (Electronic City), ₹115.63 crore (Attibele) | Asianet Newsable, quoting the IHMCL RFP | 15 Dec 2026 |
| Derived: ₹ per PCU per day | ≤₹25.92 (Electronic City), ≤₹31.68 (Attibele) | our arithmetic on the two rows above | computed 19 Dec 2026 |
| Two-wheeler prices | ₹785 monthly pass, ₹25 single, ₹40 return | ToI | 12 Dec 2026 |
| Two-wheeler population | ~30,000 a day; cars 76%, buses and trucks 16% of movement | ToI 12 Dec; Asianet Newsable 15 Dec | 12–15 Dec 2026 |
| Lanes | 14 at Electronic City including 2 standby; 2 gantries each direction; Attibele 1 gantry each side, all lanes | ToI 12 Dec 2026 | 12 Dec 2026 |
| Timeline | IHMCL RFP 11 Dec 2026, bids close 31 Dec 2026, technical bids open 1 Jan 2027, system ready end-March 2027 | IHMCL tender list; ToI 12 Dec 2026 | 11–12 Dec 2026 |
| Operator economics | ₹1,500–2,000 crore national saving; per-plaza cost ₹1.5–2.5 crore → ₹0.3–0.8 crore; e-notices 13.4%→7.1%; recovery 89.8%→98.9% | ICRA thematic report and press release | 3 Dec 2026 |
| Derived: per-plaza saving | ₹1.45 crore (midpoint 2.0 − midpoint 0.55) | our arithmetic on ICRA's ranges | computed 19 Dec 2026 |
| Horizon | all four-lane-and-above NHs and expressways by March 2029 | The Indian Express | 4 Dec 2026 |

**Disputed or dated-differently, stated as such.** ICRA counts **seven pilot plazas as of October 2026**; ToI counts **nine operational on 9 December 2026**. Different measures at different dates — the page reports both and does not merge them. The 72-hour payment window appears in ICRA (3 Dec) and ToI (11 Dec); the penalty multiple is deliberately left to the companion page.

## Copy blocks

**SEO title** (formula: *Target Keyword | Benefit or Searcher's Outcome*):
`Barrier-Free Toll Plaza List India | The 11 Plazas and Your Stop Bill`

**Meta description** (151 chars):
`Nine plazas already toll without a barrier and two Bengaluru plazas go first. Check your plaza, and compute what a 45-second stop costs you in a year.`

**H1:** `Two Bengaluru plazas go barrier-free first. Here is what a stop costs you.`

**Subhead:** `Nine toll plazas in India already deduct the fee without a barrier. On 9 December the road transport ministry told NHAI to put city-limit plazas and plazas with long queues first, and named Electronic City and Attibele on NH-44.`

**The quotable line** (outreach email, AI answer, first paragraph of any syndication):
> Electronic City and Attibele each carry at least one lakh PCU a day, and at the reported floor their FY2025-26 collections work out to ₹25.92 and ₹31.68 per PCU per day — the highest per-vehicle yield of any plaza on the free-flow list.

**Second quotable line** (the reader-facing one):
> At 44 crossings a month and 45 seconds a stop, a barrier costs you 6.6 hours and ₹990 a year at ₹150 an hour — and 45 seconds is our assumption, not a published Indian figure.

**Primary CTA:** `Find the toll plaza near me →` (tollplazanearme plaza page, vehicle-class rate table)
**Secondary CTA:** `The MLFF penalty calculator` (companion build)
**Tertiary CTA:** `What 271 charging hubs do to a corridor` (highway-charge-stop-cost build, for the long-read visitor)

## Schema markup

`WebApplication` (the calculator), `Dataset` (the plaza table), `FAQPage` (the five questions below), `BreadcrumbList`.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Barrier-free toll plaza list and stop-bill calculator",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "isAccessibleForFree": true,
      "description": "Eleven National Highway toll plazas with MLFF status, and a calculator for the hours and rupees a toll stop costs a driver each year.",
      "datePublished": "2026-12-19",
      "dateModified": "2026-12-19",
      "citation": [
        "https://timesofindia.indiatimes.com/india/high-traffic-toll-plazas-to-get-priority-for-barrierless-tolling/articleshow/136576189.cms",
        "https://www.icra.in/Research/ViewResearchReport/mlff-to-unlock-rs-1-500-2-000-crore-in-annual-savings-for-nhai-tolls-subject-to-effective-toll-enforcement/7239"
      ]
    },
    {
      "@type": "Dataset",
      "name": "MLFF toll plazas in India, December 2026",
      "description": "Nine operational and two priority Multi-Lane Free Flow toll plazas, with state, highway, reported PCU a day and FY2025-26 indicative electronic collection.",
      "temporalCoverage": "2026-05-01/2026-12-19",
      "spatialCoverage": "India",
      "creator": { "@type": "Organization", "name": "tollplazanearme" },
      "variableMeasured": ["PCU a day", "FY2025-26 electronic toll collection", "MLFF status"]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Which toll plazas in India are barrier-free right now?",
          "acceptedAnswer": { "@type": "Answer", "text": "Nine as of 9 December 2026: Choryasi in Gujarat, Mundka in Delhi, Gharaunda in Haryana, three on the Delhi-Jaipur highway in Rajasthan, and Paranur, Nemili and Chennasamudram in Tamil Nadu." } },
        { "@type": "Question", "name": "Which plazas go barrier-free next?",
          "acceptedAnswer": { "@type": "Answer", "text": "Electronic City and Attibele on NH-44 in Karnataka were named for priority on 9 December 2026. IHMCL invited bids on 11 December and bids close on 31 December 2026." } },
        { "@type": "Question", "name": "Does barrier-free tolling mean the toll is free?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. It removes the stop, not the fee. The toll is deducted from your FASTag as the vehicle passes the gantry." } },
        { "@type": "Question", "name": "Will two-wheelers pay at Electronic City after the switch?",
          "acceptedAnswer": { "@type": "Answer", "text": "Probably not. Two-wheelers carry no FASTag, and NHAI officials told the Times of India on 12 December 2026 that they are likely to be exempt from April 2027." } },
        { "@type": "Question", "name": "How much time does a toll stop actually cost?",
          "acceptedAnswer": { "@type": "Answer", "text": "No Indian per-stop figure is published. The page takes your own number, default 45 seconds, multiplies by your crossings and your hourly value: at 44 crossings a month and 45 seconds, that is 6.6 hours and 990 rupees a year at 150 rupees an hour." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Toll plaza near me", "item": "https://tollplazanearme.pages.dev/" },
        { "@type": "ListItem", "position": 2, "name": "MLFF and barrier-free plazas", "item": "https://tollplazanearme.pages.dev/mlff/" },
        { "@type": "ListItem", "position": 3, "name": "Barrier-free toll plaza list, December 2026" }
      ]
    }
  ]
}
```

## Internal links and money pages

| Link | Anchor | Why |
|---|---|---|
| tollplazanearme plaza pages | "Find the toll plaza near me" | The money page: plaza detail carries the vehicle-class rate and the lane count |
| `/mlff/penalty/` (mlff-penalty-calculator build) | "what a failed FASTag costs" | Companion; keeps the two pages off each other's queries |
| highway-charge-stop-cost build | "271 charging hubs on 5,500 km" | Same reader, longer read, corridor intent |
| fastag-local-pass-calculator build | "the ₹1,500 local pass" | Same plaza, different question — the pass maths |
| rest-stop-planner build | "plan the year-end drive" | December travel intent, same corridor |
| petrolpumpsnearme | "fuel on this corridor" | ICRA's ₹250–300 crore fuel saving is the hook; the affiliate lives here |

## AI visibility plan

- **The one quotable statistic:** ₹25.92 and ₹31.68 per PCU per day, derived on-page from two published figures, with the formula printed beside it. An AI answer can reproduce the method.
- **The method paragraph** sits in its own section with the weights table and the sample run in plain text, not an image — that is the block a retrieval system can lift.
- **The table** is a real `<table>` with a `<thead>`. In this static prototype the 11 body rows are injected by the page's own script, so a crawler that does not run JavaScript sees the header and the caption only. **The Astro promotion must render the rows server-side from the same data file** — that is a build requirement, not an optional extra, and it is the one thing this prototype cannot do for itself.
- **Schema:** `Dataset` plus `FAQPage`; the FAQ answers are written to be quotable alone, each with its date inside the text.
- **Crawlability:** static HTML, no build step, no client-side routing. No `llms.txt` needed on tollplazanearme yet; the page is plain enough without one.

## Distribution

1. **On-site page** — `/mlff/barrier-free-toll-plazas/` on tollplazanearme, plus a `/mlff/` hub.
2. **YouTube** — "Which toll plazas have no barrier? All 11, checked" — 4 minutes, screen-recording the calculator, keyword in the title.
3. **Reels / Shorts** — the 45-second stop, priced: one number on screen, 15 seconds.
4. **Reddit** — r/bangalore and r/india (civic threads on the Hosur Road toll), answering the question, linking the table, never the headline.
5. **Quora** — "Will tolls become barrier-free in India?" — the table as the answer.
6. **Newsletter** — the December road-travel issue; the ₹9,420 two-wheeler number is the hook.
7. **Partner outreach** — the named list below.

## Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| Dipak K Dash, transport correspondent, The Times of India | Wrote the 9 December story that started this; the per-PCU yield is a follow-up he does not have | The two derived figures and the ceiling caveat, in the email body |
| ET Infra (Economic Times infrastructure desk) | Ran ICRA's ₹2,000 crore number on 3 December; the per-plaza table is the local version | The table as a CSV, plus the ₹1.45 crore midpoint |
| Autocar Professional | Covered ICRA on 3 December; audience is the operator and fleet side | The per-plaza operating-cost arithmetic |
| NBM&CW (roads and highways trade) | Trade readers who bid on IHMCL tenders | The tender timeline and the 14-lane detail |
| The Indian Express business desk | Published the March 2029 horizon on 4 December | The gap between 2029 and the two plazas' March 2027 target |
| Suchith Kidiyoor, Bengaluru, The Times of India | Wrote the 12 December two-wheeler exemption story | The ₹9,420 annual figure and the 31.4-crossing break-even |
| Citizen Matters, Bengaluru | Civic-depth publication, runs commuter and transport explainers | The list plus the 76% car share, as a data note |
| Team-BHP (forum, toll and highway threads) | Owners who drive these corridors monthly | The calculator and the plaza list, as a member post not a press release |
| r/bangalore | Daily Hosur Road commuters; the exemption is their money | The break-even arithmetic, in a comment where the question is asked |
| IHMCL tender watchers and highway contractors (via the IHMCL tenders page) | The KA-01 bundle closes 31 December | The timeline table |

## Build and refresh notes

- **Effort:** 5 hours for this build; 45 minutes a month to refresh statuses.
- **Refresh trigger:** the IHMCL award (expected after 1 January 2027) and any new plaza added to the live list. Change the kicker date and the status column; do not touch the formula.
- **What must never appear:** a completion date for either Bengaluru plaza that a source has not given, a crowd or queue-time figure we invented, or the word "free" anywhere near the toll.
