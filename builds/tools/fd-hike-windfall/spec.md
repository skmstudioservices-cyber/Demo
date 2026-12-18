# Build spec — FD hike windfall calculator

**Slug:** `fd-hike-windfall` · **Type:** tools (calculator) · **Tier:** T0 · **Score:** 39/45 · **Verdict:** SHIP NOW
**Target site:** banksnearme · **Target path:** `/fd-hike-windfall/`
**Built:** 18 December 2026 · **Publish by:** 21 December 2026 · **Hard stop:** 8 January 2027
**Source trend:** SBI and HDFC Bank raise select-maturity term deposit rates by up to 35 bps — The Hindu BusinessLine, 16 December 2026. <https://www.thehindubusinessline.com/money-and-banking/sbi-hdfc-bank-hike-fd-rate-on-select-maturities-up-to-35-basis-points/article71823170.ece>
**Trigger evidence:** सावधि जमा (term deposit) was India's #1 Google Trends search on 18 December 2026, 10,000+ searches — third-party aggregation (glyphsignal.com/google-trends/in), a third-party estimate, not a bank figure.

---

## 1. The one-sentence claim

SBI's 25 basis point move is worth ₹1,311 on a ₹5,00,000 one-year deposit and HDFC Bank's 35 basis point move is worth ₹1,836 — and the same HDFC move, locked for five years, is worth ₹11,844.

That sentence is the whole page. Everything below either proves it or lets the reader replace the numbers with their own.

## 2. Page structure, section by section

| # | Section | What it does | Why it is in this order |
|---|---|---|---|
| 0 | Dateline strip | "Rate revision · SBI 15 Dec 2026 · HDFC Bank 16 Dec 2026" left; "Page built 18 Dec 2026 · rates as published, verify before you deposit" right | Provenance before the headline. A rate page that does not show its effective dates is not citable. |
| 1 | Masthead | Hindi kicker (सावधि जमा · term deposit), H1 with the three rupee figures inline, standfirst carrying both banks and both moves | The search that brought them was in Hindi; the H1 answers in English with the numbers, so the page works for both readers and for the snippet. |
| 2 | Answer band (full-bleed, dark) | Four mono cells: windfall ₹1,835.69 · per ₹1 lakh ₹367.14 · per basis point ₹52.45 · new maturity ₹5,33,825.77 | The answer above the fold, before any input. Most readers leave with the number. |
| 3 | Calculator | Three presets (HDFC 1y +35, SBI 1y +25, custom), four inputs: principal (box + slider), tenor in months, old rate, new rate. Six live outputs. | The purchase-intent core. Presets keep a first-time reader from having to know two rates; custom keeps a reader from a third bank from bouncing. |
| 4 | Tenor ladder + bars | The same windfall at 12, 24, 36 and 60 months, computed live, with a proportional bar per row and the reader's own tenor tinted | The insight: a rate move is a per-year gift, so tenor multiplies it. This is the section a journalist lifts. |
| 5 | Weights panel | Per ₹1,00,000 of principal, per basis point, per extra quarter, senior-citizen +50 bps, windfall per year of tenor | Makes the model auditable without exposing the code. |
| 6 | Working strip | Every substitution printed for the current inputs: `M = P × (1 + r/400)^q`, old, new, difference, bps, per-bp, per-lakh, yield | The proof. A page that shows its arithmetic gets cited; one that hides it gets doubted. |
| 7 | Self-test line | Recomputes the published HDFC and SBI samples on load and prints PASS with both figures | The page states its own verification. If a future edit breaks the maths, the page says so in public. |
| 8 | Rate card table | Ten rows: SBI 91–179d, 1y, 2–3y, 444d, 777d; HDFC 1y, 18–24m, 2y1d–3y, senior 1y, senior 2y1d–3y — each with effective date and the maturity on ₹5,00,000 | The table is what the query "FD rates December 2026" actually wants. Two rows are tinted: the ones that moved. |
| 9 | Note block | What the page is and is not; why the number is small; five dated sources | Pre-empts the "is this advice" question and the "where did 6.25% come from" question in the same breath. |
| 10 | Staging footer | `Staging · not indexed · built 18 Dec 2026` and `Promotes to banksnearme · /fd-hike-windfall/` | Removed on promotion. |

## 3. Data table

Every figure on the page comes from one of these rows. Nothing is carried from memory.

