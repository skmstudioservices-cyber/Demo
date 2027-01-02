# Build spec — Crude oil price per litre and import bill board

- **Slug:** `crude-per-litre-import-board`
- **Type:** tools (calculator)
- **Concept (Notion card):** Brent at $90.33 and the rupee at 93.90 on the first morning of 2027 — the ₹ per litre and import-cost board (NEW NICHE: fuel)
- **Notion card:** https://app.notion.com/p/447d732a925f8127846dd10ac9ef0145
- **Tier:** T0 breaking · **Score:** 37/45 · **Verdict:** BUILD NEXT
- **Source trend:** https://fuelprice.co.in/news/brent-90-india-fuel-prices-january-2027 (2 Jan 2027)
- **Window:** 5 days · **Publish by:** 2027-01-05 · **Hard stop:** 2027-01-07
- **Target site:** NEW NICHE — fuel. No portfolio site has standing on crude prices; see "Where it lands" below.
- **Built:** 2027-01-02

## 1. Page structure, section by section

| # | Section | What is on it | Why it is there |
|---|---|---|---|
| 0 | Top bar | `SKM LAB · pre-deploy build` + `staging · noindex` chip | Hub convention. The noindex stays until Dev promotes it. |
| 1 | Hero | Kicker `Brent $90.33 · rupee 93.56 · 1–2 January 2027`; H1 `₹53.16`; subhead; four-cell fact strip (Brent, USD/INR, Delhi petrol, imports) each carrying its own source and date | The number is the headline. A journalist can quote the H1 without reading the page. |
| 2 | The board | Four inputs (Brent, USD/INR, imports, pump price), five preset chips, six outputs, a two-part split bar | The whole page is one calculator. Every output recomputes on input. |
| 3 | Substituted arithmetic | Live panel printing the numbers in the formula, line by line | Makes the page quotable and checkable by an AI answer engine. |
| 4 | What this is not | The no-hike-announced note, the 25 May 2026 last-change date, the ₹88,153 crore OMC loss | Kills the "petrol price will rise" misreading before a reader leaves with it. |
| 5 | Sensitivity ladder | Six Brent rows ($80 to $110) at today's rupee and imports, today's row highlighted | The second-most-shared table on fuel stories: "what if". |
| 6 | The arithmetic | The four formulas, the weights, the constants, and seven dated sources | Method paragraph — the AI-visibility block. |
| 7 | FAQ | Five questions in `<details>` | Matches the FAQPage schema exactly. |
| 8 | Self-test | 12 assertions run on load, pass count printed | Proof the page is not a mock-up. |
| 9 | Footer | Staging note | — |

## 2. The data table

Columns the page needs, and where each number comes from. Nothing on the page is printed without a row here.

| Column | Value used | Source | Source date | Type |
|---|---|---|---|---|
| Brent close, $/bbl | 90.33 (+7.13% on the day) | Associated Press via FuelPrice — https://fuelprice.co.in/news/brent-90-india-fuel-prices-january-2027 | 2026-12-31 close; reported 2027-01-02 | Reported settlement |
| Brent, second reading | ~90.20 | Reuters via MarketScreener | 2027-01-01 | Reported settlement |
| USD/INR close | 93.56 | PTI — https://www.ptinews.com/story/business/rupee-closes-first-trading-session-of-2027-down-10-paise-at-93-56-usd-on-crude-surge-geopolitical-tensions/4417392 | 2027-01-01 | Reported market close |
| USD/INR, prior close | 93.46 | PTI | 2026-12-31 | Reported market close |
| USD/INR, second reading | 93.55 | The Hindu BusinessLine — https://www.thehindubusinessline.com/markets/forex/rupee-starts-2027-on-the-defensive-slips-to-9355-on-oil-and-dollar-worries/article71879805.ece | 2027-01-01 | Reported market close |
| Delhi petrol, ₹/litre | 102.12 | PPAC listing via FuelPrice | 2027-01-01 | Official listing |
| Delhi diesel, ₹/litre | 95.20 | PPAC listing via FuelPrice | 2027-01-01 | Official listing |
| India crude imports, million bbl/day | 5.06 (Dec 2026, +2.1% m/m) | Indian Express — https://indianexpress.com/article/business/india-crude-oil-imports-december-russian-discounts-hormuz-attacks-11030154/ | 2027-01-02 | Reported, customs/analytics |
| India crude imports, 2026 average | 5.03 million bpd | Kpler via Financial Express — https://www.financialexpress.com/policy/economy/russian-oil-tops-total-gulf-supplies-to-india-in-2026/4423955/ | 2027-01-01 | Third-party estimate |
| Crude import bill, Apr–Nov FY27 | $126.4 bn (8 months, FY27) vs $125.8 bn whole of FY26 | Financial Express — https://www.financialexpress.com/policy/economy/oil-import-bill-surge-puts-reserve-building-in-spotlight/4422396/ | 2026-12-30 | Reported, PPAC |
| OMC loss on petrol + diesel, Apr–Nov 2026 | ₹88,153 crore | News Lane — https://newslane.in/business/oil-price-jumps-december-31-2026-brent-89-trump-iran-strikes-petrol-diesel-lpg-price-india/ | 2026-12-31 | Reported |
| Crude import bill, FY 2025-26 | ₹10,92,248 crore on 245.8 MMT, $68.49/bbl avg | PPAC Ready Reckoner FY 2025-26 — https://ppac.gov.in/download.php?file=rep_studies%2F1784899305_The_PPAC_Ready_Reckoner_FY_2025%E2%80%9326_Final.pdf | FY 2025-26 | Official |
| Litres per barrel | 158.987294928 | Constant (1 bbl = 158.987 L) | — | Constant |
| Last retail price change | 25 May 2026 | News Lane, 31 Dec 2026 | 2026-12-31 | Reported |

