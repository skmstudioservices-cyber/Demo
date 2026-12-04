# Build spec — the near-me ledger

**Slug:** `near-me-ai-proof` · **Type:** tools (calculator) · **Target:** skmtools → `/near-me-ledger/`
**Concept (Notion):** Near me is AI-proof — the portfolio defence memo
**Tier:** T4 structural · **Window:** 365 days · **Score:** 39/45 · **Verdict:** SHIP NOW
**Built:** 2026-12-05 · **Publish by:** 2026-12-10 · **Hard stop:** 2027-12-05

---

## 1. The one-line pitch

Two searches, one customer, two prices: this page prices "dentist near me" against "dentist in delhi" on the owner's own volumes and CPCs, and says what the gap costs in a year.

## 2. Forced-connection sentence

This works because skmtools already sells the question "why can nobody find my business", and this page answers the half of it that costs money — the near-me search that is cheaper to bid on and answered by a map pack that a website cannot enter.

## 3. Why this shape, not the memo

The card was filed as an internal defence memo: "near me is AI-proof, so keep building the network". An internal memo earns nothing. The same dataset, turned into a calculator the owner can run on their own numbers, is a linkable asset: it carries a quotable number (90.2), a named method, a published dataset and a money page behind it.

---

## 4. Page structure, section by section

| # | Section | Job | Element |
|---|---|---|---|
| 1 | Masthead | Say the whole thesis in one headline and one deck line | H1, deck, meta strip (study, date, sample, built) |
| 2 | Pack-first index | The quotable number, above the fold | Hero: 90.2/100 + four weighted bars, each labelled with weight, raw fraction and reason |
| 3 | Calculator | Make the visitor do the arithmetic with their own numbers | 6 inputs, 6 computed outputs, a verdict line that rewrites itself, a guard block for zero/negative input |
| 4 | Dataset | Prove the number | 14-row table: measure, value, what it means, source + date per row; limitations paragraph under it |
| 5 | What it changes | Three moves the reader can act on today | Three panels: profile before page, bid the radius, split the budget by city |
| 6 | Method | Make the instrument auditable | Weight table + the formula written out + "the weights are ours" |
| 7 | FAQ | Catch the long-tail questions and feed FAQPage schema | 5 `<details>` blocks, first one open |
| 8 | CTA | Route to money | Dark band, one button to `/audit/` |
| 9 | Footer | Attribution and limits | Full source line, method note, no-affiliation line |

**Design:** paper/ink editorial. Cream `#f7f3ec` ground, terracotta `#b4441f` accent, deep teal `#12595a` for the computed-positive values, amber `#8a6412` for flagged/snapshot data. Serif headlines (Iowan/Palatino/Georgia), mono for every number, sans for body. Deliberately not the blueprint audit look already used by `builds/tools/ai-visibility-check/`.

---

## 5. The data table

Every row is one published measurement. Columns: **measure · value · what it means · source and date**.

| Measure | Value | What it means | Source and date |
|---|---|---|---|
| Searches with a local pack | 69 / 72 | 95.8% — the map is on almost every local-service page one | Nico Digital, Delhi NCR Lead Cost Map, 2 Dec 2026 |
| Searches with an AI Overview | 62 / 72 | 86.1% — an AI answer sits above the links | Nico Digital, 2 Dec 2026 |
| AI Overviews naming a local-pack business | 59 / 62 | 95.2% — the AI summary and the map are one shortlist | Nico Digital, 2 Dec 2026 |
| Page-one organic results that are a single business's own page | 136 / 565 | 24.1% — directories take 42.8%, listicles 33.1% | Nico Digital, 2 Dec 2026 |
| Searches where Justdial appeared | 57 / 72 | one directory holds 158 of 565 page-one results | Nico Digital, 2 Dec 2026 |
| Monthly searches, "[service] near me" (24 services) | 192,230 | 2.1× the city-name phrasing | Nico Digital via Google Ads API, 2 Dec 2026 |
| Monthly searches, "[service] in [city]" | 91,380 | Delhi 50,510 · Gurugram 23,680 · Noida 17,190 | Nico Digital via Google Ads API, 2 Dec 2026 |
| Median CPC, near me | $0.63 | across the 24 services | Nico Digital via Google Ads API, 2 Dec 2026 |
| Median CPC, city name | $0.92 | 46% more expensive than near me | Nico Digital via Google Ads API, 2 Dec 2026 |
| "dentist near me" vs "dentist in delhi" | $0.91 / $3.54 | 3.89× for the same service in the same city | Nico Digital via Google Ads API, 2 Dec 2026 |
| Healthcare: near me vs city name | 142,090 / 36,460 | almost 4:1 — the widest gap of the four groups | Nico Digital via Google Ads API, 2 Dec 2026 |
| Median CPC by city, city-name phrasing | $0.77 / $1.12 / $0.85 | Delhi · Gurugram · Noida | Nico Digital via Google Ads API, 2 Dec 2026 |
| Categories where Gurugram cost more than Delhi | 17 / 22 | median 1.39× for the identical service | Nico Digital, 2 Dec 2026 |
| Results pages showing any ad | 8 / 72 | snapshot only — ad delivery varies by hour and device | Nico Digital, 2 Dec 2026 |

