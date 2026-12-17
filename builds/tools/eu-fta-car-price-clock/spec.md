# Build spec — The EU FTA price clock

**Slug:** `eu-fta-car-price-clock` · **Type:** tools (calculator) · **Tier:** T0 · **Score:** 40/45 · **Verdict:** SHIP NOW
**Target site:** skmtools · **Target path:** `/eu-fta-car-price-clock/` · **Hub (staging):** https://skm-lab.pages.dev/builds/tools/eu-fta-car-price-clock/
**Publish by:** 19 December 2026 · **Hard stop:** 15 April 2027 (when entry-into-force timing firms up and the numbers need a refresh)
**Source trend:** https://apnews.com/article/eu-india-trade-agreement-brussels-modi-summit-6e79f355bb60a90d8f9b063a723c5b0c (16 Dec 2026)
**Notion card:** https://app.notion.com/p/439d732a925f81839b92eb2720f1167b

---

## 1. What this page is

A calculator that answers one question the news coverage does not: **"the duty falls from 110% to 10% — so what does that do to the price of one car, and when?"**

Every outlet on 16 December reported the headline range. None of them published the ladder. The ladder exists in the official schedule (Annex 2-A, TRQ Cars), it is arithmetic, and it produces a number per year. That is the whole asset: not an explainer, a clock.

The page computes, for a CIF value the reader enters:

1. the assessable value at an Indian port (CIF in rupees + 1% landing charge),
2. customs duty today (110% above the US$40,000 CIF line, 77% below it),
3. IGST on the duty-inclusive value (40% / 18% / 5%),
4. the same three lines for each year of the schedule, and
5. the saving against today, in rupees and as a share of the landed cost.

It also computes the wine cliff — one step, after seven years — because the card was written on two products and wine is the case where the duty cut exceeds the product's own price.

## 2. The formula

```
CIF_inr      = CIF_eur × FX
AV           = CIF_inr × 1.01                        (1% landing charge)
duty(y)      = AV × d(y)
IGST         = (AV + duty) × g                       (g = 0.40 / 0.18 / 0.05)
landed(y)    = AV + duty(y) + IGST(y)
saving(y)    = landed(0) − landed(y)
```

`d(0)` = today's customs duty = 1.10 when CIF_inr > ₹36,83,200 (US$40,000 at ₹92.08), else 0.77.
`d(y)` for y = 1…5 is the in-quota rate from the schedule (see §3), and is flat at 10% from year 5.
`d(y)` for a CIF below €15,000 stays at today's rate: the schedule gives no year-1 concession in that band.

**Wine:** `duty = CIF_eur × r`, with r = 1.50 today, then 0.30 (€2.50–€10) or 0.20 (above €10) after seven years; no concession below €2.50. Headroom = CIF × (1.50 − r).

**Weights.** The page has no weighted score. Every input enters multiplicatively: the CIF value scales every figure linearly; FX scales linearly; the duty rate enters the base that IGST is charged on, so one point of duty is worth 1.4 points of landed cost at the 40% IGST slab (1 + g). The IGST slab changes the size of the saving, never its direction.

