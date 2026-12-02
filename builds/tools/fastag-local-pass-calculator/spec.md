# Build spec — FASTag local pass calculator

**Slug** `fastag-local-pass-calculator` · **Type** tools · **Target site** tollplazanearme
**Target path** `/fastag-local-pass-calculator/` · **Tier** T0 · **Score** 39 · **Verdict** SHIP NOW
**Source trend** PIB, *Government of India Introduces Concessional Local Pass for National Highway Users Living Near Fee Plazas*, 27 Oct 2026 — https://www.pib.gov.in/PressReleasePage.aspx?PRID=2329077
**Built** 2026-12-02 · **Publish by** 2026-12-05 · **Hard stop** 2026-12-20

## 1. The one-line pitch

The ₹1,500-a-year local toll pass went on sale inside the Rajmargyatra app on 1 December 2026 — this page tells a commuter, in three numbers, whether it is cheaper than the ₹350 monthly pass or than paying toll every trip, and whether their plaza is even allowed to issue it.

**Forced connection:** tollplazanearme already maps every NHAI fee plaza; the pass is valid at one named plaza within 20 km of the buyer's home, so the decision is a location decision, which is exactly what this site owns.

## 2. Why this page and not a news post

The story has already been covered by every personal-finance desk (Mint, Business Standard, Moneycontrol, CNBC-TV18, NDTV Auto, all 27–29 Oct 2026). A news post is a week late and earns nothing. What none of them built is the arithmetic for one reader's own plaza: three bills, one winner, and the four gates that decide eligibility. The calculator is the linkable asset; the news is only the reason it exists this week.

## 3. Page structure, section by section

| # | Section | Job | Content |
|---|---|---|---|
| 1 | Masthead | Say what changed and when | H1, standfirst, four dated stamps: rule in force 1 Nov 2026, app sales 1 Dec 2026, rates revise 1 April, 740+ plazas live |
| 2 | Step 1 — the four gates | Kill the wrong reader fast | Four toggles: 20 km, non-commercial car/jeep/van, valid FASTag, plaza not closed-user-fee and no service road. Any fail → red panel naming the rule that blocks them |
| 3 | Step 2 — your numbers | Three inputs, no signup | One-way toll (₹), crossings per month, monthly pass price (₹350 default), plaza inside/outside municipal limits (sets ₹3,000 / ₹1,500) |
| 4 | Receipt panel (sticky) | The answer | Verdict line, three cost bars, break-even crossings, saving in ₹ and %, worth-it score 0–100 with the three weighted parts printed |
| 5 | Step 3 — sensitivity table | Prove the break-even | Seven crossing counts (2 to 60) × three options, cheapest column, the reader's own row highlighted |
| 6 | Method | Make it quotable and checkable | The three cost formulas, both break-even formulas, the weighted score with its weights |
| 7 | Sources | Every figure dated | Five linked sources with dates |
| 8 | FAQ + schema | Capture the long tail and AI answers | Six questions, FAQPage schema |
| 9 | Internal links | Route to the money pages | Plaza pages, corridor hub, alternative-transport pages |

**Above the fold on mobile:** H1, the four gates, and the receipt. The inputs sit between them, in that order.

## 4. The arithmetic (this is the product)

Let `T` = one-way toll in ₹, `c` = crossings per month, `M` = monthly pass price, `A` = annual pass price (1,500 outside municipal limits, 3,000 inside).

```
C_trip   = 12 × c × T
C_month  = 12 × M
C_annual = A
cheapest = min(C_trip, C_month, C_annual)     ties go to the shorter commitment

break-even (annual) = A ÷ (12 × T)     crossings per month
break-even (monthly) = M ÷ T           crossings per month

WIS = 100 × (0.50·Sv + 0.30·Br + 0.20·Cv)
  Sv = clamp((C_month − A) ÷ C_month, 0, 1)      weight 0.50  — saving vs the monthly pass
  Br = clamp((c − A ÷ (12T)) ÷ (A ÷ (12T)), 0, 1) weight 0.30  — headroom over break-even
  Cv = clamp(C_trip ÷ A, 0, 1)                    weight 0.20  — toll value per rupee of pass
```

**Worked sample, printed on the page and reproduced in `meta.json`:** T = ₹85, c = 40, M = ₹350, plaza outside municipal limits.

- C_trip = 12 × 40 × 85 = **₹40,800**
- C_month = 12 × 350 = **₹4,200**
- C_annual = **₹1,500**
- break-even annual = 1500 ÷ 1020 = **1.4706** crossings/month; monthly = 350 ÷ 85 = **4.1176**
- Sv = (4200 − 1500) ÷ 4200 = 0.642857 → 32.14 points
- Br = (40 − 1.4706) ÷ 1.4706 = 26.2, capped at 1 → 30.00 points
- Cv = 40800 ÷ 1500 = 27.2, capped at 1 → 20.00 points
- **WIS = 82.14 → 82**, verdict "Buy the annual local pass", saving ₹2,700 vs the monthly pass and ₹39,300 vs paying per trip.

