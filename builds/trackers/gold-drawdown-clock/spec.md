# Build spec — The gold drawdown clock

**Concept (Notion):** The gold drawdown clock — how much a sovereign has lost since the 2026 peak, city by city (NEW NICHE)
**Build type:** tracker (a page holding a running number)
**Tier:** T0 · **Score:** 39/45 · **Verdict:** BUILD NEXT
**Built:** 12 December 2026 · **Publish by:** 14 December 2026 · **Hard stop:** 19 December 2026
**Source trend:** https://economictimes.indiatimes.com/markets/commodities/news/mcx-gold-prices-fall-rs-1100/10-gram-silver-dips-rs-1700/kg-after-3-day-rally-as-fed-rate-hike-bets-loom-time-to-sell/articleshow/136313667.cms (Economic Times, December 2026)
**Target:** NEW NICHE → `/gold-drawdown-clock/`

---

## 1. What the page is

One number, kept current: **how far the 24K gold board sits below its 29 January 2026 peak of ₹1,75,340 per 10 g**, and what that gap is worth in rupees on the weights people actually hold or buy.

The drawdown is not a story that dies when the news cycle moves on. It is a figure that updates every morning the board moves, which is what makes it a tracker rather than an article: the page has a reason to be refreshed, re-crawled and re-cited on every sharp move in the metal. The hook is the 10 December fall — spot gold down more than 3% in a day, its biggest single-day fall since September (NDTV Profit, 11 December 2026) — but the asset outlives the hook.

**Why it earns links:** on a day when gold moves 3%, every business desk wants one sentence with a rupee figure in it. "Gold is 26.73% below its January peak, which is ₹37,496 on a sovereign" is that sentence, and it is arithmetic nobody has to trust us for — the formula is printed on the page.

---

## 2. Page structure, section by section

| # | Section | Content | Job |
|---|---|---|---|
| 0 | Masthead | Kicker, H1, standfirst with both prices, freshness stamp (peak date, last board read, purity basis) | Answer "what and as of when" before the first scroll |
| 1 | Hero drawdown | 26.73% at 5.6rem, a peak-to-now bar, one sentence carrying three rupee figures | The screenshot. The number that gets quoted |
| 2 | Stat strip | Fall per gram · one sovereign · rise to get back · 22K board today | Four figures that cover the four ways people hold gold |
| 3 | The tape | Five dated reads on one sparkline, peak marked, nothing interpolated | Proves the number is a series, not a claim |
| 4 | Calculator | Four inputs (peak, today, grams, order) → eight computed lines | The interactive proof. Every reader can check the arithmetic |
| 5 | The karat ladder | 24K / 22K / 18K peak, today, fall, drawdown; silver as a stub row | Answers the 22K searcher without a second page |
| 6 | Board disagreement table | Five reads, three sources, one week, with times | The trust block. Two vendors never blended in one cell |
| 7 | FAQ | Six questions, matching the query set | AI-answer and featured-snippet surface |
| 8 | Sources footer | Four numbered sources with dates, plus the no-advice disclaimer | The citation block a journalist checks before linking |

**Deliberately absent:** a city table. City boards for 11 December are not captured, and a half-filled city table would break the rule that every cell names its source and timestamp. The city block ships when Data Collector fills it (section 9).

---

## 3. The data table

Every row below is a published figure with a vendor and a date. No figure is carried from memory, and no two vendors are combined in one cell.

| Column | Value used | Source | Date read |
|---|---|---|---|
| 24K peak, ₹/10 g | 1,75,340 | Mint, 6 Dec 2026 (quoting the 2026 peak of 29 Jan) | 11 Dec 2026 |
| 24K, 1 Dec 2026 | 1,26,585 | Mint, 6 Dec 2026 | 11 Dec 2026 |
| 24K, 9 Dec 2026 | 1,34,206 | allindiabullion.com daily table | 11 Dec 2026 |
| 24K, 10 Dec 2026 | 1,30,823 | allindiabullion.com daily table | 11 Dec 2026 |
| 24K, 11 Dec 2026 | 1,28,470 | allindiabullion.com | 11 Dec 2026 |
| 22K, 11 Dec 2026 | 1,17,764 | allindiabullion.com | 11 Dec 2026 |
| 18K, 11 Dec 2026 | 96,353 | allindiabullion.com | 11 Dec 2026 |
| Silver 999, ₹/kg, 11 Dec | 1,55,980 | allindiabullion.com | 11 Dec 2026 |
| Silver 999, ₹/kg, 10 Dec | 1,57,385 | allindiabullion.com daily table | 11 Dec 2026 |
| Spot gold move, 10 Dec | more than −3% in a day, biggest since September | NDTV Profit live blog, 08:43 IST | 11 Dec 2026 |
| Spot silver move, 10 Dec | −6.6%, steepest since May | NDTV Profit live blog | 11 Dec 2026 |
| MCX Feb gold settle | 1,28,367 | NDTV Profit live blog (citing Bullion.co.in) | 11 Dec 2026 |
| MCX Mar silver settle | 1,56,183 | NDTV Profit live blog | 11 Dec 2026 |

