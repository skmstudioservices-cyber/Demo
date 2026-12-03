# Build spec — Delhi's last CNG auto

**Slug:** `delhi-cng-auto-cutoff`
**Type:** `tools` (a calculator with a date gate)
**Target site:** EVchargersnearme → `/delhi/cng-auto-registration-2027/`
**Tier:** T2 (upcoming, date known) · **Score:** 41/45 · **Verdict:** SHIP NOW
**Window:** 29 days at build time (3 Dec 2026 → 1 Jan 2027). Publish by **2026-12-15**, hard stop **2027-01-31**.
**Source trend:** CAQM Direction No. 100, 15 May 2026 — https://caqm.nic.in/FileUploadDomain/WebsiteDocument/Home/News/Direction%20No%201003a63b862-3772-4550-82ce-401616a1dba3.pdf

---

## 1. The one-sentence forced connection

This works because EVchargersnearme already maps every public charger in 15 Indian cities, so it can credibly tell a Delhi auto driver whether an e-auto is chargeable on his own route — the only question that decides the purchase.

---

## 2. Who lands here and what they are about to do

A Delhi auto driver, or a small fleet owner with two to eight autos, who has heard the 2027 date and needs to act before 31 December 2026. He is not reading for interest. He is deciding between:

1. buy a CNG auto now and register it before the cut-off,
2. buy an e-auto and claim the ₹50,000,
3. retrofit the auto he already owns,
4. do nothing and keep running what he has.

Every block on the page serves one of those four decisions. The calculator exists because the answer is genuinely different at 80 km a day and at 140 km a day, and because the subsidy nobody has claimed is the story.

---

## 3. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 0 | Masthead + stamp | Establish this is a rule, not an article | H1, 40-word dek, rubber stamp "E-AUTO ONLY · L5 · W.E.F. 01.01.2027" |
| 1 | The clock | Answer "how long have I got" in one number | District chips (Delhi / HVD / rest of NCR) driving a live day count from the device clock |
| 2 | The rule, phase by phase | Show the date is fixed and sourced | Three-row table: area, districts, date, days from 3 Dec 2026 |
| 3 | The five-year bill | Convert the decision into rupees | 12-input calculator, receipt panel, gap, break-even month, two comparison bars |
| 4 | What the direction does not do | Kill the three false beliefs that stop a sale or start a panic | Existing autos not deregistered; subsidy is Delhi's, not CAQM's; battery replacement sits outside a five-year window |
| 5 | How the number is made | Make the page quotable and checkable | The formula as a monospace block, with the weights stated |
| 6 | Where each default comes from | Every figure dated and attributed | Nine-row source table |
| 7 | Footer | Legal position | Not a permit, not advice, verify with the RTO |

Order matters: date, then money, then objection-handling. A driver who has the date and the number does not need the objections; a driver who is scared needs section 4 before he will trust section 3.

---

## 4. The data table

Every default in the calculator, with its source and date. No figure appears on the page without a row here.

