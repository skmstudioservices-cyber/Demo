# Build spec — Winter EV Range (EVchargersnearme)

**Concept:** Winter EV range — what a Delhi December morning actually leaves of your range
**Site:** EVchargersnearme · **Path:** `/winter-range/` · **Tier:** T3 recurring · **Score:** 37/45 · **Verdict:** SHIP NOW
**Window:** publish by 4 December 2026 · hard stop 28 February 2027
**Prototype:** `index.html` in this folder (self-contained, no external requests)

---

## The one-line pitch

A 300 km EV in Delhi on a 9 °C January morning is a 269 km EV — here is what the cold takes from your car, and whether you can still make the trip.

## Why this page, and why on this site

EVchargersnearme already answers "where is the nearest charger". That question is only half of what an EV owner in north India asks between November and February. The other half is "will I make it there at all". Charger-location pages cannot answer it, and no Indian charger site has published a winter range figure. This page joins the two: the range you actually have, next to the chargers you can reach with it.

The forced-connection sentence: **EVchargersnearme can credibly claim this because it already owns the "where do I charge" answer, and winter range is the reason that answer matters.**

## Page structure, section by section

1. **Hero** — headline "A 300 km EV is not a 300 km EV in January"; subhead naming the two causes (cold pack efficiency, cabin heating load); no image, no hero video.
2. **The calculator** — three inputs and four outputs, above the fold on mobile.
   - Input A: ambient temperature, slider −10 to +45 °C, default 9 °C.
   - Input B: claimed range in km (brochure or MIDC), default 300.
   - Input C: one-way trip in km, default 40.
   - Output 1: range retained, one decimal place.
   - Output 2: real range this morning, rounded to the km.
   - Output 3: kilometres lost, shown in the warning colour.
   - Output 4: one-way trips per full charge now, against the same count in mild weather.
   - Output 5: a plain-language verdict that changes at four thresholds (<1%, <12%, <22%, ≥22% loss).
3. **The model table** — the seven published points, with what each one means in words.
4. **City reference table** — Delhi 89%, Hyderabad 96%, Chennai 100%, Srinagar 76%, Leh 59%, each also expressed as km out of 300.
5. **Why the plains are not the hills** — the three independent figures: 10–20% on a plain-city 8–15 °C morning, 20–30% in a cold wave, 15–30% on a hill route without a heat pump, and the ~8-point heat-pump advantage.
6. **Charger handoff** — "Your winter range is X km. Chargers within X km of you:" a live list from the site's existing city charger data, nearest first. This is the money block.
7. **FAQ** — five questions, below.
8. **Sources** — every figure with publisher and date, and one line saying none of it is a promise about a specific model.

## The data table (columns and sources)

| Column | Source | Date |
|---|---|---|
| Temperature → range retained, 7 points | Gravton, "Effect of Temperature on Electric Vehicles in India" — labelled an illustrative model, not test data | 14 Nov 2026 |
| Five city retention figures (Delhi, Hyderabad, Chennai, Srinagar, Leh) | Gravton, same page | 14 Nov 2026 |
| Plain-city winter loss 10–20%; cold wave 20–30% | EVCheck.in, "Electric Scooter Range in Winter" | 19 Nov 2026 |
| Hill-route loss 15–30%; 35–40% on short cold trips | EV Auto India, updated | 1 Nov 2026 |
| 78% average range at 32 °F; heat pump worth up to 8% | Recurrent, 59,000-vehicle winter study | 25 Nov 2026 |
| Charger locations and distances | The site's own OSM ingest | live |

No figure on this page comes from the agent. If a source is withdrawn, the page loses that row — it does not gain a replacement.

## Copy blocks

- **Headline:** A 300 km EV is not a 300 km EV in January
- **Subhead:** Cold batteries give up energy less efficiently, and part of every charge goes into warming the cabin instead of turning the wheels. Set this morning's temperature and your car's claimed range to see what is actually left.
- **Quotable line (the one a journalist cites):** "On a 9 °C Delhi morning a car with a 300 km claimed range keeps 89.8% of it — 269 km, not 300."
- **Second quotable line:** "Delhi keeps 89% of its range on a winter morning and Leh keeps 59%. The plains lose a tenth; the hills lose four tenths."
- **Call to action:** "See the chargers inside your winter range →"
- **CTA, secondary:** "Check the morning temperature in your city"

## SEO

- **Title:** `Winter EV Range Calculator | How Much Range Your EV Loses in Cold`
  Formula: `Target Keyword | Benefit or Searcher's Outcome`
- **Target keyword:** winter EV range calculator
- **Meta description (152 chars):** `Enter the morning temperature and your EV's claimed range. See the range you actually have in winter, the km the cold takes, and the trips a charge still covers.`
- **H1:** A 300 km EV is not a 300 km EV in January
- **Internal links out:** every `/city/` charger page; `/running-cost/`; `/ev-vs-petrol/`; the CNG and petrol sibling sites via one footer line.
- **Internal links in:** from all 15 city charger pages, between 1 December and 28 February, in a "winter range" strip.

## Schema markup

- `WebApplication` with `applicationCategory: "UtilitiesApplication"`, `offers: {price: 0, priceCurrency: "INR"}`.
- `FAQPage` with the five questions below.
- `Dataset` block naming the Gravton model, its date, and the words "illustrative model, not measured test data" in `description`.
- `BreadcrumbList`: Home → Winter range.

## AI visibility plan

- The one quotable statistic: **89.8% of claimed range survives a 9 °C Delhi morning.**
- The method paragraph must sit in the HTML, not in a script: state the seven points, the interpolation, and that it is an illustrative model. Answer engines quote method paragraphs; they do not quote sliders.
- The two tables must be real `<table>` elements with `<th>` headers — they are the extractable units.
- No `llms.txt` needed; the page is static and crawlable. Do keep the numbers in the initial HTML, not injected client-side only.
- Add a `dateModified` in the `WebApplication` block and refresh it on the first of each month through February.

## Distribution

- **On-site:** the page, linked from all 15 city charger pages.
- **YouTube:** "How much range does your EV actually lose in a Delhi winter?" — a 3-minute screen recording of the slider at 9 °C, 5 °C and 0 °C.
- **Reels / Shorts:** 30-second cut of the same, captioned "300 km → 269 km".
- **Reddit:** one answer in r/indiaEV and r/electricvehiclesindia when a winter-range question appears — the number plus the source, no link unless asked.
- **Quora:** "Why does my EV show less range in winter in Delhi?"
- **Newsletter:** the December EV note, one paragraph, one number.
- **Outreach list:** Autocar India (EV desk), EV Auto India, EVCheck.in, Team-BHP (winter-range threads), Zigwheels EV, BHPian-owned EV blogs, and Recurrent's India coverage if it opens.

## Money layer

- Traffic feeds the city charger pages and the running-cost calculator.
- Click path: calculator → "chargers within your winter range" → city charger page → charger network affiliate or lead handoff.
- Free, no gate. A gate on a one-number answer kills the link.
- Sponsor slot: one charger-network or EV-insurance placement under the city table, labelled.
- Follow-ups that keep it alive: monthly refresh on the 1st (Dec–Feb), an annual "winter range report" using the same model, and a comparison page against petrol running cost.

## Risk line

Brand safety 5/5. No person, company or product is criticised. The only claim that needs care is that Gravton's curve is a model — the page says so twice, in the table caption and in the sources block. Do not let a rewrite drop that sentence. No medical, legal or financial claim. Charger distances are OSM data and must carry the site's usual accuracy disclaimer.
