# Build spec — Fog timetable board

**Slug** `fog-timetable-board`
**Type** `tools` (it checks a date and computes a score)
**Target site** `railwaystationnearme`
**Will live at** `/fog-train-cancellation/`
**Tier** T2 (upcoming, date known) · **Score** 44/45 · **Verdict** SHIP NOW
**Window** 90 days · **Publish by** 4 December 2026 · **Hard stop** 2 March 2027
**Built** 2 December 2026
**Source trend** https://www.etnownews.com/infrastructure/indian-railways-cancels-20-trains-due-to-fog-from-december-1-2026-to-march-2-2027-check-full-list-article-156584412

---

## 1. Why this page, in one sentence

This works because railwaystationnearme already owns the "which station is this" question for 8,000+ Indian stations, so it can credibly answer the next question the same traveller asks the moment a train is cut — "then where do I sleep, and what else leaves from here" — on a story that 20 national outlets have covered as a list and none has covered as a checker.

## 2. The one quotable statistic

> **Of the ten cancelled pairs in the East Central Railway fog order, nine start or end on a different date in one direction than the other — so a traveller who checks only their outward train number can be right going and stranded coming back.**

Counted from the 20 published start and end dates (Economic Times, 30 November 2026). Only 14112/14111 share both dates; the other nine pairs diverge by one to two days at one or both ends. Recount before publishing and state the number you get.

---

## 3. Page structure, section by section

| # | Section | What it holds | Job |
|---|---|---|---|
| 1 | Masthead | Order snapshot date, headline, dek, four counts (20 / 26 / 155 / 90) | Establish that this is a dated record, not a news rewrite |
| 2 | The checker | Train number (datalist of 46) + travel date + Check button | The reason the page exists; the thing that earns the link |
| 3 | Result panel | Verdict sentence, FEI 0–100, three weighted bars, the arithmetic line, six facts (window, cancelled days, next cancelled date, cover left, days to travel, order status) | Show the working, so the answer is checkable |
| 4 | Part one table | 20 fully cancelled services: number, name, window, day count | The reference table journalists screenshot |
| 5 | Part two table | 26 reduced-frequency services: number, name, cancelled weekdays, window | The half every other list buries |
| 6 | Fog days strip | IMD sub-divisions and dates from the 2 December bulletin | Explains the P input; keeps the weather claim dated |
| 7 | What to do | NTES / RailOne / 139; pick an unlisted service; price road and bed | Routes the reader to the money pages without a hard sell |
| 8 | Method + sources | Formula with weights, band table, five-row source table | The AI-answer and journalist layer |
| 9 | Footer | Build date, window, non-affiliation | Legal hygiene |

Mobile: the checker stacks to one column under 700 px; both tables scroll horizontally with a sticky header; the facts grid collapses to one column under 620 px.

---

## 4. Data table — columns and sources

### 4.1 The 20 fully cancelled services

| Column | Example | Source |
|---|---|---|
| `no` | 14618 | Economic Times, 30 Nov 2026 |
| `name` | Amritsar–Purnia Court Jansewa Express | Economic Times, 30 Nov 2026 |
| `type` | full | — |
| `start` | 2026-12-01 | Economic Times, 30 Nov 2026 (cross-checked against Patna Press, 27 Nov 2026) |
| `end` | 2027-02-28 | Economic Times, 30 Nov 2026 |
| `zone` | punjab | Assigned from the origin station; used only for the fog overlay |

Full set: 14112, 14111, 22198, 22197, 22857, 22858, 14003, 14004, 14523, 14524, 14617, 14618, 15903, 15904, 15620, 15619, 15621, 15622, 13035, 13036.

### 4.2 The 26 reduced-frequency services

| Column | Example | Source |
|---|---|---|
| `no` | 12357 | Economic Times, 30 Nov 2026 |
| `name` | Kolkata–Amritsar Express | Economic Times, 30 Nov 2026 |
| `days` | [6] = Saturday | Economic Times, 30 Nov 2026 |
| `start` / `end` | 2026-12-05 / 2027-02-27 | Economic Times, 30 Nov 2026 |

Full set: 11123, 11124, 22406, 22405, 15033, 15034, 15079, 15080, 15074, 15073, 15076, 15075, 12505, 12506, 15483, 15484, 15725, 15726, 15909, 15910, 12988, 12987, 13019, 13020, 12357, 12358.

