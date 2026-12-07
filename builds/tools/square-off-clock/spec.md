# Build spec — The Square-Off Clock

**Concept:** Your last minute to exit an intraday trade, broker by broker, after SEBI's 7 December 2026 market-timing change.
**Host site:** skmtools (free browser calculators that print their own arithmetic). Secondary surface: SKM-Studio tools page.
**Archetype:** live clock / calculator with a dated reference table.
**Verdict:** SHIP NOW · **Score:** 35/45 · **Window:** 21 days of peak interest, evergreen after.
**Due date:** 8 December 2026 · **Review:** 14 December 2026

---

## 1. The forced-connection sentence

> This works because skmtools already ships free browser calculators that print their own arithmetic — an EMI delta table, a percentile calculator, a CADR calculator — and a broker's square-off time is the same class of object: one subtraction, one dated table, one fee.

**Caveat, stated honestly:** skmtools' stated audience is Indian small businesses, not traders. Angle fit is 3/5, not 5/5. The calculator is on-brand for the site's *form*; the audience is borrowed. That is why the money line has to be a broker referral, not an audit enquiry.

## 2. Page structure, section by section

| # | Section | Purpose | Content |
|---|---|---|---|
| 1 | Kicker + H1 | State the change, not the tool | "Free tool · updated 7 December 2026" / "Your last minute to exit an intraday trade" |
| 2 | Sub-head | The one-sentence promise | "SEBI's new market timings took effect today. Every broker's auto square-off clock moved with them." |
| 3 | Live card | The tool | IST clock, broker select, position-type select, cut-off time, minutes left, fee avoided, last-new-order time |
| 4 | "What actually changed today" | Trend first | The 3:15 halt is gone; CAS 3:31–3:38/3:40; F&O to 3:45; expiry VWAP 3:00–3:30 |
| 5 | Amber warning box | The insight nobody else has | The 3:05–3:12 cut-off was an artefact of the 3:15 halt; Zerodha already collapsed to 3:25; three brokers had not republished |
| 6 | Reference table | The linkable asset | Broker × position type × cut-off × fee × **date the row was read** |
| 7 | "How the minutes-left figure is computed" | The AI-quotable method paragraph | Four bullets + a worked example with real numbers |
| 8 | "Three things this changes for you" | Consequence | Longer window; closing price is no longer the VWAP; expiry settlement moved |
| 9 | FAQ | Long-tail capture | Delivery unaffected; no new MIS after cut-off; time is not a guarantee; times may move again |
| 10 | Sources + disclaimer | Trust | Named, dated sources; "not investment advice" |

## 3. The data table

| Broker | F&O stocks | Other stocks | F&O | Fee with 18% GST | Read on |
|---|---|---|---|---|---|
| Zerodha | 3:25 pm | 3:25 pm | 3:26 pm | ₹59.00 / order | 7 Dec 2026 |
| Upstox | 3:10 pm | 3:25 pm | 3:25 pm | ₹88.50 / order (Plus ₹59) | 13 Oct 2026 |
| Groww | 3:05 pm | 3:20 pm | 3:20 pm | ₹59.00 / position | 13 Oct 2026 |
| Angel One | 3:10 pm (pages differ) | 3:10 pm | 3:20 pm | Normal brokerage only | 13 Oct 2026 |

**Where each number comes from**

- Zerodha cut-offs and ₹50 + 18% GST: Zerodha support, "What are the auto square-off timings for open intraday positions?" — read 7 December 2026.
- Upstox, Groww, Angel One cut-offs and fees: onetradejournal.com, "Auto Square Off Charges and Times at 13 Indian Brokers", checked 13 October 2026 against the brokers' own pages.
- Upstox "new intraday orders stop at 3:09 / 3:22 / 3:24": same source.
- Session timings after 7 December: Zerodha Z-Connect, "Changes to Closing Auction Session (CAS)", 2 December 2026; corroborated by The Hindu BusinessLine, 7 December 2026.
- Angel One internal disagreement (3:15 support page vs 3:10 knowledge-centre, 27 Aug 2026): onetradejournal, 13 October 2026.

**Data the build still needs (Data Collector, ~2 hours):** re-read Upstox, Groww and Angel One's own pages on 8 December 2026 and replace the 13 October rows with 8 December rows. Add Dhan and Fyers if their pages state a time. Do not guess a broker's time.

## 4. Copy blocks

**Headline:** Your last minute to exit an intraday trade

