# Build spec — Chennai water clock

**Concept:** Chennai's 99-day water clock — the zone-day checker and reservoir countdown
**Build type:** `tools` (a calculator/checker; it computes)
**Slug:** `chennai-water-clock`
**Target site:** bharatlive (live-data cluster) → `/chennai-water/`
**Secondary target:** mapsnearme → Chennai water-tanker supplier category
**Tier:** T0 breaking · **Score:** 39/45 · **Verdict:** SHIP NOW
**Window:** 180 days of life · **Publish by:** 2026-12-13 · **Hard stop:** 2027-06-30 (monsoon onset kills the story, not the tool)
**Source trend:** CMWSSB press release 84/2026, 8 Dec 2026; alternate-day supply from 10 Dec 2026
**Status:** staging — noindex, not promoted

---

## 1. Why this page exists

On 8 December 2026 Chennai Metro Water published that its five reservoirs held 4,684 mcft against
13,222 mcft of capacity — 35.42% — and were losing 47.34 mcft a day. Two days later the city went to
piped water every second day across all 15 zones and 200 wards.

Two questions arrived in the same 72 hours, from the same people:

1. **Which day is mine?** — a parity question with an exact answer.
2. **How long does the water actually last?** — a division with an exact answer.

Every outlet published the announcement. None published a page that answers either question for the
reader's own date. That gap is the asset. The page is not a news story about a shortage; it is the
arithmetic layer on top of one.

**The forced-connection sentence:** This works because bharatlive already holds dated live-data boards
for India, and a reservoir ledger with a day-parity checker is the same object as an AQI board — a
number that moves and a person who needs it today.

---

## 2. Page structure, section by section

| # | Section | What it does | Notes |
|---|---|---|---|
| 1 | Masthead | Kicker (place · date · provenance), H1 carrying the number, standfirst carrying the three dated facts | The H1 must contain a number and a date, not a mood |
| 2 | Metric strip | Three figures above the fold: days of runway, the zero date, further supply days | These are the shareable units |
| 3 | Panel 01 — Reservoir runway | Six inputs, eight live outputs, a fill bar with the reading date marked | This is the calculator |
| 4 | Panel 02 — Which day is yours | Date → Day 1/Day 2 badge, the next six dates on the reader's cycle | Parity, not the timetable |
| 5 | Panel 03 — Tanker equivalent | Shortfall in MLD → lorry tankers a day | The bridge to the money page |
| 6 | Sensitivity | The partial derivative of each input, in days | This is what makes the page citable |
| 7 | Data table | Every figure, its source, its date, and whether it is published or computed | Non-negotiable |
| 8 | Method | One quotable paragraph, then the counterfactual | Written to be lifted verbatim |
| 9 | FAQ | Seven `<details>` blocks, closed except the first | Schema-backed |
| 10 | Sources | Numbered list with URLs | Trust signal and crawl surface |

**Deliberately absent:** a countdown clock to "Day Zero". A live ticking countdown is the one shape
that turns a utility into a scare. The page states a date computed from published figures and says
plainly that it is a floor, not a forecast.

---

## 3. The computation

### 3.1 Reservoir runway

```
net        = drawdown − offset
fill_pct   = storage / capacity × 100
runway     = storage / net                      (days)
zero_date  = reading_date + floor(runway)       (days)
left_today = zero_date − today                  (days, floored at 0)
supply_days= floor(runway / 2)                  (deliveries on a two-day cycle)
gap        = assumed_monsoon_onset − zero_date  (days)
rain_needed= capacity − storage                 (mcft)
```

### 3.2 Day parity

```
DAY1        = 2026-12-10          (board's Day 1)
diff        = (date − DAY1) in whole days
parity      = ((diff mod 2) + 2) mod 2      (true modulo, so dates before 10 Dec work)
day_label   = parity == 0 ? 1 : 2
```

### 3.3 Tanker equivalent

```
shortfall_mld = normal_mld − today_mld
tankers       = shortfall_mld × 1,000,000 / tanker_litres
shortfall_mcft= shortfall_mld / 28.3168          (1 mcft = 28.3168 million litres)
```

### 3.4 Weight of each input

| Input | Weight | Derivation |
|---|---|---|
| Storage, per mcft | **+0.0211 days** | ∂runway/∂storage = 1/47.34 |
| Drawdown, per mcft/day | **−2.090 days** | ∂runway/∂drawdown = −4,684/47.34² |
| Offset, per mcft/day | **+2.090 days** | same magnitude, opposite sign |
| Capacity | **0 days** | capacity moves the fill %, never the runway |
| Reading date | **0 days** on the zero date | it shifts both ends by the same amount |
| Assumed monsoon onset | **0 days** on the runway | affects only the gap line |