### 4.3 Context rows, not in the calculator

| Fact | Number | Source | Date |
|---|---|---|---|
| NFR trips cancelled | 155 trips across 8 express trains, 1 Dec 2026 – 2 Mar 2027 | Akashvani NewsOnAir | 30 Nov 2026 |
| Northern Railway Ambala division suspensions | 14541, 14542, 14630, 14629 | ETInfra, reported via Tripover | 2 Dec 2026 |
| Dense fog, East UP / West UP / Punjab | 2–3 Dec 2026 | IMD All India bulletin, 13:10 IST | 2 Dec 2026 |
| Dense fog, Odisha | 2–6 Dec 2026 | IMD All India bulletin | 2 Dec 2026 |
| Haryana, Chandigarh, Delhi | No warning, 2–8 Dec 2026 | IMD sub-division warning page | 2 Dec 2026 |
| Bihar | Moderate fog observed at Forbesganj, 200 m visibility, 08:30 | IMD All India bulletin | 2 Dec 2026 |

**Deliberately excluded:** the four Northern Railway Ambala services. Their suspension is confirmed but the report I read gives an end date and no start date, so they cannot be scored without inventing one. They belong in a callout, not a table row.

---

## 5. The computation

```
FEI = 0.55·C + 0.25·W + 0.20·P      (rounded, clamped 0–100)
```

| Input | Weight | Values |
|---|---|---|
| C — order cover | 55% | 100 inside window and cancelled that day · 70 inside window, runs that day · 40 in the order but date outside the window · 0 not in the order |
| W — planning proximity | 25% | `100 × (1 − days_to_travel/14)`, floored at 0; travel today = 100, 14+ days = 0 |
| P — fog overlay | 20% | 100 dense-fog day for the origin sub-division · 50 the day either side · 0 otherwise |

Bands: 0–24 low · 25–49 moderate · 50–74 high · 75–100 act now.

**Worked sample.** Train 14618 Amritsar–Purnia Court Jansewa Express, travel 10 December 2026, scored on 2 December 2026:

