# Build spec — US Tariff Landed-Cost Calculator (10% / 17% / 25%)

**Slug:** `us-tariff-landed-cost`
**Build type:** `tools` (a calculator)
**Concept:** "17 or 25? US tariff landed-cost calculator for Indian exporters" (NEW NICHE)
**Notion score:** 40/45 · **Verdict:** SHIP NOW · **Tier:** T0, window 40 days
**Source trend:** The Hindu morning digest, 26 November 2026 — https://www.thehindu.com/news/the-hindu-morning-digest-november-26-2026/article71744115.ece
**Primary source:** USTR, Notice of Determination and Request for Comments, Section 301 investigation of India (structural excess capacity), 25 November 2026 — https://ustr.gov/sites/default/files/files/Press/Releases/2026/India%20FRN.pdf
**Built:** 29 November 2026 · **Refreshed:** 6 December 2026 (Federal Register publication of 3 Dec, Delhi BTA talks 30 Nov–2 Dec, Goyal 3 Dec) · **Publish by:** 2026-12-06 · **Hard stop:** 2027-01-02
**Prototype:** `index.html` (self-contained, no external requests, noindex)

---

## 1. The one-sentence pitch

USTR's 25 November proposal puts a 25% ceiling on Indian goods and a 17% rate behind a signed trade deal; this calculator turns both into the only number an exporter actually argues about — the landed cost his US buyer pays per unit, and the FOB cut needed to hold that number flat.

## 2. The forced-connection sentence

This works because no site in the current portfolio can claim an exporter audience, and the question ("what does 25% do to my shipment") is answered by arithmetic, not by another news article — so a standalone tool earns the link the news cannot.

## 3. The formula

```
Duty        = rate × FOB
Landed cost = FOB + freight + insurance + duty
Per unit    = landed cost ÷ units
vs today    = (rate − 10%) × FOB
Cut to hold = 1 − 1.10 ÷ (1 + rate)
```

**Weight of each input.** The FOB value enters landed cost at `1 + rate` — at 25%, $1 of invoice value adds $1.25 of landed cost. Freight and insurance enter at exactly `1.00`; they are outside US customs value and therefore never dutiable. The rate multiplies the FOB base only.

**Why the duty base is FOB.** US customs value is the transaction value of the goods; international freight and insurance are excluded. This is stated on the page as a modelling assumption, not as a sourced figure, because no single citation covers it cleanly.

**Worked sample (stated on the page and in the reply).** FOB $100,000 · freight $4,200 · insurance $600 · 1,000 units.
- 25%: duty $25,000 → landed **$129,800** → **$129.80/unit** (+$15,000 vs today, +$15.00/unit)
- 17%: duty $17,000 → landed $121,800 → $121.80/unit (+$7,000)
- 10% today: duty $10,000 → landed $114,800 → $114.80/unit
- Cut to hold the buyer flat at 25%: 1 − 1.10 ÷ 1.25 = **12.00%** → FOB $88,000, duty $22,000, landed $114,800 (exact)

## 4. Page structure, section by section

