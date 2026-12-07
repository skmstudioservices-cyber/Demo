# Build spec — India Biennale '26 venue planner

**Slug:** `india-biennale-2026` · **Type:** tools (a calculator with a dated board) · **Tier:** T2 upcoming · **Score:** 40/45 · **Verdict:** SHIP NOW
**Target site:** mapsnearme · **Target path:** `/india-biennale-2026-venues/`
**Built:** 7 December 2026 · **Publish by:** 10 December 2026 · **Hard stop:** 21 March 2027
**Source trend:** PIB, "PM to inaugurate The India Biennale'26 on 7th December", 6 December 2026 — https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2346191&lang=1&reg=1

---

## 1. The one sentence a journalist would quote

> Delhi's Biennale is spread over 22 venues and 108 days, and at 45 minutes a venue a car can reach **7 of them in one day** — a metro-and-walk day reaches 8, because the walking is shorter than the parking.

## 2. Why this page, and why now

The Biennale opened to the public on 4 December 2026 and is formally inaugurated on 7 December 2026 at Purana Qila, 5:15 pm (PIB, 6 December 2026). It runs 108 days to 21 March 2027. The official site publishes a venue directory and a calendar but **no route logic**: a visitor with one free Saturday has no way to know that the 22 venues sit in six clusters, that three of them are in one lane at Hauz Khas, and that the Mehrauli group is 16 km from the Purana Qila group.

That gap is a calculator, and mapsnearme is the site that already answers "where is the nearest X" for Delhi. The forced connection: **mapsnearme can credibly claim venue-to-venue travel arithmetic on the Biennale because its whole product is facility locations in Indian cities.**

## 3. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 1 | Header | Establish the two facts nobody else leads with | Kicker with dates; H1 with the 22/108 framing; standfirst; four-stat strip: 108 days, 22 venues, 21 with a coordinate, 3 marked "coming soon" |
| 2 | Panel I — day clock | Answer "which day of the run is it" for any date | Date input; day N of 108; days left; run state (before/inside/after); % elapsed; per-venue status check for that date |
| 3 | Panel II — day route | The core calculator | Start venue, mode, minutes per venue, hours in the day → venues covered, road km, transit minutes and share, day used, days to cover all 22, pass cost per venue, ordered route table |
| 4 | Panel III — the 22 venues | The reference table that earns the link | Number, venue, cluster, latitude, longitude, coordinate source, status |
| 5 | Panel IV — method | Make it citable | The formula in a monospace block, the four constants with reasons, seven sources with dates |
| 6 | Footer | Provenance | Staging note, date |

No hero image. The page is a board, not a blog post; images would push the calculator below the fold.

## 4. Data table

Columns in the venue table, and where each value comes from.

| Column | Source | Date read | Note |
|---|---|---|---|
| Venue name | Official venues page + India Today's 23-venue list | 7 Dec 2026 / 3 Dec 2026 | 22 used: India Today's 23 minus Hauz Khas, which the official page still marks "Coming Soon" |
| Cluster | Assigned by the author from coordinates | 7 Dec 2026 | Six clusters: Central, North, Nizamuddin, Lodhi, Mehrauli, Hauz Khas |
| Latitude, longitude | Wikipedia article coordinates; OpenStreetMap via Nominatim where Wikipedia has none | 7 Dec 2026 | Row-level: 17 Wikipedia, 4 OSM, 1 pending (IGNCA) |
| Coordinate source | As above | 7 Dec 2026 | Printed in the row so a reader can check it |
| Status | Official venues page ("Coming Soon" markers) + booking-page notice | 7 Dec 2026 | 3 of the 22 marked coming soon; Purana Qila closed to visitors 7 Dec 2026 |

Constants used by the calculator (each is an assumption, stated as one):

| Constant | Value | Why |
|---|---|---|
| Earth radius | 6,371.0088 km | Mean radius for the haversine formula |
| Detour factor, car | 1.35 | One-ways, U-turns and the Ring Road |
| Detour factor, auto | 1.20 | Shorter permitted routes on the same grid |
| Detour factor, metro + walk | 1.45 | Station detours and the walk at both ends |
| Average speed, car | 18 km/h | Whole-day Delhi average, not a peak figure |
| Average speed, auto | 20 km/h | Autos hold up better on short hops |
| Average speed, metro + walk | 14 km/h | Fast line-haul, slow access |
| Stop overhead | 8 / 4 / 2 min | Parking, security, walk-in, by mode |
| Pass price | ₹100 one day | Official booking page, 7 Dec 2026 |

## 5. Copy blocks