- C = 100 (inside 1 Dec 2026 – 28 Feb 2027, fully cancelled)
- days to travel = 8 → W = 100 × (1 − 8/14) = 42.857
- P = 0 (Punjab's dense-fog days are 2–3 December; 9, 10 and 11 December are not)
- FEI = 0.55×100 + 0.25×42.857 + 0.20×0 = 55 + 10.714 + 0 = 65.714 → **66, high**

Verified by executing the page's own `compute()` in Node against the embedded dataset: `C=100 W=42.857 P=0 raw=65.714 FEI=66`.

---

## 6. Copy blocks

**SEO title** (58 chars)
`Fog Train Cancellation Checker 2026 | Is Your Train Cut?`

**H1**
`Which of the 46 fog-cut trains is your train?`

**Dek**
`Indian Railways has cut 20 services outright and trimmed 26 more for the winter fog season. The cancellation dates do not line up, the days differ, and the return direction usually starts a day or two later. Put your train number and travel date in and get a straight answer plus a 0–100 exposure score.`

**Meta description** (154 chars)
`Check your train number and date against the East Central Railway fog order of 2 Dec 2026: 20 services cancelled, 26 trimmed, and a 0–100 exposure score.`

**Quotable line** (for outreach and the AI answer)
`Of the 20 fully cancelled services, nine of the ten pairs begin or end on a different date from their return direction.`

**Primary CTA**
`Check this train` → result panel
**Secondary CTA**
`Find the station you are leaving from` → nearest-station page for the origin city

---

## 7. Schema markup

Three blocks, all on the page. `FAQPage` uses the six questions in the draft. `WebApplication` carries the free-offer claim. `BreadcrumbList` sits under the site root.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Fog train cancellation checker 2026",
      "url": "https://railwaystationnearme.pages.dev/fog-train-cancellation/",
      "applicationCategory": "TravelApplication",
      "operatingSystem": "Any",
      "isAccessibleForFree": true,
      "datePublished": "2026-12-02",
      "dateModified": "2026-12-02",
      "description": "Check an Indian Railways train number and travel date against the East Central Railway winter fog order of 2 December 2026 and get a 0-100 disruption exposure score.",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "about": {
        "@type": "Event",
        "name": "East Central Railway winter fog schedule 2026-27",
        "startDate": "2026-12-01",
        "endDate": "2027-03-02",
        "location": { "@type": "Country", "name": "India" }
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Is my train cancelled due to fog in December 2026?",
          "acceptedAnswer": { "@type": "Answer", "text": "Twenty East Central Railway services are cancelled outright between 1 December 2026 and 2 March 2027, and 26 more run on fewer days. Enter your train number and travel date above; if the number is not listed, check NTES or call 139, because Northern Railway, NFR and North Eastern Railway keep separate lists." } },
        { "@type": "Question", "name": "How many trains has Indian Railways cancelled for fog in 2026-27?",
          "acceptedAnswer": { "@type": "Answer", "text": "East Central Railway has cancelled 20 services outright and cut 26 to fewer days from 1 December 2026. Separately, Northeast Frontier Railway cancelled 155 trips of eight express trains between 1 December 2026 and 2 March 2027, reported by Akashvani NewsOnAir on 30 November 2026." } },
        { "@type": "Question", "name": "Why does the return train have different dates?",
          "acceptedAnswer": { "@type": "Answer", "text": "Each direction is notified separately. Of the 20 fully cancelled services, nine of the ten pairs start or end on a different date from their return direction, so checking only your outward train number can leave you stranded on the way back." } },
        { "@type": "Question", "name": "Where do I confirm a cancellation?",
          "acceptedAnswer": { "@type": "Answer", "text": "The National Train Enquiry System, the RailOne app, the IRCTC site, or the railway helpline 139. A published list is a snapshot; the railway notice is the record that binds." } },
        { "@type": "Question", "name": "Do I get a refund if the train is cancelled?",
          "acceptedAnswer": { "@type": "Answer", "text": "Indian Railways refunds the fare for a cancelled train without deducting cancellation charges, and e-tickets are refunded automatically to the booking account. Confirm the current rule on IRCTC before you act on it, because the terms are revised from time to time." } },
        { "@type": "Question", "name": "What does the 0-100 score mean?",
          "acceptedAnswer": { "@type": "Answer", "text": "It is a disruption exposure index: 55 per cent for whether the order covers your date, 25 per cent for how little time is left before you travel, and 20 per cent for a published dense-fog forecast. 0-24 is low, 25-49 moderate, 50-74 high, and 75-100 means act now." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://railwaystationnearme.pages.dev/" },
        { "@type": "ListItem", "position": 2, "name": "Fog train cancellation checker", "item": "https://railwaystationnearme.pages.dev/fog-train-cancellation/" }
      ]
    }
  ]
}
```

---

## 8. Compact keywords and demand evidence

| Keyword | Demand evidence | Source |
|---|---|---|
| fog train cancellation list 2026 | No named-source volume. Proxy: 46 services notified by ECR plus 155 NFR trips, all published 27–30 Nov 2026 | Economic Times 30 Nov 2026; NewsOnAir 30 Nov 2026 |
| train cancelled tomorrow northern railway | Proxy: Northern Railway Ambala division suspensions reported 2 Dec 2026 | ETInfra via Tripover, 2 Dec 2026 |
| 155 trains cancelled december | Exact count in the NFR announcement | NewsOnAir, 30 Nov 2026 |
| is my train cancelled 1 december | Proxy: order effective 1 Dec 2026 | Patna Press, 27 Nov 2026 |
| 20 trains cancelled fog list | Proxy: the headline number in 20+ outlets | AajTak 28 Nov 2026; ET 30 Nov 2026 |
| train status 139 | Helpline printed in the railway advisory | NKTV, 30 Nov 2026 |

**Site baseline, for honesty.** Search Console, 31 Oct – 29 Nov 2026, railwaystationnearme: the best query is "nearest railway station from my location" at 50 impressions, 4 clicks, average position 6.54. The whole property earned about 180 impressions and 11 clicks in that month. This page is a net-new query set with **zero existing impressions on the site** — it is a link and traffic bet, not a refresh. Say that in the handoff rather than implying demand already exists.

---

## 9. Internal links (in order of placement)

| Anchor text | Target | Where |
|---|---|---|
| nearest railway station to me | `railwaystationnearme` home | Breadcrumb + footer |
| Patna Junction station page | `/stations/patna-junction/` | Part two table, 15620/15619 rows |
| Muzaffarpur Junction | `/stations/muzaffarpur-junction/` | 14112/14111 rows |
| Amritsar Junction | `/stations/amritsar-junction/` | 14618/12358 rows |
| New Delhi station | `/stations/new-delhi/` | 14004/15622 rows |
| Howrah Junction | `/stations/howrah-junction/` | 13035/13019 rows |
| hotels near the station | `hotelnearme` | Section 7, step 3 |
| bus stand near me | `busstationnearme` | Section 7, step 2 |
| auto stand near me | `autostandnearme` | Section 7, step 3 |

## 10. Money page and click path

`train cancelled tomorrow` → checker → verdict → "move to a train that is not on the list" → nearest station page for the origin city → **hotels near that station** (`hotelnearme`) or **bus station** (`busstationnearme`).

Conversion is a click-out, not a signup. No gate: a gated checker cannot be cited by a journalist, and the citation is the point.

---

## 11. Named outreach list

| Who | Why they would take it | The hook to send |
|---|---|---|
| **RailPost.in** | Indian Railways trade news; runs schedule-change items and links primary tables | "Every outlet ran the 46-train list. None ran the 9-of-10 direction mismatch." |
| **ET Infra** | Broke the Northern Railway Ambala suspensions on 2 Dec; will want the consolidated count | "Your Ambala story plus ECR's 46 and NFR's 155 is the only full picture; here is the table." |
| **NewsOnAir (Akashvani)** | Published the 155-trip NFR figure; a linked checker is a service to their listeners | "Your 155-trip report is now checkable by train number and date." |
| **Patna Press** | Bihar-focused, covered the ECR order on 27 Nov; audience is exactly the affected passenger | "A Bihar passenger's train is in one of two tables; here is the one that checks their date." |
| **Dainik Bhaskar, Bihar editions** | Hindi-language reach into Muzaffarpur, Barauni, Purnia — the origin stations | "ट्रेन नंबर और तारीख डालिए, जवाब मिलेगा" — offer a Hindi translation of the checker |
| **Tripover / Transclew** | Both publish fog-cancellation explainers with a "check before you travel" line and no tool | "You tell readers to check; here is the check." |
| **r/indianrailways** | Community that answers "is my train cancelled" daily; a table ends the thread | Post the direction-mismatch finding, not the link, first |
| **Quora — "Is my train cancelled?"** | Long-tail questions with no dated answer | Answer with the two tables and the NTES caveat |
| **Telegram exam-travel channels (BPSC, SSC Bihar)** | Candidates travelling to exam centres in Dec–Feb; high intent, low patience | "46 trains, one table, 10 seconds" |
| **RailYatri / ConfirmTkt blogs** | Competitors for the query; a data partnership or a citation is realistic | Offer the dataset as a citable table with attribution |

---

## 12. AI visibility plan

- **The quotable statistic** is the direction mismatch (9 of 10 pairs). It is a derived, checkable number no outlet has published.
- **The method paragraph** states the formula and all three weights in prose, so an answer engine can quote the scoring rule with its arithmetic.
- **The table** is real HTML `<table>` with `<thead>`, not a div grid — crawlable and extractable.
- **Schema**: `WebApplication` + `FAQPage` + `BreadcrumbList`.
- **`llms.txt`**: add a line pointing to `/fog-train-cancellation/` with the order dates and the counts, so an assistant can answer "how many trains are cancelled for fog in 2026-27" without parsing the page.

## 13. Distribution

On-site page · YouTube short on "check your train in 10 seconds" · Reel cut of the direction-mismatch finding · Reddit and Quora answers · newsletter to the site's existing list · outreach emails in section 11.

## 14. Risk line

Railway notices change and a restored service can be cut again. Every copy of the page must carry the order date (2 December 2026) and the line "confirm on NTES or 139 before travel". The page never states that a train will run. No named person is accused of anything; all facts are attributed to the railway zone and the outlet that reported it. Weather claims are dated to the IMD bulletin of 2 December 2026 and are not extended beyond its seven-day window.

## 15. Promote step

Lift sections 2–8 into the `railwaystationnearme` Astro page as an inline island, keep the paper-and-ledger tokens, refresh both tables every morning before 07:00 IST while the order is live, add reciprocal links from the Patna, Muzaffarpur, Barauni, Amritsar, Chandigarh and Howrah station pages, and strip `noindex` only on the production copy. After 2 March 2027 the page becomes a "how the 2026-27 fog order worked" explainer and the checker is retired to a static table.