**Sub-head:** SEBI's new market timings took effect today. Every broker's auto square-off clock moved with them. Pick your broker and position type to see the cut-off, the minutes left, and the fee you avoid by closing yourself.

**The quotable line (for the journalist and for the AI answer):**
> Zerodha's cut-off on a stock with futures and options was 3:12 pm last week. It is 3:25 pm today — thirteen minutes that exist only because the 3:15 pm trading halt for F&O stocks was removed on 7 December 2026.

**Second quotable line:**
> Every broker's auto square-off charges ₹50 plus 18% GST, so ₹59, for a position you could have closed yourself for normal brokerage.

**Call to action:** "Check your broker's cut-off before 3 pm — and if you are choosing a broker this month, the square-off time is the fee schedule nobody puts in the comparison table." → broker comparison page.

## 5. SEO

**Title (58 chars):** Broker Square-Off Time Today (7 Dec 2026 Change) | Your Last Minute to Exit

Actually use the formula: `Target Keyword | Benefit or Searcher's Outcome`

**Title:** Broker Square-Off Time | Your Last Minute to Exit an Intraday Trade

**Meta description (154 chars):** SEBI's 7 December 2026 market-timing change moved every intraday cut-off. Check your broker's auto square-off time, the minutes left, and the ₹59 fee you avoid.

**H1:** Your last minute to exit an intraday trade

**Schema:** `WebApplication` (name, applicationCategory: FinanceApplication, operatingSystem: Any, offers: price 0, INR) + `FAQPage` (the four FAQ items) + `Table` markup on the broker grid. Do **not** add `FinancialProduct` or any `InvestmentOrDeposit` type — it invites a YMYL classification the page does not want.

**Internal links:** skmtools home (the tool index), the EMI delta table (same "one subtraction" family), SKM-Studio tools page. One link out to the broker comparison page once it exists.

## 6. AI visibility plan

- **The one quotable statistic:** 3:12 pm → 3:25 pm, thirteen minutes, caused by the removal of the 3:15 pm F&O halt. It is a before/after pair with a date, which is what answer engines lift.
- **The method paragraph:** section 7 above. Named, formula-shaped, with a worked example (15:08:30 → 17 minutes → ₹59). Answer engines quote method paragraphs that show arithmetic.
- **The table:** the broker grid, with a "read on" date per row. Dated rows are what make a table citable a month later.
- **Crawlable structure:** plain HTML table, no JS-rendered table, no accordion hiding the numbers. The calculator is JS; the table is not.
- **`llms.txt`:** not needed for one page, but add the page to skmtools' sitemap with `lastmod` 2026-12-08 so a refresh is detectable.

## 7. Distribution

| Channel | What goes there |
|---|---|
| On-site | The tool page on skmtools, plus a one-paragraph post on SKM-Studio linking to it |
| YouTube | 90-second screen recording: "Your intraday square-off moved today — here's the new time at 4 brokers" |
| Reels / Shorts | 20-second cut of the same recording, ending on the ₹59 number |
| Reddit | r/IndianStreetBets and r/IndiaInvestments — answer the "why did my position square off at 3:12" threads with the table, not a link drop. Read each sub's self-promotion rule first |
| Quora | "What is the auto square-off time in Zerodha?" — the answer is now different from every answer written before 7 December |
| Newsletter / partner | One line to any Indian personal-finance newsletter that covered the CAS change in August |

**Named outreach list**

1. **Zerodha Z-Connect** — already published the rule change; a tool that shows the consequence is a natural follow-up comment, not a pitch.
2. **onetradejournal.com** — maintains the 13-broker square-off table this page cites. Offer the corrected 7 December rows; they will want the update and will link the source.
3. **markethud.com** — published a four-broker square-off comparison on 20 October 2026 that is now out of date for F&O stocks.
4. **Dhan blog** — ran a "latest auto square-off timings" post on 6 November 2026.
5. **Capitalmind / PrimeInvestor newsletters** — both explain market microstructure to retail readers and both covered the August CAS rollout.

## 8. Risk and guardrails

- **Not investment advice.** No "sell before 3:25" framing. The page states a cut-off and a fee. Add the disclaimer in the footer, in plain words.
- **Do not accuse a broker of hiding a fee.** State the published figure and the date read. Where pages disagree, say so and take the earlier time.
- **Stale data is the real risk.** A wrong square-off time costs a reader ₹59 and their position. Every row carries a read date, and the table must be re-read before any re-promotion.
- **No claim about returns.** The page must never imply intraday trading is profitable.