**Derived, not published** (computed on the page, shown with the formula):

- drawdown % = (peak − today) ÷ peak × 100
- fall per gram = (peak − today) ÷ 10
- value lost on *g* grams = *g* × fall per gram
- grams bought today for ₹V = V ÷ (today ÷ 10); grams at the peak = V ÷ (peak ÷ 10)
- rise needed to recover = (peak − today) ÷ today × 100
- 22K = today × 22/24; 18K = today × 18/24

**Validation built into the page:** the 22K and 18K rows are computed from the 24K rate and then compared with the published 11 December quotes. ₹1,28,470 × 22 ÷ 24 = ₹1,17,764.17 against a published ₹1,17,764; × 18 ÷ 24 = ₹96,352.50 against ₹96,353. The ladder matches the board to the rupee, which is the page's own proof that the arithmetic is right.

**Still missing (Data Collector):** one row per city per vendor per timestamp for the current week — Delhi, Mumbai, Chennai, Jaipur, Patna at minimum. Until those exist the city block does not ship.

---

## 4. Copy blocks

**H1:** The gold drawdown clock

**Standfirst:** The 24K board peaked at ₹1,75,340 per 10 g on 29 January 2026. On 11 December it read ₹1,28,470. This page holds that gap as one running number, and turns it into rupees on a sovereign, on a ₹3 lakh order, and on the rise it would take to get back.

**The quotable line** (the sentence a journalist can lift whole):

> Gold is 26.73% below its 29 January peak — ₹4,687 a gram, ₹37,496 on one 8 g sovereign — and the same ₹3 lakh that bought 17.110 g in January buys 23.352 g today.

**Sub-heads:** 01 — the tape · 02 — your number · 03 — the karat ladder · 04 — the boards disagree · 05 — questions