| Column | Value | Source | Source date |
|---|---|---|---|
| SBI 91–179 days | 5.20% | SBI retail term deposit rate page, effective 15 Dec 2026 | page last updated 14 Dec 2026 |
| SBI 1 year to <2 years | 6.50% (was 6.25%) | SBI rate page; pre-revision rate from fds.money change log | 15 Dec 2026 / 17 Dec 2026 |
| SBI 2 to <3 years | 6.65% | SBI rate page | 14 Dec 2026 |
| SBI 444 days (Amrit Vrishti) | 6.60% | SBI rate page | 14 Dec 2026 |
| SBI 777 days (Sapta Nidhi-777) | 6.75% | SBI rate page | 14 Dec 2026 |
| SBI senior citizen premium | +50 bps | SBI rate page | 14 Dec 2026 |
| HDFC Bank 1 year | 6.60% (was 6.25%) | The Hindu BusinessLine, 16 Dec 2026; Mint, 17 Dec 2026; pre-revision from fds.money change log, 17 Dec 2026 | 16–17 Dec 2026 |
| HDFC Bank 18–24 months | 6.75% | BusinessLine, 16 Dec 2026 | 16 Dec 2026 |
| HDFC Bank 2y 1d – 3 years | 6.90% | BusinessLine, 16 Dec 2026 | 16 Dec 2026 |
| HDFC senior citizen | 7.10% (1y) / 7.50% (2y1d–3y) | BusinessLine, 16 Dec 2026 | 16 Dec 2026 |
| Peak general rate, SBI/HDFC/ICICI/BoB | 6.75%–6.95% | Economic Times, 17 Dec 2026 | 17 Dec 2026 |
| Search demand, सावधि जमा | 10,000+ searches, #1 in India | Google Trends India read through glyphsignal.com — **third-party estimate** | 18 Dec 2026 |
| banksnearme baseline | "banks nearby" 144 impressions | Google Search Console, first-party, on file | 1 Nov – 2 Dec 2026 |

**Method.** Maturity M = P × (1 + r/400)^(months ÷ 3). Quarterly compounding; the exponent counts completed quarters, so a tenor must be a multiple of 3 months. Windfall Δ = M(r_new) − M(r_old). Value of one basis point = Δ ÷ bps. Effective annual yield = (M ÷ P)^(12 ÷ months) − 1. Pre-tax throughout: TDS is not modelled because it depends on the reader's total interest income across all deposits.

## 4. Copy blocks

**H1.** Two banks added 25 to 35 basis points. Here is what that is actually worth on your deposit.

**Kicker.** सावधि जमा · term deposit

**Standfirst.** SBI raised its one-year card rate from 6.25% to 6.50% on 15 December. HDFC Bank went from 6.25% to 6.60% on 16 December. On ₹5,00,000 for a year that is ₹1,311 and ₹1,836 of extra interest — and the same hike, locked for five years, is worth ₹11,844. Enter your own amount below and the page does the arithmetic in front of you.

**Quotable line (for a journalist, one sentence).** The 35 basis point increase HDFC Bank announced on 16 December is worth ₹367 per lakh of deposit over one year and ₹2,369 per lakh over five — quarterly compounding, at the bank's own card rates.

**Sub-head, tenor section.** The longer you lock it, the bigger it gets.

**Sub-head, rate card.** What the two banks now publish.

**Call to action (primary, after the calculator).** Check what your own bank pays today on a branch near you — banksnearme lists branches, timings and the deposit counters that are open now. *Anchor: "banks near me". Target: the reader's city page.*

**Call to action (secondary, after the rate card).** Comparing a term deposit against another product? Run the same money through the rate ladder and see what a 25 or 50 basis point move does at every tenor. *Anchor: "FD rate ladder". Target: `/fd-rate-ladder/`.*

**Trust line, above the note.** Rates change without notice. Every figure here carries the date it took effect; check the bank's own page before you deposit.

## 5. SEO

**Title** (formula: `Target Keyword | Benefit or Searcher's Outcome`):
`FD Rates Dec 2026 | What the SBI and HDFC Hike Is Worth on Your Deposit`

**Meta description** (155 characters):
`SBI and HDFC Bank raised deposit rates on 15-16 Dec 2026. Enter your amount: the page prints the old maturity, the new one, and what each basis point is worth.`

**H1:** as above. **URL:** `/fd-hike-windfall/`. **Canonical:** `https://banksnearme.pages.dev/fd-hike-windfall/`.

