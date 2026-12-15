# Build spec — The ₹1-a-litre test

**Slug:** `petrol-price-cut-threshold`
**Build type:** tools (a calculator that prints its own arithmetic)
**Target site:** petrolpumpsnearme
**Target path:** `/petrol-price-cut-threshold/`
**Concept (Notion):** The refiners' per-litre margin ledger — what IOC, BPCL and HPCL keep when crude falls 6% (petrolpumpsnearme)
**Tier / window:** T0 · 21 days · publish by 19 Dec 2026 · hard stop 31 Dec 2026 (then refresh as a rate calendar)
**Score:** 38/45 · BUILD NEXT
**Built:** 15 Dec 2026

---

## 1. The one-sentence pitch

> Brent has fallen 24.7% since 30 October and Delhi petrol has not moved in 204 days — this page prices the exact Brent level at which a ₹1 a litre cut becomes affordable, and shows its arithmetic.

That sentence is the whole asset. Everything below serves it.

## 2. Who it is for and what they type

The searcher is a car or two-wheeler owner who has read that crude crashed and wants to know why the pump has not moved. They are not looking for an essay on oil marketing. They are looking for a number and a date, and they will accept a number only if the page shows where it came from.

The second reader is the journalist who has to write the "why no cut" story for the fifth time this month and needs one defensible line with a method attached.

## 3. Page structure, section by section

| # | Section | Job it does | What must be on screen |
|---|---|---|---|
| 0 | Masthead | State the story in one line, then date every input | H1 with the 24.7% and the 204 days; standfirst; a dateline strip with Brent, USD/INR and the Delhi RSP, each with its source and date |
| 1 | Verdict band | Answer before the fold | The ₹1 test as a sentence; four fixed cells — Brent today, threshold Brent, cut affordable today, days without a revision; green edge if affordable, red if not |
| 2 | Inputs | Make the model auditable | Fuel tabs; Brent, USD/INR, breakeven Brent, VAT %, litres a month; each with the dated default under it; a reset button |
| 3 | The published build-up | Prove the base is not invented | Receipt panel with dealer price / commission / VAT / RSP, the excise carve-out, and a four-bar share stack |
| 4 | The translation | The three numbers the asset exists to publish | 158.987 litres a barrel; ₹ at the pump per $1 of Brent; $ of Brent per ₹1 cut |
| 5 | The ladder | Let the reader find their own answer | 31-row table, $75–$105, margin vs breakeven, cut affordable, verdict; today's row highlighted |
| 6 | What it costs the companies | The money side, attributed | Three EBITDA sensitivity cards (7/8/11% per ₹0.50) and the ₹42,000 crore loss on record |
| 7 | Your own bill | Personalise it | Rupee value of a ₹1 cut at the reader's monthly litres; value of today's affordable cut; value if Brent hit $80 |
| 8 | The working, printed | The trust device | Monospace receipt reprinting steps 1–5 with live numbers substituted |
| 9 | Sources, with dates | Attribution | Ten rows, each a claim, a link and a date |
| 10 | FAQ | Capture the long tail | Six questions, each answered with a number |
| 11 | Footer | Scope the claim | What it is, what it is not, and the one assumption that carries the model |

Ordering rule: the answer sits above the inputs, and the inputs sit above the working. A reader who trusts the verdict never scrolls; a reader who does not can audit it without leaving the page.

## 4. Data table — columns and sources

Every number on the page, with where it came from. Nothing here is estimated by us except the two columns marked as derived.

| Value | Figure | Source | Date |
|---|---|---|---|
| Delhi petrol RSP | ₹102.12 /L | PPAC price build-up page (table posted 11 Dec); rechecked by News Lane 13 Dec 17:35 IST | 13 Dec 2026 |
| Delhi diesel RSP | ₹95.20 /L | same | 13 Dec 2026 |
| Unchanged since | 25 May 2026 | Hindustan Times, citing OMC prices | 4 Dec 2026 |
| Dealer price, petrol | ₹81.06 /L (incl. excise, ex-VAT) | IndianOil Delhi sheet effective 1 Nov 2026, via BytePost and News Lane | 1 Nov 2026 |
| Dealer price, diesel | ₹78.24 /L | same | 1 Nov 2026 |
| Dealer commission | ₹4.47 petrol / ₹3.05 diesel | same | 1 Nov 2026 |
| Delhi VAT line | ₹16.59 petrol / ₹13.91 diesel | same | 1 Nov 2026 |
| Delhi VAT rate | 19.40% petrol; 16.75% + ₹250/kl diesel | PPAC state tax table, via News Lane | 13 Dec 2026 |
| Effective VAT rate used | 19.397% / 17.111% (derived: VAT ÷ (dealer price + commission)) | our arithmetic on the two rows above | — |
| Central excise | ₹11.90 petrol / ₹7.80 diesel | PPAC build-up as on 3 Aug 2026, Lok Sabha USQ 3010, answered by MoS Suresh Gopi | 6 Aug 2026 |
| Brent | $85.39 at 08:30 GMT; up 62 cents from Friday's $84.77 close | Reuters via Livemint | 14 Dec 2026 |
| Brent, October high | $113.43 | Hindustan Times | 4 Dec 2026 |
| USD/INR | 92.1225 | FBIL reference rate, RBI; mirrored by MSEI | 14 Dec 2026 |
| Barrel to litre | 158.987 L | standard conversion, stated on the page as a constant | — |
| OMC breakeven, diesel | $87/bbl | Jefferies, via Business Today | 26 Nov 2026 |
| OMC breakeven range | $85–90/bbl | ICRA, via ABP Live | 11 Dec 2026 |
| Marketing margin at spot | ₹7.7 petrol / ₹0.3 diesel per litre (calculated) | Jefferies, via Business Today | 26 Nov 2026 |
| EBITDA sensitivity | ₹0.50/L ≈ 7% IOC, 8% BPCL, 11% HPCL | analysts quoted by Livemint | 14 Dec 2026 |
| Combined OMC loss | ₹42,000 crore | statement by MoS Petroleum Suresh Gopi, via ABP Live | Nov 2026 |
| 2027 supply surplus | 2.5 mb/d, cut from 3.8 mb/d | IEA Oil Market Report, December 2026 | 11 Dec 2026 |
| 2026 demand change | −2.7 mb/d | same | 11 Dec 2026 |
| Days without a revision | 204 | derived: 25 May 2026 → 15 Dec 2026 | — |

