# Build spec — The EU car quota ladder

**Slug:** `eu-car-quota-ladder` · **Type:** tools · **Built:** 17 December 2026
**Notion card:** Two car quotas in one deal — 250,000 vehicles a year, or 1 lakh rising to 1.6 lakh? (41/45, T0, SHIP NOW)
**Source trend:** Council of the EU press release, 9 December 2026 — https://www.consilium.europa.eu/en/press/press-releases/2026/12/09/eu-india-council-greenlights-signature-of-historic-free-trade-agreement/
**Publish by:** 20 December 2026 · **Hard stop:** 31 March 2027 (refresh the day provisional application is notified)
**Target site:** skmtools (SKM-Studio tools cluster) · **Target path:** `/tools/eu-car-quota-ladder/`

---

## 1. The angle, in one sentence

Every headline about the India–EU car deal printed a different quota number; this page is the one place that says which number governs your car, what duty it pays in each year, and what a slot is worth in rupees.

**The forced connection:** SKM-Studio is the portfolio's "free browser tools that answer one question and print their own arithmetic" surface, and this is exactly that — a customs-arithmetic page with no news commentary and no price prediction.

**What it is not:** a price-drop story, a stock tip, or a claim that any model will get cheaper. Duty is one input among GST, freight, margin and the manufacturer's decision on pass-through.

---

## 2. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 0 | Top strip | DRAFT · noindex · build date | Staging marker, removed on promotion |
| 1 | Masthead | H1, dek naming both quota numbers, byline with source and signing date | The search snippet and the AI answer both come from here |
| 2 | Verdict box | The short answer: 100,000 ICE year one, 250,000 is the headline, 160,000 + 90,000 is the mature pool | Answers the query in the first 90 words, before any input |
| 3 | 01 · The two numbers | Five-row table: claim, vehicles, what it counts, who said it, date | The reconciliation is the whole reason the page exists |
| 4 | 02 · The calculator | Inputs panel (CIF, FX, fuel, cc, length, year, units, claimed, AIDC) and a results panel (premium, landed in, landed out, slots left, fit line, arithmetic table, 10-year bars) | The purchase-intent payoff |
| 5 | 03 · The ladder | Year 1–10 table: total pool, band share, in-quota duty, landed in, landed out, saving per car | Static-friendly; this table is what gets quoted |
| 6 | 04 · Assumptions | Six numbered limits of the model, including the pro-rata band split and the out-of-quota upper bound | Protects against the page being read as a forecast |
| 7 | 05 · FAQ | Six questions, marked up as FAQPage | Long-tail capture: "is the quota 250,000 or 100,000" |
| 8 | 06 · Sources | Every figure with publisher and date, linked | The trust layer, and the citation a journalist copies |
| 9 | Footer | The worked example printed in full, plus the disclaimer | The self-check; a reader can reproduce every rupee |

**Above the fold on mobile:** masthead, verdict box, first input. No hero image, no cookie wall, no email gate.

---

## 3. The data table

Columns for the published page (identical to the on-page table in section 01, extended for the CMS):

| product / claim | vehicles | what it counts | current duty | duty under FTA | transition | who stated it | date | URL |
|---|---|---|---|---|---|---|---|---|
| Annual car quota (headline) | 250,000 | all EU cars, duty up to 110% → 10% | up to 110% | 10% | phased | Council of the EU | 2026-12-09 | consilium.europa.eu press release |
| Year-1 ICE / non-plug-in hybrid quota | 100,000 | petrol, diesel, mild hybrid | 110% (70% BCD + 40% AIDC) | 35% band A, 30% bands B/C | to 10% by year 5 | Autocar India | 2026-12-16 | autocarindia.com |
| Band A pool | 34,000 | CIF €15,000–35,000 | 110% | 35% | 35 / 28.75 / 22.5 / 16.25 / 10 | Autocar India | 2026-12-16 | autocarindia.com |
| Band B pool | 33,000 | CIF €35,000–50,000 | 110% | 30% | 30 / 25 / 20 / 15 / 10 | Autocar India | 2026-12-16 | autocarindia.com |
| Band C pool | 33,000 | CIF above €50,000 | 110% | 30% | 30 / 25 / 20 / 15 / 10 | Autocar India | 2026-12-16 | autocarindia.com |
| ICE quota, year 2 | 107,500 | same category | — | — | step-up | Autocar India | 2026-12-16 | autocarindia.com |
| ICE quota, year 5 | 130,000 | same category | — | — | step-up | Autocar India | 2026-12-16 | autocarindia.com |
| ICE quota, year 10 | 160,000 | same category | — | — | step-up | Autocar India | 2026-12-16 | autocarindia.com |
| EV / PHEV quota, year 5 → 14 | 20,000 → 90,000 | CIF ≥ €20,000 | 110% | 30% from year 5 | to 10% by year 10 | Autocar India | 2026-12-16 | autocarindia.com |
| Final quotas | 160,000 ICE + 90,000 EV | mature pools | — | — | — | Reuters | 2026-01-27 | reuters.com |
| Below €15,000 | excluded | no concession in year 1 | 110% | none | — | Autocar India; Reuters | 2026-12-16; 2026-01-27 | autocarindia.com; reuters.com |
| Basic customs duty on CBU cars | — | 70% | 70% | replaced by preferential rate | — | IPAS import guide | 2026-10-18 | ipas.express |
| AIDC | — | 40% if CIF > US$40,000 or petrol > 3,000 cc / diesel > 2,500 cc | 40% | — | — | IPAS import guide | 2026-10-18 | ipas.express |
| Social welfare surcharge | — | nil on fully built cars | nil | nil | — | IPAS import guide | 2026-10-18 | ipas.express |
| IGST on cars | — | 40% standard, 18% small car, 5% battery-electric | — | — | — | Corptick (rates in force 22 Sep 2025) | 2026-11-13 | corptick.com |
| Compensation cess | — | nil on cars since 22 Sep 2025 | nil | nil | — | Corptick | 2026-11-13 | corptick.com |
| Signature date | — | Brussels, 16 Dec 2026 | — | — | provisional application only after both sides notify | DaeDo Trade & Customs | 2026-12-17 | ddtncs.com |