**SEO title (formula: Target keyword | benefit or searcher's outcome)**
`India Biennale 2026 venues in Delhi | Plan 22 venues in 108 days`

**Meta description (156 characters)**
`All 22 India Biennale 2026 venues in Delhi with coordinates, which are open, and a planner that says how many fit in one day by car, auto or metro.`

**H1**
`22 venues, 108 days, and how many you can actually see in one.`

**Subhead**
`The Biennale is spread across the city, not gathered in one compound. This board answers two questions the official calendar does not: which day of the 108 you are standing in, and how many of the 22 venues fit into one day before the travel time eats it.`

**The quotable line (for outreach and for the FAQ)**
`At 45 minutes a venue, a seven-hour car day reaches 7 of the 22 Biennale venues and 6.82 km of road; the same day on metro and foot reaches 8, because the walk between stations beats the search for parking.`

**Primary CTA**
`Find toilets, parking and food near any Biennale venue` → `/delhi/` on mapsnearme.

**Secondary CTA**
`Get the pass before you go` → official booking page, `rel="nofollow noopener"`.

**Footer note**
`Staging build. Promoted to mapsnearme only after the OSM facilities layer is joined to each venue.`

## 6. Schema markup

`WebPage` + `ItemList` of the 22 venues + `FAQPage` for the four questions in the draft. Use `Event` only on the single anchor page for the Biennale, not on each venue, to avoid 22 competing event entities.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "name": "India Biennale 2026 venues in Delhi",
      "description": "All 22 India Biennale 2026 venues with coordinates, open status and a one-day route planner.",
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
      "about": {"@type": "Event", "name": "The India Biennale '26", "startDate": "2026-12-04", "endDate": "2027-03-21", "location": {"@type": "Place", "name": "Purana Qila, New Delhi"}}
    },
    {
      "@type": "ItemList",
      "name": "India Biennale 2026 venues",
      "numberOfItems": 22,
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "item": {"@type": "TouristAttraction", "name": "Purana Qila", "geo": {"@type": "GeoCoordinates", "latitude": 28.60944, "longitude": 77.24417}}}
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "How many venues does the India Biennale 2026 have?", "acceptedAnswer": {"@type": "Answer", "text": "Twenty-two, per the Press Information Bureau on 6 December 2026. India Today listed 23 on 3 December 2026; the 23rd, Hauz Khas, is still marked Coming Soon on the official venues page."}},
        {"@type": "Question", "name": "How many venues can I see in one day?", "acceptedAnswer": {"@type": "Answer", "text": "Seven by car and eight by metro and walk, at 45 minutes a venue in a seven-hour day, computed from venue coordinates with a 1.35 road factor and 18 km/h average speed."}},
        {"@type": "Question", "name": "Is Purana Qila open during the Biennale?", "acceptedAnswer": {"@type": "Answer", "text": "It is the anchor venue, but the official booking page states entry is unavailable on 7 December 2026, the inauguration day."}},
        {"@type": "Question", "name": "How much does the Biennale pass cost?", "acceptedAnswer": {"@type": "Answer", "text": "One day ₹100, three days ₹200, one week ₹400, season ₹3,000, premium ₹10,000, per the official booking page on 7 December 2026."}}
      ]
    }
  ]
}
```

## 7. Internal links to money pages

| Anchor text | Destination | Why |
|---|---|---|
| Toilets near Purana Qila | toiletsnearme `/delhi/purana-qila/` | Highest-intent facility query; the site already carries 7,335 impressions on "washroom near me" (Search Console, 31 Oct–27 Nov 2026) |
| Parking near each venue | carparkingnearme `/delhi/` | Car arrivals need a lot, and the premium pass is the only one with parking |
| Food near the Lodhi cluster | restaurantsnearme `/delhi/lodhi-road/` | The Lodhi cluster is the one with a food street inside walking distance |
| Metro station near Qutb Minar | railwaystationnearme `/delhi/` | Metro is the winning mode in the calculator's own output, so the link follows the arithmetic |
| Nearest ATM before the ticket counter | atmsnearme `/delhi/` | Small but high-conversion on event days |

## 8. Named outreach list

| Who | What to send | Why they would cite it |
|---|---|---|
| **The Hindu — Delhi desk** | The 7-vs-8 venues finding, with the method paragraph | Their Biennale previews ran the venue list but never the travel arithmetic |
| **Indian Express — Express Explained** | The 22-vs-23 venue count reconciliation with both sources dated | They reported 22 (16 Nov) and their sister paper reported 23 (3 Dec); the reconciliation is a fact-check they can run |
| **Hindustan Times — City** | The Hauz Khas cluster finding (three venues in one lane) | Practical service journalism for a Saturday reader |
| **Times Now Travel** | The 9 am–10 pm window plus the days-needed number | Their piece is a trail guide; this is the timetable for it |
| **Delhi Walks** (walking-tour operator) | The cluster map and the metro route | They sell walks; the route logic is their product input |
| **LBB Delhi** | The ₹14-per-venue pass arithmetic | Their audience is exactly the one-day-pass buyer |
| **The Delhiwalla / heritage bloggers** | The coordinate table as a reusable CSV on request | They link to a table they can reuse, not to an essay |
| **r/delhi** | A plain post: "I mapped all 22 Biennale venues and worked out how many fit in a day" | Community norms favour the method over the marketing |
| **Delhi Metro Rail Corporation social desk** | The metro-beats-car result | A quotable number about their own network |

No outlet is promised a placement. Every email carries the method paragraph and the source list, not the conclusion alone.

## 9. Risks and how the page handles them

- **Venue count is contested (22 vs 23).** Both figures are printed with their source and date, and the page says which one it uses and why.
- **Coordinates for one venue are missing.** IGNCA has no coordinate on Wikipedia or Nominatim; the row says "pending" and the planner excludes it. It is not guessed.
- **Opening hours change.** The page states 9 am–10 pm as reported on 3 December 2026 and links the official calendar; it never asserts a venue is open today without the official page behind it.
- **Inauguration is a political event.** The page carries the date and the venue, never the politics. No framing about the government, the ministry or the inauguration speech.
- **Pass prices are a commercial fact that can change.** The price is dated to the read date and linked to the booking page.

## 10. Promotion path

1. Ship the board as a standalone page on mapsnearme under `/india-biennale-2026-venues/`.
2. Join the OSM facilities layer (toilets, parking, ATMs, food) to each of the 22 rows — that is the Data Collector job, and it turns the board into the near-me page.
3. Split into six cluster pages (Central, North, Nizamuddin, Lodhi, Mehrauli, Hauz Khas) once the cluster pages have their own facility data.
4. Keep the day clock running until 21 March 2027, then convert the page to a "what the Biennale left behind" reference for the 2027-28 season.