**Columns for the source table on the page:** claim · figure · publication · date · link.

## 5. The formula, stated plainly

```
L_PER_BBL            = 158.987
k                    = FX / L_PER_BBL                  ₹ per litre per $1/bbl of cost
vat_multiplier       = 1 + VAT% / 100
pump_per_dollar      = k × vat_multiplier              ₹ at the pump per $1/bbl
brent_per_rupee_cut  = 1 / pump_per_dollar             $/bbl needed for ₹1 off a litre
margin_pcd           = (breakeven_brent − brent) × k   ₹/L of dealer price above breakeven
affordable_cut       = margin_pcd × vat_multiplier     ₹/L affordable at the pump
threshold_brent      = breakeven_brent − brent_per_rupee_cut
crude_cost_per_litre = brent / L_PER_BBL × FX
```

The single assumption that carries the model: a $1 move in Brent passes through to the per-litre cost one-for-one. It is stated on the page, in the footer, and in the FAQ. It is not measured here and must not be presented as measured.

## 6. Copy blocks

**H1.** Brent fell 24.7% since October. Delhi petrol has not moved in 204 days. Here is the exact price of a ₹1 cut.

**Standfirst.** A litre of petrol in Delhi still costs ₹102.12 and diesel ₹95.20 — unchanged since 25 May 2026, according to PPAC's price table. Brent settled at $84.77 on 11 December and was $85.39 by 08:30 GMT on 14 December. This page converts that gap into paise, works out how far crude has to fall before a cut is affordable, and prints its own arithmetic.

**The quotable line.** A ₹1 a litre cut at the Delhi pump needs Brent at or below $85.55 a barrel. It was $85.39 on 14 December — 16 cents of room.

**Verdict (affordable).** A ₹1 cut is affordable by ₹0.11 a litre.

**Verdict (not affordable).** A ₹1 cut is ₹0.14 a litre short.

**Call to action, primary.** Find the pump before you find the price — petrolpumpsnearme shows every pump in your city with its current rate.

**Call to action, secondary.** If the rate moves, this page recomputes. Bookmark it rather than screenshotting it.

**Meta note under the ladder.** Highlighted row is the nearest whole dollar to today's $85.39. At the current breakeven of $87.00, the ₹1 line is crossed at $85.55.

## 7. SEO

**Title (formula: keyword | outcome).** Petrol price cut calculator | How far Brent must fall for ₹1 off a litre

**Meta description (154 characters).** Brent is $85.39 and Delhi petrol is still ₹102.12 after 204 days. Work out, to the paisa, how far crude must fall before a ₹1 a litre cut is affordable.

**H1 keyword placement.** The H1 carries "₹1 cut" and "Delhi petrol"; the keyword phrase sits in the title, the URL and the first FAQ answer, not repeated in the H1.

**Compact keywords targeted:**

| Keyword | Intent | Demand evidence |
|---|---|---|
| when will petrol price decrease | informational, high volume, evergreen | no volume figure obtained this run; no keyword tool in session. Search Console has no petrolpumpsnearme query data on file |
| petrol price cut calculator | tool intent | none obtained |
| petrol price today delhi | transactional, daily | none obtained |
| why petrol price not decreasing | question intent | none obtained |
| crude oil price vs petrol price india | comparison intent | none obtained |
| diesel price cut date | tool intent | none obtained |

No search-volume figure is printed anywhere on the page or in this spec, because none was obtained from a named source in this run. Attention evidence, stated as such: the crude-versus-pump story was running in at least six Indian outlets between 4 and 14 December 2026 — Hindustan Times, Livemint, ABP Live, Business Today, CNBC-TV18 and Business Standard all carried a version. That is coverage, not demand.

