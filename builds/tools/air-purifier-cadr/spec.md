# Build spec — Air purifier CADR sizing calculator

- **Slug:** `air-purifier-cadr`
- **Build type:** `tools` (a calculator)
- **Staging:** https://skm-lab.pages.dev/builds/tools/air-purifier-cadr/
- **Target site:** `airqualitynearme` → `/air-purifier-cadr-calculator/`
- **Notion card:** Air purifier CADR sizing calculator — how much purifier your room and today's AQI actually need (score 38, Tier T1, BUILD NEXT)
- **Built:** 1 December 2026 · **Publish by:** 6 December 2026 · **Hard stop:** 20 December 2026
- **Trend:** Delhi's air sits in the Poor band at AQI 285 (CPCB 24-hour average, 4 pm, 30 Nov 2026), and purifier sales have doubled — Amazon.in in one week, Croma and Xiaomi across 2026.

## 1. Why this page exists

Buyers are told to shop by "square feet coverage". The number that governs a purifier is CADR — cubic metres of clean air per hour — and no Indian listing converts the two honestly. A 300 sq ft room with a 2.75 m ceiling needs about 368 m³/h at the air-change rate AHAM sets for polluted outdoor air. The Xiaomi 4 Lite sold as "462 sq ft" delivers 360 m³/h and is 2% short. That gap is the page.

Search intent is purchase intent: the searcher has a room, a budget and a delivery date. The page answers with a number, then hands off to a shortlist.

## 2. Page structure, section by section

| # | Section | What it does |
|---|---|---|
| 1 | Header | Kicker, H1, lede, and two stamps: the Delhi AQI figure with its source and time, and the two standards the method rests on. |
| 2 | Calculator | Three inputs — area (sq ft or m²), ceiling height, outdoor air (CPCB AQI or PM2.5) — and a live result: required CADR in m³/h, CFM, room volume, target air changes. Four room presets. |
| 3 | Model table | Ten purifiers sold in India, sorted by the air changes they actually deliver. Columns: CADR, price, eACH, margin against the target, verdict, steady-state indoor PM2.5, time to 63% of it. Two rows deliberately show "cannot be sized" for models that publish no CADR. |
| 4 | Method | The two formulas with every weight listed: A, h, ACH each weight 1; P 0.8, kv 0.8 h⁻¹, k0 0.2 h⁻¹ fixed by GB/T 18801. |
| 5 | The air-change ladder | 2.2 / 3.6 / 4.8 / 6.0 / 7.5 eACH, each row attributed, with the removal share AHAM states for it. |
| 6 | How to read the answer | Two cards: what the page does, what it does not do. No health verdict, no gas, no test data. |
| 7 | FAQ | Four questions, in `FAQPage` schema. |
| 8 | Sources | Seven source lines with dates, no `[cite]` markers — plain prose URLs. |
| 9 | Footer | Staging notice, no affiliate links yet. |

## 3. The computation

```
V      = A × h                       room volume, m³
Q_req  = V × ACH                     required CADR, m³/h
eACH   = CADR ÷ V                    what a model delivers
margin = CADR ÷ Q_req − 1            how far it is from the target
C_ss   = (P·kv·C_out) ÷ (k0 + kv + CADR/V)     steady-state indoor PM2.5
τ      = 1 ÷ (k0 + kv + CADR/V)      hours to reach 63% of the change
```

**Weights.** Area, height and the air-change target each carry weight 1 — the requirement is a single multiplication of the three. P = 0.8, kv = 0.8 h⁻¹, k0 = 0.2 h⁻¹ are constants from GB/T 18801 Annex E and are not user-editable. AQI is converted to PM2.5 by linear interpolation inside CPCB's six PM2.5 breakpoints, so AQI 285 → 115.5 µg/m³.

**No-JavaScript fallback.** The ten model rows are pre-rendered into the HTML in the same order and with the same figures the script produces for the default inputs, so the table is crawlable and readable with scripting off. The script only re-sorts and re-renders when an input changes.

**Worked sample.** 300 sq ft (27.871 m²) × 2.75 m = 76.6 m³. Outdoor AQI 285 → PM2.5 115.5 → Poor band → 4.8 ACH. Q_req = 76.6 × 4.8 = **367.9 m³/h (216.5 CFM)**. Xiaomi 4 Lite at 360 m³/h gives eACH 4.70, margin **−2.1%**, steady state 13.0 µg/m³, τ 10.5 min.

## 4. Data table and where every number comes from