| Input | Default | Unit | Source | Date |
|---|---|---|---|---|
| CNG retail, Delhi | 86.98 | ₹/kg | Times of India fuel-price page, New Delhi — https://timesofindia.indiatimes.com/business/fuel-price/cng-price/cng-price-in-new-delhi (cross-checked: Goodreturns city table, 2 Dec 2026) | 3 Dec 2026 |
| CNG auto mileage, loaded city | 32 | km/kg | cngbunk.com CNG auto directory — https://cngbunk.com/commercial/cng-auto-rickshaw/ (32 km/kg real loaded city, 38.5 km/kg ARAI) | 2026 |
| E-auto consumption | 0.055 | kWh/km | EV Auto India, eight-model L5 comparison — https://evautoindia.co.in/best-electric-auto-rickshaw-india-2026-udo-treo-wego-gogo-king-ev-max-ape-e-city-compared (45–60 Wh/km) | 11 Sep 2026 |
| Charging tariff | 8 | ₹/kWh | Deltic EV — https://deltic.co/blogs/ev/e-rickshaw-vs-cng-auto (home/depot ₹6–8, public charger ₹15) | 25 Sep 2026 |
| CNG auto on-road, Delhi | 2,75,000 | ₹ | Drivio — https://www.driviotrucks.com/news/best-auto-rickshaws-in-india-2026-price-mileage-features-emi-guide (₹2.65–2.85 lakh on-road) | 16 Jun 2026 |
| E-auto on-road, yellow board | 3,50,000 | ₹ | cngbunk.com CNG vs electric auto matrix — https://cngbunk.com/commercial/cng-auto-vs-electric-auto/ (₹3.45–3.60 lakh) | 10 Nov 2026 |
| Delhi e-auto purchase incentive | 50,000 | ₹ | Delhi EV Policy 2026, notified 30 Jun 2026, effective 1 Jul 2026: ₹50,000 / ₹40,000 / ₹30,000 by policy year; minimum 4 kWh battery; apply within 30 days of RC — https://auto.economictimes.indiatimes.com/news/industry/delhi-introduces-game-changing-ev-policy-2026-fast-track-subsidies-and-new-regulations/132135226 | 1 Jul 2026 |
| Servicing, CNG | 2,250 | ₹/month | Deltic EV (₹1,500–3,000 range, midpoint) | 25 Sep 2026 |
| Servicing, electric | 750 | ₹/month | Deltic EV (₹500–1,000 range, midpoint) | 25 Sep 2026 |
| Registration cut-off, Delhi | 2027-01-01 | date | CAQM Direction No. 100 | 15 May 2026 |
| Registration cut-off, HVD districts | 2028-01-01 | date | CAQM Direction No. 100 (Gurugram, Faridabad, Sonipat, Ghaziabad, Gautam Budh Nagar) | 15 May 2026 |
| Registration cut-off, rest of NCR | 2029-01-01 | date | CAQM Direction No. 100 | 15 May 2026 |
| 3W share of new vehicle sales | 2.2 | % | CAQM Direction No. 100, recital 8 | 15 May 2026 |
| 3W share of transport PM2.5 from new vehicles | 19 | % | CAQM Direction No. 100, recital 8 | 15 May 2026 |
| 3W share of active-fleet PM, NCR → Delhi | 3.6 → 14 | % | CAQM Direction No. 100, recital 8 | 15 May 2026 |
| PM2.5 removed by 100% EV new 3W sales | 5.5 | tonnes/year | CAQM Direction No. 100, recital 11 | 15 May 2026 |
| E-auto incentive applications received | 0 | count | Indian Express, Delhi — https://indianexpress.com/article/cities/delhi/delhi-ev-policy-electric-auto-subsidy-applications-pollution-control-10977181/ | 24 Nov 2026 |
| ₹25,000 scrappage incentive applications | 0 | count | Indian Express, Delhi (same piece) | 24 Nov 2026 |
| IGL CNG volume exposed | 200,000 | kg/day | Economic Times — https://economictimes.indiatimes.com/industry/renewables/ev-push-threatens-indias-cng-business-as-delhis-new-rules-put-200000-kg-daily-igl-sales-at-risk/articleshow/136274626.cms | 29 Nov 2026 |
| E-auto battery replacement over 10 years | 1,83,956 | ₹ | WRI India, *Enabling the shift to electric auto-rickshaws*, Table 2 (TCO, 10 years, 100 km/day) — https://wri-india.org/sites/default/files/E-auto-guidebook_WRI-India.pdf | Oct 2023 |
| Retrofit running cost | 0.70 | ₹/km | PTI / The Hindu BusinessLine, Konwert India XJET180 — https://www.thehindubusinessline.com/companies/petrol-diesel-cng-autos-can-now-be-converted-into-evs-with-180-km-range/article71765605.ece | 1 Dec 2026 |

**Two figures to refresh before promotion.** CNG price (revised by IGL without notice) and the incentive-year band (the ₹50,000 drops to ₹40,000 on 1 July 2027). Both are inputs on the page, not baked into the copy.

---

## 5. The formula, with the weight of each input

Every input enters once, in one line, with a weight of 1. There is no index and no hidden constant.

```
km_month   = km_day × days_month                    weight 1 each
km_total   = km_month × 12 × years
cng_per_km = cng_price ÷ cng_km_per_kg               weight 1, inverse
ev_per_km  = tariff × kwh_per_km                     weight 1 each
cng_total  = cng_on_road + km_total × cng_per_km + cng_maint × 12 × years
ev_total   = ev_on_road − incentive + km_total × ev_per_km + ev_maint × 12 × years
gap        = cng_total − ev_total
save_month = (cng_per_km − ev_per_km) × km_month + (cng_maint − ev_maint)
breakeven  = (ev_on_road − incentive − cng_on_road) ÷ save_month
```

**Stated sample run** — Delhi, 100 km/day, 26 days/month, 5 years, CNG ₹86.98/kg at 32 km/kg, ₹8/kWh at 0.055 kWh/km, CNG on-road ₹2,75,000, e-auto on-road ₹3,50,000, incentive ₹50,000, servicing ₹2,250 vs ₹750:

- $$86.98 \div 32 = ₹2.7181$$ per km · $$8 \times 0.055 = ₹0.44$$ per km
- distance: $$100 \times 26 \times 12 \times 5 = 156,000$$ km
- CNG: $$2,75,000 + 4,24,027.50 + 1,35,000 = ₹8,34,027.50$$
- e-auto: $$3,50,000 - 50,000 + 68,640 + 45,000 = ₹4,13,640$$
- gap: **₹4,20,387.50** in favour of the e-auto
- monthly saving: $$2.2781 \times 2,600 + 1,500 = ₹7,423.13$$
- net upfront gap: $$3,50,000 - 50,000 - 2,75,000 = ₹25,000$$ → break-even in month **4** (3.37 months)

---

## 6. Copy blocks

**H1:** Delhi's last CNG auto

**Dek (40 words):** From 1 January 2027 the National Capital Territory stops registering new CNG and petrol auto-rickshaws. Existing ones keep running. This page counts the days, tells you which district rule is yours, and prices the five-year bill on both sides.

**The quotable line (for a journalist):**
> Delhi has received not one application for the ₹50,000 it offers towards an electric auto, with 38 days left before it stops registering anything else.

*(Recalculate the day count at publication; the 0 figure is the Indian Express count of 24 November 2026.)*

**The second quotable line:**
> At 100 km a day, the electric auto is ₹4.2 lakh cheaper over five years than the CNG auto — and it recovers its extra upfront cost in the fourth month.

**Primary CTA:** `Check the chargers on my route →` (to the Delhi city page)
**Secondary CTA:** `What the ₹50,000 needs from you →` (to the incentive checklist section)
**Tertiary, for the driver who is not buying:** `Can my existing auto be retrofitted? →`

---

## 7. SEO

**Title (formula: Target Keyword | Benefit):**
`CNG auto registration Delhi 2027 deadline | Check your date and the five-year bill`
(72 characters — trim to `CNG auto registration Delhi 2027 | Your date and the bill` at 60 if the site template caps it.)

**Meta description (154 characters):**
`Delhi stops registering new CNG autos on 1 January 2027. Check your district date and price the five-year bill against an e-auto, with every figure sourced.`

**URL:** `/delhi/cng-auto-registration-2027/`

**Compact keywords and demand evidence:**

| Keyword | Why it is the query | Demand evidence |
|---|---|---|
| cng auto registration delhi 2027 | the rule itself | Direction No. 100 is the only public instrument; Indian Express and Hindustan Times both covered it on 15 May 2026, so the query shape exists |
| cng auto ban delhi last date | panic search, high intent | same coverage; HT headline "banning the registration of new petrol, diesel, or CNG three-wheelers" (15 May 2026) |
| e auto subsidy delhi 50000 | the money | Delhi EV Policy 2026 incentive, ₹50,000 in year one |
| electric auto vs cng auto running cost | the decision | eight 2026 comparison pages already rank, all without a dated calculator |
| cng auto price delhi on road | purchase intent | Drivio and Tractor Junction both maintain 2026 on-road price tables |
| delhi auto registration last date 2026 | the deadline searcher | the date is 31 Dec 2026 for the last CNG registration |

No search-volume tool returned data for this run; all six are query-shape evidence, not volume estimates. Do not print a volume figure without naming the tool and its date.

---

## 8. Schema