## 8. Schema markup

Emit three blocks as JSON-LD in `<head>` on promotion:

1. **WebApplication** — name, applicationCategory `FinanceApplication`, operatingSystem `Any`, offers price 0 INR, `isAccessibleForFree: true`, plus a `citation` array of the four primary sources.
2. **FAQPage** — the six questions in section 10, verbatim, each with its `acceptedAnswer`.
3. **BreadcrumbList** — Home → Petrol pumps near me → Petrol price cut calculator.

Do **not** mark up the ladder table as a Dataset. It is a live computation, not a dataset, and claiming otherwise is the kind of schema abuse that gets a site demoted.

## 9. Internal links

| Direction | Page | Anchor text |
|---|---|---|
| Out to money page | petrolpumpsnearme city page (Delhi first, then Mumbai, Kolkata, Chennai) | "petrol pumps in Delhi with today's rate" |
| Out | cngpumpsnearme | "CNG pumps near you, and the CNG-versus-petrol monthly bill" |
| Out | `/builds/tools/cng-price-ladder/` (once promoted) | "the CNG price ladder" |
| In from | petrolpumpsnearme city pages, a one-line strip under the rate table | "Why the rate has not moved in 204 days" |
| In from | skmtools tools index | "The ₹1-a-litre test" |
| Sibling | an EMI or fuel-budget calculator on the same site | "what a ₹1 cut is worth on your monthly run" |

Click path: city page → rate strip → this page → "petrol pumps in [city]" → pump listing → local lead-gen or fuel affiliate.

## 10. Outreach list — named, with why

Each of these has already published into this story, so the asset is a follow-up rather than a cold pitch.

| Who | Outlet | Why they would use it | What to send |
|---|---|---|---|
| Rajeev Jayaswal | Hindustan Times | wrote the 4 Dec piece on the ₹99.66 November benchmark and the ₹102.12 freeze; the threshold number is the missing line in that story | the one-sentence verdict plus the working |
| Rahul Banerjee | News Lane | runs a daily petrol/diesel price page and rechecks PPAC by hand; a live calculator is the natural next block on that page | embed offer, one line of code |
| Neil Das | BytePost | built the rupee-by-rupee Delhi breakup on 13 Nov; this extends it to the crude side | the build-up table as a citable image |
| Commodity desk | Livemint | published the $85–86 breakeven note and the 7/8/11% EBITDA sensitivity on 14 Dec | the sensitivity table, scaled to ₹1 |
| Commodity desk | CNBC-TV18 | carries Probal Sen's $85–95 range and the ICICI Securities margin view | the ladder as a screenshot |
| Business desk | ABP Live | published the $85 explainer on 11 Dec with the ICRA and Jefferies breakevens side by side | the disagreement between $85–87 and $85–90, priced |
| Probal Sen | ICICI Securities | his $85–95 range is an input the page can carry; a citation is good for both sides | the FX sensitivity table |
| Saurabh Jain | SMC Global Securities | told Livemint that $85–86 could already be above breakeven — the page tests exactly that claim | the diesel threshold, $85.53 |
| Team-BHP | forum, fuel-price threads | the largest Indian car-owner forum; fuel price threads run for years | a short post with the threshold and the method |
| r/IndiaInvestments, r/CarsIndia | Reddit | OMC margin threads recur; the EBITDA scaling answers the recurring "why are OMC stocks up" question | plain-text post, no link-drop |
| Carbon Copy | energy and climate newsletter | covers Indian energy economics; a sourced threshold is quotable | the sources table |
| MyPetrolPrice and similar daily trackers | small price-tracking sites | they carry the number but not the method; the method is the linkable part | the formula block, attributed |

## 11. Money layer

- **Money page:** petrolpumpsnearme city pages. The click path is rate strip → pump listing → local lead-gen, or fuel affiliate where a purchase follows.
- **Gating:** free. A gated calculator earns nothing on a 21-day window.
- **Capture:** one line under the working — "tell me when the rate moves" — email only, no form fields beyond the address.
- **Adjacent offers:** a paid city-level rate-alert email; a ₹499 "fuel budget audit" for small fleet operators, sold through skmtools.
- **After the window:** refresh the ladder weekly as a rate calendar, then convert to an annual "204 days at ₹102.12" piece when the freeze breaks.

## 12. Risk line

No forecast of a cut date. No motive attributed to the OMCs or to the government. No election reference. The breakeven is an analyst estimate, attributed and dated, and the page says the estimates disagree. Every cancellation of a figure is dated. Nothing here is investment advice, and the footer says so.

## 13. Definition of done

- [x] Opens offline, zero external requests, one file
- [x] Computes: margin, affordable cut, threshold Brent, per-dollar translation, ladder, personal bill
- [x] Prints its own arithmetic with live numbers
- [x] Every published figure carries a source and a date on the page
- [x] `noindex, nofollow` in the staging copy
- [x] Sample run reproduced in `meta.json`
- [ ] Promoted into petrolpumpsnearme with its own design and Astro layout — Dev
- [ ] Schema blocks added at promotion — Dev
