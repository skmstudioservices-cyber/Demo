# Data collection plan — 50,000 real locations per site

**Written 30 November 2026.** The goal you set: every site carries at least 50,000 real locations so it can rank. This document says which sites can reach that, which cannot, where the records come from, what they cost, and what has to be true before a single record is published.

---

## 1. The honest arithmetic first

55 sites × 50,000 locations = **2.75 million records**. That is achievable for maybe a third of the portfolio and impossible for the rest, and padding the impossible ones is how a site gets 155,000 pages and 185 impressions — which is exactly what `digipincode` is doing right now.

**Volume is not the ranking lever. Indexed, distinct, useful pages are.** The digipincode evidence is unambiguous: 155,451 pincode records, 185 impressions in 28 days, 5 clicks. The dataset was never the problem. The page was.

So the plan has two halves: **reach the ceiling honestly**, and **never publish a record the site cannot serve**.

### Which categories can reach 50,000

| Site family | Realistic national count | 50K reachable? | Notes |
|---|---|---|---|
| ATMs | 200,000+ | Yes | Highest-volume category in the portfolio |
| Medical shops / pharmacies | 800,000+ | Yes | Licence data is patchy; OSM is thin outside cities |
| Restaurants, dhabas, cafes | 500,000+ | Yes | OSM strong in metros, weak in small towns |
| Salons, barbers | 500,000+ | Yes | Almost entirely field or partner data |
| Temples | Millions | Yes | Sensitive; publish only publicly listed, verified |
| Bus stops | Millions | Yes | OSM has good coverage on major routes |
| Hardware, paint, stationery, tailor | 200,000–400,000 each | Yes | Trade directories needed |
| Banks | ~160,000 branches | Yes | RBI master list is authoritative |
| Pincodes / post offices | 155,451 / 19,101 delivery | Yes | Already held; the problem is pages, not records |
| Schools / exam centres | 1.5M schools | Yes | UDISE is open and complete |
| Petrol pumps | ~90,000 | Yes | OMC dealer lists |
| EV chargers | ~30,000 and growing | No — ~30K ceiling today | Depth beats count here; this is the top-5 play |
| Railway stations | ~7,300 | No | Merge into `railwaystationnearme` city clusters |
| CNG pumps | ~7,000 | No | Ceiling is real; do not pad |
| Blood banks | ~3,000 | No | Licensing list is complete at ~3K |
| Aadhaar centres | ~15,000 | No | Real number is small |
| Courts, RTOs, electricity offices | 5,000–25,000 | No | Government lists are complete and short |

**Verdict: about 20 of the 55 sites can honestly reach 50,000. The other 35 cannot, and should not pretend to.** For those, the win is depth per location — hours, phone, services, a real photo, a verified date — and city clusters, not record count.

---

## 2. Where the records come from

Ranked by cost and legal safety. Never scrape a site whose terms forbid it; never buy a database of unclear provenance.

### Tier 1 — government open data (free, authoritative, licensable)

| Source | What it gives | Licence | Volume |
|---|---|---|---|
| **data.gov.in** | Petrol/CNG dealer lists, bank branches, post offices, blood banks, hospitals | Government Open Data Licence — attribution required | 100K+ across categories |
| **UDISE+** | Every school with address, type, management | Open | ~1.5M |
| **Census 2011 village directory** | Every village, town, ward with codes | Open | ~640K villages |
| **India Post pincode directory** | 155,451 pincodes with post office, taluk, district, delivery flag | Public | 155K |
| **RBI master lists** | Bank branches, ATM networks, NBFCs | Public | 160K+ |
| **Vahan / Parivahan** | Registered vehicles by city — the denominator for coverage ratios | Public dashboards | Aggregates only |
| **State pollution board / municipal lists** | Hospitals, clinics, labs, waste handlers | Public | Varies |

**Why this tier first:** a government list is defensible. If a reader disputes a record, the answer is a citation, not a scrape.

### Tier 2 — OpenStreetMap via Overpass (free, ODbL, needs care)

- Query by `amenity`, `shop`, `healthcare`, `highway=bus_stop` per state, in chunks.
- **Licence:** ODbL — attribution and share-alike on derived data. Publish "© OpenStreetMap contributors" and keep the derived database open.
- **Coverage reality:** strong for ATMs, fuel, hospitals, bus stops in metros; weak for salons, tailors, hardware in small towns; almost no phone numbers or hours.
- **Ceiling:** realistically 40–60% of the national count per category, concentrated in cities.

### Tier 3 — field and partner collection (slow, expensive, uniquely defensible)

