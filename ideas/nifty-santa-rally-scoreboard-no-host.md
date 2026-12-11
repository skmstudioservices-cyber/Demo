# Nifty's Santa-rally scoreboard - five numbers, one dated verdict (WEAK: no markets site to host it)

**Verdict given:** WEAK · **Notion score:** 22/45 · **Revival score:** 3/10
**Tier:** T3 (recurring, every December) · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 21 days
**Notion:** https://app.notion.com/p/433d732a925f8176a393dbff4518e79d

## Where it would live

NO FIT. The portfolio has no markets, brokerage or personal-finance surface. The nearest hosts are skmtools (a business-visibility audit tool) and banksnearme (where is the nearest branch), and neither has standing to publish a Nifty view. The forced-connection sentence needs a clause of justification, which is the test for WEAK.

## What it is

A year-end scoreboard that answers one question with five sourced numbers instead of a prediction: the Nifty close, the all-time high it must clear (26,373), the 10-year December hit rate, the month's FII and DII flow, and how many sessions are left. Motilal Oswal's Siddhartha Khemka put 27,000 by December-end on the table on 1 December 2026; Bajaj Broking's December outlook on 2 December 2026 recorded a record Rs 1.58 trillion of November FII inflow. The page's job is to hold those claims to a dated count rather than add a sixth forecast.

## How to build it

A single table refreshed each trading day by a scheduled job: date, Nifty close, distance to 26,373, distance to 27,000, FII net, DII net, sessions remaining. The arithmetic is trivial; the discipline is refusing to add a view.

**Effort:** about 4 hours for the page and the refresh job, once a market-data source is chosen.

## How it makes money

Nothing directly. No brokerage, demat or advisory affiliate exists in the portfolio, and a markets page monetised by affiliate links is a regulated-adjacent surface the owner has so far avoided.

## Pros

- Every number is public and dated, so the page cannot be wrong about its facts
- December recurs, so the shape is reusable every year with a one-day refresh
- It is the honest counter to a prediction cycle, which is a quotable position

## Cons

- No host site, so the page would launch with zero domain authority against Moneycontrol and ET
- Forecast-adjacent content invites a "this is advice" reading whatever the disclaimer says
- The window is 21 days and then the page is stale until next December

## The fix - what would make it worth building

Only build it behind a markets niche that already exists. If the owner ever registers one, this becomes the December fixture and the January "did it happen" follow-up writes itself.

## As a reusable asset

`reuse_as`: a free "Nifty vs its all-time high" progress bar that lives inside a markets site's sidebar - one number, refreshed daily, no article.

## Revisit

`revisit_after`: 2027-11-15 - the shape is right and the season is fixed, so re-propose it only when a markets surface exists.

## Detail

- **Keywords:** nifty year end target 2026 · santa rally meaning · nifty 27000 · nifty december 2026 outlook · sensex year end. No demand figure: no Search Console property in the portfolio covers markets queries (portfolio.md, 5 Dec 2026) and no third-party volume was obtained for this run.
- **Data needed:** NSE close and all-time high; 10-year December seasonality; FII/DII daily flows. Sources: NSE, Moneycontrol 1 Dec 2026, Bajaj Broking monthly outlook 2 Dec 2026.
- **Risk:** forecast content reads as investment advice unless every number is attributed and the page states it is not advice.
- **Source trend:** https://www.moneycontrol.com/news/business/markets/is-santa-rally-coming-this-year-analysts-weight-on-whether-bulls-will-take-nifty-to-27-000-mark-by-december-end-14092795.html (1 December 2026)
