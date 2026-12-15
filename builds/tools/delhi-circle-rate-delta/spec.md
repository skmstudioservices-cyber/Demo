# Build spec — Delhi circle rate hike 2026: the registry-bill delta calculator

**Slug** `delhi-circle-rate-delta` · **Type** tools · **Tier** T0 (breaking, 0–48h) · **Score** 38/45 · **Verdict** SHIP NOW
**Target site** skmtools (primary), digipincode-india pincode pages for the 8 Delhi districts (secondary embed)
**Target path** `/delhi-circle-rate-delta/` · **Publish by** 17 December 2026 · **Window** 30 days, then it becomes the standing "before the notification" page
**Built** 16 December 2026 · **Source trend** CNBC TV18, 15 December 2026 — <https://www.cnbctv18.com/real-estate/delhi-circle-rate-changed-residential-agricultural-land-rates-rekha-gupta-20055008.htm>

## 1. Why this page exists

The Delhi cabinet approved the first residential circle rate revision since 2014 on 15 December 2026: +20% for categories A to G, +10% for H, plus a 40% rise in residential construction cost, 50% in commercial, and a new flat table for buildings up to four storeys. The Revenue Department notification is **pending**, so every deed registered in the next days sits on one side of a date nobody has published yet.

That gap is the whole asset. The searcher is not reading news; they are holding a sale deed and want one number: what does the hike add to my bill, and does registering early save it? Every news outlet ran the category table. None of them built the multiplication, and none of them handled the case that actually matters — a buyer whose agreed price is already above the circle rate pays nothing extra.

## 2. Page structure, section by section

1. **Masthead** — kicker (Tools · Delhi property · date), H1 carrying the keyword, standfirst with the two dated facts, byline stamp "Data as published 15 December 2026 · notification pending".
2. **Warning band** — new rates not in force until notification; 2014 rates apply today. Placed above the calculator, not below it.
3. **Calculator card** — seven inputs, one output block. Category A–H, property type (plot / built-up / flat ≤4 storeys / flat >4 storeys), area with a unit switch (sq m / sq ft / sq yd), covered area (built-up only), construction use, flat owner (DDA / private), buyer (male / female / joint), optional agreed price, two optional checkboxes (MCD 1% transfer duty, 3% escalator display).
4. **The delta, stated as money** — big number, one-line caption that names the area and the category, two bars (old bill vs new bill), then a definition list: old value, new value, stamp duty each side, registration, the base used, and optionally the post-escalator value.
5. **All eight categories at the same area** — a ladder table so the reader sees the delta in G is ₹32,592 and in A is ₹21,67,200 for the identical 200 sq m.
6. **What the notification date does to your bill** — three cases, including the one every other page missed: price above the new circle value = zero delta.
7. **The data tables** — land rates, construction costs, flat rates, duty schedule. Each with a source line and a date under it.
8. **The formula, stated plainly** — five bullets so the reader can check the arithmetic instead of trusting it.
9. **FAQ** — six questions, `details` elements, first one open.
10. **Sources** — five blocks, each a link with a publication date, and the two third-party items labelled as third-party.
11. **Footer** — arithmetic-only disclaimer, staging note.

## 3. Data table and sources

