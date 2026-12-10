# Build spec — Gold rate today: the round-trip loss

**Slug** `gold-rate-today` · **Type** `tools` · **Tier** T1 · **Score** 41/45 · **Verdict** BUILD NEXT (built this run)
**Trend** Google published Year in Search 2026 for India on 9 December 2026. "Gold rate today" is the No.1 fastest-rising search in the country for the year, ahead of the IPL, the WPL and the FIFA World Cup; "Silver rate today" is No.6. Google gives rank only, no volumes.
**Target site** NEW NICHE (Notion card type: New niche). Fastest promotion path: `mapsnearme`, which already carries jeweller listings and city pages.
**Window** 5 days for the news peg (the Year in Search release); 365 days as a rate tool. Publish by 12 December 2026, hard stop 31 December 2026.
**Source trend** https://blog.google/intl/en-in/products/indias-year-in-search-2026-moments-looks-and-memes-that-trended-this-year/ (9 December 2026)

---

## 1. The one-sentence pitch

> On 10 December 2026 a 10 g 22K chain bought in Delhi at ₹1,18,938 per 10 g costs ₹1,43,693 on the bill and is bought back for ₹1,15,370 the same day — ₹28,323, or 19.71%, never comes back, and this page computes that gap for any weight, city and making charge.

## 2. Why this build, and not another gold page

Two gold builds already sit in the hub and this one must not repeat them:

| Existing build | What it does | What it does not do |
|---|---|---|
| `trackers/gold-rate-near-me` (4 Dec) | Reconciles eight publishers' 24K/22K/18K for one morning; prices the same chain at all eight | Does not price the sell-back side |
| `tools/gold-quote-band-checker` (9 Dec) | Places a jeweller's Delhi quote inside the seven-publisher band; bills the piece | Delhi only; uses ₹45 as the hallmarking fee |

This build's distinct asset is the **second half of the transaction**: what the jeweller pays back. Nobody publishes a round-trip number, and it is the number a family actually argues about. It also carries a dated correction the other two do not: the BIS hallmarking fee is **₹75 per gold article since 14 September 2026**, not ₹45.

## 3. Why it is linkable

- One quotable number that is not a rate: **19.71%**, the share of a gold bill that never comes back at a 12% making charge and 5% wastage.
- A second: **+24.55%** — the rise in the metal rate needed before selling back breaks even.
- A dated correction: the fee moved from ₹45 to ₹75 on 14 September 2026, and most Indian gold calculators still print ₹45. A journalist can check that in one search.
- It is arithmetic, not opinion. Every line is on screen and re-runnable, and the inputs are editable so a reader can price their own quote instead of ours.

## 4. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 0 | Hero | 22K Delhi ₹1,18,938/10 g · ₹28,323 lost on a 10 g chain · 19.71% · +24.55% break-even | The whole finding above the fold |
| 1 | The bill | Six inputs (city, purity, grams, rate, making %, wastage %, hallmark fee, buyback deduction) and a six-line invoice that recomputes on every keystroke | The tool. This is what makes the page an asset and not a table |
| 2 | The board | Six cities, 24K and 22K, premium vs the cheapest, then bill / buyback / loss / loss % at the reader's own inputs | Shows the loss % is set by the charges, not the city — the insight a rate table cannot give |
| 3 | The fee that changed | ₹45 → ₹75 from 14 September 2026; ₹200 consignment minimum unchanged; silver unchanged at ₹35 | The dated correction. The hook for a consumer-affairs journalist |
| 4 | Method | The seven lines of algebra, on the page | Makes the number checkable and quotable |
| 5 | FAQ | Five questions, `<details>`, mirrored as FAQPage schema | AI-answer surface and the query shapes |
| 6 | Sources + disclaimer | Seven figures, each with publisher and date; not-advice line | Trust, and the only thing that makes the arithmetic checkable |

## 5. The data table

Captured 10 December 2026, 06:10 IST. ₹ per 10 grams.

