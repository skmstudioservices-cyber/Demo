# The rupee at 92.4 - what every 1% costs on a $10,000 import invoice (no host site)

**Verdict.** WEAK · **Original score.** 24/45 · **Revival.** 5/10 · **Tier.** T0 · **Window.** 10 days · **Build.** 2 hours

## Where it would live
No site in the portfolio owns currency. The nearest honest home is SKM-Studio's tools page as a fixed-fee invoice converter, and even that is a stretch: the audience for a web-visibility audit is not the audience converting dollar invoices.

## What it is
The rupee closed at 92.29 per dollar on 17 December 2026 after touching 92.37 during the session, its second straight losing session, with Reuters-sourced reports on 18 December saying the RBI was selling dollars in onshore and offshore markets to support it (Moneycontrol live blog, 17 December 2026; BusinessLine, 17 December 2026). The searcher's real question is what the move does to a bill already raised in dollars. A converter takes the invoice value, the rate at which it was raised, and today's rate, and prints the rupee difference - which is arithmetic nobody can dispute.

## How to build it
1) Take invoice currency, invoice amount, and the rate on the invoice date. 2) Take today's FBIL reference rate. 3) Print the rupee difference and the percentage. 4) Add a 1% sensitivity row so the reader sees the shape of the exposure rather than one point. 2 hours. The hard part is not the code, it is resisting the forecast.

## How it earns
None that is credible. A currency converter on a web-audit site converts nothing. The only honest route is an importer newsletter, which the portfolio has no standing to start.

## Pros
Enormous query volume on the trend, and the arithmetic is unimpeachable. The 1% sensitivity table is a genuinely linkable object that no news article has built.

## Cons
Forecast intent dominates the query set and a forecast is not publishable here. The rate changes hourly, so the page ages in a day and the trend window is ten days at most. No money page, no audience match, and a financial-adjacency risk with nothing on the other side of the ledger.

## The fix
Do not build it as a page about the rupee. If it is built at all, build it as a fixed-fee invoice converter with the rate stamped and dated, on a site whose audience actually invoices in dollars - which this portfolio does not have today.

## Reuse as
A free 'invoice FX converter' that prints the rupee difference between the invoice rate and today's FBIL rate, with a 1% sensitivity row. Sits on SKM-Studio's tools index and earns the visit, not the article.

## Revisit after
never

## Compact keywords
usd to inr; dollar rate today; rupee vs dollar today; import invoice exchange rate; rupee fall impact on importers; fbil reference rate

## Data needed
FBIL reference rate, daily. Invoice amount and invoice-date rate, entered by the reader.

## Risk
Financial-advice adjacency. No forward rate, no prediction, no 'should you hedge' answer. If the page ever prints an expectation of where the rupee goes, it should be taken down.

## Source trend
https://www.thehindubusinessline.com/markets/sensex-claws-back-losses-it-slide-deepens/article71826867.ece (2026-12-17)

## Notion
https://app.notion.com/p/43ad732a925f81db8887d9326a38e201

## Revival reasoning
High search volume, no buyer. The queries are forecast intent - 'usd to inr forecast', 'will rupee fall further' - and a forecast page is exactly the thing a site with no financial standing should not publish. Revival 5 because the same arithmetic becomes a genuinely useful free tool for an importer, and tools do not need standing.

## Update 29 December 2026 — the rate moved again

The rupee hit an intraday low of 93.7825/USD on 29 December 2026, its weakest in more than a month and about 2% weaker over nine sessions (Economic Times, 29 Dec 2026). At 93.78 a $10,000 invoice costs ₹9,37,825; at 88 it costs ₹8,80,000. The calculator's three rates become 88, 92.79 and 93.78.

Revival stays 5: the arithmetic is still good and the host is still missing.