| Column | Values used | Source | Date |
|---|---|---|---|
| Residential land circle rate, A–H, 2014 | 7,74,000 / 2,45,520 / 1,59,840 / 1,27,680 / 70,080 / 56,640 / 46,200 / 23,280 ₹/sq m | CNBC TV18, category-wise comparison table from the government's revision document | 15 Dec 2026 |
| Residential land circle rate, A–H, revised | 9,28,800 / 2,94,624 / 1,91,808 / 1,53,216 / 84,096 / 67,968 / 55,440 / 25,608 ₹/sq m | CNBC TV18; cross-checked against ET Realty and The Week (PTI) | 15 Dec 2026 |
| Colonies per category | 40 / 62 / 75 / 382 / 418 / 633 / 1,172 / 260 (total 3,042) | CNBC TV18 | 15 Dec 2026 |
| Construction cost, residential, 2014 → revised | 21,960→30,744 … 3,480→4,872 ₹/sq m by category | CNBC TV18 | 15 Dec 2026 |
| Construction cost, commercial, 2014 → revised | 25,200→37,800 … 3,960→5,940 ₹/sq m | CNBC TV18 | 15 Dec 2026 |
| Flat rates, buildings ≤4 storeys, DDA | 50,400 / 54,480 / 66,240 / 76,200 → 55,440 / 65,376 / 79,488 / 91,440 ₹/sq m | CNBC TV18 | 15 Dec 2026 |
| Private flat factor | 1.10 / 1.15 / 1.20 / 1.25 by size band | CNBC TV18 | 15 Dec 2026 |
| Flats above 4 storeys | unchanged in this revision | BusinessToday, Rediff Moneynews (government statement) | 15 Dec 2026 |
| Stamp duty, male / female | 6% / 4% of the higher of consideration and circle rate | Department of Revenue, Delhi | page read 15 Dec 2026 |
| Registration fee | 1% + ₹100 pasting | Department of Revenue, Delhi | page read 15 Dec 2026 |
| Stamp duty, joint | 5% | Landeed (checked 23 Oct 2026); delhi-lawyers.in (13 Jun 2026) — **third-party, department page silent** | 23 Oct 2026 |
| MCD transfer duty | 1% above ₹25 lakh | Landeed — **third-party, off by default** | 23 Oct 2026 |
| Annual escalator | 3% every 1 April until survey-based rates are notified | CNBC TV18, BusinessToday | 15 Dec 2026 |
| Agricultural land | ₹53 lakh → ₹2 crore per acre; riverbed ₹17.60 lakh → ₹40 lakh | CNBC TV18; The Week (PTI) | 15 Dec 2026 |
| Effective date | from the date of Revenue Department notification; not yet published | ET Realty; Wirony | 15 Dec 2026 |

Not used, and why: colony-to-category mapping for all 3,042 colonies (not published); building age factors for 2010–2029 (reported as revised, no table published); agricultural land in the calculator (per-acre, different buyer, belongs on a separate page).

## 4. Copy blocks

**H1** Delhi's 20% circle rate hike: the registry-bill delta, to the rupee

**Subhead** On 15 December 2026 the Delhi cabinet approved the first residential circle rate revision since 2014 — up 20% for categories A to G, 10% for H. This page shows what that does to the stamp duty and registration bill on a deed you are about to register, and what a delay costs.

**The quotable line** *A 200 sq m plot in a category D colony carries ₹3,57,504 more stamp duty and registration than it did last week — but only if the deed registers after the notification, and only if the price on it is below the new circle value.*

**Second quotable line** *In category H the same 200 sq m adds ₹32,592. In category A it adds ₹21,67,200. Same area, same buyer, same week.*

**CTA (primary)** Check what your business address costs you → skmtools audit enquiry.
**CTA (secondary)** Find your Sub-Registrar's office → the near-me civic cluster.
**CTA (tertiary)** Download the eight-category rate table → the digipincode Delhi district page.

## 5. SEO

**Title** Delhi circle rate 2026 calculator — what the 20% hike adds to your stamp duty
**Meta description** Delhi's cabinet approved a 20% circle rate hike on 15 December 2026, the first revision since 2014. Enter your category, area and buyer type to see the stamp duty and registration bill before and after, to the rupee.

**Compact keywords, with demand evidence**

| Keyword | Evidence | Source |
|---|---|---|
| delhi circle rate 2026 | no portfolio Search Console footprint in the 1 Nov – 2 Dec 2026 pull; new demand bet, not a defended position | config/portfolio.md |
| delhi circle rate category d | same | config/portfolio.md |
| stamp duty calculator delhi | same; the page that ranks will be a calculator, not a news story | config/portfolio.md |
| property registration charges delhi | same | config/portfolio.md |
| delhi circle rate list pdf | same; the rate tables above answer it inline | config/portfolio.md |
| circle rate increase 20 percent delhi | same | config/portfolio.md |