| City | 24K | 22K | 22K premium vs cheapest | Bill, 10 g 22K* | Buyback* | Loss* | Loss %* | Source |
|---|---|---|---|---|---|---|---|---|
| Delhi | 1,29,750 | 1,18,938 | — | 1,43,692.63 | 1,15,369.86 | 28,322.77 | 19.71% | Bullion.co.in via NDTV Profit, 10 Dec 2026 |
| Mumbai | 1,29,980 | 1,19,148 | +210 | 1,43,946.21 | 1,15,573.56 | 28,372.65 | 19.71% | same |
| Chennai | 1,30,350 | 1,19,488 | +550 | 1,44,356.76 | 1,15,903.36 | 28,453.40 | 19.71% | same |
| Kolkata | 1,29,800 | 1,18,983 | +45 | 1,43,746.97 | 1,15,413.51 | 28,333.46 | 19.71% | same |
| Bengaluru | 1,30,080 | 1,19,240 | +302 | 1,44,057.30 | 1,15,662.80 | 28,394.50 | 19.71% | same |
| Hyderabad | 1,30,180 | 1,19,332 | +394 | 1,44,168.39 | 1,15,752.04 | 28,416.35 | 19.71% | same |

\*At 10 g, 12% making, 5% wastage, ₹75 hallmarking, 3% buyback deduction.

Supporting figures:

| Figure | Value | Source | Date |
|---|---|---|---|
| "Gold rate today" rank, India, overall | No.1 | Google Year in Search 2026, India edition; Economic Times report | 9 Dec 2026 |
| "Silver rate today" rank, India, overall | No.6 | same | 9 Dec 2026 |
| Year in Search method | 1 Jan – 23 Nov 2026; 10x growth test against 2025; no volumes published | Google Trends methodology, via ppc.land | 9 Dec 2026 |
| Hallmarking fee, gold article | ₹75 (was ₹45) | BIS (Hallmarking) Amendment Regulations, 2026; Economic Times | in force 14 Sep 2026; reported 16 Sep 2026 |
| Hallmarking fee, consignment minimum | ₹200 | BIS Hallmarking FAQs | accessed 10 Dec 2026 |
| Hallmarking fee, silver article | ₹35 | same | accessed 10 Dec 2026 |
| Making charge range | 6–10% plain chain; 10–14% standard necklace; 15–25% bridal | DigiRake making-charge table; Aditya Birla Capital | 2026 / 14 Oct 2024 |
| Wastage, 916 gold | 3–7% | IIFL Finance | 24 May 2024 |
| GST split | 3% on metal + wastage, 5% on making | Aditya Birla Capital | 14 Oct 2024 |
| Buyback deduction | 3% of gold value (97% paid); making, wastage, GST not refunded | PCJ Jeweller buyback policy; Talla Jewellers buyback policy (4%) | accessed 10 Dec 2026 |
| Silver, 10 Dec 2026 | ₹1,60,590 / kg | Bullion.co.in via NDTV Profit and Livemint | 10 Dec 2026 |

## 6. Copy blocks

**Headline (H1):** Gold rate today, and the money that does not come back

**Subhead:** India's most-searched term of 2026 is a price check. The price on the board is not what you pay, and what you pay is not what you get back. This page prices both sides of one purchase, in one city, on one morning.

**The quotable line (for a journalist, one sentence):** A 10 g 22K chain bought in Delhi on 10 December 2026 at ₹1,18,938 per 10 g costs ₹1,43,693 with a 12% making charge and 5% wastage, and the jeweller pays ₹1,15,370 to buy it back — 19.71% of the bill never comes back.

**Secondary quotable line:** The BIS hallmarking fee for a gold article has been ₹75 since 14 September 2026, not the ₹45 most Indian gold calculators still print.

