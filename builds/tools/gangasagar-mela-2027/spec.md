# Build spec — Gangasagar Mela 2027: the leave-by board (toiletsnearme / railwaystationnearme)

**Trend:** West Bengal's Gangasagar Mela 2027 preparations — KMC builds five holding zones and 63 NGO camps for 20,000 pilgrims (The Statesman, 5 Dec 2026; Hindustan Times, 6 Dec 2026); 12 IPS officers assigned, Mela tentatively 10–17 January 2027 (IANS via The Hawk, 26 Nov 2026).
**Site:** toiletsnearme.pages.dev as the host, with railwaystationnearme.pages.dev carrying the access half.
**Type:** Portfolio asset · **Verdict:** SHIP NOW · **Score:** 35/45 · **Tier:** T2 · **Window:** 40 days
**Prototype:** `prototypes/gangasagar-mela-2027/index.html` — self-contained, opens offline, makes no network request.

---

## 1. Page structure, section by section

1. **H1** — Gangasagar Mela 2027: the two snan windows, the nearest railway station, and the time to leave Sealdah.
2. **Clock strip** — four live counters: Mela opens (10 Jan), Sankranti moment (14 Jan, 9:14 pm), Punya Kaal (15 Jan, 6:19 am), Mela closes (17 Jan).
3. **Dated table** — six rows, each with the publisher and the date. The tentative flag sits directly under it, not in a footnote.
4. **Window classifier** — the visitor enters the hour they expect to reach Kapil Muni Ashram; the page says which window it falls in and how far it sits from the Sankranti moment.
5. **Leave-by calculator** — five editable legs, a total, and the departure time at Sealdah. Prints its own arithmetic.
6. **Last year's numbers** — the 18 Mela special EMUs of January 2026, the station, the three legs with distances and durations, KMC's camp capacity, the security deployment, the plastic-free zone.
7. **Facilities near the temple** — the OSM table in the shape the live page would carry: category, name, distance from the Ashram, and the attribute that answers the pilgrim's actual question (free? open at 4 am? potable?).
8. **Five questions** — station, journey time, which day, booking, why arithmetic instead of a timetable.
9. **Sources footer** — every figure with publisher and date.

## 2. The data table (columns and sources)

| Column | Where the number comes from |
|---|---|
| Mela open and close dates | West Bengal government working dates, tentatively 10–17 Jan 2027 (The Statesman, 5 Dec 2026; TOI, 4 Dec 2026) |
| CM's preparation review, 21 Dec 2026 | Times of India, 4 Dec 2026 |
| Sankranti moment 9:14 pm, 14 Jan 2027 | Drik Panchang for Kolkata, via Trip Under, 21 Nov 2026 |
| Punya Kaal 6:19 am – 5:13 pm, Maha Punya Kaal to 8:08 am | same |
| 5 holding zones, 63 NGO camps, 20,000 pilgrims, 162,000 sq m, 160 sheds | KMC, via Hindustan Times quickread, 6 Dec 2026; The Statesman, 5 Dec 2026 |
| 12 IPS officers, 3 IGs | IANS via The Hawk, 26 Nov 2026 |
| Kakdwip (KWDP) as nearest station; Namkhana alternative | gangasagarecotourism.com, 3 Dec 2026 |
| Kakdwip → Lot 8 ≈ 5 km; Lot 8 → Kachuberia ≈ 5 km, 30–45 min; Kachuberia → Ashram ≈ 32–35 km, 45–60 min | same |
| 18 Mela special EMUs daily, 10–16 Jan 2026 | Eastern Railway, via The Indian Express, 8 Jan 2026 |
| Facility rows | OpenStreetMap extract for Sagar Island, refreshed on the same schedule as the rest of the near-me cluster |

**Not on the page, deliberately:** no pilgrim-footfall number for 2027, no ticket price, no train timetable. None of the three is published for 2027 as of 6 December 2026.

## 3. Copy blocks

- **Headline:** Gangasagar Mela 2027: the two snan windows, the nearest railway station, and the time to leave Sealdah.
- **Subhead:** There is no railway station on Sagar Island. This board carries the published dates, the journey legs that actually get you to Kapil Muni Ashram, and a leave-by calculator that shows its own arithmetic.
- **Quotable line:** The Mela is a 10–17 January window with a single peak — the Sankranti moment at 9:14 pm on 14 January — and the nearest railway station to Sagar Island is Kakdwip, about five kilometres and one river crossing short of the temple.
- **CTA:** Check the toilets and water points near the temple before you go — toiletsnearme, with the map.

## 4. SEO

- **Title (58 chars):** Gangasagar Mela 2027 Dates | Toilets, Trains and Leave-By Times
- **Meta (154 chars):** Gangasagar Mela 2027 runs 10–17 January. Sankranti moment 9:14 pm on 14 Jan, Punya Kaal from 6:19 am on 15 Jan, nearest station Kakdwip. Plan the night before.
- **Schema:** `FAQPage` for the five questions, `Event` for the Mela with `startDate` 2027-01-10 and `endDate` 2027-01-17 plus a `location` of Sagar Island, and `HowTo` for the five-leg journey.
- **Internal links:** toiletsnearme Kolkata and South 24 Parganas city pages; railwaystationnearme Kakdwip and Namkhana station pages; templesnearme Kapil Muni page; airqualitynearme Kolkata for the winter air on the island.

## 5. AI visibility plan

- One liftable statistic: *the Mela's peak is a single moment — 9:14 pm on 14 January 2027 — and the panchang moves the bathing window to 6:19 am the next morning.*
- A method paragraph: "every date on this page is either a state working date or a panchang calculation for Kolkata; both are named and dated; nothing is inferred."
- The dated table is the citation unit. Answer engines quote tables with publishers attached.
- `FAQPage` + `Event` schema. Add this page to skmtools' `llms.txt` if the tools cluster carries one, and to toiletsnearme's `robots.txt` sitemap within the hour of publishing.

## 6. Outreach list

- **Kolkata local desks** — The Statesman, Telegraph Kolkata, Anandabazar, Ei Samay. They publish the Mela utility pieces in the second week of January and will cite a facilities board with numbers on it.
- **Bengali travel bloggers and YouTube channels** — the "how to reach Gangasagar" query set is dominated by small operators; a free board with real leg times is linkable to them.
- **Pilgrimage-route aggregators** — gangasagarecotourism.com, yatratotemples.in, tripunder.com. All three already rank for the query and none has a facilities table.
- **r/kolkata and r/westbengal** — a single helpful comment in the January threads, not a link drop.

## 7. Risk line

Pilgrimage, so the page stays a utility: where a toilet is, which station to use, how long each leg takes. No ritual advice, no claims about crowd safety, no predictions about the snan window that the Mela administration has not published. The Mela's own dates are labelled tentative in the same sentence they appear. The Karthigai Deepam controversy of the same week is a different story and does not touch this page.
