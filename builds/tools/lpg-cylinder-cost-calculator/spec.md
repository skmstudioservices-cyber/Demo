# Build spec — LPG Cylinder Cost Calculator

**Concept (Notion card):** LPG cylinder price board — the 1 December revision across 11 cities
**Score:** 38/45 · **Tier:** T3 recurring · **Verdict:** SHIP NOW · **Window:** 365 days
**Card due date:** 1 December 2026 · **Publish by:** 2 December 2026 · **Hard stop:** 31 December 2026
**Build type:** `tools` (it computes) · **Slug:** `lpg-cylinder-cost-calculator`
**Source trend:** https://www.jagranjosh.com/general-knowledge/lpg-cylinder-new-rules-from-december-2026-changes-citywise-rates-booking-delivery-refilling-revisions-1820014120-1
**Prototype:** `builds/tools/lpg-cylinder-cost-calculator/index.html`

---

## 1. What this page is, in one sentence

A dated, city-wise LPG price board that also carries the number nobody else prints — the ₹325.24 gap between what a domestic cylinder costs to supply and what it sells for — and turns both into a household's annual gas bill.

**The forced connection:** this works because a gas-agency near-me property can credibly claim the only city-wise cylinder board that carries the under-recovery number, not just the retail rate.

---

## 2. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 0 | Masthead | Kicker "LPG · Domestic & commercial · 11 cities", a visible **"Rates last checked 29 Nov 2026 · 18:00 IST"** stamp, H1, dek | The date stamp is the trust device. A price page without one is worthless after 1 December. |
| 1 | Clock strip (4 cells) | Days since the 7 June 2026 revision · days to the 1 December revision · ₹325.24 gap · ₹370 December under-recovery forecast | Above the fold: the four numbers that make the page quotable. |
| 2 | Calculator | City select (11) · cylinders per month · general / PMUY toggle → 6–8 output cells + a check line | The computation. The check line prints the arithmetic identity so a reader can audit it. |
| 3 | City board | 11 rows × 7 columns, incl. two computed columns (₹/kg domestic, ₹/kg commercial) and the commercial multiple | The reference table. This is the part journalists screenshot. |
| 4 | Timeline | 7 Jun 2026 → 31 Oct → 1 Nov → 13 Nov → 30 Nov → 1 Dec | Shows the price is frozen, not merely low. |
| 5 | Under-recovery ladder | Sep ₹184 · Oct ₹229 · Nov ₹309 · Dec ₹370, as scaled bars | The trend line that turns a price page into a story. |
| 6 | Method & sources | Every formula, every source with its date, and three explicit limits | E-E-A-T and AI-answer extraction. |
| 7 | FAQ | 5 questions in `<details>` blocks | Captures the "will the price change" query directly. |
| 8 | Footer | Date, sources, "not a price guarantee" | Safety. |

**Mobile:** the calculator stacks at 840px; the table scrolls horizontally inside `.tw`; the clock strip reflows to 2×2 then 1×4. Nothing clips.

---

## 3. The data table

### 3a. City rates (published)

| Column | Values (₹) | Source | Date |
|---|---|---|---|
| City | Delhi, Mumbai, Kolkata, Chennai, Jaipur, Gurgaon, Noida, Bengaluru, Hyderabad, Lucknow, Patna | — | — |
| Domestic 14.2 kg | 942.00 · 941.50 · 968.00 · 957.50 · 945.50 · 950.50 · 939.50 · 944.50 · 994.00 · 979.50 · 1,031.50 | Jagran Josh city table | first published 25 Nov 2026, updated 29 Nov 2026 |
| Commercial 19 kg | 2,820.00 · 2,775.00 · 2,971.00 · 2,994.50 · 2,847.00 · 2,838.00 · 2,820.00 · 2,909.00 · 3,081.00 · 2,942.00 · 3,117.50 | Jagran Josh city table | same |

Cross-checked against Moneycontrol Hindi (29 Nov 2026) and Goodreturns (29 Nov 2026), which agree on Delhi ₹942, Mumbai ₹941.50, Kolkata ₹968, Chennai ₹957.50, Patna ₹1,031.50, Noida ₹939.50, Gurugram ₹950.50. Moneycontrol also lists Chandigarh ₹951.50, Bhubaneswar ₹968 and Thiruvananthapuram ₹951 — **not used**, because the commercial rate for those three is not published in the same table and a half-filled row is worse than an absent one.

