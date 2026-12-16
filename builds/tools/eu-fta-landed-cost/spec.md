# Build spec — India–EU FTA landed-cost calculator

- **Slug:** `eu-fta-landed-cost`
- **Type:** `tools` (a calculator)
- **Concept:** India-EU FTA landed-cost calculator — what the 16–17 December signing is worth on one shipment
- **Tier:** T2 (upcoming, date known) · **Window:** 5 days to first publish, then a 12-month reference life
- **Target:** NEW NICHE (exporter tools) → `/india-eu-fta-landed-cost-calculator/`
- **Notion card:** https://app.notion.com/p/430d732a925f817381c8d0851b5433ed
- **Built:** 17 December 2026 (refreshes the 8 December 2026 build, which was written before the signature)
- **Score:** 39/45 · **Verdict:** SHIP NOW

## What this page is for

An Indian exporter who read that the FTA was signed on 16 December 2026 and wants one number: *what does this change on my next invoice?* The page answers that with the reader's own shipment, prints the arithmetic, and refuses to say "in force" when the deal is only signed.

The forced connection: the owner already owns the arithmetic — `builds/tools/us-tariff-landed-cost` is the same engine with a different rate table — so the EU edition is a rate swap behind a dated news hook, not a new build.

## Page structure, section by section

1. **Dateline strip.** `SKM Studio · exporter desk` left, `Signed 16 December 2026, Brussels · not in force` right. The date and the status are the first two things read.
2. **Masthead.** H1, a rotated stamp reading `Duty preference / 90.7% at zero`, and two ledes: what happened, and what the page does with a rate it does not have.
3. **Answer band.** Four ink cells on the dark band: landed now, landed after, duty saving, saving as a share of CIF. It answers before any input is touched.
4. **Three-fact strip.** 97% / 90.7% / $33 bn, each one sentence. This is the section a journalist screenshots.
5. **The calculator.** Left column: FOB, freight, insurance, product line, the two duty rates, destination VAT, CBAM, and a slider for how much of the saving goes to the buyer. Right column: the readout, in a fixed order, ending on the saving and the two headroom figures.
6. **Working strip.** Seven numbered steps, every substitution printed with the numbers in it. A closed-form check line at the bottom proves the step-by-step total.
7. **Duty ladder table.** Nine product lines, EU duty today, duty under the FTA, the basis (day one / years 3 and 5 / quota), and what is still payable. Rows are click-to-load into the calculator.
8. **Schedule ladder.** Three cards: 90.7% day one, 2.9% over three and five years, 6% partial or quota.
9. **Warning band.** Signed is not in force; CBAM survives; a preference needs a claim.
10. **FAQ.** Six `<details>`, first open.
11. **Sources, with dates.** Four numbered sources plus the "what this page is" disclaimer.

## Data table

| Column | Values used | Source | Date |
|---|---|---|---|
| EU tariff lines getting preference | 97% | HT explainer, 16 Dec 2026 | 16 Dec 2026 |
| Share of India's export value covered | 99.5% | HT explainer, 16 Dec 2026 | 16 Dec 2026 |
| Covered export value at zero on day one | 90.7% | HT explainer, 16 Dec 2026 | 16 Dec 2026 |
| Phased over 3 and 5 years | 2.9% | HT explainer, 16 Dec 2026 | 16 Dec 2026 |
| Partial or quota | 6% | HT explainer, 16 Dec 2026 | 16 Dec 2026 |
| Exports now facing 4–26% duty entering duty-free | ~$33 bn | HT explainer, 16 Dec 2026 | 16 Dec 2026 |
| EU duty, textiles and apparel | up to 12% → 0 | HT explainer, 16 Dec 2026 | 16 Dec 2026 |
| EU duty, leather and footwear | up to 17% → 0 | HT explainer, 16 Dec 2026 | 16 Dec 2026 |
| EU duty, chemicals | up to 22% → 0 | Council of the EU press release | 9 Dec 2026 |
| Marine tariff lines duty-free | 94% of lines → 0 | HT explainer, 16 Dec 2026 | 16 Dec 2026 |
| India's share of EU goods imports | 1.5% of $6.5 trillion | HT explainer, 16 Dec 2026 | 16 Dec 2026 |
| India-side concessions (context only) | cars 110%→10% inside 250,000 units/yr; machinery 44%→0; pharma 11%→0; wine 150%→20–30%; spirits →40% | Council of the EU press release | 9 Dec 2026 |
| Signing date and place | 16 December 2026, Brussels | Council of the EU press release | 9 Dec 2026 |
| Standard VAT, 12 member states | 19–25% | European Commission VAT rates table | checked at build |