Third-party estimate, labelled as such: Google Trends India showed "Budget" at 10,000+ searches on 15 December 2026, 6:50am IST (TrandBoli, citing Google Trends India, 15 Dec 2026) — money-query heat in the same week, not the same query. No volume figure for the circle-rate queries was obtained this run; do not print one.

**Schema** `WebApplication` (name, applicationCategory: FinanceApplication, offers: free, featureList) + `FAQPage` (the six questions verbatim) + `Dataset` for the eight-category table with `temporalCoverage: 2014/2026` and the CNBC TV18 citation. No `HowTo` — the page is a calculator, not a procedure.

## 6. Internal links

| Anchor | Destination | Why |
|---|---|---|
| Check what your business address costs you | skmtools audit enquiry | the money page |
| Sub-Registrar office near you | the near-me civic cluster (courtnearme / rtoofficernearme) | the next step after the number |
| Delhi pincode and district pages | digipincode-india Delhi hubs | the embed surface |
| What a 20% rate rise does to an EMI | skmtools EMI pages | adjacent money query |
| Gold loan LTV, if the duty is being funded by gold | skmtools gold-loan page | cross-sell with intent |

## 7. Named outreach list

| Who | Why they would cite it | How |
|---|---|---|
| ET Realty (realty.economictimes.indiatimes.com) | ran the category table on 15 Dec; has no delta calculator | desk email with the D and A worked examples |
| CNBC TV18 real estate desk (Megha Rani) | wrote the source story; a calculator is the natural follow-up link | reply to the byline with the two worked numbers |
| Moneycontrol personal finance | covers stamp duty explainers, not calculators | pitch the "price above circle rate = zero delta" case |
| BusinessToday Real Estate | covered construction and flat tables | pitch the flat-table delta (₹55,642 on a 60 sq m DDA flat) |
| Landeed blog | already publishes Delhi duty schedules | comparison pitch: their schedule, our arithmetic |
| NoBroker and Housing.com editorial | buyer guides cite rate tables | offer the table as a citable dataset with a date |
| r/delhi and r/IndiaInvestments | "is it worth registering before the notification" threads | answer the question in-thread with the calculator, no link spam |
| Delhi RWA federations (URJA, Federation of CGHS) | their members are the buyers | one-page PDF of the eight-category ladder |

## 8. Money layer

- **Click path** calculator → "what this costs you" → skmtools audit enquiry → form. Secondary: the same calculator embedded on the digipincode Delhi district pages, where the CTA is a Sub-Registrar lookup rather than an audit.
- **Gating** free, no email wall. A calculator that asks for an email before showing a number does not get linked.
- **Sponsor or affiliate** none on the calculator itself; the property-lawyer and document-writer categories are the natural affiliate slot on the result panel, kept below the number.
- **Two adjacent paid ideas** (1) a ₹499 "registry bill review" service on skmtools that checks a draft deed against the notified table; (2) a Delhi property-cost newsletter for the six months of the survey, sold as a ₹99/month update.
- **Follow-ups that keep the page alive** — (a) flip the page from "pending" to "notified" on the day the notification drops, with the notified date and the delta recalculated; (b) a 1 April 2027 refresh adding the 3% escalator and a new column; (c) a colony-level page per category once the 3,042-colony survey publishes, which is the real long-tail.

## 9. Risk line

Not legal advice and not a valuation. The cabinet approved the revision on 15 December 2026 and the Revenue Department notification is pending; every output is labelled an estimate to be confirmed at the Sub-Registrar. No colony is assigned a category without a source. The joint-buyer rate and the MCD transfer duty are third-party schedules and are labelled as such in the page and in this spec. No named official's conduct is characterised. No political framing: the chief minister is named only as the chair of the cabinet that approved the revision, which is what the source reports.

## 10. Promote step

Copy `index.html` to skmtools at `/delhi-circle-rate-delta/`, drop the `noindex` meta, add the WebApplication + FAQPage + Dataset JSON-LD from section 5, add the URL to `sitemap.xml` and `llms.txt`, point the CTAs per section 6, and add the eight-category table as a standalone `/delhi-circle-rate-table/` reference page so the calculator has a citable parent. Keep the freshness stamp and update it on the notification date.