**Not printed, on purpose:** any search-volume figure. No Search Console pull was made for this run and no third-party volume number was found, so the page carries no demand claim.

## 3. Copy blocks

**Headline (H1, the hero number):** `₹53.16`

**Subhead:** of every litre of petrol is the crude oil itself — at Brent's 31 December close of $90.33 a barrel and a rupee that closed 2026 at ₹93.56 to the dollar. Type in either number and this board recomputes the litre, the share of the pump price, and what India pays a day.

**Standfirst:** A barrel is 158.987 litres. Everything below is that one conversion, applied to the four numbers that were published on 31 December 2026 and 1 January 2027.

**The quotable line (for a journalist or an AI answer):**
> Brent closed 2026 at $90.33 a barrel. At the rupee's 1 January close of ₹93.56, that is ₹53.16 of crude in every litre of petrol — 52.1% of Delhi's ₹102.12 pump price — and ₹4,276 crore a day of national import bill.

**Honesty block:** What this is not. Brent is an input cost, not a pump-price notice. No petrol or diesel price change had been announced on 1 or 2 January 2027.

**Call to action (staging):** the board's inputs stay on screen; the CTA is the email capture described in section 6.

**SEO title (Target Keyword | Benefit or Searcher's Outcome):**
`Crude oil price per litre — what Brent at $90.33 puts into every litre | SKM Lab`

**Meta description (155 char target):**
`Brent closed 2026 at $90.33 a barrel and the rupee at ₹93.56. Enter both: this board prints the crude cost inside one litre (₹53.16), its share of the Delhi petrol price (52.1%), and India's crude import bill per day (₹4,276 crore).`

**H1 alternative for the promoted page:** `How much crude is in a litre of petrol? ₹53.16, at Brent $90.33`

## 4. Schema markup

Four blocks, all in the prototype already:

1. `WebApplication` — `UtilitiesApplication`, free offer, `about` names the computation.
2. `FAQPage` — the five questions below, verbatim with the answers on the page.
3. `Dataset` — the four input series, `datePublished` 2027-01-02, with the four citations named.
4. `BreadcrumbList` — SKM Lab → Builds → this page.

On promotion add `datePublished` and `dateModified` to the WebApplication block, and a `citation` array carrying the seven URLs in section 6.

## 5. Internal links (and the money question)

The card's own line is blunt: *petrolpumpsnearme answers a place question and has no standing on price. No money page.* That is still true on 2 January 2027, so this build is a link-and-traffic asset, not a purchase-intent page. Route it honestly:

| Link | Where it goes | Anchor text | Role |
|---|---|---|---|
| Nearest pump | `petrolpumpsnearme` city pages | "petrol pumps near me" | The one place-intent exit the page has. Add a "find the pump nearest you" strip under the calculator. |
| CNG equivalent | `cngpumpsnearme` | "CNG price per kg today" | Same audience, second surface. |
| Sibling build | `/builds/tools/pump-price-gap-calculator/` | "the state-run vs private pump gap" | The gap calculator; the natural next click. |
| Sibling build | `/builds/tools/pump-pass-through-clock/` | "how long Brent's slide takes to reach the pump" | The pass-through clock; the same arithmetic, other direction. |
| Sibling build | `/builds/tools/petrol-price-cut-threshold/` | "how far Brent must fall before a cut is possible" | The threshold test. |
| Alert capture | `/alerts/pump-price/` (to build) | "tell me when the pump price moves" | The only money-shaped exit: an email list on a 5-million-buyer topic. |

**Money layer.** No affiliate, no lead-gen form, no directory listing earns on this page today. Two things can be built on the same data in a week: (a) a "tell me when the pump price moves" alert list, which is a genuine purchase-intent list for fuel cards and fleet accounts; (b) a fleet-cost block sold to transporters as a monthly import-cost brief. Neither should be on this page until the traffic shows.

## 6. Named outreach list

| Who | Why they would care | The one line to send |
|---|---|---|
| **News Lane** (newslane.in, Rajat Khurana) | Already publishing its own "₹280 crore a day" import estimate on this exact story (31 Dec 2026). | "You put the import cost at ₹280 crore a day; at 5.06 million bpd and ₹93.56 the board puts it at ₹4,276 crore a day. Here is the arithmetic, and it is a live calculator." |
| **FuelPrice.co.in** (Akash Gupta) | Runs the story that is this build's source trend and a live fuel-price hub. | "Your 2 January piece has the four numbers; the board turns them into ₹ per litre and ₹ per day. Embed it, or link it." |
| **BusinessToday** (auto/fuel desk) | Ran the pump-buffer explainer on 2 January 2027 with the same ₹102.12 figure. | "The ₹102.12 buffer, priced: 52.1% of that litre is crude." |
| **The Hindu BusinessLine** (forex desk) | Reported the rupee's 93.55 close on 1 January. | "Your rupee close, turned into ₹0.59 a litre per dollar of Brent." |
| **Kotak Neo** (market commentary) | Published the "what renewed strikes mean for petrol" explainer, 2 Jan 2027. | "A number for the section you called 'limited scope for reductions'." |
| **r/IndiaInvestments** and **r/IndiaTax** | Rupee and import-bill threads; the petrol-price question recurs weekly. | Post the board, not a link dump: the arithmetic is the post. |
| **Team-BHP** (fuel economy subforum) | The one Indian forum where a per-litre crude figure is welcome. | "What actually makes up your ₹102.12." |
| **PPAC / Ministry of Petroleum** (data desk) | The page cites their 1 January listing; a correction request is a relationship. | "We publish your 1 January Delhi rates daily; here is the derived figure, please correct it if it is wrong." |

## 7. Weights and the formula (what the prototype computes)

```
crude ₹ per litre    = Brent × USD/INR ÷ 158.987
barrel in rupees     = Brent × USD/INR
share of the pump    = crude ₹ per litre ÷ Delhi petrol price × 100
import bill ₹ crore  = imports (million bbl/day) × 1,000,000 × Brent × USD/INR ÷ 10,000,000
₹ per litre per $1   = USD/INR ÷ 158.987
import bill per year = import bill per day × 365
```

Every input has weight **1.0** and enters multiplicatively; there is no blend or index. Constants: 158.987 litres per barrel, 10,000,000 rupees per crore, 365 days.

**Sample run (the page's own defaults):** Brent $90.33, USD/INR 93.56, imports 5.06 million bbl/day, Delhi petrol ₹102.12.

- crude = 90.33 × 93.56 ÷ 158.987 = **₹53.16/L**
- share = 53.1569 ÷ 102.12 × 100 = **52.1%**
- import bill = 5.06 × 1,000,000 × 90.33 × 93.56 ÷ 10,000,000 = **₹4,276.35 crore a day** → × 365 = **₹15.61 lakh crore a year**
- per $1/bbl = 93.56 ÷ 158.987 = **₹0.59/L**; per day 5.06 × 93.56 ÷ 10 = **₹47.34 crore**; per year **₹17,280 crore**
- 12 of 12 self-test assertions pass (reproduced in Node, 2 January 2027)

## 8. Routing after build

| Job | Agent | Why |
|---|---|---|
| Refresh Brent, USD/INR, PPAC Delhi rates and December import volume daily until 7 January, then weekly | **Data Collector** | The four inputs are the whole page; one stale input makes the H1 wrong. |
| Take the look into the fuel site's layout and rebuild the split bar + ladder in the site's own stack | **Design** | The design is captured at `designs/layouts/crude-per-litre-import-board/`. |
| Publish, schema, sitemap, remove noindex, wire the alert capture | **Dev** | Nothing on the hub is indexed by design. |
| Second outreach pass to News Lane and FuelPrice after publish | **Big Boss** | Writer job, but the list is short and the window is 5 days. |

## 9. Risk line

The move is tied to the US–Israel strikes on Iran. Use the price, never the casualties: no death, no conflict imagery, no "war profiteering" framing. Brent is an input cost, not a pump-price notice — the page must say plainly that no hike has been announced, on every build. Attribute every settlement price to the outlet that printed it, and never restate a round number as a fact.