`FAQPage` + `WebApplication` (the calculator) + `BreadcrumbList`. Paste into the promoted page's `<head>`.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "CNG auto vs e-auto five-year cost calculator, Delhi 2027",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any",
      "url": "https://evchargersnearme.pages.dev/delhi/cng-auto-registration-2027/",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "featureList": "Five-year total cost of ownership for a CNG auto and an electric auto, break-even month, days to the CAQM Direction 100 registration cut-off"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I still register a CNG auto in Delhi in 2026?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. Under CAQM Direction No. 100 of 15 May 2026, new registration of CNG and petrol L5 three-wheelers in the National Capital Territory of Delhi is permitted until 31 December 2026. Only electric L5 three-wheelers can be newly registered from 1 January 2027." }
        },
        {
          "@type": "Question",
          "name": "Will my existing CNG auto be banned in 2027?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. Direction No. 100 governs new registration only. It does not deregister or scrap a CNG auto already registered. Permits, fitness certification and vehicle-age rules continue to apply as before." }
        },
        {
          "@type": "Question",
          "name": "How much is the Delhi e-auto subsidy in 2026?",
          "acceptedAnswer": { "@type": "Answer", "text": "The Delhi EV Policy 2026, notified on 30 June 2026, pays ₹50,000 towards an eligible L5M electric auto in the policy's first year, ₹40,000 in the second and ₹30,000 in the third. The battery must be at least 4 kWh and the application must be filed within 30 days of the registration certificate." }
        },
        {
          "@type": "Question",
          "name": "Which districts come under the 2027 cut-off?",
          "acceptedAnswer": { "@type": "Answer", "text": "The 1 January 2027 cut-off covers the whole of the National Capital Territory of Delhi. The High Vehicle Density districts — Gurugram, Faridabad, Sonipat, Ghaziabad and Gautam Budh Nagar — follow on 1 January 2028, and the remaining NCR districts on 1 January 2029." }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "EV chargers near me", "item": "https://evchargersnearme.pages.dev/" },
        { "@type": "ListItem", "position": 2, "name": "Delhi", "item": "https://evchargersnearme.pages.dev/delhi/" },
        { "@type": "ListItem", "position": 3, "name": "CNG auto registration 2027" }
      ]
    }
  ]
}
```

---

## 9. Internal links and the money path

**Same-site, must exist before promotion:**

| Link | Anchor | Why |
|---|---|---|
| `/delhi/` | Delhi EV charging stations | the conversion page for this article |
| `/delhi/chargers-for-autos/` (build) | chargers an auto can actually use | the gap: an auto needs a 15A socket or a swap point, not a car fast-charger |
| `/noida/`, `/gurugram/`, `/ghaziabad/`, `/faridabad/` | the HVD district pages | each has a later cut-off and the same decision |
| `/delhi/ev-charging-cost/` (build) | what a unit of charging costs in Delhi | feeds the tariff input |

**Cross-portfolio, secondary:**
- `autostandnearme` — "where autos actually stand in Delhi" — the driver's own working geography.
- `cngpumpsnearme` — the counter-argument page: how many CNG stations Delhi has, and what they do after 2027.

**Money path:** article → Delhi city page → charger-installer lead form (a home or depot 15A point installation, ₹3,000–₹8,000) and e-auto dealer enquiry. Two offers, one page, no pop-up.

---

## 10. Outreach list

Named, with the reason each one would care. Send the calculator link, not a pitch.

| Who | Where | Why they would cite it |
|---|---|---|
| Devansh Mittal, Delhi desk | The Indian Express | wrote the 24 Nov 2026 piece on zero e-auto subsidy applications; this page is the missing number in that story |
| Delhi bureau | Hindustan Times | covered the 15 May 2026 direction as a ban; the calculator corrects the "my auto will be seized" reading |
| Mobility desk | ETAuto | covered the Delhi EV Policy 2026 incentives in detail on 2 Jul 2026; needs the uptake counterpoint |
| Jyoti Pande Lavakare / JanVayu | janvayu.in | runs a Delhi winter policy tracker that lists Directions 100 and 102; a dated driver-level calculator is a natural companion |
| EV Auto India | evautoindia.co.in | publishes the L5 EV-share series (55.5% in Aug 2026); this is the demand-side explanation |
| cngbunk.com | cngbunk.com | already ranks for CNG auto mileage and price; a reciprocal data link is realistic |
| Down To Earth, energy desk | downtoearth.org.in | published the Feb 2026 analysis of India's CNG dependence; this is the Delhi test case |
| The Hindu BusinessLine, auto desk | thehindubusinessline.com | ran the Konwert retrofit story on 1 Dec 2026; retrofit vs new is the follow-up question |
| Corpseed legal updates | corpseed.com | wrote the Direction 100 explainer that most searches land on; a calculator is a better destination than a law summary |
| r/delhi, r/IndianEV | Reddit | the "should I buy now" threads appear every week in December; answer with the number, not a link dump |
| Delhi auto-driver WhatsApp groups | via the driver community, through the retrofit and dealer contacts above | where the actual buyers talk; no link posting, share the day count as a screenshot |

Two things not to do: do not pitch this as a pollution story (the driver does not care and the angle is already taken), and do not claim any union, dealer or RTO endorsement.

---

## 11. Build and handoff

- **Effort:** 6 hours (4 for the page, 2 for sourcing and verification).
- **Data Collector:** refresh CNG price, confirm the incentive-year band, and get one primary confirmation of the 31 Dec 2026 last-registration date from the Delhi Transport Department.
- **Design:** the manila permit-office layout is already extracted to `designs/layouts/delhi-cng-auto-cutoff/`.
- **Dev:** rebuild in the EVchargersnearme Astro stack, keep the schema, add the six internal links, ship before 15 December.
- **Never** present this as legal advice. The footer text in the prototype is the approved wording.