**Not in the table, deliberately:** any dealer margin, any model-specific sticker price, any forecast of a price fall. The tool takes a margin as an input if the reader wants one; the page never supplies it.

**Known gap to fill (route to Data Collector):** the notified customs notification number and date for the preferential rate, and the DGFT/customs mechanism for allocating quota among importers. Neither exists publicly yet.

---

## 4. Copy blocks

**H1 (page and H1 tag):** Two car quotas in one deal. Do you fit inside the 1 lakh?

**Subhead / dek:** The EU Council says the annual car quota is 250,000 vehicles. The Indian reporting says 1 lakh cars in year one, rising to 1.6 lakh in year ten. Both numbers are real. They are not the same number.

**Quotable line (the sentence a journalist lifts):**
> "A quota slot on a €45,000 European car is worth ₹50,40,000 — the gap between 30% duty inside the year-one quota and the full 110% outside it."

**Second quotable line:**
> "Year one of the Indian schedule is 100,000 internal-combustion cars, not 250,000. The 250,000 is the Council's headline, and it counts the electric pool and the later years."

**Call to action (primary):** Enter your CIF value above — the page prints the duty, the IGST and the quota premium in rupees.
**Call to action (secondary, money page):** Running a business that sells into India or the EU? The same arithmetic drives a visibility audit — [check where your shop ranks in AI answers and organic](https://skmtools.pages.dev/).

**Micro-copy under the inputs:** Nothing is sent anywhere. Every figure on this page is computed in your browser from the inputs above.

**Disclaimer (footer, verbatim):** Not investment, tax or customs advice; the bill of entry and the notified treaty text govern.

---

## 5. SEO

**Title tag (formula: Target Keyword | Benefit or Searcher's Outcome):**
`EU Car Import Duty After India–EU FTA | Check Your Quota Slot in Rupees`
(60 characters of useful text; the pipe carries the outcome, not a brand.)

**Meta description (152 characters):**
`The car quota is 1 lakh in year one, not 2.5 lakh. Enter a CIF value to see your price band, the duty each year, and what one car outside the quota costs.`

**URL:** `/tools/eu-car-quota-ladder/`
**H1 keyword placement:** "quota" and "1 lakh" in the H1; "EU car import duty" in the title, the H2 of section 02 and the first sentence of the verdict box.

**Compact keywords this page targets** (each with the demand evidence the card carries):

| keyword | intent | evidence / source |
|---|---|---|
| india eu fta car price cut | research, high volume | card keyword set, Notion Pipeline, 17 Dec 2026 (no third-party volume figure verified for this build — do not print one) |
| eu car import duty india 10 percent | research, lands on the duty table | card keyword set |
| mercedes bmw price after india eu deal | purchase-adjacent | card keyword set |
| india eu fta car quota how many cars | the exact query this page answers | card keyword set |
| when will european cars get cheaper in india | timing, recurring | card keyword set |
| car import duty calculator india | tool intent | page intent, no volume claim |

No search-volume number is printed anywhere on the page or in this spec, because none was verified from a named tool with a date. That is deliberate, not an omission.

**Schema (three blocks, JSON-LD):**

1. `WebApplication` — name, applicationCategory "FinanceApplication", offers price 0 INR, `featureList` from the calculator.
2. `FAQPage` — the six FAQ entries verbatim.
3. `Dataset` — the quota ladder table, with `temporalCoverage` "2026/2036" and the Council and Autocar URLs as `isBasedOn`.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "EU car quota ladder",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any",
      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"},
      "description": "Computes the India–EU FTA in-quota and out-of-quota landed cost of a European car, by CIF band and schedule year."
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "Is the quota 250,000 cars or 100,000?",
         "acceptedAnswer": {"@type": "Answer", "text": "Both, for different pools. The Council of the EU put the annual quota at 250,000 vehicles on 9 December 2026. The schedule reported on 16 December 2026 puts the year-one internal-combustion pool at 100,000, rising to 160,000 by year ten, with a separate electric pool from year five."}},
        {"@type": "Question", "name": "When does the duty actually fall?",
         "acceptedAnswer": {"@type": "Answer", "text": "Not on signing day, 16 December 2026. European Parliament consent and a Council decision to conclude are still required, plus India's procedures. The Council authorised provisional application on 9 December 2026, and no date has been announced."}}
      ]
    },
    {
      "@type": "Dataset",
      "name": "India–EU FTA car quota ladder, years 1 to 10",
      "temporalCoverage": "2026/2036",
      "creator": {"@type": "Organization", "name": "SKM Studio"},
      "isBasedOn": [
        "https://www.consilium.europa.eu/en/press/press-releases/2026/12/09/eu-india-council-greenlights-signature-of-historic-free-trade-agreement/",
        "https://www.autocarindia.com/industry/india-eu-fta-signed-car-import-duties-to-come-down-441604"
      ]
    }
  ]
}
```

---

## 6. Internal links (and why each one earns its place)

| target | anchor | why |
|---|---|---|
| `/builds/tools/eu-fta-car-price-clock/` | "the port price of a €50,000 car, year by year" | The sibling build that already computes the year ladder; this page sends it the quota question and takes back the duty question |
| `/builds/tools/eu-fta-landed-cost/` | "the exporter's side of the same deal" | The landed-cost calculator for shipments out of India; the two pages share the audience of small importers |
| `https://skmtools.pages.dev/` | "check where your shop ranks in AI answers and organic" | The money page: business-visibility audit enquiry |
| `/ideas/` | "the parked ideas behind this build" | Keeps the library in the crawl path and shows the radar's working |
| `/designs/layouts/eu-car-quota-ladder/` | (editorial only, not linked on the live page) | Design capture, internal |

