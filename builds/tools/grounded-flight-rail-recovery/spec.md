# Build spec — Grounded flight, 31 December: the rail recovery calculator

**Slug:** `grounded-flight-rail-recovery`
**Build type:** `tools` (a calculator that prints its own arithmetic)
**Target site:** `railwaystationnearme`
**Target path:** `/rail-recovery-calculator/`
**Concept card:** "SpiceJet is grounded until 31 December — the rail-and-bus alternative board, corridor by corridor (railwaystationnearme)" — score 39/45, SHIP NOW, T0, window 10 days.
**Source trend:** https://indianexpress.com/article/business/aviation/spicejet-cancels-all-flights-till-end-of-year-as-trouble-mounts-11006723/ (The Indian Express, 15 December 2026) — the extension to 31 December; corroborated by Livemint the same day.
**Built:** 23 December 2026 · **Publish by:** 24 December 2026 · **Hard stop:** 31 December 2026

---

## 1. What this page is, and why it wins the click

SpiceJet has cancelled every scheduled flight through 31 December 2026. Every affected passenger asks the same question within minutes of the cancellation SMS: *what do I do now, and what does it cost me?* Nobody has published the arithmetic. This page is that arithmetic — a calculator that takes the reader's own door-to-door times and fares and returns the extra hours, the rupees saved, the break-even hourly value of their time, the clock time they must leave home, and one index out of 100 that says whether switching to the train is worth it.

It is a **tool, not an article**, because the reader arrives with numbers in hand and wants a verdict in under sixty seconds. The trend supplies the traffic; the tool earns the bookmark and the link; the station pages supply the money.

**Forced-connection sentence:** This works because railwaystationnearme already answers "station near me", which is the second half of every grounded passenger's search — and this board turns that answer into a decision.

---

## 2. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| — | Masthead | Establish the news peg in one line, before any scroll | Kicker `railwaystationnearme · recovery board`; H1 "The flight is grounded until 31 December. Here is what the train actually costs you."; a deck that promises one thing (arithmetic, not commentary); a four-cell stamp strip: **5 Dec** grounding began / **31 Dec** cancelled through / **46** DGCA findings, 21 Dec / **6** aircraft left, 15 Dec; a dateline that says the arithmetic is local |
| 01 | What changed, and when | Prove the peg is real and dated | Three paragraphs: the 5–10 Dec window, its extensions to 17 Dec and 31 Dec; the 21 Dec Rajya Sabha reply with the DGCA ACAM audit (7–10 Dec) and its 46 findings, plus Outlook India's caveat that the findings are not proof the aircraft are unsafe; the Livemint capacity numbers (6 aircraft, 1% share, 66 → 20 departures, no fresh bookings). Explicitly: no forecast |
| 02 | The recovery calculator | The product | Two panels: a recessed 352px input column (flight times, access legs, buffers, fares, ground costs, value of time, optional deadline) against a bordered result panel with an inverted header bar. Hero figure = the index out of 100. An eight-cell output grid, each cell carrying a one-line "what this is not". A receipt strip reprinting every substitution on each keystroke |
| 03 | What the airline's own numbers say | The evidence table | Nine sourced rows: figure, publisher, date. Sticky inverted header, tabular numerals, caption naming the publishers |
| 04 | What this board cannot tell you | Trust and liability | Four cells: no timetable, no refund advice, no forecast, buffers are defaults |
| 05 | Self-test | Proof the machine works | Eight assertions re-run through the page's own `compute()` on every load, printed in an ink well with pass/fail lines |
| — | Footer | Provenance | Staging note, built date, artefact links, source list with dates |

**Above the fold on mobile:** H1, deck, the four stamps, and the first two inputs. The result panel sits directly under the inputs on any viewport narrower than 880px, so a phone user types and reads without scrolling sideways.

---

## 3. The data table

Every row below is a published fact with a publisher and a date. Nothing on the page is estimated, and no figure appears without its source line.