| # | Section | Job | Notes |
|---|---|---|---|
| 1 | Form bar + stamp | Sets the frame instantly | "FORM 301 · landed cost" left, a rotated **PROPOSED — NOT IN FORCE** stamp right. The stamp is the brand-safety control made visual. |
| 2 | H1 + subhead | Names the three rates in the headline | H1 carries all three numbers so the searcher sees his own question answered before scrolling |
| 3 | Status strip (3 cells) | Dates, not adjectives | 10% in force (June 2026) · comments close 5 Jan 2027 · earliest effect Feb 2027 (reported) |
| 4 | Inputs panel | Four inputs, no more | FOB, freight, insurance, units; exemption checkbox; scenario radio. Every input has a sub-label saying whether it is dutiable. |
| 5 | Hero result | The two numbers that matter | Landed cost at the chosen scenario, and the delta against today |
| 6 | Three-scenario table | The comparison a buyer runs | Duty, landed, per unit, vs today. Selected row highlighted. |
| 7 | Bars | Makes the gap visible | Three bars scaled to the largest landed cost |
| 8 | Price-cut box | The insight nobody else has | Exact FOB cut that leaves the buyer's landed cost unchanged, with the arithmetic printed |
| 9 | Formula block | Trust | Four lines, monospaced, plus the "not in this number" list |
| 10 | Where the rates come from | Attribution | USTR notice, the net-of-existing-duties point, the deadline calendar |
| 11 | Competitor rate table | Context | Vietnam 35%/20%, India 25%/17%, Indonesia/Malaysia/Cambodia/Thailand 18%, China 20%, Mexico and Norway no proposal |
| 12 | FAQ (6 items) | Long tail + AI answer surface | Matches the FAQPage schema exactly |
| 13 | CTA | Email capture | "One email when USTR posts its final determination" |
| 14 | Sources footer | Every figure dated | Publication + date + what it supports |

## 5. Data table (columns and sources)

| Column | Content | Source | Date |
|---|---|---|---|
| `rate_today` | 10% Section 301, on top of ordinary customs duty, imposed June 2026 | Business Standard, 25 Nov 2026; Indian Express, 25 Nov 2026 | 2026-11-25 |
| `rate_nodeal` | 25% proposed ceiling, "net of existing Section 301 duties", exemptions for certain goods | USTR notice, 25 Nov 2026 | 2026-11-25 |
| `rate_deal` | 17% if India reaches an Agreement on Reciprocal Trade | USTR notice, 25 Nov 2026 | 2026-11-25 |
| `comment_deadline` | 5 January 2027, written comments and requests to testify | USTR notice; Federal Register publication confirms | 2026-11-25 / 2026-12-03 |
| `fr_publication` | Federal Register publication of the notice, 3 December 2026, doc 2026-24550 | federalregister.gov | 2026-12-03 |
| `docket_comments` | USTR-2026-0731 (written and rebuttal comments) | Federal Register notice | 2026-12-03 |
| `docket_appear` | USTR-2026-0741 (requests to appear at the hearing) | Federal Register notice | 2026-12-03 |
| `bta_talks` | Three-day first-phase BTA talks in Delhi, 30 Nov–2 Dec 2026; Commerce Ministry: "positive and forward-looking" | The Hindu | 2026-12-02 |
| `goyal_framework` | Goyal, 3 Dec: US has "largely put in place" the tariff framework; "cross the hump in the near future"; rate matters less than margin over competitors | Moneycontrol/PTI | 2026-12-03 |
| `combined_301` | Combined Section 301 exposure read as up to 25% plus applicable MFN | USISPF trade update | 2026-11-25 |
| `hearing_date` | 25 January 2027, USITC, 500 E Street SW | USTR notice | 2026-11-25 |
| `earliest_effect` | February 2027 (reported, not USTR-confirmed) | Akashvani News | 2026-11-26 |
| `exemptions` | Section 232 goods (steel, aluminium, copper, autos and parts, wood), patented pharma, semiconductors, Annex items, informational materials | USTR notice | 2026-11-25 |
| `peer_rate_ind` | Indonesia, Malaysia, Cambodia, Thailand — 18% deal rate | Business Standard | 2026-11-25 |
| `peer_rate_cn_vn` | China and Vietnam — 20% deal rate | Business Standard | 2026-11-25 |
| `peer_rate_vn_ceiling` | Vietnam 35% proposed — highest in the investigation | Business Standard | 2026-11-25 |
| `electronics_pharma_share` | Electronics + pharmaceuticals ≈ 43% of India's exports to the US, both exempt | Jefferies, reported in The Hindu | 2026-11-26 |
| `gems_us_exports` | Gem and jewellery exports to the US $3,607 mn, +14.87% y/y, Apr–Oct 2026 | GJEPC, as recorded in the pipeline card | 2026-11-27 — **Data Collector to re-verify against a primary GJEPC release before promotion** |
| `deal_status` | Piyush Goyal: deal "close to culmination" | The Hindu / Indian Express | 2026-11-28 |
| `mpf_hmf` | Merchandise processing fee, harbour maintenance fee | Not modelled — flagged in the "not in this number" list | — |

