# The expiry-day scoreboard — Nifty closed lower in 10 of the last 12 series expiries, Bank Nifty in all 12 (skmtools) (PARK)

**Verdict:** PARK · **Original score:** 30/45 · **Revival:** 4/10 · **Tier:** T1 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/445d732a925f81b8bdb1ddcb7d6a833f
**Source trend:** https://www.zeebiz.com/market-news/news-closing-bell-sensex-nifty-fall-as-profit-booking-weighs-on-d-street-why-did-stock-market-fall-anil-singhvi-explains-407813

## Where it would live

No markets host. skmtools is the nearest surface and it sells visibility audits, not market data.

## What it is

One table: the last 24 monthly series expiries, Nifty and Bank Nifty close on expiry day against the previous close, plus the day's move. One headline row: how many of the last 12 were down.

## How to build it

Pull NSE bhavcopy for the last 24 monthly expiries, compute close-on-expiry against prior close for Nifty 50 and Nifty Bank, date every row, and recompute the 10-of-12 and 12-of-12 figures from scratch. Do not repeat the analyst's numbers — replace them.

**Effort:** 6 hours.

## How it earns

Nothing directly. It is a link magnet at best; no purchase intent sits behind 'expiry day history'.

## Pros

A broker's claim that is easy to check and easy to get wrong — a recomputed table is the correction, and corrections get cited. The data is free and stable (NSE bhavcopy).

## Cons

No markets host in the portfolio. The claim belongs to Anil Singhvi and Zee Business, not to us. 'Nifty falls on expiry day' is a well-worn retail trope, so the link competition is blogs with an audience already.

## The fix

Do not build the page. If a markets site is ever opened, this is one of its first dated data tables — recomputed, not repeated. Until then keep the bhavcopy script as a skmtools utility.

## Reuse as

A free 'expiry day calculator' — type a month, see the last 24 expiry-day moves — which earns the visit without the article.

## Revisit after

2027-01-28

## Keywords

nifty expiry day closing data | bank nifty expiry day decline | monthly expiry dates 2027 | nifty f&o expiry history (no search-volume source obtained on 29 Dec 2026)

## Data needed

NSE bhavcopy for the last 24 monthly expiries; NSE trading-holiday and expiry calendar 2027. The 10-of-12 and 12-of-12 figures are Anil Singhvi's, reported by Zee Business on 29 Dec 2026, and must be recomputed before publication. Same-day close: Nifty 25,274.85 (-0.46%), Sensex 82,181.98 (-0.41%), Bank Nifty 62,849.75 (-0.86%).

## Risk

Attribute the claim to the analyst who made it and date it. Recompute before publishing. No buy/sell language, no prediction.
