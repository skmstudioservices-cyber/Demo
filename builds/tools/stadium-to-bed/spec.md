# Build spec — Stadium to bed (hotelnearme)

**Concept:** Khelo India's five district venues sit 90–180 km from Hyderabad — the stadium-to-bed board.
**Site:** hotelnearme → `/khelo-india-2026/` hub page, with five town pages under it.
**Type:** tool (a calculator that answers one purchase question).
**Tier:** T2 (future-dated, window opens 11 Dec 2026) · **Score:** 39/45 · **Verdict:** BUILD NEXT
**Prototype:** `index.html` (self-contained, no network calls) · **Publish by:** 2026-12-08 · **Hard stop:** 2026-12-22

---

## 1. The purchase question

The Khelo India Youth Games run 11–22 December 2026 in Telangana. Sixty events are held outside Hyderabad, in five district headquarters. A family from Hyderabad with a child in the athletics, judo, archery, kabaddi or table-tennis draw has to answer one question before anything else: **do we book a room, or drive back the same night?**

That question has a time in it (when do we leave), a cost in it (fuel versus room) and a risk in it (night driving on a district highway). It is a booking question, which is why it belongs on hotelnearme and not on a news site.

## 2. Page structure, section by section

| # | Section | What it does | Notes |
|---|---|---|---|
| 1 | Masthead | Names the trend and the number (5 venues, 90–180 km) in the headline and the standfirst | No "Khelo India" logo, no SATS marks |
| 2 | Venue board | All five district venues in one table: sport, dates, distance, drive time, and the hour you would have to leave for a 09:00 start | Sorted by distance, nearest first — Mahabubnagar is the only day trip |
| 3 | Calculator | Venue + session times + party + costs in; verdict, departure clock, home clock, cost table and four weighted bars out | Every weight visible; nothing sent anywhere |
| 4 | The formula | The seven lines of arithmetic, plus one fully worked example | This is the AI-visibility block: quotable, checkable |
| 5 | FAQ | Five questions, including "do these towns have enough rooms" and "what about the bus" | Honest about what the tool cannot do |
| 6 | Sources | Four numbered sources with dates, and an explicit line that fuel/room/meal are inputs | Required by the portfolio's no-unsourced-number rule |
| 7 | Town pages (phase 2) | Khammam, Karimnagar, Nizamabad, Hanumakonda, Mahabubnagar — each with its own venue, its own dates, the same calculator pre-set | These are the pages that rank; the hub is the linkable asset |

## 3. Data table

| Column | Source | Date | Notes |
|---|---|---|---|
| Town, venue name, sport | Sports Authority of Telangana venue list, kheloquiz.telangana.gov.in/schedule | accessed 2026-12-03 | 20 venues, 8 host districts, 7,000+ athletes |
| Distance from Hyderabad (km) | Same SATS schedule page — published as 135 / 150 / 180 / 90 / 150 km | accessed 2026-12-03 | The one hard number the whole tool rests on |
| Competition sub-dates | New Indian Express, 30 Nov 2026 | 2026-11-30 | Nizamabad 13–17 Dec; Khammam, Karimnagar, Mahabubnagar 17–20 Dec; Hanumakonda 18–21 Dec |
| Number of events per district | New Indian Express, 30 Nov 2026 — 60 events across the five HQs | 2026-11-30 | Archery 6, judo 16, athletics 32, TT 4, kabaddi (boys + girls) |
| Games window, disciplines count | TeluguScope, 9 Nov 2026 — 11–22 Dec, 27 medal sports + sailing demo | 2026-11-09 | |
| Khammam archery dates, brochure | The Hindu, 18 Nov 2026 | 2026-11-18 | Independent confirmation of 17–20 Dec |
| Fuel price, mileage, room rate, meal cost | **User input.** Defaults are illustrative, labelled as such on the page | — | Never presented as a sourced rate |

**Known conflict to carry on the page:** one published schedule graphic (SportsLine, 29 Nov 2026) shows kabaddi running 17–21 December; the New Indian Express report and the SATS list say 17–20. The board uses 17–20 and the page carries the official "dates can change" line.

## 4. Copy blocks

**Headline:** Five stadiums, five towns, and no bed booked

**Standfirst:** The Khelo India Youth Games run in Telangana from 11 to 22 December 2026, and five of the venues sit 90 to 180 km from Hyderabad — in Khammam, Karimnagar, Nizamabad, Mahabubnagar and Hanumakonda. Enter your session times and this board tells you the hour to leave, the hour you get home, and whether a room beats the drive.

**The quotable line (for a journalist, in one sentence):** Khammam is 180 km from Hyderabad, which means a 09:00 archery session on 17 December starts with a 04:14 departure — and that single number is why the district venues need beds, not day-trippers.

**Call to action (primary):** Find a room in the host town → hotelnearme town page → booking partner.
**Call to action (secondary):** Get the session-time alert → email capture, "we email when the official session timings publish".

## 5. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Hotels near Khelo India 2026 venues in Telangana | Stay or drive back — the 90–180 km board`
(58 characters before the pipe-break; keep the town names in the H1 of each town page instead.)

**Town page titles:** `Hotels near Sardar Patel Stadium Khammam — Khelo India archery, 17–20 Dec 2026` etc.

