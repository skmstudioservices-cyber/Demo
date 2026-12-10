# Build spec — The Inflation-Mandate Clock

**Concept:** The inflation-mandate clock — on the RBI's own 4 December forecasts three quarters average 6.07%, and the first failure report falls due after the July 2027 CPI print
**Host site:** bharatlive (India open-data wall, live-data cluster)
**Target path:** `/macro/inflation-mandate-clock/`
**Build type:** trackers (a page holding a running number: the three-quarter CPI average against the 6.00% ceiling)
**Tier:** T2 (upcoming, date known) · **Score:** 38/45 · **Verdict:** SHIP NOW
**Built:** 11 December 2026 · **Publish by:** 24 December 2026 · **Hard stop:** 31 August 2027
**Prototype:** `index.html` (self-contained, no external requests, opens offline)

---

## 1. Why this page exists

India's inflation target is 4% with a 2–6% tolerance band. Failure is defined by notification as an average above 6% (or below 2%) for any three consecutive quarters, and failure obliges the RBI to send the Central Government a report with the reasons, the remedial actions and a timeframe (RBI Act s.45ZN). The RBI raised the repo rate 50 bps to 6.00% on 4 December 2026 and, in the same statement, projected CPI at 6.3% for Q3 FY27, 6.1% for Q4 FY27 and 5.8% for Q1 FY28.

Three consecutive quarters, from October 2026 to June 2027, therefore average 6.07% on the central bank's own numbers. Nobody has published that single figure, or the date it becomes fact. That is the whole asset: one derived number, its arithmetic shown, and a clock.

**Forced-connection sentence:** bharatlive already publishes India's live macro numbers, so a derived mandate verdict built from MoSPI prints and RBI projections is the same job one step further along — it is not a new subject for the site.

## 2. Purchase intent, not blog traffic

The searcher here is not browsing. They have read "RBI may have to explain inflation failure" somewhere and want the mechanism, the number, or the date. Compact keywords, from the card:

| Keyword | What the searcher wants | Demand evidence |
|---|---|---|
| rbi inflation mandate failure report | the mechanism and whether it has been triggered | No volume tool run this cycle; treat as create-demand |
| rbi report to government on inflation | what s.45ZN actually requires | same |
| cpi above 6 percent three quarters | the rule, stated plainly | same |
| inflation target band 2-6 percent india | the current band and its expiry | same |
| rbi monetary policy february 2027 date | the next decision date, 3–5 February 2027 | same |

No keyword tool was queried for this build, so no volume figure is printed. Add Search Console impressions for bharatlive's macro pages before promotion, and re-title if a query cluster already exists.

**Money path:** the page's last block links to the bharatlive macro board and its email capture (the "CPI alert"), which is the site's own list. Secondary: skmtools audit enquiry, for the small-business cost-of-credit angle ("what a 6.00% repo does to your working-capital line"). No affiliate placement on this page — the audience is policy-literate and the trust cost is higher than the commission.

## 3. Page structure, section by section

1. **Hero board (above the fold).** Three cells: the three-quarter average (6.07%), days to the verdict print, and the headroom left for Q1 FY28 (5.60%). The lead cell is tinted with the alert colour. A byline strip carries "as of", the latest actual print, and the verdict date.
2. **Verdict block.** One paragraph that states the arithmetic and immediately limits the claim: this is arithmetic on published forecasts, not a finding of breach. Formula shown in mono under it.
3. **The three quarters.** Table: quarter, months, CPI used, basis (actual / projection), source and date. Below it, the derived line — November and December must average 6.405% for Q3 to land on the RBI's 6.30%.
4. **Interactive test.** Three inputs (number field plus slider), three presets (RBI 4 Dec 2026, October repeated three times, the next window). Outputs: window average, sum, weight per quarter, distance from 6.00%, the highest Q3 that still passes, the gap, and the verdict under the notification.
5. **Every window in the forecast path.** Rolling three-quarter windows across the four published quarterly projections, each with its average and verdict. This is the "transitory" claim, shown rather than asserted.
6. **The calendar.** Dated events with days remaining computed from the reader's own clock: 14 Dec 2026 (November CPI), 12 Jan 2027 (December CPI, closes Q3), 3–5 Feb 2027 (MPC), 12 Apr 2027 (March CPI, closes Q4), 12 Jul 2027 (June CPI, the verdict print).
7. **Method.** Five numbered points: the target and its retention to 31 March 2031, the notified failure test, what s.45ZN requires and does not require, what the page computes, what it refuses to compute. One mono formula line.
8. **FAQ.** Five questions, marked up as FAQPage schema.
9. **Sources.** Five dated entries with URLs.

## 4. Data table and where each number comes from

| Field | Value | Source | Date |
|---|---|---|---|
| Upper tolerance level | 6.00% | RBI, *The Monetary Policy Framework* | retrieved 11 Dec 2026; target retained 25 Mar 2026 |
| Lower tolerance level | 2.00% | same | same |
| Target retention period | 1 Apr 2026 – 31 Mar 2031 | same | 25 Mar 2026 |
| Failure test | average > 6% or < 2% for three consecutive quarters | Gazette notification under s.45ZN | 27 Jun 2016 |
| Report contents | reasons, remedial actions, time period | RBI Act 1934 s.45ZN | in force since 27 Jun 2016 |
| Repo rate | 6.00% (+50 bps) | RBI MPC statement, 64th meeting | 4 Dec 2026 |
| SDF / MSF / Bank Rate | 5.75% / 6.25% / 6.25% | same | 4 Dec 2026 |
| CPI Q3 FY27 | 6.30% | same | 4 Dec 2026 |
| CPI Q4 FY27 | 6.10% | same | 4 Dec 2026 |
| CPI Q1 FY28 | 5.80% | same | 4 Dec 2026 |
| CPI Q2 FY28 | 5.30% | same | 4 Dec 2026 |
| CPI FY27 | 5.30% | same | 4 Dec 2026 |
| October 2026 CPI | 6.09% (provisional) | MoSPI CPI press release, base 2024=100 | 12 Nov 2026 |
| September 2026 CPI | 5.54% (final) | same | 12 Nov 2026 |
| November 2026 CPI release | 14 Dec 2026, 4:00 pm | same | 12 Nov 2026 |
| MPC calendar | 3, 4 and 5 Feb 2027 | RBI, MPC meeting schedule 2026-27 | 23 Mar 2026 |