### 3b. Computed columns (do not type these; derive them)

| Column | Formula | Worked example (Delhi) |
|---|---|---|
| ₹ / kg domestic | `P ÷ 14.2` | 942 ÷ 14.2 = **66.34** |
| ₹ / kg commercial | `P_c ÷ 19` | 2,820 ÷ 19 = **148.42** |
| Commercial multiple | `(P_c ÷ 19) ÷ (P ÷ 14.2)` | 148.42 ÷ 66.34 = **2.24×** |
| vs cheapest | `P − 939.50` (Noida) | 942 − 939.50 = **+₹2.50** |

### 3c. The gap and under-recovery series

| Figure | Value | Source | Date |
|---|---|---|---|
| Delhi domestic supply cost | ₹1,267.24 | IOCL post, reported by Financial Express | 13 Nov 2026 (reported 18 Nov 2026) |
| Delhi retail price | ₹942.00 | Jagran Josh | 29 Nov 2026 |
| Gap borne by government | ₹325.24 | derived: 1,267.24 − 942 | as above |
| PMUY transfer per cylinder | ₹300 | Financial Express | 18 Nov 2026 |
| PMUY effective price, Delhi | ₹642 | Financial Express | 18 Nov 2026 |
| Total support, PMUY household | ₹625.24 | derived: 325.24 + 300 | as above |
| Under-recovery Sep 2026 | ₹184 / cylinder | IOCL Director (Finance) Anuj Jain, analyst call; The Hindu BusinessLine | 31 Oct 2026 |
| Under-recovery Oct 2026 | ₹229 / cylinder | same | 31 Oct 2026 |
| Under-recovery Nov 2026 | ₹309 / cylinder | same | 31 Oct 2026 |
| Under-recovery Dec 2026 (forecast) | ₹370 / cylinder | same | 31 Oct 2026 |
| Saudi CP | $756 / tonne | same | 31 Oct 2026 |
| Last domestic revision | 7 June 2026 | Moneycontrol Hindi | 29 Nov 2026 |
| 19 kg Delhi, 1 Nov increase | +₹10 to ₹2,820 | Emitrawala | 1 Nov 2026 |
| Cumulative OMC LPG under-recovery | ₹67,888.91 crore as of 30 Sep 2026 | Financial Express | 18 Nov 2026 |

**Do not print the Goodreturns "over ₹1,600 import-linked cost" line.** It is a different measure from IOCL's ₹1,267.24 supply cost and printing both in one page invites a contradiction the page cannot defend.

---

## 4. Copy blocks

**H1 (headline):** The ₹325 gap in your kitchen

**Subhead (dek):** A 14.2 kg domestic cylinder costs ₹1,267.24 to supply in Delhi and sells for ₹942. The government absorbs the difference. Here is what that means for one household's year — and what the 1 December revision can change.

**The quotable line** (put it in the pull quote and in the outreach email verbatim):
> A kilogram of cooking gas costs ₹66.34 in a domestic cylinder in Delhi and ₹148.42 in a commercial one — the same gas, 2.24 times the price.

**Second quotable line:**
> The domestic cylinder price has not moved for 176 days. The commercial cylinder has moved every month.