**Worked sample (the page's default).** CIF €50,000, FX 98.5785 (ECB, 16 Dec 2026), IGST 40%, AIDC subsumed in the FTA rate.

| Line | Arithmetic | Result |
|---|---|---|
| CIF in rupees | 50,000 × 98.5785 | ₹49,29,000.00 |
| Assessable value | 49,29,000 × 1.01 | ₹49,78,290.00 |
| Duty today | 49,78,290 × 110% | ₹54,76,119.00 |
| IGST today | (49,78,290 + 54,76,119) × 40% | ₹41,81,763.60 |
| **Landed today** | 49,78,290 + 54,76,119 + 41,81,763.60 | **₹1,46,36,172.60** |
| Duty, year 1 | 49,78,290 × 30% | ₹14,93,487.00 |
| Landed, year 1 | 49,78,290 + 14,93,487 + 25,88,710.80 | ₹90,60,487.80 |
| Duty, year 5 | 49,78,290 × 10% | ₹4,97,829.00 |
| **Landed, year 5** | 49,78,290 + 4,97,829 + 21,90,447.60 | **₹76,66,566.60** |
| Saving, year 5 | 1,46,36,172.60 − 76,66,566.60 | ₹69,69,606.00 (47.62%) |
| Wine, €20 bottle | 20 × 150% → 20 × 20% | €30.00 → €4.00, headroom €26.00 |

## 3. The data table

| Column | Value / range | Source | Date |
|---|---|---|---|
| In-quota duty, year 1–5, CIF €15,000–35,000 | 35 · 28.75 · 22.50 · 16.25 · 10% | EU–India FTA Annex 2-A, TRQ Cars | 11 Sep 2026 |
| In-quota duty, year 1–5, CIF €35,000–50,000 | 30 · 25 · 20 · 15 · 10% | Annex 2-A, TRQ Cars | 11 Sep 2026 |
| In-quota duty, year 1–5, CIF above €50,000 | 30 · 25 · 20 · 15 · 10% | Annex 2-A, TRQ Cars | 11 Sep 2026 |
| CIF below €15,000 | No concession in year 1 | Annex 2-A, TRQ Cars | 11 Sep 2026 |
| Annual quota, ICE + HEV | 1,00,000 (Y1) → 1,60,000 (Y10) | Annex 2-A; Autocar India | 11 Sep 2026; 16 Dec 2026 |
| Quota split, year 1 | 34,000 / 33,000 / 33,000 across the three bands | Autocar India | 16 Dec 2026 |
| Quota, EU Council's figure | 2,50,000 a year — **disputed, print both** | Council of the EU | 9 Dec 2026 |
| Out-of-quota duty | 102.5% → 35% by year 10 | Annex 2-A, TRQ Cars | 11 Sep 2026 |
| EV / PHEV quota | Opens year 5 at 30%, 10% from year 10 | Annex 2-A; Autocar India | 11 Sep 2026; 16 Dec 2026 |
| Today's customs duty, CIF above US$40,000 | BCD 70% + AIDC 40% = 110 points | Union Budget 2025, eff. 2 Feb 2025 | 2 Feb 2025 |
| Today's customs duty, CIF up to US$40,000 | BCD 70% + SWS 10% of BCD ≈ 77 points | Union Budget 2025; GoMechanic guide | 1 Dec 2026 |
| IGST slabs | 40% / 18% / 5%; compensation cess abolished | GST 2.0, in force | 22 Sep 2025 |
| Landing charge | 1% of CIF | Customs valuation practice; GoMechanic guide | 1 Dec 2026 |
| Wine duty today | 150% | Council of the EU | 9 Dec 2026 |
| Wine after seven years | 30% (€2.50–€10), 20% (above €10), nothing below €2.50 | Economic Times; News18 | 16 Dec 2026 |
| Spirits / beer | 40% / 50% | Council of the EU | 9 Dec 2026 |
| Entry into force | Expected April–June 2027 | NDTV Profit | 16 Dec 2026 |
| Signature | Brussels, 16 Dec 2026 | Council of the EU; AP | 9 Dec 2026; 16 Dec 2026 |
| EUR/INR | 98.5785 | European Central Bank reference rate | 16 Dec 2026 |
| USD/INR (AIDC threshold only) | 92.08 | Market quote | 17 Dec 2026 |

## 4. Page structure, section by section

1. **Masthead.** Kicker (staging, skmtools, date), H1, dek, and a four-item byline strip: signed, in force, duty range, quota. The byline is the whole story in one line for anyone who reads nothing else.
2. **Hero.** Left: the landed cost at the port today, as a large figure, with duty and IGST beneath it. Right: year 5 landed cost, the saving, and year 1 landed cost. Three numbers, no scrolling.
3. **Controls.** CIF in euros, FX, IGST slab, four presets (€25k / €35k / €50k / €80k), reset, and the "worst reading" toggle that keeps AIDC on top of the FTA rate.
4. **The clock.** An SVG ladder of six bars (today, Y1…Y5), each labelled with its duty rate, its year and its calendar year, against a dashed line at today's landed cost. Then the full table: year, rate, duty, IGST, landed, saved.
5. **The arithmetic.** A monospace strip that prints the five lines for the current inputs — CIF, AV, duty, IGST, landed — plus the year-5 duty line. This is the section that earns the citation: a reader can check it by hand. Two cards beneath: duty+IGST as a share of landed cost, and what the first step alone is worth.
6. **Wine.** Its own control (bottle CIF in euros), a two-number output (duty today → duty after), the headroom, and a one-line band label that changes at €2.50 and €10. Three cards for €2 / €6 / €20 in the copy.
7. **Four things that decide the price.** Quota, start date, the AIDC question, pass-through. Each is a card with its own source and date.
8. **What this is not.** One note box: no price promise, not a quote, not advice.
9. **Sources.** A dated table, one row per number.
10. **FAQ.** Six questions as `<details>` — the searcher's own wording, answered in two or three sentences with the date attached.
11. **Footer.** Staging notice, noindex tag, and the live self-check line.

## 5. Copy blocks

**H1:** The EU FTA price clock: what a €50,000 car costs at the port, year by year

**Dek:** India and the EU signed a free trade agreement in Brussels on 16 December 2026. The duty on a European car does not fall on one day. It falls in five steps over five years, and each step is worth a different amount of money. This page does the arithmetic for one car.

**Quotable line (the one a journalist can lift):** "A €50,000 car imported into India pays ₹54.76 lakh in customs duty today. In year 5 of the India–EU schedule it pays ₹4.98 lakh — and the landed cost at the port falls from ₹1.46 crore to ₹76.67 lakh, if the car is inside the quota."

**Second quotable line:** "Wine does not step down, it drops once: on a €20 bottle the duty falls by €26 — more than the wine itself costs."

**Subhead for the ladder:** Duty falls in five steps. Price follows duty, not the signature.

**CTA (primary):** Run your own number — enter the CIF value of the car you are watching.
**CTA (secondary, money path):** What else is costing you clicks? → skmtools audit.

## 6. SEO

**Title formula:** `Target Keyword | Benefit or Searcher's Outcome`
**Title (58 chars):** `EU FTA car price in India | Duty 110% to 10%, year by year`

**Meta description (154 chars):** `The duty on a European car falls from 110% to 10% in five steps. Enter a CIF value and see the landed cost at the Indian port in every year of the EU FTA schedule.`

**Compact keywords** (from the card, unchanged):
`mercedes price after india eu fta` · `imported car price cut india eu deal` · `wine price after india eu fta` · `eu fta car duty 110 to 10` · `when will european cars get cheaper in india` · `imported wine price india 2027`
Demand evidence is a rank, not a count: "european union trade deal" sat in Google Trends India's 500+ band on 16–17 Dec 2026 (Trend Calendar India, 17 Dec 2026). No keyword tool returned a volume figure this run — the card records that gap and no number is invented here.

**H2 targets:** "when will european cars get cheaper in india" → §7 card 2; "eu fta car duty 110 to 10" → §4 heading; "wine price after india eu fta" → §6.

## 7. Schema markup

Three blocks, all JSON-LD in one `<script type="application/ld+json">` array:

1. `WebApplication` — name, applicationCategory `FinanceApplication`, `isAccessibleForFree: true`, `datePublished: 2026-12-17`, publisher skmtools.
2. `FAQPage` — the six questions in §4.10, verbatim.
3. `Dataset` — the duty schedule table: `temporalCoverage: 2027/2031`, `creator` the Council of the EU / Annex 2-A, `variableMeasured` the in-quota duty rate by year and band. This is the block that makes the table quotable by an AI answer engine.

No `Product`, no `Offer`, no price. There is nothing for sale on this page and a fake offer would be the one thing that damages trust here.

## 8. Internal links

| Link | Anchor | Why |
|---|---|---|
| `/audit/` on skmtools (money page) | "what else is costing you clicks" | The only commercial exit. Sits after the result, never before it. |
| `skm-lab.pages.dev/builds/tools/eu-fta-landed-cost/` | "the same deal, priced from the exporter's side" | Sister asset, opposite direction of trade. Cross-links both ways. |
| SKM-Studio tools index | "free browser tools" | Brand surface; carries the tool, not the story. |
| `/eu-fta-wine-duty/` (future) | "the wine clock in full" | Only if the wine section earns enough impressions to justify its own page. |

## 9. Outreach list — named, with why

| Who | Why they would cite this |
|---|---|
| **Autocar India** (autocarindia.com) | Published the band-level quota split on 16 Dec but no landed-cost figure. This hands them the missing number. |
| **Autocar Professional** | Trade readership of importers and component makers; the duty-per-year ladder is their language. |
| **ETAuto (Economic Times Auto)** | Covers policy-to-price pass-through; needs an arithmetic source it can attribute. |
| **The Hindu BusinessLine — Mobility** | Ran the "erodes local-assembly tariff edge" line on 17 Sep 2026; this quantifies it per car. |
| **Team-BHP** (forum, "Indian Car Scene" and "Post-2027 imports" threads) | The single highest-intent Indian car forum; a working calculator gets linked in a thread and stays there. |
| **Indian Autos Blog / RushLane / MotorBeam** | Model-by-model price-watch posts; they need a per-model estimate and this gives them the method. |
| **V3Cars / CarWale / CarDekho content desks** | On-road price tools; the landed cost is the input they do not model. |
| **Taxscan / TaxGuru / CAclubindia** | Indirect-tax readers who will check the AIDC question and argue about it — which is exactly the citation we want. |
| **r/CarsIndia, r/india** | Where the "will the GLC get cheaper" question is already being asked. Post the tool, not the claim. |
| **NDTV Profit, Livemint, News18 (business desks)** | All three ran the 16 Dec story; a dated calculator is the follow-up they can embed. |
| **GoMechanic blog** | Published the current duty stack on 1 Dec 2026; this is the forward half of the same table. |

No pitch claims a price will fall. The pitch is: *here is the arithmetic nobody published.*

## 10. Risk

- **No price promise.** Duty is not retail price. Freight, dealer margin, registration and state road tax sit on top; the page says so twice.
- **Quota is contested.** EU Council says 250,000 cars a year; the schedule and Indian reporting say 100,000 rising to 160,000. Both are printed with attribution, and the page says the schedule is the number that binds.
- **AIDC treatment is unsettled.** The published schedule cuts the headline rate; it does not say whether the 40-point cess is subsumed. The toggle exists so the page cannot be accused of picking the flattering reading.
- **No named carmaker is said to be cutting a price.** No brand is named in the draft at all, except in the keyword list where the searcher's own query contains one.
- **Not financial or legal advice.** Footer and note box.

## 11. Promotion

Move `index.html` to `/eu-fta-car-price-clock/` on skmtools. Drop the `noindex` meta, keep the self-check line, add the three schema blocks and `datePublished: 2026-12-17`. Refresh on three dates: European Parliament consent, Council adoption, and entry into force. Each refresh re-dates the page and re-runs the self-check.