## 5. Data table — every column, every source

| Field | Value used | Source | Date |
|---|---|---|---|
| Annual pass, plaza outside municipal limits | ₹1,500 / year | PIB press release PRID 2329077 | 27 Oct 2026 |
| Annual pass, plaza inside municipal limits | ₹3,000 / year | PIB PRID 2329077 | 27 Oct 2026 |
| Distance rule | residence within 20 km of the plaza | PIB PRID 2329077 | 27 Oct 2026 |
| Vehicle class | car / jeep / van, non-commercial, valid functional FASTag | PIB PRID 2329077 | 27 Oct 2026 |
| Scope | one plaza only, not transferable | PIB PRID 2329077 | 27 Oct 2026 |
| Exclusions | no closed user-fee stretches; no plaza with a service road or alternative road | PIB PRID 2329077 | 27 Oct 2026 |
| Physical availability | eligible plazas from 1 Nov 2026 | PIB PRID 2329077 | 27 Oct 2026 |
| App availability | Rajmargyatra app from 1 Dec 2026 | PIB PRID 2329077 | 27 Oct 2026 |
| Rate revision | annually, effective 1 April | PIB PRID 2329077 | 27 Oct 2026 |
| Plazas live on the app | 740+ | NHAI Rajmargyatra Local Pass page | accessed 2 Dec 2026 |
| Monthly pass price | from ₹350 | NHAI Rajmargyatra Local Pass page | accessed 2 Dec 2026 |
| Monthly pass price, second reading | ₹360 (₹4,320/year) | BusinessToday | 28 Oct 2026 |
| Monthly pass price, third reading | ₹350 (₹4,200/year) | Mint | 27 Oct 2026 |
| ₹3,000 vs 12 × ₹350 | nearly 29% cheaper | Mint | 27 Oct 2026 |
| General annual pass (not this product) | ₹3,075 for 2026-27, up to 200 crossings | Business Standard | 28 Oct 2026 |
| Address verification | Aadhaar address via DigiLocker, within 20 km | NHAI Rajmargyatra Local Pass page | accessed 2 Dec 2026 |

**Not used, deliberately:** no per-plaza toll rates and no list of which plazas issue the pass. Neither is published in machine-readable form, and inventing either would put a wrong number in a money decision. The toll rate is an input the reader supplies; the plaza status is a "check at the plaza or in the app" instruction. A Data Collector run can add the plaza list later — see §11.

## 6. Copy blocks

**H1** Local pass, monthly pass, or pay per trip — which one actually costs you less?

**Subhead** From 1 December 2026 the annual local toll pass is sold inside the Rajmargyatra app. It is ₹1,500 a year, or ₹3,000 if your plaza sits inside municipal limits — but only at one plaza, only within 20 km, and not at every plaza. Put your own numbers in and see the three bills side by side.

**Quotable line** A commuter paying ₹85 a crossing, 40 times a month, spends ₹40,800 a year on tolls at one plaza. The annual local pass costs ₹1,500 for the same unlimited crossings — 96% less.

**Second quotable line** Living within 20 km of a plaza does not make you eligible. The pass is barred wherever a service road already exists, which is decided plaza by plaza.

**CTA (after the receipt)** Check whether your plaza is live in the Rajmargyatra app, then find it on the map: *Plazas near me →*

**CTA (after the table)** Not sure the pass is worth the lock-in? Read the four gates again — they decide more cases than the arithmetic does.

## 7. SEO

**Title** `FASTag Local Pass Calculator | Is ₹1,500 a Year Cheaper Than Toll?` (63 chars)

**Meta description** `Enter your toll and crossings to compare the ₹1,500 or ₹3,000 annual local pass, the ₹350 monthly pass and paying per trip. Four eligibility gates, checked.` (157 chars)

**URL** `/fastag-local-pass-calculator/`

**Compact keywords targeted**
- toll local pass
- fastag local pass apply
- rajmargyatra app local pass
- annual toll pass 1500
- toll plaza near me
- toll plaza within 20 km of my house
- concession pass toll 3000

Demand evidence: no keyword-volume tool is connected and no Search Console rows were pulled for these phrases; **no volume figure is printed**. The structural signal is 13 crore FASTags issued, stated in the PIB release of 27 Oct 2026, and 740+ plazas live on the app per NHAI (accessed 2 Dec 2026).

**Headings to carry:** H2s match the four questions — "Am I eligible?", "Which pass is cheaper?", "Where do I buy it?", "What if my plaza is excluded?"

## 8. Schema

`WebApplication` (applicationCategory: FinanceApplication, offers price 0, isAccessibleForFree true) + `FAQPage` with the six questions in §9 + `BreadcrumbList` Home → Toll plazas near me → FASTag local pass calculator. `datePublished` 2026-12-02, `dateModified` on each refresh. No `HowTo` — the process is a government application, not a task this page teaches.

## 9. FAQ block (also the schema payload)

