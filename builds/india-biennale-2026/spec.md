# Build spec — India Biennale 2026 venue board (mapsnearme)

**Concept:** India Biennale 2026 — the 23-venue "what's near each venue" board
**Site:** mapsnearme (with internal links to carparkingnearme, toiletsnearme, restaurantsnearme, railwaystationnearme, busstopnearme)
**Tier:** T2 (future-dated, date known) · **Window:** 108 days · **Score:** 38/45
**Notion:** https://app.notion.com/p/42cd732a925f81c39277ed415ea51079
**Due live:** 6 December 2026 — before the formal inauguration on 7 December.
**Prototype:** `builds/india-biennale-2026/index.html`

## Why this page exists

The Biennale's official site answers *what is on*. It does not answer *what is around it*. A visitor at Purana Qila at 11 a.m. needs four things the official site will never publish: where to park, which metro, where the nearest usable toilet is, and where to eat within a walk. The portfolio already publishes all four for Delhi, on four separate domains that currently get no traffic from a 50-lakh-visitor event.

That is the whole thesis: **the event supplies the demand, the portfolio supplies the local data, and nobody has joined them.**

## Page structure

1. **H1** — India Biennale 2026 venues near me: all 23 sites, with parking, metro, toilets and food
2. **Answer block, first 40 words** — run dates, the one announced closure, the pass price, and the three venues with the best parking. The restreanearme template rule: answer before you explain.
3. **Date picker + open/closed board** — the prototype's first panel. The single most useful interaction: pick a date, see what is open.
4. **The 23-venue table** — venue, cluster, nearest metro + walk time, parking within 500 m, toilet within 500 m, three food options within 1 km, status on the chosen date.
5. **Five cluster pages** (sub-pages, not sections) — Old Delhi & the Ridge / Central / South & Mehrauli / Museums & academies / Purana Qila anchor. Each cluster page is its own ranking unit for "things to do near X".
6. **"Plan a day" block** — pick a cluster and a half-day or full-day length, get an ordered list. Ordering is by opening status and walk distance only; no invented timings.
7. **FAQ** — is entry free; is Purana Qila open on 6 December; which metro for Purana Qila; how long does the Biennale run; can I see it all in one day.
8. **Near-me cross-links** — parking near each venue → carparkingnearme Delhi page; toilets → toiletsnearme; food → restaurantsnearme; stations → railwaystationnearme.

## The data table

| Column | Source | Status |
|---|---|---|
| Venue name, 23 rows | India Today, 3 Dec 2026; official venue list | Have |
| Run dates, 4 Dec 2026 – 21 Mar 2027 | PIB / Ministry of Culture, 3 Dec 2026 | Have |
| Days in run = 108 | Computed: 28 + 31 + 28 + 21 | Verified |
| Pass price ₹100 | India Today, 3 Dec 2026 — **reported** | Have |
| Visitor target 50 lakh | PIB, 3 Dec 2026 | Have |
| 110+ exhibitions, 145+ performances, 200+ artists | PIB, 3 Dec 2026 | Have |
| Purana Qila closed 6–7 Dec 2026 | Booking page, via planningforindia, 2 Dec 2026 | Have |
| Purana Qila nearest metro = Supreme Court, Blue Line | The Hindu, 2 Dec 2026 | Have |
| Nearest metro, other 22 venues | Delhi Metro map + venue coordinates | **Data Collector job** |
| Opening hours per venue | Official booking page | **Data Collector job** |
| Parking / toilet / food within 500 m–1 km | Owner's OSM datasets | Have, needs a Delhi clip |

## SEO

- **Title:** `India Biennale 2026 Venues Near Me — 23 Delhi Sites, Parking and Metro | mapsnearme`
  (formula: target keyword | searcher's outcome)
- **Meta description:** `The India Biennale runs 4 Dec 2026 to 21 Mar 2027 at 23 Delhi venues. Pick a date, see which are open, and find the parking, metro, toilet and food within a walk of each.`
- **H2 set:** the 23 venues · which venues are open today · nearest metro to Purana Qila · parking near each venue · the five clusters · how to see it in three days · FAQ
- **Schema:** `Event` on the index (startDate 2026-12-04, endDate 2027-03-21, location Delhi, offers price 100 INR, eventStatus EventScheduled), `FAQPage` on the FAQ block, `ItemList` on the venue table, `Place` on each venue row.
- **Internal links:** every venue row links to at least one money page. Target 3 outbound internal links per row, 69 total.

## The quotable line

> The Biennale runs 108 days at 23 Delhi venues and expects 50 lakh visitors; the official site lists the art, and nobody lists the parking, the metro or the toilet within a walk of it.

## AI visibility plan

- One statistic stated with its source and date in the first paragraph (108 days, PIB 3 Dec 2026).
- A method paragraph explaining that the near-me columns come from OpenStreetMap-derived facility data and are dated.
- The 23-row table is the extractable unit — AI answers lift tables, not prose.
- `llms.txt` on mapsnearme listing the Biennale cluster pages as the canonical venue list.
- Schema as above; keep the venue table server-rendered, not JavaScript-only, so it is crawlable.

## Outreach list

- **Time Out Delhi** — already ran a venue guide on 1 Dec 2026; a "what's near each venue" companion is the missing half.
- **The Hindu Delhi desk** — published the Supreme Court metro detail on 2 Dec; cite them and offer the full 23-venue metro table.
- **Hindustan Times HT City** — ran the 24-venue preview on 3 Dec.
- **LBB Delhi** — neighbourhood listings, exactly this format.
- **r/delhi** — a date-picker answer to "is Purana Qila open on the 6th" is the kind of comment that earns a link.
- **Delhi Heritage Walks** and two or three Delhi Instagram walking accounts — they need the parking answer as much as visitors do.

## Money layer

- **Click path:** Biennale venue row → "parking near Purana Qila" → carparkingnearme Delhi page → listing enquiry.
- **Gating:** free, no gate. This is a traffic asset; gating an event guide kills the link.
- **Adjacent business:** a paid listing tier for Delhi restaurants and parking operators during the 108 days; a sponsorship slot on the five cluster pages; a "Biennale day plan" email sequence for the Delhi list.
- **Follow-ups:** a "last 30 days" refresh in February, an annual edition for 2028, and a permanent "Delhi monuments near me" page that survives the event.

## Effort

8 hours for the venue board and the five cluster pages, on top of the data clip. 6 more for the near-me layer if the OSM clip is not already in Delhi.