**Not used, deliberately.** Plastics/rubber, gems and jewellery, sports goods and toys are named in the day-one group but no rate is published in the explainer. The calculator lists them, leaves the rate field empty, and says "enter from the tariff text". A prefilled guess would be the one error an exporter cannot forgive.

## Copy blocks

- **H1:** What the India–EU FTA is worth on *one* shipment
- **Subhead:** India and the EU signed the free trade agreement on 16 December 2026. Duties on 90.7% of India's covered exports go to zero when it enters into force — which is not today. Put one consignment in and this prices it twice.
- **Quotable line (the one a journalist lifts):** "Duties on 90.7% of India's covered exports go to zero on day one, but the saving on a 12% textile line is 14.28%, not 12% — because EU import VAT is charged on the duty you no longer pay."
- **Second quotable:** "A zero tariff is not a zero cost: CBAM still applies to steel and aluminium after the duty disappears."
- **CTA:** one, and only one — *Get a free visibility audit of the page that will carry this calculator* → skmtools enquiry form.
- **Disclaimer:** what the page is not (customs advice, classification, origin confirmation).

## SEO

- **Title (formula `Target Keyword | Benefit or Searcher's Outcome`):** India-EU FTA Landed Cost Calculator | Price Your Shipment Before and After the Duty Cut
- **Meta description (152 chars):** Signed 16 December 2026. Price one export shipment to the EU at today's duty and at the FTA rate — CIF, duty, VAT, CBAM, and the saving, printed line by line.
- **H1 keyword:** India–EU FTA landed cost
- **URL:** `/india-eu-fta-landed-cost-calculator/`
- **Compact keywords:** `india eu fta duty list` · `eu duty on indian textiles after fta` · `india eu fta leather footwear duty zero` · `landed cost calculator india eu` · `india eu fta when does it come into force` · `eu duty on indian shrimp 2027`
  - Demand evidence: no volume figure was obtained for this run. The keyword set is built from the question shapes the coverage implies, not from a measured volume. Treat it as unmeasured until Search Console or a keyword tool reports on it.

## Schema

`WebApplication` (the calculator) + `FAQPage` (the six questions) + `Article` (the dated record), and a `Dataset` wrapper around the duty ladder with `temporalCoverage: 2026-12-16/` and a `variableMeasured` entry per rate. `datePublished` 2026-12-17, `dateModified` on every refresh. `isAccessibleForFree: true`.

## Internal links (money pages)

| Anchor | Target | Why |
|---|---|---|
| "US tariff landed-cost calculator" | `/us-tariff-landed-cost-calculator/` | the sibling engine; a reader pricing one market prices the other |
| "Free visibility audit" | skmtools enquiry | the only CTA |
| "India's pincode and GST directory" | digipincode-india | exporter-adjacent paperwork, high page volume |
| "Air quality where your factory is" | airqualitynearme | only if the reader came from a CBAM query |

## Outreach list (named, with why)

| Who | Why they would cite it | Angle |
|---|---|---|
| **Hindustan Times — HT Explainers desk** | they published the coverage figures on 16 Dec; the calculator is the next step for their readers | "we turned your 90.7% into a per-shipment number" |
| **The Hindu — business desk** | covered the Council authorisation on 10 Dec | the entry-into-force clock plus a worked shipment |
| **Economic Times — Trade & Policy** | runs exporter-facing duty coverage weekly | the 14.28% vs 12% distinction is a clean explainer hook |
| **Business Standard — Economy** | data-led trade desk | the $33 bn day-one pot, priced per consignment |
| **FIEO (Federation of Indian Export Organisations)** | member circulars go to exactly this reader | offer it as a free member tool, no cost to them |
| **DGFT / Commerce Ministry trade portal watchers** | the official schedule will be published there | the page is a stopgap until the schedule lands; cite it as such |
| **Taxscan / Taxmann indirect-tax newsletters** | they explain customs arithmetic to practitioners | the VAT-on-duty step is the practitioner's blind spot |
| **Marine Products Export Development Authority (MPEDA)** | shrimp exporters are the loudest duty story in the deal | 94% of marine lines, priced on one container |
| **AEPC (Apparel Export Promotion Council)** | textiles is the single largest day-one winner | 12% → 0, and the 14.28% total |
| **CLE (Council for Leather Exports)** | 17% is the largest rate cut on the list | one shipment, one number |
| **Small exporter YouTube channels (e.g. import-export explainer channels)** | they need a live tool on screen | screen-record the calculator |

## Build notes

- Single file, no build step, no framework, no external data. Fonts are the only network request and the page is fully legible without them.
- `noindex, nofollow` on the staging copy.
- The engine is 60 lines of vanilla JS; the arithmetic is duplicated as a closed form at the bottom of the working strip so a wrong result is visible, not silent.