## 6. Copy blocks

**Headline (H1):** 10%, 17% or 25%: what the proposed US tariff does to one shipment's landed cost

**Subhead:** On 25 November 2026 USTR proposed duties of up to 25% on all goods of India, falling to 17% if India signs an Agreement on Reciprocal Trade — printed in the Federal Register on 3 December 2026. Enter one shipment and see all three outcomes side by side, plus the FOB cut that holds your buyer's landed cost where it is today.

**The quotable line (for a journalist, one sentence):** The proposed 25% is calculated net of the 10% Indian exporters already pay, so the real increase on a $100,000 shipment is $15,000 — and holding the buyer's landed cost flat takes a 12% cut in the FOB price.

**Second quotable line:** At 17% India would sit one point below the 18% ASEAN rate, and three points below a 20% rate — worth $1,000 and $3,000 of landed cost on a $100,000 shipment. At 25% the same comparison runs the other way: $7,000 and $5,000 dearer.

**CTA:** Get the rate schedule the day it is published — one email when USTR posts its final determination, with the duty lines that changed and the landed-cost delta on a $100,000 shipment.

**Risk line (must appear on the page):** This is a proposal. Nothing is collected at 25% until a final determination is published.

## 7. SEO

**Target keyword:** us tariff on india calculator

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`US Tariff on India Calculator: Landed Cost at 10%, 17% and 25%`
(66 characters — trim to `US Tariff on India Calculator — 10%, 17% or 25% Landed` if the CMS caps at 60.)

**Meta description (156 characters):**
`Enter one shipment's FOB value and see the landed cost to your US buyer at today's 10%, the proposed 17% deal rate and the proposed 25% no-deal rate — plus the FOB cut that keeps your buyer flat.`

**Compact keywords this page owns** (from the card; no third-party volume figure was available this run — label any figure you add):
- us tariff on india calculator
- export duty calculator india usa
- landed cost calculator exporter
- 25% tariff india impact
- section 301 tariff india 2026
- which products are taxed by us from india
- us tariff india 17 percent trade deal
- fob price cut to absorb tariff

**Schema:** `WebApplication` (free, BusinessApplication) + `FAQPage` with the six questions verbatim from the visible FAQ. Both already in the prototype's `<head>`. On promotion add `datePublished` and `dateModified`, and wrap the rate table in `Dataset` with the USTR notice as `citation`.

## 8. Internal links

The build is NEW NICHE, so it links to the hub while staging and to its own future cluster after promotion.

Staging (live now): `/builds/`, `/ideas/`, `/designs/`.

After promotion to `tariffLanded.in` (or the chosen domain):
- `/section-301-india/` — the explainer, links up to the calculator from every rate mention
- `/hs-code-lookup/` — the paid tier; the calculator's exemption checkbox is the natural hand-off ("check your HTS line")
- `/customs-broker-directory/` — the money page; CTA under the result table: "A broker will price this entry for you"
- `/us-tariff-timeline/` — the dated tracker that keeps the page alive after February 2027

## 9. Money layer

**Click path:** calculator result → "what a broker charges to file this entry" → broker directory listing → lead form (shipment value, HS code, port, email). Highest-value affiliate in this niche is the freight forwarder, then the customs broker; both pay per qualified lead, not per click.

**Gating:** free and ungated. The calculator is the link magnet; gating it kills the citation. The email capture sits under the result ("get the rate schedule when it is published"), which is a genuinely useful promise for exactly 40 days.

**Sponsor placement:** a single "get this entry priced" strip under the result table. No display ads above the fold.

