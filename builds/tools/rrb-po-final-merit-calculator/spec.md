# Build spec — RRB PO final merit calculator

**Slug:** `rrb-po-final-merit-calculator` · **Type:** `tools` · **Tier:** T0 · **Score:** 40/45 · **Verdict:** SHIP NOW
**Card:** RRB PO prelims score card and state cut-offs are out (18 December) — mains is on 20 December and the score display closes on 25 (examstatus)
**Built:** 21 December 2026 · **Publish by:** 22 December 2026 · **Hard stop:** 31 January 2027 (rolls into the result-month refresh, then the Office Assistant mains on 30 January 2027)
**Source trend:** https://www.ibps.in/index.php/crp-updates/

---

## 1. What changed since the card was written, and why the build moved

The card was written for 18 December, when the prelims scorecard and state cut-offs came out and the mains was two days away. Two things moved:

1. **The mains is over.** It was scheduled for 20 December 2026 in IBPS's calendar dated 16 January 2026. A "days to mains" clock has nothing left to count.
2. **The cut-off table is still unbuildable.** The card's own risk line forbids republishing a coaching-site cut-off table, and the state and category rows must come from the IBPS scorecard PDF. Building a gap calculator against a table we cannot verify is the one mistake that would destroy the page's only asset.

So the build keeps the card's real asset — the dated clock — and adds the one piece of arithmetic the notification does support and nobody in the cluster has published: **the 80:20 exchange rate between the 200-mark mains and the 100-mark interview.** That is live from today until the interview call letters, and it is arithmetic, not prediction.

**The premise the page refuses to break:** IBPS has published no mains result date and no final-merit cut-off. The page says "January 2027, tentative" every time, and prints no cut-off of its own.

---

## 2. Page structure, section by section

| # | Section | Job | Notes |
|---|---|---|---|
| 1 | Masthead | Say the story in one line | Kicker: cycle + paper + date. H1: "One mains mark is worth *two* interview marks". Standfirst names the real denominator (100, not 300). Stamp: mains date and tentative result month |
| 2 | Your marks (form) | Three inputs, no more | Mains /200, Interview /100, Target /100. Each carries a one-line hint stating what is known and what is an assumption |
| 3 | Tabulation sheet | The answer, as a marksheet | Five columns: component, max, weight, your marks, contribution. Each row prints its own per-mark value as a tag. Total band prints the substitution `0.4 × 120 + 0.2 × 60 = 48 + 12` and the score at 46px |
| 4 | The exchange rate | The quotable finding | Three cells: 0.40, 0.20, and 2 : 1. Captions carry the reason (80 points over 200 marks; 20 over 100) |
| 5 | The solver | Turn the score into a target | "To reach 65 you need 85 in the interview", with the substitution and a back-check printed in mono. Handles three states: reachable, out of reach above 100, already cleared by the mains |
| 6 | Final score grid | Sensitivity in one glance | Mains 80–180 in steps of 20 against interview 40–90 in steps of 10; the input cell outlined, cells below the target in clay, above in green |
| 7 | The clock | Keeps the page alive after the trend | Days since the mains date (computed in the browser, not hardcoded), the tentative result month, days to the Office Assistant mains |
| 8 | How the number is made | The method paragraph an AI answer quotes | Formula block with both marginal values and both solvers; one paragraph naming the target score as the only judgement on the page |
| 9 | Stated vs derived | Makes the table citable | Every row tagged `stated` or `derived`; derived rows carry the arithmetic in the source cell |
| 10 | Self-test | The audit | Eleven checks re-run through the page's own `compute()` on load, printing PASS or FAIL |
| 11 | Footer | Guardrail | Not a cut-off, not a prediction; mains scores are not shared before the interview; confirm on ibps.in |

**Mobile:** single column below 820px; the grid scrolls inside its own container rather than breaking the page.

---

## 3. Data table, with sources and dates