**CTA (primary):** Enter your jeweller's rate — see the loss before you pay
**CTA (secondary, for the promoted page):** Get the daily rate for your city

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Gold rate today: the 19.71% you lose buying a 22K chain | SKM Studio`
(62 characters before the brand suffix — keep the brand only if the template allows 70+.)

**Meta description (154 characters):**
`Gold rate today in 6 cities, then the bill and the buyback priced side by side. On 10 Dec 2026 a 10 g 22K chain lost 19.71% the day it was bought.`

## 7. Schema markup

Three blocks, all inline JSON-LD:

1. `WebApplication` — name, applicationCategory `FinanceApplication`, `offers` price 0 INR, `featureList` the six inputs, `datePublished` 2026-12-10.
2. `FAQPage` — the five questions in section 5, verbatim, with the same answers.
3. `Dataset` — the six-city capture: name "Indian city gold rates, 10 December 2026, 06:10 IST", `temporalCoverage` 2026-12-10, `creator` the publisher credited (Bullion.co.in), `isBasedOn` the NDTV Profit URL, `variableMeasured` 24K and 22K per 10 g. This is what makes the capture citable rather than scraped.

Do **not** mark up a price as an `Offer` — these are reference rates, not offers for sale.

## 8. Internal links

| Link | Anchor | Why |
|---|---|---|
| `/gold-rate-today/` (canonical home of this asset) | "today's gold rate board" | Hub page; this build becomes its calculator block |
| `gold-loan-ltv-rescue` | "gold loan LTV rescue calculator" | Same metal, different decision — a borrower arriving from a rate search |
| `mapsnearme` jeweller listings | "jewellers near you" | The near-me cluster's only honest bridge: a rate ends in a shop |
| `skmtools` audit | "free browser tools from SKM Studio" | Brand and tool-discovery surface |
| `gold-quote-band-checker` | "does your jeweller's quote sit inside today's band" | Sibling check; keep both, do not merge the data |

**Merge note:** `gold-quote-band-checker` declares `target_url_path` `/gold-rate-today/` and uses the stale ₹45 fee. When this build promotes, it should absorb that checker as a second block and retire the ₹45 line. Do not publish two pages on one path.

## 9. Named outreach list

Each entry is a person or desk to email, and the reason they would care. No contact addresses are invented here; use the publication's byline or the newsletter's reply address.

| Who | What to send | Why they would care |
|---|---|---|
| Moneycontrol personal finance desk (Dipen Pradhan, who files the daily city rate story) | The 19.71% round-trip figure and the six-city table | They publish a rate table every morning and have never published the sell-back side of it |
| Livemint money desk (Jocelyn Fernandes, daily city gold/silver rates) | The ₹45→₹75 correction | Their rate pages link to calculators that still use ₹45 |
| NDTV Profit markets desk | The Dataset block and the capture timestamp | They are the source credited; a citable dataset reflects well on them |
| Economic Times Wealth / ET Online (Sneha Kulkarni, who reported the fee change) | The "most calculators still say ₹45" finding, dated | It is the follow-up to their own September story |
| The Hindu BusinessLine gold-rate page (R Dinakaran) | The break-even figure, +24.55% | Their page is rate-only; a break-even number is a new line for them |
| Goodreturns / 5paisa content teams | The round-trip calculator as an embeddable widget | Both run rate pages with no buyback maths |
| Consumer Education & Research Centre (CERC), Ahmedabad | The bill-line audit as a consumer-rights example | Hallmarking fee and making-charge disclosure are their beat |
| r/IndiaInvestments and r/personalfinanceindia | A plain post: "I priced the buyback on today's rate — here is the 19.71%" | The subreddit argues this exact question weekly; a computed answer travels |
| Jagoinvestor and other Indian personal-finance newsletters | A guest explainer built on the same numbers | They need a fresh, sourced, non-advice angle on gold every December |

## 10. Money layer

- **Offer the traffic feeds:** a daily city rate page (display) → this calculator (engagement) → a "rate alert" email list → jeweller lead-gen on `mapsnearme`.
- **Gating:** free, no gate. A calculator that asks for an email before answering does not get cited and does not get linked.
- **Placement that does not damage trust:** no jeweller ad above the loss figure. A single "compare jewellers near you" block after section 2 is the honest position.
- **Two adjacent paid ideas:** (1) a city-premium alert for buyers waiting on a dip — ₹49/month; (2) a BIS-fee and making-charge compliance sheet sold to small jewellers who need the invoice lines right.
- **Follow-ups that keep it alive:** a daily rate refresh (one row per city per day), a quarterly "what changed in charges" note, and an annual Year-in-Search re-check every December.

## 11. Build effort

About 6 hours: 2 for the rate capture and the fee verification, 3 for the page and the calculator, 1 for the draft and the outreach list. The prototype in this folder is the first 4 of those.

## 12. Risk line

Money advice and commodity-price sensitivity. The page shows a sourced retail rate with its timestamp and venue, prices a stated set of charges, and states plainly that it does not forecast a price. It must never imply a rate will rise, never carry a "buy now" frame, and must keep the not-advice line above the fold on the promoted page. The buyback percentages are other companies' published policies and are attributed to them, not presented as an industry rule.