### 3.5 Sample run (stated, reproducible)

**Input:** storage 4,684 mcft · capacity 13,222 mcft · drawdown 47.34 mcft/day · offset 0 ·
reading 2026-12-08 · assumed onset 2027-06-01 · today 2026-12-11.

| Output | Working | Result |
|---|---|---|
| Fill | 4,684 ÷ 13,222 × 100 | **35.43%** (the release prints 35.42%, truncated) |
| Net drawdown | 47.34 − 0 | **47.34 mcft/day** |
| Runway | 4,684 ÷ 47.34 | **98.9 days** |
| Zero date | 8 Dec 2026 + 98 days | **16 March 2027** |
| Days left today | 16 Mar 2027 − 11 Dec 2026 | **95 days** |
| Supply days | floor(98.94 ÷ 2) | **49 deliveries** |
| Gap to monsoon | 1 Jun 2027 − 16 Mar 2027 | **77 days** |
| Rain to refill | 13,222 − 4,684 | **8,538 mcft** |
| Shortfall | 1,240 − 943.68 | **296.32 MLD** |
| Tankers | 296.32 × 10⁶ ÷ 6,000 | **49,387 tankers/day** |

**Counterfactual:** offset 7.59 mcft/day (the planned 215 MLD ÷ 28.3168) → net 39.75 →
**117.8 days** → **4 April 2027**, gap 58 days, 58 supply days.

Both rows were produced by executing the page's own script, not by hand.

---

## 4. Data table — columns and sources

| Column | Unit | Source | Date | Published or computed | Refresh |
|---|---|---|---|---|---|
| `storage` | mcft | CMWSSB PR 84/2026 | 2026-12-08 | published | weekly, on each new PR |
| `capacity` | mcft | CMWSSB PR 84/2026 | 2026-12-08 | published | static |
| `drawdown` | mcft/day | CMWSSB PR 84/2026 | 2026-12-08 | published | weekly |
| `offset` | mcft/day | derived from the 215 MLD plan | 2026-12-08 | assumption until the board says what is flowing | on announcement |
| `reading_date` | date | CMWSSB PR 84/2026 | 2026-12-08 | published | weekly |
| `normal_mld` | MLD | The Hindu | 2026-12-08 | published | static |
| `supply_mld` | MLD | The Hindu | 2026-12-10 | published | daily |
| `supply_mld_8dec` | MLD | The New Indian Express (Metro Water data) | 2026-12-10 | published | static |
| `rain_deficit` | % | The New Indian Express | 2026-12-10 | published | weekly |
| `storage_2025` | mcft | News18 | 2026-12-10 | published | static |
| `zones`, `wards` | count | The Times of India / The Hindu | 2026-12-08 / 10 | published | static |
| `window_hours` | hours | The Hindu, quoting PR | 2026-12-10 | published | static |
| `day1_ref` | date | DT Next, quoting the zone-wise schedule | 2026-12-10 | published | on schedule revision |
| `monsoon_onset` | date | The Times of India ("June 2027") | 2026-12-08 | **assumption** — no day published | on announcement |
| `tanker_litres` | litres | none | — | **assumption**, user-editable | — |
| `runway`, `zero_date`, `gap`, `rain_needed` | days / date / mcft | — | — | computed | live |

**What Data Collector still owes:** the per-reservoir storage split (Poondi, Cholavaram, Red Hills,
Chembarambakkam, Kannankottai–Thervoykandigai) from the CMWSSB daily figure, so the page can carry a
five-row table instead of a single combined number. Also the current flowing volume of the 215 MLD plan,
which converts the offset input from an assumption into a fact.

---

## 5. Copy blocks

**H1**
> Chennai's reservoirs hold 98.9 days of water. Here is the date, and your day.

**Standfirst**
> On 8 December 2026 the five reservoirs held 4,684 mcft against 13,222 mcft of capacity and were
> draining at 47.34 mcft a day. At that rate storage runs out on 16 March 2027 — 77 days before the
> monsoon the board is waiting for. From 10 December the city gets piped water every second day.

**The quotable line** (for a journalist to lift, one sentence, with attribution built in)
> Dividing Chennai's 4,684 mcft of reservoir storage by the 47.34 mcft it loses a day — both figures
> from Chennai Metro Water's 8 December 2026 release — gives 98.9 days, putting the reservoirs at zero
> on 16 March 2027.