| Figure | Value | Basis | Source, dated |
|---|---|---|---|
| Officer Scale-I mains | 200 marks | stated | CRP RRBs-XV notification, 1 Sep 2026 — https://www.ibps.in/wp-content/uploads/CRP-RRBs-XV-notification.pdf ; pattern confirmed by Successfied, checked 13 Nov 2026 |
| Interview | 100 marks | stated | CRP RRBs-XV notification, 1 Sep 2026; Papersadda, last checked 1 Dec 2026 — https://papersadda.com/article/ibps-rrb-officer-2026/ |
| Mains : Interview weight | 80 : 20 | stated | Papersadda, last checked 1 Dec 2026, reading the notification |
| Mains date | 20 December 2026 | stated | IBPS tentative calendar 2026-27, dated 16 Jan 2026 — https://www.ibps.in/wp-content/uploads/IBPS_CALENDAR_2026-27_final.pdf |
| Mains result | January 2027 (tentative) | stated | CRP RRBs-XV notification, 1 Sep 2026 |
| Interview call letters / interview | January 2027 / January–February 2027 (tentative) | stated | CRP RRBs-XV notification, 1 Sep 2026 |
| Provisional allotment | February–March 2027 (tentative) | stated | CRP RRBs-XV notification, 1 Sep 2026 |
| Office Assistant mains | 30 January 2027 | stated | IBPS tentative calendar 2026-27, 16 Jan 2026 |
| Officer Scale-I vacancies | 4,256 across 28 RRBs (indicative) | stated | Annexure I updated 25 Sep 2026; Papersadda, last checked 1 Dec 2026 |
| Interview call cap | not exceeding 3× declared vacancies per state | stated | CRP RRBs-XV notification, 1 Sep 2026 |
| Ceiling on interviews called | 12,768 | derived | 4,256 × 3; a national ceiling only, since the cap applies per state and per category |
| Final marks per mains mark | 0.40 | derived | 80 ÷ 200 |
| Final marks per interview mark | 0.20 | derived | 20 ÷ 100 |
| Prelims result date | 11 December 2026 | stated (secondary) | Testbook, last updated 17 Dec 2026 — https://testbook.com/ibps-rrb-po — labelled secondary because ibps.in is the authority |
| Demand signal | "ibps rrb po mains" in India's trending list, 10,000+ band, 20 Dec 2026 | third-party estimate | GlyphSignal India snapshot / stanrunge.dev India trends, 20 Dec 2026, carried from the Notion card. **An estimate, not a measured volume** |

**Deliberately not in the table:** any state or category cut-off. The card's risk line stands — a wrong cut-off destroys the page. The rows must come from the IBPS scorecard PDF or not exist.

---

## 4. Copy blocks

**H1:** One mains mark is worth *two* interview marks

**Standfirst:** Officer Scale-I final merit is not out of 300. It is out of 100, built from a 200-mark Mains and a 100-mark interview weighted 80:20. Enter both to see your final score and the exchange rate between the two papers.

**The quotable line (for the method paragraph and for a journalist):**
> IBPS spreads 80 of the 100 final-merit points across 200 mains marks and 20 across 100 interview marks, so one mains mark is worth 0.40 and one interview mark 0.20 — a mains mark buys exactly two interview marks.

**Second quotable line (the ceiling):**
> With 4,256 indicative Officer Scale-I vacancies and a cap of three interviews per vacancy, at most 12,768 candidates can be called — and that is a national ceiling, because the rule applies state by state.

**CTA:** Official CRP updates on ibps.in → https://www.ibps.in/index.php/crp-updates/

**Guardrail line (footer, never removed):** Not a cut-off, not a prediction. IBPS publishes no final-merit cut-off for CRP RRBs-XV, and this page does not invent one.

---

## 5. SEO

**Title (59 chars):** `RRB PO Final Merit Calculator | What One Mains Mark Is Worth`

**Meta description (154 chars):** `IBPS RRB Officer Scale-I weighs Mains 200 and Interview 100 at 80:20. Enter both marks to get your final score out of 100, and see what one mark in each is worth.`

**H1 target:** one mains mark is worth two interview marks

**Compact keywords this page owns**

| Keyword | Intent | Demand evidence |
|---|---|---|
| ibps rrb po mains result date | result-check, refresh-heavy | "ibps rrb po mains" in India's trending list, 10,000+ band, 20 Dec 2026 (GlyphSignal, third-party estimate) |
| ibps rrb po final merit calculator | tool | no measured volume; the tool intent exists because the 80:20 rule is widely mis-stated |
| rrb officer scale 1 mains interview weightage 80 20 | rules lookup | no measured volume |
| ibps rrb po mains 2026 result | result-check | same trend cluster, 20 Dec 2026 |
| ibps rrb po interview date | date lookup | notification says Jan–Feb 2027, tentative |
| rrb po mains marks out of 200 | pattern lookup | notification, 1 Sep 2026 |