- A 12-field Google Form filled by a local partner per location: name, category, address, phone, hours, photo, GPS, verification date.
- **Cost:** ₹40–80 per verified record through a field partner; ₹0 if you do it yourself while travelling.
- **Why bother:** these are the records no competitor has, and the only ones with a real photo and a verified date. 5,000 field records beat 50,000 OSM rows for trust.

### Tier 4 — paid APIs (fast, expensive, check the licence)

| Provider | Use | Cost shape | Licence constraint |
|---|---|---|---|
| **Google Places** | Name, address, phone, hours, rating | ~$32 per 1,000 nearby searches; ~$17 per 1,000 place details | **Cannot cache or republish** beyond place ID and limited fields. Not usable as a public directory. |
| **Open Charge Map** | EV charging stations | Free, CC licence | Usable with attribution — the right source for the EV site |
| **MapmyIndia / Mappls** | India POI depth | Enterprise licence | Usable if licensed for redistribution — get it in writing |
| **JustDial / IndiaMART** | Tempting, do not | — | Terms forbid scraping; the data is their product |

**The Google Places trap, stated plainly:** it looks like the fastest path to 50,000 records and it is the one that gets a directory de-indexed or sued. Use it for verification and gap-finding, never as the published source.

---

## 3. The pipeline — six stages, one gate

```
1. INGEST      pull source → raw table (never edit in place)
2. NORMALISE   name, address, pincode, lat/lng, phone, hours, category
3. DEDUPE      match on (name + pincode) then (lat/lng within 40m)
4. VERIFY      cross-check against a second source; mark confidence
5. GATE        publish only if: has address AND (phone OR hours) AND a source citation
6. PUBLISH     district/city hub page first, location page second
```

**Stage 5 is the whole plan.** A record without an address and either a phone or hours is a thin page, and a thin page at scale is a liability. The gate is what separates `digipincode`'s 155,000 pages from 50,000 pages that rank.

**Dedupe targets:** OSM and a government list will overlap 30–50% on ATMs and banks. Expect a raw pull of 80,000 to yield 50,000 after dedupe and the gate.

---

## 4. What to do in the first 90 days

| Window | Work | Output |
|---|---|---|
| **1–14 Dec 2026** | Build the pipeline: raw → normalise → dedupe → gate, as a script in the `Demo` repo plus a D1 table per category. Ingest data.gov.in + India Post + RBI. | ~250K raw records across 6 categories |
| **15–31 Dec 2026** | Run the gate. Publish hub pages first: state → district → city. No location page until its hub exists. | 6 sites with real depth and an honest count |
| **1–31 Jan 2027** | OSM Overpass sweep per category, state by state, with the ODbL attribution in place. Field-collect 2,000 records in one city as the quality benchmark. | 20 sites at 20K–50K records |
| **1–28 Feb 2027** | Measure: which new pages got indexed, which got impressions. Kill the categories that did not index rather than adding more. | An indexed-share number per site, or the plan was theatre |

**Cost estimate:** ₹0 in licences for tiers 1 and 2. Field collection at 2,000 records × ₹60 ≈ **₹1.2 lakh** if you want the benchmark set. Paid APIs: avoid until a licence is in writing.

---

## 5. The Data Collector role — what was missing

The pipeline above is a job, not a one-off. Defined as an agent role:

**Every run it does:**
1. Pull one source for one category. Never two at once — a bad ingest must be traceable.
2. Normalise into the shared record shape and write to `raw_<category>`.
3. Run dedupe against the existing table, and report matched / new / rejected counts.
4. Apply the gate and write the survivors to `live_<category>` with `source`, `source_date`, `confidence`.
5. Append a line to the central log: source, records pulled, records passed, records rejected and why.

**It never:** publishes a record without a citation, overwrites a verified record with an unverified one, or reports a count it did not compute.

**Blocked on:** Firecrawl is not authorised, so no page-scraping source is available yet. Everything above works without it, using open data and Overpass.

**The one number to report every week:** records that passed the gate, and the share of live pages Google has actually indexed. A site can add 50,000 records and gain nothing — the indexed share is the only proof that the work landed.

---

## 6. What I would tell you to do first

Do not start with 50,000. Start with the **gate**, on one category, this week.

Take petrol pumps — 90,000 real locations, a government dealer list, and a site that already earns 16 clicks a month at position 16.7. Run 5,000 records through the pipeline, publish 200 city pages, and measure the indexed share in three weeks. If that works, the pattern replicates to twenty categories. If it does not, you have lost a week instead of a quarter.

The portfolio does not have a data problem. It has a **page problem**, and `digipincode` is the proof.