| Column | Source | Date |
|---|---|---|
| Outdoor PM2.5 / AQI | CPCB 24-hour average via The Times of India ("Delhi air improves to poor") and the IMD/IITM early-warning bulletin | 1 Dec 2026 / 30 Nov 2026 |
| AQI ↔ PM2.5 breakpoints | CPCB, *How is AQI Calculated?* — 0–30, 31–60, 61–90, 91–120, 121–250, 250+ | undated standard |
| Target air changes | AHAM, *Consumer Room Air Cleaners and Equivalent Air Changes per Hour*, January 2026, Table 2 (2.2 / 3.6 / 4.8 / 6.0 / 7.5 eACH) | Jan 2026 |
| Room-size equation | AHAM AC-1 (2013) Annex E: room ft² = smoke CADR × 1.55 | 2013 |
| P, kv, k0 | GB/T 18801 Annex E: 0.8, 0.6–1.0 h⁻¹, 0.2 h⁻¹ | standard |
| CADR and price per model | Amazon.in listings (via thenextgadgets, 11 Nov 2026), shoppers.town (3 Nov 2026), Cashify (12 Nov 2026), Smartprix (28 Nov 2026), Business Today (9 Nov 2026) | Nov 2026 |
| Market demand | The Hindu, 15 & 17 Nov 2026: Amazon.in sales doubled in a week; Croma volumes more than doubled in 2026; Xiaomi ~4× YoY; Qubo +150% | Nov 2026 |

**Missing, and who fetches it:** replacement-filter prices per model (Data Collector — brand pages, not listings) and the November 2026 all-India purifier unit count (Data Collector — GfK or 1DigitalStack).

## 5. Copy blocks

- **Headline (H1):** How much purifier your room actually needs, in m³/h
- **Subhead:** Purifier listings sell you square feet. The standard that governs them measures CADR — cubic metres of clean air per hour.
- **Quotable line (for a journalist):** "A 300 sq ft room in Delhi needs about 368 m³/h of clean air at today's pollution level; the ₹10,990 Xiaomi sold as covering 462 sq ft delivers 360."
- **Call to action:** "Put your room in. Take the number to the shop."
- **Trust line:** "No affiliate links on this build. Every CADR is the manufacturer's published figure."

## 6. SEO

- **Title:** Air Purifier CADR Calculator | Find the m³/h Your Room Needs
- **Meta description:** Enter your room size and today's PM2.5. Get the CADR in m³/h your room needs, then see which purifiers sold in India actually clear it. (145 chars)
- **H1:** How much purifier your room actually needs, in m³/h
- **URL:** `/air-purifier-cadr-calculator/`
- **Schema:** `FAQPage` (four questions) + `SoftwareApplication` (`applicationCategory: UtilityApplication`, `offers: price 0 INR`) + `BreadcrumbList`.
- **Internal links:** the city AQI page for the visitor's city (top of the money path), `/aqi-scale-converter/`, `/air-purifier-running-cost/` (sibling build), `/pm25-indoor-levels/`, and the Delhi AQI live page.
- **Anchor text to earn:** "CADR calculator", "air purifier for 300 sq ft room", "how much CADR do I need".

## 7. Internal links and the money path

City AQI page → "what purifier does this room need" → this calculator → affiliate table sized to the answer → "a second unit for the bedroom" block. The affiliate slot sits under the model table, never inside the result, so the number stays clean.

## 8. Outreach list, named

| Who | Why they would cite it |
|---|---|
| The Hindu — science and Delhi desks | Published the purifier-sales surge on 15 and 17 Nov 2026; a CADR calculator converts that story into a reader tool. |
| The Times of India — Delhi desk | Ran the AQI 285 story on 1 Dec 2026; the page gives their readers the next step. |
| Business Today — auto/tech desk | Ran "4 things you must check beyond HEPA filters" on 9 Nov 2026 and lists CADR without converting it. |
| Down To Earth | Air-quality explainers; the AHAM ladder is a citable table they do not have. |
| Smart Air India (knowledge base) | Their own CADR explainer cites GB/T 18801; this is the India-price version of it. |
| r/delhi and r/india | Recurring "which purifier" threads every November; a free calculator answers them without a sales pitch. |
| Warrior Moms, Help Delhi Breathe | Air-quality NGOs whose volunteers answer the same question weekly. |
| Local Delhi newsletters (e.g. SoDelhi) | City service journalism; the tool is seasonal and free. |

## 9. Risk and guardrails

Low. No brand is criticised; the two "cannot be sized" rows state a fact about published data, not a defect. No health advice: the page gives air-change targets and bands, never "this air is safe". Prices are date-stamped and move. Affiliate disclosure required the moment buy links go in.