**Compact keywords** (target the page, in the searcher's words):

| Keyword | Demand evidence | Source |
|---|---|---|
| सावधि जमा | #1 in India, 10,000+ band | Google Trends India via glyphsignal.com, 18 Dec 2026 — third-party estimate |
| fixed deposit rates today | none obtained | — |
| FD rates December 2026 | none obtained | — |
| SBI FD rate 1 year | none obtained | — |
| FD calculator 5 lakh | none obtained | — |
| senior citizen FD rate 2026 | none obtained | — |
| banks nearby | 144 impressions, first-party | Search Console, 1 Nov – 2 Dec 2026 |

The Hindi query is the only one with measured volume; the English set is the purchase-intent spine and carries no volume evidence yet. Say so on the card rather than implying demand that was not measured.

**Schema** — three blocks in one `@graph`:

1. `WebApplication` — `name` "FD hike windfall calculator", `applicationCategory` "FinanceApplication", `operatingSystem` "Any", `offers` price 0 INR, `featureList` the six outputs, `datePublished` 2026-12-18, `dateModified` on each rate refresh.
2. `FAQPage` — the six questions from the draft's FAQ block, verbatim.
3. `BreadcrumbList` — Home → Banks near me → FD hike windfall calculator.

Do **not** add `FinancialProduct` or `InvestmentOrDeposit` markup: that schema describes an offer being sold, and this page sells nothing. Do not add `Dataset` — the numbers are the banks', not a dataset the page owns.

## 6. Internal links

| Link | Anchor | Placement | Why |
|---|---|---|---|
| `/fd-rate-ladder/` | "FD rate ladder" | After the rate card | The sibling calculator; the two should link both ways so the pair owns the FD query set |
| banksnearme city page (e.g. `/mumbai/`) | "banks near me" | Primary CTA | The money page. Branch list, timings, deposit counter |
| `/sbi-777-day-fd-calculator/` (skmtools) | "SBI's 777-day scheme" | Inside the rate card, on the 777-day row | Same audience, deeper question; a cross-domain link that is genuinely useful |
| Branch detail pages | "this branch" | City page only | Where a reader converts from "what rate" to "which branch" |
| skmtools audit | "check how visible your bank is" | Footer, small | Secondary monetisation for co-operative banks and NBFCs that pay above card rate |

## 7. Outreach list

Named targets, each with the reason they would care. Send the quotable line and the prototype link, not the draft.

| Target | Why this one | Angle to lead with |
|---|---|---|
| Mint Money (mint.com) | Covered the HDFC revision on 17 Dec 2026; runs a "what it means for you" follow-up on every rate move | The five-year number: ₹2,369 per lakh, 6.4× the one-year figure |
| The Hindu BusinessLine (thehindubusinessline.com) | Broke the story on 16 Dec 2026; money pages carry rate tables | Their own table, priced: what each row is worth on ₹5 lakh |
| Economic Times Wealth | Published the 6.75%–6.95% peak-rate comparison on 17 Dec 2026 | The gap between peak rate and the 6.50% one-year card rate, in rupees |
| Moneycontrol Personal Finance | Runs an FD calculator; a story needs a number, not another calculator | "₹52 per basis point per ₹5 lakh" as the unit of the story |
| fds.money | Independent rate-change log — the source the other outlets quote | Offer the windfall column for their change log; they already hold the old rates |
| Paisabazaar / BankBazaar blogs | Rank on "FD rates" head terms and rewrite at every revision | The tenor ladder as an embeddable table |
| Value Research | Fixed-income audience that cares about real return, not headline rate | Yield after quarterly compounding: 6.66% effective on a 6.50% card rate |
| r/IndiaInvestments | Rate-revision threads fill with the same question every time | Post the calculator as an answer, not as a link drop — one comment, the number, then the link |
| r/personalfinanceindia | Same question, less technical audience | The ₹367-per-lakh figure, which fits in a comment |
| ET Money / Dezerv newsletters | Personal-finance newsletters that need one number a week | The 6.4× tenor multiplier, offered as a chart |

Do not pitch a "best FD rate" ranking to any of them. The page does not rank banks and neither should the pitch.

## 8. Promotion checklist

1. Rebuild `index.html` in banksnearme's Astro stack at `/fd-hike-windfall/`; drop the `noindex` meta and the staging footer; add the site header, the analytics tag and the `@graph` from section 5.
2. Keep the self-test line — it is the page's credibility, and it fails loudly if a rate is mistyped.
3. Add the rate card to the site's shared data file so the refresh is one edit, not ten.
4. Link from every city page with the anchor "banks near me" and from `/fd-rate-ladder/` in both directions.
5. Refresh on the February 2027 MPC and on any intra-cycle revision; the fds.money change log is the fastest trigger.
6. When the card rate table is stale by more than one revision, retire the page into the ladder rather than leaving a stale number live.

## 9. Risk line

A rate table and an arithmetic calculator, not advice. Every cell carries the bank's own effective date and a "verify before you deposit" line. The page never ranks banks as best, never says where to deposit, and never forecasts a rate. Senior-citizen premium and the 777-day scheme's conditions are stated as the bank states them. No named person is discussed and no allegation is made. Brand-safety check: clean.