**Meta description (155 chars):**
`Five Khelo India 2026 venues sit 90–180 km from Hyderabad. Check the hour you would have to leave, then decide: book a room in the host town or drive back.`

**Compact keywords, with demand evidence:**

| Keyword | Evidence | Source, date |
|---|---|---|
| hotels near sardar patel stadium khammam | No third-party volume obtained. Query shape is the portfolio's own proven pattern | toiletsnearme city+facility pages: 33,294 impressions, 78 clicks, avg position 7.8 (Search Console audit, 30 Nov 2026, window 31 Oct–27 Nov 2026) |
| hotels near ambedkar indoor stadium karimnagar | same | same |
| stay near jn stadium hanumakonda | same | same |
| hotels near mahabubnagar indoor stadium | same | same |
| where is khelo india kabaddi 2026 | Trends-adjacent; no volume source obtained | — |
| khelo india 2026 telangana venues | No volume source obtained this run | — |

Every volume claim above is absent on purpose: no keyword tool is connected to this workspace, and an invented number would be worse than none.

## 6. Schema markup

`FAQPage` for the five questions, plus `Event` for the Games as a whole and `Place` for each venue:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Event",
      "name": "Khelo India Youth Games 2026 — Telangana",
      "startDate": "2026-12-11",
      "endDate": "2026-12-22",
      "eventStatus": "https://schema.org/EventScheduled",
      "location": { "@type": "Place", "name": "Telangana, India", "address": { "@type": "PostalAddress", "addressRegion": "Telangana", "addressCountry": "IN" } },
      "description": "Eighth edition of the Khelo India Youth Games. 27 medal sports and one demonstration sport across 20 venues in 8 districts; 60 events are held in five district headquarters outside Hyderabad."
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Should I book a hotel or drive back from a Khelo India district venue?", "acceptedAnswer": { "@type": "Answer", "text": "It depends on distance and session time. At 55 km/h, Khammam (180 km) needs a 04:14 departure for a 09:00 session; Mahabubnagar (90 km) needs 05:51." } },
        { "@type": "Question", "name": "How far are the Khelo India 2026 district venues from Hyderabad?", "acceptedAnswer": { "@type": "Answer", "text": "Mahabubnagar 90 km, Hanumakonda 135 km, Karimnagar 150 km, Nizamabad 150 km, Khammam 180 km, per the Sports Authority of Telangana venue list." } }
      ]
    }
  ]
}
```

Do **not** mark the tool itself up as a `WebApplication` with an aggregate rating — there are no ratings.

## 7. Internal links (money path)

1. `/khelo-india-2026/` (this page) → five town pages → booking partner.
2. `/khelo-india-2026/` → `/hotels-near-stadium/` hub → city pages (Hyderabad venues: Gachibowli, LB Stadium, Hakimpet, Saroornagar, Yousufguda, Serilingampally, Aziznagar).
3. Cross-links out of the five town pages: `restaurantsnearme` town page, `busstationnearme` town page, `petrolpumpsnearme` along the NH-65 / NH-44 corridors.
4. Return link: every town page carries "Khelo India runs to 22 December — see the full five-venue board".

## 8. Named outreach list

| Who | Why they would cite it | Angle to send |
|---|---|---|
| Telangana Today — sports desk | Local paper covering the district rollout; needs a "what it means for families" line | The 04:14 departure number for Khammam |
| Deccan Chronicle — Hyderabad city | City audience deciding whether to travel | "Four of the five venues need an overnight" |
| The News Minute — Telangana | Explainer-led, will use a table | The venue-distance board itself |
| Hyderabad Mail | Already wrote the district split on 30 Nov 2026; this is the follow-up tool | The five-town board |
| Sportskeeda — Khelo India tag | National sports audience, high volume, links out to tools | "Which venue is nearest Hyderabad" |
| Local Telangana sport Instagram pages (district-level, 10k–80k) | Parents tag them for schedules | Shareable card of one town's departure time |
| IndiaTrails / Telangana tourism newsletters | Travel intent, low competition | "Where to stay for the district events" |
| r/hyderabad, r/telangana | Practical travel question, not promotion | Answer the "is Khammam doable in a day" thread with the arithmetic |

Do not pitch the official Khelo Telangana or SATS handles, and never imply endorsement.

## 9. Risk line

Low brand-safety risk. No named individual, no allegation, no health claim, no politics. Three rules: never imply affiliation with Khelo India, SATS or the Telangana government; make no star-rating or quality claim about district lodges; carry "dates and venues can change" on every page that names a date. Room rates are user inputs and must never be presented as a quoted market rate.

## 10. Build and handoff

- Prototype: done, self-contained, computes in-browser.
- Data: complete for v1 (5 venues, distances, dates). **Data Collector** — confirm the kabaddi end date (17 or 21 Dec) against the official schedule PDF, and add the Hyderabad venue list with pincodes for phase 2.
- Design: done (see `designs/layouts/stadium-to-bed/`). **Design** — decide whether the town pages keep this paper-board look or inherit the hotelnearme map template.
- **Dev** — publish `/khelo-india-2026/` on hotelnearme, five town pages, schema, internal links, and a 22 December "what happened" follow-up hook.