**One source, one date, one URL.** https://www.nicodigital.com/digital-marketing/delhi-ncr-digital-marketing-lead-generation/ — published 2 December 2026. The study invites quotation with attribution to "Nico Digital, Delhi NCR Lead Cost Map, December 2026" and a link. Nothing on the page is our own estimate except the index weights, which are labelled as ours.

**Data we do not have and must not invent:** per-city near-me CPC for services other than the 24 studied; Indian rupee CPCs (the study reports USD); any monthly search volume for skmtools itself (Search Console shows 1 impression in 30 days, 4 Nov – 2 Dec 2026 — a create-demand page, so no volume claim).

---

## 6. Copy blocks

**H1:** Two searches, one customer, two prices

**Deck:** A Delhi dentist pays $0.91 for a click from "dentist near me" and $3.54 for a click from "dentist in delhi". Same customer, same chair. This page works out what that gap costs you in a year.

**Quotable line (for journalists and AI answers):** *Across 72 live Google searches in Delhi NCR on 2 December 2026, a local pack appeared on 69 and an AI Overview on 62 — and in 59 of those 62, the AI answer named a business that was already in the map.*

**Second quotable line:** *Only 24.1% of the 565 page-one organic results were a single business's own page.*

**Calculator verdict (defaults):** The city-name route costs **3.89×** more per click for the same customer. Holding 100 enquiries a month on the near-me route saves **$63,120** a year.

**CTA heading:** Find out where your own shop sits
**CTA body:** This page prices the two searches. The audit checks whether you are in the map and the AI answer at all — twelve public checks, run on your own site, scored out of 100.
**CTA button:** Run the visibility audit → `https://skmtools.pages.dev/audit/`

---