**Two adjacent businesses the same audience pays for:**
1. A paid HS-code-to-rate lookup at ₹499 per query — the exemption Annex is the hard part and exporters will pay to skip it.
2. A monthly "India–US duty changes" brief sold to exporter associations and trade lawyers at ₹2,000/month, which also becomes the outreach list.

**Follow-ups that keep the page alive:** the tariff timeline tracker (refresh on 5 Jan and 25 Jan 2027), a "17% vs 18% neighbours" comparison page, and an annual refresh when the determination lands.

## 10. Named outreach list

| Who | Why they would cite it | How |
|---|---|---|
| Mint (economy desk) | Ran the 25 Nov rate story; a per-shipment number is the missing follow-up | Pitch the 12% FOB-cut finding with the arithmetic attached |
| Business Standard (economy desk) | Broke the peer-rate comparison; the calculator makes it interactive | Offer the embeddable table, not the link |
| The Hindu BusinessLine | Exporter-facing; the GST/landed-cost frame is their reader | Pitch to the trade desk with the $15,000 figure |
| Economic Times (markets) | Ran the GDP/stock angle on 26 Nov; sector exposure is the next question | Offer the sector-by-sector landed-cost delta |
| FIEO (Federation of Indian Export Organisations) | Their members are the exact audience; circulars reach thousands | Send the tool to the research cell as a free member utility |
| TPCI (Trade Promotion Council of India) | Sector councils want a number to quote to members | Same pitch, sector split |
| GTRI (Global Trade Research Initiative) | Already on record calling the proposal one-sided; the calculator tests their claim | Ask them to sanity-check the method; a correction from them is a citation |
| GJEPC | Named gem and jewellery exposure; a per-shipment calculator is directly usable | Send the 25% worked example on a $100,000 jewellery consignment |
| Customs broker and freight-forwarder blogs (e.g. a mid-size CHA's own site) | They need a calculator and will embed it | Offer the HTML as a white-label embed with a backlink |
| r/IndiaBusiness, r/IndianStockMarket | Discussion threads on the tariff will keep appearing until February | Answer with the method, not the link, in the first comment |

## 11. AI-visibility plan

- **One quotable statistic:** "a 25% ceiling on a $100,000 shipment adds $15,000 of landed cost over today's 10%, and holding the buyer's cost flat takes a 12.00% FOB cut."
- **Method paragraph:** present in section 9 of the page, four lines, so an answer engine can lift it whole.
- **Table:** the three-scenario table is the extractable unit; keep it a real `<table>`, never an image.
- **Schema:** WebApplication + FAQPage; add `Dataset` on promotion.
- **Crawlable:** plain HTML, no client-side routing; the default sample is computed server-side-visible in the markup (the JS recomputes on load, but the numbers are also printed in the copy).
- **`llms.txt`:** add on promotion with the calculator, the timeline and the HS lookup listed.

## 12. Risks and controls

| Risk | Control |
|---|---|
| Presenting a proposal as law | The stamp, the H1's "proposed", the schema text, and the FAQ's first answer all say proposed |
| Double-counting the 10% | Page states the net-of-existing-duties rule three times: status strip, "Where the rates come from", FAQ |
| Exemption misread as "no duty" | The exempt checkbox pulls the rate back to 10% and shows a warning about existing Section 232 duty |
| Model presented as an entry summary | "Not in this number" list plus the footer line: your broker's entry summary is the only number that binds |
| Contested policy framing | GTRI's criticism is attributed to GTRI; the commerce ministry's response is attributed to the ministry |
| Gems/jewellery figure | Flagged for re-verification before promotion |
| A deal reported as done when it is not | Goyal's 3 Dec remark is quoted as a remark, attributed and dated; the page states that no signed text with a rate schedule exists |
| Peer rates presented as settled | 18–20% is labelled "Indian reporting, citing GTRI" and used only for a duty-only comparison, never as a forecast |