| # | Fact | Figure | Publisher | Date | URL |
|---|---|---|---|---|---|
| 1 | Scheduled flights cancelled through | 31 Dec 2026 | The Indian Express | 15 Dec 2026 | https://indianexpress.com/article/business/aviation/spicejet-cancels-all-flights-till-end-of-year-as-trouble-mounts-11006723/ |
| 2 | First announced suspension window | 5–10 Dec 2026 | The Indian Express | 15 Dec 2026 | same as row 1 |
| 3 | Extended to, before the 31 Dec window | 17 Dec 2026 | Livemint | 15 Dec 2026 | https://www.livemint.com/companies/spicejet-sat-rejects-appeal-bse-trading-suspension-fundraising-11797315631622.html |
| 4 | Aircraft left in the fleet | 6 (4 jets, 2 turboprops) | Livemint | 15 Dec 2026 | same as row 3 |
| 5 | Domestic market share, end of October 2026 | 1% | Livemint | 15 Dec 2026 | same as row 3 |
| 6 | Winter schedule, allocated → cut | 66 → 20 daily departures | Livemint | 15 Dec 2026 | same as row 3 |
| 7 | DGCA instruction on fresh bookings | Do not accept until a revised schedule is approved | Livemint | 15 Dec 2026 | same as row 3 |
| 8 | DGCA ACAM audit window | 7–10 Dec 2026 | The Economic Times | 21 Dec 2026 | https://economictimes.indiatimes.com/industry/transportation/airlines-/-aviation/dgca-flags-46-findings-in-spicejet-audits-amid-financial-crisis-flight-suspension/articleshow/136923462.cms |
| 9 | Findings issued for compliance | 46 | Moneycontrol | 21 Dec 2026 | https://www.moneycontrol.com/news/business/companies/dgca-flags-46-safety-findings-in-spicejet-audits-amid-operational-and-financial-troubles-14108667.html |
| 10 | Nature and severity of the findings | Not disclosed by the ministry | The Economic Times | 21 Dec 2026 | same as row 8 |
| 11 | Share trading suspended from | 10 Dec 2026 | The Indian Express | 15 Dec 2026 | same as row 1 |
| 12 | SAT appeal dismissed | 15 Dec 2026 | Livemint | 15 Dec 2026 | same as row 3 |
| 13 | Caveat carried on the page | The 46 findings "should not be treated as proof that the airline's aircraft are unsafe" | Outlook India | 22 Dec 2026 | https://www.outlookindia.com/national/what-went-wrong-with-spicejet-financial-crisis-flight-suspension-dgca |

**Contested detail, carried as contested:** The Indian Express says flights have been grounded since 5 December; Livemint reported on 15 December that flying stopped on 3 December and that the airline told the exchanges the suspension would last until 10 December. The page prints both, attributed, and picks neither.

**Not printed, because no source was in hand:** the ₹1,838 crore FY26 net loss and the ~15% 2019 market share that appear on the Notion card. Data Collector must source them before they are added (see section 9).

**Deliberately absent:** any train number, departure time or run time presented as fact. There is no timetable inside the page; the presets are labelled illustrations.

---

## 4. Copy blocks

**H1**
> The flight is grounded until 31 December. Here is what the train actually costs you.

**Deck**
> SpiceJet has cancelled every scheduled flight through 31 December 2026. This board does one thing: it takes your own door-to-door times and your own fares, and returns the extra hours, the rupees saved, the time you must leave home, and one index that says whether switching is worth it.

**The quotable line** (for a journalist, a Reddit answer or an AI answer to lift in one sentence)
> Switching from a grounded flight to the train is not a moral choice, it is a price on your own hours — this calculator prints that price as rupees per extra hour, and for a Bengaluru–Chennai trip it comes out at ₹2,429 an hour.

**Call to action, primary**
> Put your own numbers in → then find the station you would actually leave from.

**Call to action, secondary (money path)**
> Check the station near you — platform, parking and how early to arrive.