## 7. SEO

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Near Me vs City Name Keywords | See What Each Costs Per Enquiry` — 60 characters.

**Meta description (154 characters):**
`The same customer costs $0.91 as "dentist near me" and $3.54 as "dentist in delhi". Enter your own CPCs and volumes and see the annual gap.`

**URL:** `/near-me-ledger/`

**Compact keywords this page targets** (all create-demand — skmtools has 1 impression in 30 days, so no volume is claimed for any of them):

| Phrase | Intent | Evidence |
|---|---|---|
| near me vs city name keywords | comparison, mid-funnel | no volume tool pulled this run; the study itself is the only published source on this comparison |
| google business profile vs website | purchase-adjacent | the page's own thesis |
| cost per lead google ads india | buying | CPC data in the study |
| local pack ranking india | buying | 69/72 pack coverage |
| ai overview local business | research, citeable | 62/72, 59/62 |
| dentist near me cpc | buying, narrow | $0.91 vs $3.54 in the study |
| is local seo dead | top-funnel, high share | the "AI-proof" framing |

**Schema (three blocks, in `<head>`):**

1. `WebApplication` — name, `applicationCategory: BusinessApplication`, `offers.price: 0`, `featureList` naming the six inputs, `isAccessibleForFree: true`.
2. `Dataset` — name "Delhi NCR Lead Cost Map, 72 searches", `creator` Nico Digital, `datePublished 2026-12-02`, `temporalCoverage 2026-12-02`, `spatialCoverage` Delhi/Gurugram/Noida, `variableMeasured` listing the pack, AI Overview, organic-mix, volume and CPC measures, `license` pointing at the source page. **This is the block that gets the page cited** — it is the only machine-readable copy of the study's numbers.
3. `FAQPage` — the five questions in section 05, answers verbatim.

Add `BreadcrumbList` on promotion. Do **not** mark the index as `aggregateRating`; there is no rating.

---

## 8. Internal links

| Target | Anchor | Why |
|---|---|---|
| `/audit/` (skmtools paid tier) | "Run the visibility audit" | the money page; sits behind the result, not in front of it |
| `/ai-visibility-check/` (live build) | "the twelve-check visibility score" | the free checker that qualifies the enquiry |
| mapsnearme listing page | "your Google Business Profile and the directory listing behind it" | secondary upsell; the NAP-match fix |
| near-me network city pages | not linked from here | this page is skmtools' asset; cross-linking 55 near-me domains would dilute it |

---

## 9. Outreach list — named, with the reason each would care

| Who | What they are | Why this page is for them | Angle to lead with |
|---|---|---|---|
| **Nico Digital** (Aditya Kathotia) | the study's authors | they explicitly invite quotation with a link; a calculator built on their data is the citation they want | "we turned your 72 searches into a public calculator — here it is, attributed" |
| **Search Engine Land** (local search desk) | trade publication | ran a local-search data piece on 30 Nov 2026; a 72-search CPC dataset with a calculator is their format | the 3.89× dentist gap |
| **Search Engine Journal** | trade publication | publishes local-pack and AI-Overview studies weekly | "the AI answer copies the map 95% of the time" |
| **Sterling Sky** (Joy Hawkins) | the reference local-SEO consultancy | tests local pack behaviour constantly; would check the method, which is the point | the 69/72 pack figure and the method paragraph |
| **Near Media** (Mike Blumenthal, Greg Sterling) | local search analysis newsletter | covers exactly the map-vs-AI-answer question | the "one shortlist" finding |
| **Local Search Forum** | practitioner community | a data-backed thread beats an opinion thread | ask them to break the index weights |
| **r/smallbusinessindia** | Indian SMB owners | the audience skmtools sells to; one answer, not a link drop | "here is how to check what your city-name keywords cost you" |
| **r/SEO** | practitioners | will argue with the weights, which is free distribution | post the formula, invite the correction |
| **Inc42 / YourStory** | Indian startup and SMB media | SMB marketing cost stories travel | "Delhi NCR's Gurugram premium: 1.39× for the same click" |
| **Product Hunt** | launch surface | the AEO category launched here this week; a free Indian-market calculator fits | free, no signup, no email gate |

Send order: Nico Digital first (permission and a reciprocal link), then Near Media and Sterling Sky (method scrutiny), then the Indian SMB surfaces (volume), then Product Hunt (spike).

---

## 10. Prototype — what it computes, and the proof

**Inputs (6):** near-me monthly volume, city-name monthly volume, near-me CPC, city-name CPC, click-to-enquiry rate, target enquiries per month.

**Formula:**
```
near_me_share   = N / (N + C)
cost_per_enquiry = CPC / (cvr/100)
monthly_bill     = leads × cost_per_enquiry
annual_saving    = 12 × (city_bill − near_me_bill)
cpc_ratio        = city_cpc / near_me_cpc

PFS = 100 × [ 0.35·(69/72) + 0.25·(62/72) + 0.25·(59/62) + 0.15·(1 − 136/565) ]
```

**Weights:** pack coverage 35%, AI Overview coverage 25%, AI-answer-dependence-on-pack 25%, organic crowding 15%. They sum to 100%. Reasoning for each is printed on the page next to its bar, so a reader can disagree with a specific weight rather than the whole index.

**Sample run (defaults on load):** N = 27,100 ("dentist near me", Delhi), C = 2,900 ("dentist in delhi"), CPC $0.91 vs $3.54, cvr 5%, 100 enquiries.
- near-me share = 27,100 ÷ 30,000 = **90.33%**
- cost per enquiry = 0.91 ÷ 0.05 = **$18.20**; 3.54 ÷ 0.05 = **$70.80**
- monthly bill = 100 × 18.20 = **$1,820**; 100 × 70.80 = **$7,080**
- annual saving = 12 × (7,080 − 1,820) = 12 × 5,260 = **$63,120**
- CPC ratio = 3.54 ÷ 0.91 = **3.89×**
- PFS = 100 × (0.35×0.95833 + 0.25×0.86111 + 0.25×0.95161 + 0.15×0.75929) = 100 × 0.90249 = **90.2**

**Guard rails:** zero volume → split suppressed; zero conversion rate → cost per enquiry suppressed; zero near-me CPC → ratio suppressed; a cheaper city-name click inverts the verdict line instead of hiding it.

---

## 11. Promotion path

Move `index.html` to `skmtools.pages.dev/near-me-ledger/`, drop the `noindex` meta, add the three JSON-LD blocks, add the URL to `sitemap.xml` and `llms.txt`, wire the CTA to `/audit/`, and add a reciprocal link to the Nico Digital study in the footer (they ask for it; it is also the honest thing).

## 12. What would make this page wrong

- If the study's numbers are revised, the index moves. Re-run the four fractions.
- If Google stops showing AI Overviews for local-service queries, weight 2 and 3 collapse and the page's thesis weakens. Check quarterly.
- If a reader's own conversion rate is under 1%, the cost-per-enquiry figure gets so large it stops being credible. The guard exists for that; keep it.