**Pull quote** (the line that makes the page linkable)
> Every day of storage is worth 0.0211 days of runway. Every mcft a day of extra drain costs 2.09 days.

**The honest caveat, stated in the page body, not buried**
> The 47.34 mcft a day was measured before the cut. Alternate-day supply and the extra 215 MLD both
> slow the drain, so 16 March 2027 is the date if nothing changes — a floor, not a forecast.

**Primary CTA** (below Panel 03, above the data table)
> **Need a tanker today?** [Find water-tanker suppliers in Chennai →]
> Listings by area, with phone numbers. Free to search; suppliers pay to be listed.

**Secondary CTA** (in the footer)
> Storage figures change every week. [Get the Chennai water board by email →] one update, Friday,
> nothing else.

---

## 6. SEO

**SEO title** (58 characters)
> Chennai Water Supply Day 1 Day 2 | Check Your Date and Days Left

**Meta description** (154 characters)
> Chennai's reservoirs held 4,684 mcft on 8 Dec 2026 and lose 47.34 a day — 98.9 days to zero. Check which supply day is yours and how many days remain.

**URL:** `https://bharatlive.pages.dev/chennai-water/`

**Compact keywords targeted**

| Keyword | Demand evidence | Source |
|---|---|---|
| chennai water supply schedule | no volume tool pulled this run; the topic produced zone-wise schedules in DT Next, Times Now Tamil, TN24 and LiveChennai on 10 Dec 2026 | third-party: publication behaviour, not search volume |
| chennai water supply day 1 day 2 | the board itself labels days Day 1 and Day 2; four outlets reproduced the table | third-party: DT Next, 10 Dec 2026 |
| which day is water supply in my area chennai | the question the parity checker answers | third-party: inferred from the schedule's framing |
| chennai reservoir level today | storage is republished on each CMWSSB release | third-party: CMWSSB, 8 Dec 2026 |
| chennai water tanker near me | purchase-intent; the moment supply drops | **no figure printed** — needs a Search Console pull for mapsnearme before promotion |
| chennai water cut how many days | the runway question | third-party: inferred |

**Honesty note:** no search-volume number is printed for any of these. The owner's Search Console is
the first place to look and neither bharatlive nor mapsnearme's Chennai tanker category has been pulled
for this window. Do not put a volume figure on this page until it comes from Search Console or a named
third-party tool with its date.

---

## 7. Schema markup