**Microcopy under the result**
> The index is not advice. It prices your hours against the money you keep, using the value of time you typed in.

---

## 5. SEO

**Title** (58 characters)
> SpiceJet cancelled till 31 Dec: the rail recovery calculator

**Meta description** (154 characters)
> Flights cancelled through 31 December 2026. Enter your own times and fares: extra hours, rupees saved, leave-by clock and a 0–100 switch index.

**Compact keywords and their demand evidence**

| Keyword | Intent | Evidence |
|---|---|---|
| spicejet cancelled flights till 31 december | news + immediate action | The peg itself; four national outlets covered it between 15 and 22 Dec 2026. **No keyword-volume tool is connected on this run, so no volume figure is printed.** |
| spicejet refund status | post-cancellation, near a booking decision | Same news cluster; the page deliberately does not answer it and links the regulator instead |
| nearest railway station from my location | purchase-intent, station page | Search Console, 1 Nov – 2 Dec 2026: railwaystationnearme "station near me" 108 impressions, "nearest railway station from my location" 55 impressions (portfolio.md) |
| train ticket delhi to patna today | booking intent | Corridor preset in the tool |
| bus stand near me | fallback intent | busstationnearme is a portfolio site |
| train vs flight cost calculator | tool intent, evergreen | The asset's own head term after the news decays |

**Canonical / hreflang:** self-canonical; no hreflang.
**Robots:** `noindex, nofollow` in the staging copy only. Dev removes it on promotion.

---

## 6. Schema markup