1. **How much does the local toll pass cost?** ₹1,500 a year where the plaza is outside municipal or local town limits, ₹3,000 where it is inside. Rates can be revised every 1 April (PIB, 27 Oct 2026).
2. **Who is eligible?** Owners of cars, jeeps and vans registered for non-commercial use, living within 20 km of the plaza, with a valid and functional FASTag (PIB, 27 Oct 2026).
3. **Can I use it at more than one plaza?** No. It is valid only at the plaza it is issued for and cannot be transferred (PIB, 27 Oct 2026).
4. **Where do I buy it?** At eligible toll plazas from 1 November 2026, and through the Rajmargyatra app from 1 December 2026 (PIB, 27 Oct 2026).
5. **Is it better than the monthly pass?** Above 1.47 crossings a month at an ₹85 toll, the ₹1,500 pass beats paying per trip; against the ₹350 monthly pass it saves ₹2,700 a year for a 40-crossing commuter. The monthly pass stays flexible; the annual pass locks one plaza for a year.
6. **Why might my plaza be refused?** The pass is not issued on closed user-fee stretches, or where a service road or alternative road is available (PIB, 27 Oct 2026). The 20 km rule alone does not guarantee it (CNBC-TV18, 28 Oct 2026).

## 10. Internal links

| Link | Anchor | Why |
|---|---|---|
| `/plazas-near-me/` | Plazas near me | The corridor hub; the calculator's natural parent |
| `/tollplazanearme/{state}/{plaza}/` | `<plaza> toll, timings and pass status` | One landing page per plaza; the pass is plaza-specific, so every plaza page is a doorway to this tool |
| `/cng-price-near-me/` | CNG price near me | Same commuter, different running cost — cross-sell the running-cost cluster |
| `evchargersnearme` city pages | EV charging near me | The alternative to a toll commute entirely |
| `railwaystationnearme` station pages | Trains from <station> | The substitute for a daily highway commute |
| `busstandnearme` pages | Buses from <stand> | Second substitute, cheaper than any pass |

## 11. Outreach list (named)

| Who | Why they would care | Ask |
|---|---|---|
| Team-BHP — "Toll Plazas & FASTag" forum threads | Owners already argue about monthly vs per-trip at named plazas; a calculator settles the argument | Post the calculator in the relevant thread, no pitch |
| RushLane | Highway and toll news desk, covers NHAI rule changes same-week | Link in their next FASTag explainer as "work out your own case" |
| Autocar India (news desk) | Covered the notification; their readers are car owners within 20 km of a plaza | Data point: ₹39,300 saved at 40 crossings |
| Mint Money | Ran the ₹350 → ₹4,200 arithmetic; the per-reader version is the missing half | One-paragraph pitch with the worked sample |
| Business Standard Personal Finance | Published the local-vs-general pass comparison on 28 Oct 2026 | Same pitch, their comparison table + our calculator |
| CNBC-TV18 Personal Finance | Ran the eligibility explainer on 28 Oct 2026 | Offer the four-gate checklist as a graphic |
| Dainik Bhaskar (Rajasthan / MP highway districts) | Readers on NH-48 and NH-52 corridors, Hindi-first | Hindi version of the page; highest volume of affected readers |
| Amar Ujala (western UP) | NH-9 / NH-34 commuter belt | Same, Hindi version |
| r/IndiaHighways, r/CarsIndia | Small but exactly on-topic | Answer-first comment, link second |
| Vahan-seva / FASTag issuer blogs (ICICI, HDFC, IDFC First) | Issuers publish "what is the local pass" posts with no calculator | Offer the embeddable widget with attribution |

## 12. Money layer

- **Primary money page:** the plaza pages on tollplazanearme. The pass is tied to one plaza, so the click path is *calculator → my plaza → plaza page*, and the plaza page carries the map, the toll, and the pass-status note.
- **Click path:** H1 → gates → receipt → "Plazas near me" → state → plaza.
- **Gating:** free, no email. A gate would kill the link-earning, and the asset's value is being quoted in one sentence.
- **Sponsor:** a single "pass status verified by" slot for an NHAI concessionaire or a FASTag issuer, clearly labelled, never above the answer.
- **Adjacent paid ideas:** (a) a ₹199 annual "commute cost report" for a corridor, sold to fleet and cab operators; (b) a sponsored plaza listing that includes the pass status, sold to concessionaires.
- **Follow-ups that keep it alive:** a 1 April 2027 refresh when the notified rates revise; a per-plaza pass-status tracker once Data Collector ships the list; a "monthly vs annual vs per-trip" comparison page for the general ₹3,075 annual pass.

## 13. Risks and the lines not to cross

- Never state that a named plaza issues the pass. The exclusions are decided plaza by plaza.
- Never present the calculator's answer as financial advice; it is arithmetic on the reader's own inputs.
- Carry the notice date on every refresh. If MoRTH revises the rates on 1 April, the page must change the same week or it becomes a wrong answer.
- Do not use the ₹350 / ₹360 discrepancy as a gotcha; show both readings with their sources and let the reader type their own number.