**Call to action** (the page's own, not an ad): *"Put your own two prices in"* — the calculator sits above the tables because the reader's own number is the reason they scrolled.

**Secondary CTA, for the promoted version:** *"Get the number each morning"* — a one-field email capture that sends the drawdown figure when it moves more than 1% in a day. Free, no account, unsubscribe in one click.

**Tone rules:** subtraction, never forecast. No "gold will recover", no "time to buy", no target price. The word "should" does not appear.

---

## 5. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Gold rate drawdown from the 2026 peak | What the fall is worth on 1 sovereign, in rupees`

**Meta description (154 characters):**
`Gold is 26.73% below its ₹1,75,340 peak. See what the fall is worth per gram, on 8 g and on ₹3 lakh — with every rate and date sourced.`

**H1 / URL:** H1 as above; `/gold-drawdown-clock/`

**Compact keywords and their demand evidence:**

| Keyword | Evidence | Source |
|---|---|---|
| gold rate today | India's No.1 trending search of 2026 (a rank, not a volume) | Google India Year in Search 2026, published 9 Dec 2026 |
| silver rate today | India's No.6 trending search of 2026 | Same |
| gold price fall today | The 10 Dec story: biggest single-day fall since September | NDTV Profit, 11 Dec 2026 |
| gold rate 22 carat today | Covered by the karat ladder section | — |
| gold rate tomorrow prediction | Answered with arithmetic and an explicit refusal to forecast | — |

No volume figure is printed for any of these because no third-party volume was obtained this run. A rank is not a volume.

**Schema (JSON-LD, three blocks):**

1. `Article` with `datePublished` 2026-12-12, `dateModified` on every refresh, `author` SKM Studio, `about` Gold.
2. `FAQPage` with the six questions from section 7 verbatim.
3. `Dataset` — `name` "Gold drawdown, 24K India, 2026", `variableMeasured` "24K gold rate per 10 g", `temporalCoverage` 2026-01-29/2026-12-11, `creator` SKM Studio, `isAccessibleForFree` true, `citation` the four sources.

---

## 6. Internal links and the money path

The card is honest about this: **no property in the portfolio monetises bullion today.** The traffic is real and purchase-intent ("gold rate today" is a buying search), and there is no listing, affiliate or lead route to receive it. Three options, in order of cost:

1. **Email list, owned asset.** "The morning number" — one figure, sent when the drawdown moves more than 1% in a day. Cheapest route to owning the audience before a site exists. Cost: one form, one cron.
2. **Bridge into mapsnearme.** A "jewellers near you" block, city-parameterised, linking to the directory's listing pages. The category is **not verified** — Dev confirms it exists and has inventory before the block ships.
3. **Host on skmtools** as a free tool under the "answers one question and prints its arithmetic" rule, with the audit enquiry as the money page.

**Internal links, once promoted:**

- → `mapsnearme` jewellers category (city-parameterised) — *"What a jeweller near you is quoting today"*
- → `skmtools` business-visibility audit — only if the page is hosted there
- ← from `bharatlive` macro wall, "Gold" tile
- ← from `builds/trackers/gold-rate-near-me` (the 4 December board reconciliation) as the sibling page: that one explains *why five boards disagree*, this one explains *how far the fall has run*

**Two adjacent paid ideas for the same audience:** a ₹499/month "gold purchase log" that tracks a family's actual holdings against the peak (a spreadsheet with a number in it, which is what this audience already keeps by hand); and a ₹2,000 one-off "jewellery bill checker" that reconciles a bill against the day's IBJA rate and flags over-charging on making charges.

**Follow-ups that keep the page alive after the trend decays:** (a) a quarterly refresh with the same formula and a new peak if one forms; (b) a "peak-to-peak" annual page comparing 2026 with 2027; (c) a sibling page for silver once a silver peak is captured — the missing peak is the only reason silver is a stub row today.

---

## 7. Outreach list — named, with the reason

| Who | Why they would cite it | What to send |
|---|---|---|
| **Mint (Livemint) markets desk** | Their own 6 Dec piece supplied the peak and the 28% figure; this page extends their number to 11 Dec and adds the sovereign arithmetic | The quotable line plus the 22K validation |
| **NDTV Profit commodities desk** | Broke the 10 Dec fall with the settle prices; this page is the retail translation of their futures story | The 5-point tape, with their 08:43 IST read credited |
| **Economic Times Wealth** | Ran the ₹1,100/10 g fall story the tracker was built on | The drawdown figure and the karat ladder |
| **Business Standard markets** | Publishes a daily gold rate table; a drawdown column is a shape they do not run | The formula and the two-row validation |
| **Goodreturns.in** | Sells gold-rate SEO itself; a peak-relative number is a different angle from a same-day table | The method paragraph, not the data |
| **Bullion.co.in** | Named as the source behind the NDTV settle figures; their own data, our arithmetic | The Dataset block and a data-credit line |
| **CAclubindia / Taxguru newsletters** | Their audience buys gold as an asset and reads arithmetic | The sovereign and ₹3 lakh lines, framed as household accounting |
| **r/IndiaInvestments** | Weekly "is gold worth it now" threads; the recovery asymmetry (26.73% down needs 36.48% up) is the answer they never get | A plain-text answer with the formula, no link drop |
| **Personal-finance newsletters:** Finshots, Weekend Investing (r/india), Ditto Insights | Each explains one number to a large list; this is a number with a table behind it | The 26.73% figure plus the 22K check |
| **Small Indian gold-rate bloggers** (Pricekeeda, Simrahi, News Adda — all quoted in the sibling build) | They publish daily tables and have no drawdown view; a link costs them nothing and gives their readers context | A data-credit offer: their board, our arithmetic, credited per row |

---

## 8. Promotion checklist (Dev)

1. Re-read the 24K board the morning it goes live; replace the "11 Dec" values everywhere they appear (hero, stats, tape, ladder, table, FAQ, sources). The date string appears 14 times — search for `128470`.
2. Add the four source URLs as live links in the footer.
3. Insert the three JSON-LD blocks; validate with the Rich Results test.
4. Add the URL to the host site's `sitemap.xml` and `llms.txt`.
5. Only then remove `<meta name="robots" content="noindex, nofollow">` from the staging copy — the promoted copy carries its own head.
6. Wire the daily refresh: one cron, one vendor, one row per day into D1 (`gold_board(date, vendor, purity, price_per_10g, read_at)`). Never two vendors in one row.
7. Confirm the mapsnearme jewellers category exists before linking to it.

---

## 9. Routing

| Job | Agent | Why |
|---|---|---|
| City table — one row per city per vendor per timestamp for the current week | **Data Collector** | The only block that needs a scrape; everything else is already sourced |
| Visual: promote the dark ledger treatment into the host site's own tokens | **Design** | The look is captured in `designs/layouts/gold-drawdown-clock/`; it must survive the move |
| Publish, schema, sitemap, daily cron | **Dev** | Site-stack work |

---

## 10. Risk line

Arithmetic only. The page must never say whether to buy, hold or sell, must never print a target price, and must never use the word "prediction" in a heading. Vendor boards disagree by ₹1,000–3,000 per 10 g; every cell names its vendor and timestamp and no two vendors are combined in one cell. The "recovery" figure is labelled as arithmetic, not a forecast. Not investment advice — the disclaimer sits in the calculator panel and the footer, not only at the bottom of the page.

**Brand safety:** clean. No named person, no allegation, no disaster, no medical or legal claim.