Derived, not sourced: the 6.07% average, the 5.60% headroom, the 6.405% November–December requirement, the 5.73% next-window average, and every day count.

## 5. Copy blocks

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`RBI Inflation Mandate Failure Report | The 6.07% Test, Dated`

**Meta description (152 characters):**
`The RBI's own December 2026 forecasts average 6.07% over three quarters against a 6.00% ceiling. Run the mandate arithmetic and see the date it becomes fact.`

**H1:** The inflation-mandate clock: 6.07% against a 6.00% ceiling

**Subhead:** India's inflation target is 4% with a 2–6% band. Three consecutive quarters averaging above 6% is, by notification, a failure — and it triggers a written report from the RBI to the Central Government. On the RBI's own forecasts of 4 December 2026, the three quarters from October 2026 average 6.07%. This page does that arithmetic and dates the moment it becomes fact.

**The quotable line (for a journalist's one sentence):**
> On the RBI's own 4 December 2026 projections, CPI averages 6.07% across the three quarters to June 2027 — 0.07 percentage points above the ceiling that triggers a written explanation to the government, and the arithmetic cannot be settled before the June 2027 print on 12 July 2027.

**Call to action (primary):** Get the CPI print the moment MoSPI publishes it — one email per release, no commentary.
**Call to action (secondary):** Run your own three quarters.

## 6. Schema markup

Three blocks, all JSON-LD, no external references.

1. `Article` — headline, datePublished 2026-12-11, dateModified on each rebuild, author SKM Studio, about `MonetaryPolicy`.
2. `FAQPage` — the five questions in section 8 of the page, answers verbatim.
3. `Dataset` — name "India three-quarter CPI average against the 6% upper tolerance level", temporalCoverage 2026-10/2027-09, variableMeasured `ConsumerPriceIndex`, `isBasedOn` the RBI statement and the MoSPI release, `creator` bharatlive. This is what makes the page eligible for the numbers to be lifted rather than paraphrased.

Also ship `llms.txt` entries for bharatlive: one line naming the page, the formula, and the two source documents.

## 7. Internal links

| Anchor text | Target | Why |
|---|---|---|
| The repo rate, as it stands | bharatlive `/macro/repo-rate/` | the rate that the mandate forces |
| What a 6.00% repo costs a ₹40 lakh loan | skmtools `/tools/emi-repricing-clock/` | the reader's own money, one click away |
| India's CPI, month by month | bharatlive `/macro/cpi/` | the raw series this page derives from |
| The 1 January 2027 rule-change index | bharatlive `/macro/what-changes-2027/` | the next dated policy page in the same series |

## 8. Named outreach list

| Who | Why they would cite this |
|---|---|
| Mint — economy desk | runs a standing "will the RBI have to write a letter" thread every time CPI crosses 6%; this page supplies the date |
| Business Standard — economy desk | covered the 50 bps hike on 4 Dec 2026; the three-quarter arithmetic is the missing follow-up |
| Moneycontrol — personal finance and markets | already writes the "inflation projected at 6% or higher for three quarters" line; this is the consequence of that line |
| The Hindu BusinessLine — economy | publishes the quarterly projection tables; the rolling-window table is a direct complement |
| Reuters India markets team | needs a citable derived figure with a method paragraph, which is exactly what the page is |
| IndiaSpend | data-led, would use the Dataset block for a chart |
| Mostly Economics (Amol Agrawal) | writes the long-form "what the framework actually says" posts; s.45ZN mechanics are his subject |
| Ajay Shah's blog | has argued about the credibility of the three-quarter test; the date arithmetic is a concrete input |
| r/IndiaInvestments | the recurring "what happens if inflation stays above 6%" question, answered with a number |
| Takshashila Institution | policy newsletters that cite dated, sourced mechanism explainers |

Send one email per outlet, with the quotable line, the formula, and the two source URLs. No attachment; the page is the artefact.

## 9. AI-visibility plan

- The one quotable statistic: **6.07%**, with the parenthetical arithmetic in the same sentence, so a model lifting it lifts the method too.
- The method paragraph is section 05, in plain sentences, naming the notification date and the section number.
- The table is real HTML `<table>`, not an image, so it is parsed.
- Schema: Dataset + FAQPage, as above.
- `llms.txt` line on bharatlive.
- Every number carries its date in the same row, so a model cannot quote the figure without the date.

## 10. Promotion checklist

- Rebuild on bharatlive's stack; keep the tracker's shape.
- Replace the projection inputs with actuals as each MoSPI print lands; the page must never show a stale "days to verdict".
- Add the URL to `sitemap.xml` and `llms.txt`.
- Take title, meta and JSON-LD from sections 5 and 6 verbatim.
- Set a rebuild alarm for 12 July 2027, the verdict print.
- Do not publish as a claim of breach. The sentence "the failure condition is met" applies to the forecast path only, and the page says so twice.
