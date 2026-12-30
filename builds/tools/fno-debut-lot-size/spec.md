# Build spec — The seven F&O debutants of 30 December: what one lot costs

**Site:** skmtools
**Money page:** skmtools audit enquiry (`/audit/`)
**Archetype:** Calculator + reference table (purchase-intent landing page)
**Tier:** T0 breaking (30 Dec 2026) → T3 recurring (every NSE F&O inclusion round, quarterly)
**Window:** 14 days for the news spike; the table shape is reusable at every quarterly inclusion
**Verdict:** BUILD NEXT, 31/45 — flagged on angle fit (2/5): skmtools' audience is Indian small businesses, not derivatives traders
**Source trends:** https://www.moneycontrol.com/news/business/markets/cupid-shares-hit-10-lower-circuit-on-f-o-debut-14113542.html (30 Dec 2026) · https://www.capitalmarket.com/markets/news/corporate-news/cupid-plunges-on-fando-debut-as-traders-step-up-selling/1756214 (30 Dec 2026)

## The one sentence a journalist can quote

Cupid's 1,200-share futures lot was worth ₹3,50,460 at the 30 December close of ₹292.05 — after the stock fell 23% on its first day in the derivatives segment.

## The forced-connection sentence

This works because skmtools already hosts the market arithmetic pages (the expiry-day scoreboard, the 31 December Nifty SIP board), and a new F&O entrant is the one moment a retail reader needs a lot-size number before they can do anything at all.

## Data table

| Column | Value | Source | Date |
|---|---|---|---|
| Stocks entering NSE F&O | Cupid, Billionbrains Garage Ventures, HBL Engineering, Lenskart Solutions, Lloyds Metals and Energy, TD Power Systems, Wockhardt | NSE circular of 9 Dec 2026, reported by ET | 9 Dec 2026 |
| Cupid lot size | 1,200 shares | NSE circular of 29 Dec 2026 | 29 Dec 2026 |
| Cupid strike interval | ₹10 near/mid month, ₹20 far month | same circular | 29 Dec 2026 |
| Cupid initial option strikes | 4 above, 1 at the money, 4 below = 9 strikes | same circular | 29 Dec 2026 |
| Cupid close, 30 Dec | ₹292.05, −23% | Moneycontrol | 30 Dec 2026 |
| Intraday low | ₹280.95 | NDTV Profit | 30 Dec 2026 |
| 52-week high / low | ₹474.45 (10 Dec 2026) / ₹67.51 (5 Jan 2026) | NDTV Profit | 30 Dec 2026 |
| Gain in 2026 before the fall | +262% | Business Today | 30 Dec 2026 |
| Market cap erased | ~₹13,000 crore | Moneycontrol | 30 Dec 2026 |
| Retail shareholders | 4.65 lakh holding 14.91% | Moneycontrol | 30 Dec 2026 |
| Surveillance | Stage I, Long-Term ASM framework | Livemint | 30 Dec 2026 |
| Lot sizes of the other six | **not read — Data Collector to fill** | NSE circular of 29 Dec 2026 | 29 Dec 2026 |

## Page structure

1. **H1** — "The seven F&O debutants of 30 December — and what one lot actually costs".
2. **Sub** — Cupid fell 23% on day one; enter a price and a lot size.
3. **Calculator above the fold** — price, lot size, near/mid or far month. Output: notional value of one lot, then the nine-strike ladder.
4. **The strike ladder** — real HTML table, the at-the-money row highlighted.
5. **"What this tool does not know"** — the ladder is derived from the rule, not the exchange's own strike list. This honesty block is required; it is also what makes the page citable.
6. **Method paragraph** — the formula and the two circular dates.
7. **The seven-stock table** — six lot sizes left as "not read" until Data Collector fills them. Do not guess.
8. **Why Cupid moved** — the price and shareholder table, sourced line by line.
9. **CTA** to the skmtools audit.

## Copy blocks

**SEO title:** `F&O Debut Lot Size Calculator | What One Lot Costs on the Seven Stocks That Entered Derivatives`

**Meta description (155 chars):** `Seven stocks entered the NSE F&O segment on 30 December 2026. Enter a price and lot size to get the notional value of one lot and the nine strikes.`

**The quotable line:** Cupid's 1,200-share futures lot was worth ₹3,50,460 at the 30 December close of ₹292.05 — after the stock fell 23% on its first day in the derivatives segment.

## Schema markup

- `WebApplication`, `applicationCategory: FinanceApplication`, `offers.price: 0`.
- `Dataset` on the seven-stock table, with a licence line and a citation line.
- Do **not** mark up as `FinancialProduct` or give any buy/sell guidance. No `FAQPage` unless a real FAQ block is written.

## Internal links

- From the skmtools tools index and from the expiry-day scoreboard page (the closest neighbour).
- Out to the skmtools audit.
- Do **not** link from the near-me cluster: a derivatives lot size is not a place.

## AI visibility plan

- The quotable statistic (₹3,50,460 and the ₹1,200 lot) sits in the first two screens with its source and date.
- The method paragraph names both NSE circular dates.
- Real HTML tables, not images.
- The honesty block ("the ladder is derived, not published") is the differentiator an AI answer can quote safely.
- Add an `llms.txt` entry.

## Distribution

- On-site page, day one.
- One short video: "Cupid fell 23% on its F&O debut — here's what one lot costs" (YouTube Short, same keyword).
- Reddit: r/IndianStockMarket, r/IndiaInvestments — answer the "what is the lot size" question with the tool.
- Quora answer on "what does entering F&O mean for a stock".
- Newsletter: skmtools list.
- Outreach: Moneycontrol's derivatives desk, Capital Market's corporate-news desk, Business Today markets — each published a Cupid F&O story on 30 December.

## Risk line

Brand safety and legal: this is a securities-adjacent page. Never recommend a direction, never use the words buy, sell, short or target. Attribute the ASM inclusion as a surveillance measure, not a finding of wrongdoing. Attribute the ₹13,000 crore market-cap figure to Moneycontrol by name and date. Say the strike ladder is derived. No claim about any named person's conduct.

## Handoff

- **Data Collector** first, one job: read the NSE circular of 29 December 2026 and fill the six missing lot sizes and the exact strike list for all seven. One hour.
- **Design** second: port the prototype, do not redesign it.
- **Writer** third: the outreach email and the two community answers.
- **Dev** last: publish at a stable URL, add the `WebApplication` and `Dataset` schema.
- No deploy this run; any Cloudflare push goes through `skmstudioservices-cyber/digipincode-india` → `deploy-queue/demo.json`.
