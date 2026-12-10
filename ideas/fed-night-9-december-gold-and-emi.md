# Fed night, 9 December — what a 25bp hike does to your gold and your EMI by Friday

**Verdict given:** PARK · **Notion score:** 28/45 · **Revival score:** 4/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 3 days

## Where it would live

skmtools, secondarily the gold-rate surface already in build. The near-me cluster cannot hold it: a Fed decision ends in no place.

## What it is

The FOMC meets on 9 December 2026 with the dollar index near 105 and the US 10-year above 5%; Indian strategists expect a 25bp hike. The asset is a two-column consequence table: a rupee and gold move on one side, an EMI on a repo-linked home loan on the other, both computed from the same rate change.

## How to build it

A two-input calculator: the Fed move in bps and your outstanding loan, returning the EMI delta and the gold price at which the rupee move nets out. About 4 hours, mostly sourcing the pass-through assumptions.

**Effort:** about 4 hours.

## How it makes money

skmtools audit enquiries, plus gold-loan and gold-savings affiliate already running on the gold surface.

## Pros

- The date is known and sourced, so the page can be live before the event
- Deterministic arithmetic once the pass-through assumption is stated
- Reuses the EMI delta table already built for the RBI hike

## Cons

- A Fed decision does not pass through to Indian retail rates in any fixed way, so the whole page rests on an assumption
- Three-day window: worthless by 11 December
- Every business newspaper will publish the same consequence table on the morning of 10 December

## The fix — what would make it worth building

Drop the Fed framing and keep the arithmetic: publish it as 'what a 25bp move does to a repo-linked EMI' with no date in the title, then refresh it on every central-bank day. It becomes a permanent tool instead of a dated post.

## As a reusable asset

**Reusable as:** A rate-change-to-EMI widget that any rate story can embed.

**Revisit after:** 2026-12-10

## Why this revival score

4/10. The arithmetic is reusable but the window is three days and the premise needs an assumption the portfolio cannot source. Build the undated version, not this one.

## Carried from the Notion card

- **Compact keywords:** fed rate decision 9 december india impact; gold price after fed meeting; emi after fed rate hike; rupee dollar fed decision. **Demand evidence:** no keyword tool was run for this concept, so no volume figure is claimed.
- **Money page:** skmtools audit enquiries, plus gold-loan and gold-savings affiliate already running on the gold surface.
- **Data needed:** FOMC date and expected move (BusinessLine, 7 Dec 2026); dollar index and US 10-year (same); RBI repo at 6.00% after the 4 Dec hike; the bank's repo-linked spread.
- **Risk:** Financial-advice adjacency. Never predict a rate or a gold price; present arithmetic under a stated assumption.
- **Source trend:** https://www.thehindubusinessline.com/markets/sensex-nifty-open-higher-as-it-stocks-lead-fed-meet-in-focus/article71785717.ece (2026-12-07)
- **Notion:** https://app.notion.com/p/42fd732a925f8121ae78ff6e0f22af08

## Re-score — 9 December 2026 (12:05 IST run)

Refreshed on the day the decision lands. **28/45 to 29/45, still PARK.** The Fed decision is due tonight and the asset cannot be live before it, so the window has closed rather than opened. What changed: "fed meeting interest rates" was #3 on India's Google Trends at a 2,000 traffic score on 9 December 2026 (glyphsignal.com/google-trends/in; stanrunge.dev Google Trends IN), and gold was flat at Rs 13,102/24K with dealers explicitly waiting on the Fed and on wedding-season demand (Good Returns, 9 December 2026). Verdict unchanged: the durable version is the next Fed date, 27 January 2027, which already has its own card at BUILD NEXT 30/45.

## Re-score — 10 December 2026 (09:15 IST run)

Refreshed the morning after the decision. **29/45 to 30/45, still PARK.** The Fed raised 25 bps to 4.00-4.25% on 9 December 2026, announced 12:30 am IST on 10 December, as widely expected (Mathrubhumi English, 10 December 2026). The pre-decision levels a page would have needed: IBJA 999 gold Rs 1,29,053 per 10g on 8 December excluding GST, MCX February gold Rs 1,30,192 on 8 December, spot gold $3,743.83/oz on 9 December, USD/INR close 92.5350 on 8 December (Moneycontrol, 9 December 2026; Mint, 8 December 2026). The window closed rather than opened: a pre-decision explainer was worthless by 10 December. The durable version is the 27 January 2027 card, which already exists at BUILD NEXT 30/45.