**Not linked:** digipincode-india, the near-me cluster, examstatus. No forced connection; a customs page on a pincode site would be exactly the mismatch the portfolio rules warn against.

---

## 7. Outreach list — named, with the reason each one would care

| who | what to send | why they would care |
|---|---|---|
| **Autocar India** (Dipan Sur, author of the 16 Dec schedule piece) | The band-pool arithmetic and the ₹50.4 lakh slot value | Their report is the primary source for the 100,000 split; this page is the follow-up that does the arithmetic they did not print |
| **Autocar Professional** | The same, framed as a supplier question: how many cars fit per band | Trade audience, already covered the 11 Dec angle |
| **ETAuto** | The quota-premium number, with the method paragraph | Their readers are dealers and importers who need the number, not the headline |
| **Team-BHP** (Indian Car Scene forum thread on the FTA) | A plain-language post linking the tool, no marketing | The single highest-intent community for "should I wait for the price to fall" |
| **r/CarsIndia** | The tool, framed as "I built the arithmetic nobody printed" | Active, sceptical, will check the maths — which is the point |
| **MotorOctane / RushLanes** (YouTube + site) | The €35,000 cliff as a 60-second segment | The 35% vs 30% band cliff is a visual, not a paragraph |
| **Moneycontrol auto desk** | The reconciliation of 250,000 against 100,000 | They cover the market impact; a clean reconciliation is a citation |
| **The Ken** (mobility) | The allocation question: who gets the 1 lakh | Their format is the unanswered question, and quota allocation is exactly that |
| **Business Standard auto** | The duty stack explained (70 + 40 = 110) | Their readers ask why the headline said 110% |
| **CBIC / customs brokers' newsletters** (e.g. regional CHA associations) | The method paragraph, for their member bulletins | Practitioners need the arithmetic; they cite tools |

Do not pitch: any outlet's comments section, any political account, any account that frames the deal as a win or loss for a party or a country.

---

## 8. Money layer

- **Click path:** search → tool → "check where your shop ranks" → skmtools audit form → enquiry. The tool is free, ungated, no email wall: the arithmetic is the proof of competence, and gating it kills the link.
- **Second path:** importer/dealer arrives for the quota, stays for the landed-cost sibling, and the audit is offered as "the same arithmetic on your visibility".
- **Two adjacent businesses:** a paid monthly quota-tracker (band utilisation estimates, refreshed as data appears) and a dealer-facing "should I wait" briefing sold as a one-page PDF each quarter.
- **Follow-ups that keep the page alive:** refresh on provisional application (the year-1 start moves), refresh on the notified customs notification, and an annual ladder update each December.

---

## 9. Promotion checklist

1. Remove the `noindex, nofollow` meta and the DRAFT strip.
2. Add `datePublished: 2026-12-17`, `dateModified` on every refresh.
3. Publish at `/tools/eu-car-quota-ladder/` on skmtools; add to the tools index and the sitemap.
4. Add the three JSON-LD blocks; validate in the Rich Results test.
5. Cross-link with `eu-fta-car-price-clock` and `eu-fta-landed-cost` in both directions.
6. Set a calendar reminder for the day provisional application is notified — the year-1 label changes that day.