**Schema (JSON-LD, three blocks):** `WebApplication` (name, applicationCategory: BusinessApplication, offers price 0, featureList: final merit score, exchange rate, target solver), `FAQPage` (the five questions in the draft's FAQ block), and `Dataset` for the dated figures table with `temporalCoverage: 2026-09-01/2027-03-31` and the IBPS URLs as `isBasedOn`.

---

## 6. Internal links, and where the traffic goes

| Link | Anchor | Why |
|---|---|---|
| examstatus `/ibps-rrb-po-2026/` | CRP RRBs-XV result page | The session page this tool sits inside; it carries the running result clock |
| examstatus `/ibps-rrb-office-assistant-2026/` | Office Assistant mains, 30 January | The next paper in the same cycle, 41 days out |
| examcentrenearme city pages | RRB mains centre near me | Post-exam, low value now; interview-centre queries pick up in January |
| builds/tools/ibps-december-attempt-budget | the attempt-budget calculator | Same audience, same cycle, a different question |
| ibps.in CRP updates | official page | Trust signal, and the only place a real date will appear |

**Money path:** examstatus result page → this tool (free, no gate) → the examstatus alert signup ("tell me when the mains result is out") → examcentrenearme city page in January when interview call letters name a centre. Free with email capture only at the alert, never at the calculator — a marksheet that asks for an email before it prints a number does not get cited.

---

## 7. Named outreach list

| Who | Why they would take it | What to send |
|---|---|---|
| **Testbook** (testbook.com/ibps-rrb-po) | Runs a live "last updated" page on this cycle and needs a defensible weightage explainer | The 0.40/0.20 line and the 12,768 ceiling, with the notification citation |
| **Papersadda** (papersadda.com) | Already publishes the 80:20 rule; this is the calculator their page lacks | Offer the tool as an embed/link from their weightage section |
| **Successfied** (successfied.in/exams/ibps-rrb-po) | Publishes "how we check" source labels — the same discipline as this page | The stated/derived table |
| **Career Power / Adda247** banking desk | Highest-reach RRB audience in India; picks up calculators in result week | The one-line quote plus the tool link |
| **Jagran Josh** government-jobs desk | Ran the 18 December cut-off coverage | The "no cut-off published, here is the arithmetic that is" angle |
| **Oliveboard / ixamBee** blogs | Both run IBPS pattern pages that state 80:20 without showing what a mark is worth | The exchange-rate table as a citable graphic |
| **r/bankingexams, r/IndiaJobs** (community posts, not link drops) | The question "how much is the interview worth" recurs every January | Answer in-thread with the arithmetic, link only if asked |
| **FreeJobAlert-type newsletters** | Deadline-driven audiences, high forward rate | One paragraph, one link |

Outreach order: Testbook and Papersadda first (they already rank on the weightage query and a citation there is worth more than a new page), then the two big coaching desks in result week, when the query spikes.

---

## 8. Prototype proof

**Formula.** $$F = 0.80 \times \frac{M}{200} \times 100 + 0.20 \times \frac{I}{100} \times 100 = 0.40M + 0.20I$$

**Weight of each input.** Mains mark: 0.40 final points (80 points ÷ 200 marks). Interview mark: 0.20 final points (20 points ÷ 100 marks). Ratio: one mains mark = two interview marks. Target solver: $$I = \frac{T - 0.40M}{0.20}$$ and $$M = \frac{T - 0.20I}{0.40}$$

**Sample run.** M = 120, I = 60, T = 65.
- 0.40 × 120 = **48.00**
- 0.20 × 60 = **12.00**
- F = 48.00 + 12.00 = **60.00 out of 100**
- Interview needed for T = 65: (65 − 48.00) ÷ 0.20 = 17 ÷ 0.2 = **85.00**
- Back-check: 0.40 × 120 + 0.20 × 85 = 48 + 17 = **65.00** ✔
- Ceiling on interviews: 4,256 × 3 = **12,768**

**Checks run:** 12 arithmetic assertions re-run in Node against the page's own functions on 21 December 2026 — all pass, and the same 11 print PASS in the page's self-test block on load.

**Self-contained:** no fonts, scripts, images or analytics fetched. The only http URL in the file is the `ibps.in` anchor in the footer.