Two blocks. `WebApplication` because the page computes; `FAQPage` because it answers.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://bharatlive.pages.dev/chennai-water/#app",
      "name": "Chennai water clock",
      "url": "https://bharatlive.pages.dev/chennai-water/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "browserRequirements": "Requires JavaScript",
      "isAccessibleForFree": true,
      "description": "Computes how many days Chennai's five reservoirs hold at the published drawdown, and which alternate day a household's piped supply falls on.",
      "datePublished": "2026-12-11",
      "dateModified": "2026-12-11",
      "publisher": { "@type": "Organization", "name": "Bharat Live", "url": "https://bharatlive.pages.dev/" },
      "citation": [
        { "@type": "CreativeWork", "name": "CMWSSB press release 84/2026", "datePublished": "2026-12-08", "url": "https://cmwssb.tn.gov.in/press-release" },
        { "@type": "NewsArticle", "name": "Metrowater implements alternate-day water supply with revised distribution hours", "publisher": { "@type": "Organization", "name": "The Hindu" }, "datePublished": "2026-12-10" }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://bharatlive.pages.dev/chennai-water/#faq",
      "mainEntity": [
        { "@type": "Question", "name": "Which day will I get water, Day 1 or Day 2?", "acceptedAnswer": { "@type": "Answer", "text": "Day 1 is 10 December 2026 and Day 2 is 11 December; they alternate from there, per the board's zone-wise schedule. If your taps ran on 10 December you are Day 1, so your days are 12, 14 and 16 December." } },
        { "@type": "Question", "name": "How many days of water does Chennai have left?", "acceptedAnswer": { "@type": "Answer", "text": "98.9 days from the 8 December 2026 reading, at the 47.34 mcft a day the board measured, which puts the reservoirs at zero on 16 March 2027. That is a floor, not a forecast." } },
        { "@type": "Question", "name": "Is 47.34 mcft a day the same as the city's supply?", "acceptedAnswer": { "@type": "Answer", "text": "No. It is what the reservoirs lose, including evaporation. Total city supply was 943.68 MLD on 10 December 2026 and includes groundwater and desalination, which do not come from these five reservoirs." } },
        { "@type": "Question", "name": "How much rain would refill the reservoirs?", "acceptedAnswer": { "@type": "Answer", "text": "8,538 mcft, the gap between the 4,684 mcft held on 8 December 2026 and 13,222 mcft of capacity." } }
      ]
    }
  ]
}
```

---

## 8. Internal links

| Link | Anchor | Where | Why |
|---|---|---|---|
| `bharatlive.pages.dev/` | Bharat Live — India's open data boards | Breadcrumb | Returns authority to the hub |
| `bharatlive.pages.dev/chennai/` | Chennai boards | After Panel 02 | Same city, adjacent numbers |
| `mapsnearme.pages.dev/chennai/water-tanker-suppliers/` | Water tanker suppliers in Chennai | Primary CTA | **The money page** |
| `mapsnearme.pages.dev/chennai/` | Chennai business directory | Footer | Directory gravity |
| `airqualitynearme.pages.dev/chennai/` | Chennai air quality today | Sidebar of Panel 02 | Adjacent live number, same reader |
| `floodsnearme.pages.dev/` | Flood advisories | Footer, one line | Same utility, opposite water problem |

**Do not** link this page from the near-me facility pages. It is a city-wide utility, not a
"nearest X" answer, and mixing them weakens the near-me template that is already converting.

---

## 9. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| **DT Next** (Chennai city desk) | Published the full zone-wise Day 1/Day 2 table on 10 Dec 2026 — the only outlet that did. A day-checker is the obvious companion to their own table | The parity checker URL plus the 98.9-day figure |
| **The Hindu** (Chennai city desk) | Broke both the announcement (8 Dec) and the 943.68 MLD cut (10 Dec). Their readers are asking the runway question | The method paragraph, quoted verbatim, with the caveat attached |
| **The New Indian Express** (Chennai) | Carried the 986.95 MLD and 34% deficit figures. Numerically the most rigorous of the reports | The sensitivity table — the 2.09-days-per-mcft weight is the novel line |
| **The News Minute** (Chennai) | Civic-service framing, links to utilities rather than rewriting them | The tanker-equivalent figure |
| **Citizen Matters Chennai** | Civic data journalism; regularly embeds third-party tools | The data table with sources |
| **TN8 News** | Ran a "why, and what changes" explainer on 9 Dec — the closest existing piece to this page | The counterfactual: 4 April if the 215 MLD flows |
| **News18 Tamil** | Carried the 548-cusecs conversion and the 2025 comparison | The 42%-of-last-year line |
| **r/Chennai** | The day question is being asked there in comments on every water thread | Post the checker, no editorialising, answer questions in the thread |
| **Chennai resident-welfare federations** | The distribution layer for the day question | Find the current list; do not guess names. Send the printable day table |

**Do not** pitch political parties, the Chief Minister's office, or any individual official. The page
reports published figures. The moment it is quoted as a political claim it stops being a utility.

---

## 10. Risk line

- **Drought framing.** The page must never headline "Day Zero". It states a computed date and labels it
  a floor. No countdown widget, no red flashing, no "the city will run dry".
- **Not official.** Every page view carries the line that this is arithmetic on published figures, not
  official guidance. The CMWSSB release is the authority for the schedule.
- **No health or safety advice.** No "store water now", no rationing advice, no water-quality claims.
- **Assumptions are labelled.** `monsoon_onset` and `tanker_litres` are inputs marked as assumptions in
  the UI, not in a footnote.
- **No blame.** The page does not attribute the shortage to any person, party or agency. El Niño and
  rainfall deficit are reported as the board's stated causes, attributed to the board.
- **Schedule drift.** The board can revise the zone-wise table at any time. The parity checker survives
  a revision of hours but not a revision of the Day 1 reference. If the reference changes, the page must
  change the same day or be taken down.

---

## 11. Promotion path

1. **Now:** staging on the hub, noindex, `status: staging`.
2. **Data Collector:** pull the per-reservoir split from the CMWSSB daily figures; pull Search Console
   for `mapsnearme` tanker queries so the keyword table carries real demand.
3. **Design:** confirm the ledger aesthetic survives the bharatlive template — the design is frozen at
   `designs/layouts/chennai-water-clock/`.
4. **Dev:** rebuild in Astro on bharatlive, wire the storage figure to a weekly cron that reads the
   CMWSSB release, keep the client-side calculator as-is, ship the two schema blocks.
5. **Owner:** promote, then set `status: promoted` and record the live URL. Never marked Shipped here.

**Kill condition:** if CMWSSB revises the Day 1 reference or ends alternate-day supply before the page
ships, the parity panel comes out and the page ships as the runway calculator alone. The runway half
does not die with the schedule.