**Primary CTA:** Find the gas agency nearest to you → `/gas-agency-near-me/` (or the property's city page)
**Secondary CTA:** Check the December rate before you book — see the board (in-page anchor `#board`)

**Micro-copy under the calculator:** "Every figure below is computed from the November 2026 published rate for that city — no projections are mixed in."

**Safety line (must stay):** "The ₹300 is a PMUY subsidy, not a price cut — it does not apply to every household, and it arrives after the purchase, in the bank account."

---

## 5. SEO

**Title (formula: `Target Keyword | Benefit or Searcher's Outcome`):**
`LPG Cylinder Price Calculator 2026 | Your Annual Gas Bill, City by City`
(58 characters.)

**Meta description (154 characters):**
`Work out your yearly LPG bill for 11 cities, the ₹325.24 gap between supply cost and retail price, and what the 1 December 2026 revision could add.`

**URL:** `/lpg-cylinder-cost-calculator/` on the gas-agency property; `/builds/tools/lpg-cylinder-cost-calculator/` on the hub.

**Compact keywords this page targets:**

| Keyword | Demand evidence | Source + date |
|---|---|---|
| lpg cylinder price today | Attention signal: Moneycontrol Hindi runs a daily LPG price page; NDTV, Goodreturns and Jagran Josh all published "1 December" LPG explainers between 24 and 29 Nov 2026 | Card evidence, 29 Nov 2026. No third-party volume figure was available for this build — **none is printed** |
| gas cylinder rate delhi | same | same |
| lpg price 1 december 2026 | Four outlets published this exact query shape within 5 days | Jagran Josh 25/29 Nov 2026; Goodreturns 29 Nov 2026; Moneycontrol Hindi 29 Nov 2026; Wellthrise 19 Nov 2026 |
| domestic 14.2 kg cylinder price | Same city tables | Jagran Josh 29 Nov 2026 |
| commercial 19 kg cylinder price | Same | Jagran Josh 29 Nov 2026 |
| indane cylinder price today | Brand query on the same table | Goodreturns 29 Nov 2026 |
| lpg subsidy 300 pmuy | Financial Express explains the ₹300 in the same article | 18 Nov 2026 |
| lpg cylinder cost per kg | **New, uncontested.** No Indian outlet publishes a ₹/kg column | Computed here |

**Search-volume policy:** no volume figure is printed anywhere on this page or in this spec. None could be attributed to a named source with a date at build time. The owner should pull the real numbers from Search Console once the page is live for 14 days.

---

## 6. Schema markup

Two blocks. `FAQPage` and `Dataset` — not `Product`, because there is no product being sold and a fake offer would be a lie to the crawler.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type":"Question","name":"Will the domestic cylinder price change on 1 December 2026?","acceptedAnswer":{"@type":"Answer","text":"No change had been announced as of 29 November 2026. The OMCs review LPG prices on the first of every month; the domestic 14.2 kg price has held at ₹942 in Delhi since 7 June 2026."}},
        {"@type":"Question","name":"Why is a commercial LPG cylinder more expensive per kilogram?","acceptedAnswer":{"@type":"Answer","text":"The 19 kg commercial rate is a monthly pass-through of the international benchmark, so it rises with Aramco. The 14.2 kg domestic rate is held down and the shortfall booked as under-recovery. In Delhi that is ₹148.42 per kg commercial against ₹66.34 per kg domestic, 2.24 times as much."}},
        {"@type":"Question","name":"Is the ₹300 LPG subsidy a price cut?","acceptedAnswer":{"@type":"Answer","text":"No. It is a transfer to eligible PMUY beneficiaries, credited to the bank account after purchase, and it does not apply to general-category households. In Delhi it takes the effective price from ₹942 to ₹642 for an eligible household."}},
        {"@type":"Question","name":"What is the ₹325.24 LPG gap?","acceptedAnswer":{"@type":"Answer","text":"It is the difference between the ₹1,267.24 IOCL says a Delhi domestic cylinder cost to supply on 13 November 2026 and the ₹942 retail price. The government bears it."}},
        {"@type":"Question","name":"Does this calculator use December 2026 prices?","acceptedAnswer":{"@type":"Answer","text":"No. Every rate is the November 2026 published rate, stamped 29 November 2026, and the page is out of date until it is refreshed."}}
      ]
    },
    {
      "@type": "Dataset",
      "name": "LPG cylinder prices, 11 Indian cities, November 2026",
      "description": "Domestic 14.2 kg and commercial 19 kg LPG cylinder retail prices for 11 Indian cities, with computed cost per kilogram and the Delhi supply-cost gap.",
      "temporalCoverage": "2026-11",
      "dateModified": "2026-11-29",
      "creator": {"@type": "Organization", "name": "SKM Studio Network"},
      "isBasedOn": "https://www.jagranjosh.com/general-knowledge/lpg-cylinder-new-rules-from-december-2026-changes-citywise-rates-booking-delivery-refilling-revisions-1820014120-1",
      "variableMeasured": ["Domestic LPG price per 14.2 kg cylinder","Commercial LPG price per 19 kg cylinder","Cost per kilogram","Supply cost minus retail price"]
    }
  ]
}
```

**Also on the production page:** `<link rel="canonical">`, an `llms.txt` line for the property, and the page added to the sitemap. The staging hub copy keeps `noindex, nofollow`.

---

## 7. Internal links

| Direction | Target | Anchor text |
|---|---|---|
| Out from this page | `/gas-agency-near-me/` | "Find the gas agency nearest to you" |
| Out | City page for the selected city (Delhi, Mumbai, Patna …) | "LPG agencies in {city}" |
| Out | `/petrolpumpsnearme` sibling property, if linked | "Petrol and diesel prices today" |
| In to this page | The gas-agency city pages (11 of them) | "LPG cylinder price in {city}" |
| In | The monthly "LPG price" post, refreshed on the 1st | "the full city board" |

The link that matters most: **every city page on the gas-agency property should link here with the city name in the anchor.** That is 11 internal links pointing at one commercial page.

---

## 8. Outreach list

Named, with the reason each one would care. Send the ₹66.34 vs ₹148.42 line, not the whole page.

| Who | Why they would cite it | How to pitch |
|---|---|---|
| **Moneycontrol Hindi** (hindi.moneycontrol.com) | Runs a daily LPG price page; has already published the ₹325.24 gap and the ₹642 PMUY figure | Send the per-kg table. They have the gap but not the ₹/kg column. |
| **Goodreturns** (goodreturns.in) | Published the 1 December preview on 29 Nov 2026 | Send the 11-city board with the computed columns; offer the December refresh on the 1st. |
| **Jagran Josh** | Published the source city table on 25 Nov 2026 and updated it on 29 Nov | Offer the per-kg analysis of their own table. Flattering and true. |
| **Financial Express** (Saurav Anand) | Wrote the ₹325.24 / ₹642 story on 18 Nov 2026 | Send the household-year arithmetic: ₹3,902.88 general, ₹7,502.88 PMUY. |
| **The Hindu BusinessLine** (Rishi Ranjan Kala) | Broke the ₹309 → ₹370 under-recovery forecast on 31 Oct 2026 | Send the ladder visual and the December refresh offer. |
| **ThePrint** (economy desk) | Ran the ₹570 crore/day OMC loss story on 3 Nov 2026 | The under-recovery ladder is their story in one image. |
| **r/india**, **r/bangalore**, **r/delhi**, **r/IndiaInvestments** | Recurring "why is my cylinder price different in my city" threads | Answer the thread with the table, not a link drop. Post the ₹/kg insight as the comment body. |
| **Personal-finance newsletters** — Wint Wealth, Basis, Ditto (insurance), Fee-only India | All run monthly "what changed on the 1st" issues | Offer a standing 1st-of-month line: "domestic ₹X, commercial ₹Y, gap ₹Z". |
| **Small niche bloggers** — gas agency review blogs, kitchen-budget and tiffin-service blogs, small-restaurant costing blogs | The commercial ₹/kg number is their operating cost | The 19 kg column is written for them. |
| **Consumer-voice forums** — Akosha/LocalCircles style complaint boards | Price disputes with distributors | The "rates vary by distributor" limit line makes the page citable there. |

**Do not pitch:** any outlet running a "petrol price hike tomorrow" rumour. This page's whole value is that it does not forecast a price it cannot source.

---

## 9. What must be refreshed, and when

| Trigger | Action |
|---|---|
| 1 December 2026, ~06:00 IST | Update the 11 domestic + 11 commercial rates from the OMC/agency pages. Re-stamp "last checked". Update the frozen-day counter. |
| 1st of every month thereafter | Same refresh. This is a 20-minute job and it is the whole reason the page keeps ranking. |
| Any IOCL statement on supply cost | Update ₹1,267.24 and the gap. |
| Any PMUY rate change | Update the ₹300. |
| 1 January 2027 | Check whether the December under-recovery forecast of ₹370 was met; if so, add it as an actual. |