Three blocks, in this order, in the promoted page's `<head>`.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Grounded flight rail recovery calculator",
      "applicationCategory": "TravelApplication",
      "operatingSystem": "Any browser",
      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"},
      "description": "Compares a cancelled flight with a train door to door: extra hours, money saved, break-even value of time and a 0-100 recovery index.",
      "featureList": "Door-to-door time comparison; rupees saved; leave-by clock; break-even hourly value; recovery index",
      "isAccessibleForFree": true
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://railwaystationnearme.pages.dev/"},
        {"@type": "ListItem", "position": 2, "name": "Rail recovery calculator", "item": "https://railwaystationnearme.pages.dev/rail-recovery-calculator/"}
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "Are SpiceJet flights cancelled until 31 December 2026?",
         "acceptedAnswer": {"@type": "Answer", "text": "Yes. The airline's scheduled services were suspended from 5 to 10 December 2026, extended to 17 December, and then to 31 December, as reported by The Indian Express and Livemint on 15 December 2026."}},
        {"@type": "Question", "name": "How do I compare a train with a cancelled flight?",
         "acceptedAnswer": {"@type": "Answer", "text": "Compare door to door, not gate to gate: home to airport, the airline's report time, the block time and the airport-to-city leg on one side; home to station, a platform buffer, the run time and the station-to-city leg on the other. The calculator does this and prices the difference."}},
        {"@type": "Question", "name": "What is the recovery index?",
         "acceptedAnswer": {"@type": "Answer", "text": "A 0-100 score built from three weighted parts: extra time (0.40), money saved as a share of the flight fare (0.35) and slack on your deadline (0.25). If no deadline is entered the first two weights are renormalised."}},
        {"@type": "Question", "name": "Does this page show train timetables?",
         "acceptedAnswer": {"@type": "Answer", "text": "No. There is no timetable data in the page. Sample departures are illustrations so the arithmetic can run; confirm every departure on the railway's own enquiry service."}},
        {"@type": "Question", "name": "Am I entitled to a refund for a cancelled flight?",
         "acceptedAnswer": {"@type": "Answer", "text": "That is a question for the regulator's rules and your ticket's terms, not arithmetic. The page does not compute or imply an entitlement and links the DGCA's own text."}}
      ]
    }
  ]
}
```

---

## 7. Internal links and the money page

**Money page:** the `railwaystationnearme` city and station pages. The click path is board → "check the station near you" → city page → station page → the outbound link (IRCTC booking, or a bus aggregator for the fallback).

**Internal links out of the board**

| Anchor | Target | Why |
|---|---|---|
| the station near you | `railwaystationnearme.pages.dev/<city>/` | The money page; the reader's next question is which station |
| bus stand near me | `busstationnearme.pages.dev/<city>/` | The other fallback when the train does not fit the deadline |
| where the train actually stops | `railwaystationnearme.pages.dev/<city>/<station>/` | Keeps the reader on the network instead of a competitor |
| how early to reach the station | the station page's "arrive by" block | The buffer field, answered by a real page |

**Links in** (from the network): the `railwaystationnearme` homepage banner for the duration of the grounding; `busstationnearme` city pages; `skmtools` tool index if the calculator is reused as a generic travel-cost tool.

---

## 8. Named outreach list

Each name below is a real outlet or writer who would care, and the reason is specific.

| Who | Why they would care | What to send |
|---|---|---|
| **Sukalp Sharma**, aviation correspondent, The Indian Express | Wrote the 15 Dec 2026 piece that extended the grounding to 31 Dec; the passenger-side arithmetic is the missing half of his story | The calculator link plus the Bengaluru–Chennai worked example (₹2,429 break-even) |
| **Livemint aviation desk** | Published the 15 Dec capacity numbers (6 aircraft, 66 → 20 departures) the board quotes | The capacity table and the "what it costs the passenger" line |
| **Moneycontrol aviation** | Broke the 21 Dec DGCA findings detail | The page's caveat block, which carries their figure with the Outlook caveat |
| **Outlook India national desk** | Published the 22 Dec explainer whose caveat the page prints | The caveat handling, as a model for how to write the 46 findings |
| **Ajay Awtaney, LiveFromALounge** | India's most-read independent aviation blog; covers passenger experience and route economics | The tool plus the Delhi–Patna overnight preset (8h 55m extra, ₹4,500 saved) |
| **Bangalore Aviation** | Long-running Indian aviation analysis site, strong on DGCA process | The dated findings table |
| **Team-BHP travel section** | Large Indian forum where grounded-passenger threads run for weeks | A plain-language post with the receipt screenshot |
| **IndiaMike forums** | Inbound-travel planning community, heavy on rail-vs-flight questions | The evergreen version of the tool after 31 Dec |
| **r/indianrailways** and **r/india** | Where "is the train better than the flight" gets asked weekly | The tool, framed as arithmetic not opinion |

No cold mass mail. One note per name, with the one number that matters to that outlet.

---

## 9. The model, the weights, and the sample run

**Inputs (all supplied by the reader; nothing is looked up)**

| Symbol | Input | Default |
|---|---|---|
| A | home → airport, minutes | 60 |
| K | airport report time, minutes | 120 (editable default, not a statistic) |
| F | flight block time = arrival − departure | 65 min in the sample |
| B | destination airport → city, minutes | 25 |
| H | home → station, minutes | 25 |
| S | platform buffer, minutes | 30 (editable default) |
| R | rail run time | 300 min in the sample |
| E | destination station → city, minutes | 20 |
| FareF, GroundF | flight fare, flight-side ground cost | ₹4,800, ₹900 |
| FareR, GroundR | rail fare, rail-side ground cost | ₹1,100, ₹350 |
| V | the reader's value of time, ₹/hour | ₹600 |
| D | deadline, optional clock time | 12:00 |

**Formulas**

```
T_flight = A + K + F + B
T_rail   = H + S + R + E
ΔT       = T_rail − T_flight                      (minutes; + means rail is slower)
leave_by = rail departure − S − H                 (clock time)
ΔC       = (FareF + GroundF) − (FareR + GroundR)  (rupees kept by taking the train)
BE       = ΔC ÷ (ΔT ÷ 60)                         (₹ per extra hour; ∞ if ΔT ≤ 0)
net      = ΔC − (ΔT ÷ 60) × V                     (rupees, at the reader's own rate)
slack    = D − (rail arrival + E)                 (minutes to spare)
```

**Recovery index, with its weights**

```
S_time     = clamp(1 − (ΔT ÷ 60) ÷ 6, 0, 1)       6 extra hours scores zero
S_money    = clamp(ΔC ÷ FareF, 0, 1)              share of the flight fare kept
S_deadline = clamp(slack ÷ 60, 0, 1)              an hour or more to spare scores 1

RI = 100 × (0.40 × S_time + 0.35 × S_money + 0.25 × S_deadline)

No deadline entered → S_deadline = 0 and the weights renormalise:
RI = 100 × (0.40 × S_time + 0.35 × S_money) ÷ 0.75
```

Verdict bands: **≥ 60** book the train · **35–59** either works, decide on the deadline · **< 35** the train costs too much.

**Sample run, Bengaluru → Chennai (the page's default state)**

```
flight 07:10 → 08:15  = 65 min
T_flight = 60 + 120 + 65 + 25 = 270 min = 4h 30m
rail 06:00 → 11:00    = 300 min
T_rail   = 25 + 30 + 300 + 20 = 375 min = 6h 15m
ΔT       = 375 − 270 = 105 min = 1h 45m
leave_by = 06:00 − 30 − 25 = 05:05
ΔC       = (4,800 + 900) − (1,100 + 350) = ₹4,250
BE       = 4,250 ÷ 1.75 = ₹2,428.57 per extra hour
net      = 4,250 − 1.75 × 600 = ₹3,200
slack    = 12:00 − (11:00 + 20) = 40 min

S_time = 1 − 1.75/6 = 0.708333
S_money = 4,250 ÷ 4,800 = 0.885417
S_deadline = 40 ÷ 60 = 0.666667

RI = 100 × (0.40×0.708333 + 0.35×0.885417 + 0.25×0.666667)
   = 100 × (0.283333 + 0.309896 + 0.166667)
   = 100 × 0.759896 = 75.99  → "Book the train."
```

Verified twice on 23 December 2026: through the page's own `compute()` in Node (`75.989583`) and through an independent Python implementation (`75.9896`). Eight assertions re-run on every page load.

**Other presets, for the record:** Delhi → Patna overnight gives ΔT 535 min, ΔC ₹4,500, RI 54.17 ("either works"). Mumbai → Goa gives ΔT 410 min, ΔC ₹5,000, RI 44.87 with the deadline weight renormalised.

---

## 10. Build, refresh and promotion

**Effort:** 6 hours as built (4 for the calculator and the copy, 2 for the design pass and the test harness).
**Refresh rule:** the page is dated. After 31 December 2026 the peg dies; the calculator does not. On 1 January 2027 rewrite the masthead to "Flight cancelled? The rail recovery calculator" and keep the source table as a dated archive. Do not delete the page — the tool outlives the news.

**Promotion steps for Dev**
1. Move `index.html` to `railwaystationnearme` at `/rail-recovery-calculator/`, drop the `noindex` meta.
2. Take the title, description and the three JSON-LD blocks from sections 5 and 6.
3. Add the four internal links from section 7; point the primary CTA at the city page nearest the reader (IP or a chooser).
4. Add the URL to `sitemap.xml` and to `llms.txt`.
5. Keep the "no timetable / no refund advice / no forecast" block verbatim — it is the page's liability shield.
6. Set a calendar reminder for 1 January 2027 to de-news the masthead.

**Handoffs**
- **Data Collector** — source the FY26 net loss and the 2019 market share that are on the card but not on the page; confirm the DGCA refund-rule URL before Dev links it.
- **Design** — the timetable-paper look is frozen at `designs/layouts/grounded-flight-rail-recovery/`; no further work unless the site's own theme demands a merge.
- **Dev** — promotion into the Astro stack, schema, sitemap, and the 1 January de-news edit.
