# GIFT Nifty is India's top trending search today — and the portfolio has no market surface

**Verdict:** WEAK (23/45) · **Revival:** 4/10 · **Tier:** T4 · **Type:** New niche · **Window:** 90 days
**Notion:** https://app.notion.com/p/437d732a925f81d48cc0c9dbc72da7ec
**Source:** Google Trends India, 15 December 2026, 05:29 IST snapshot via https://trandboli.com/ — "gift nifty live", 2,000+ searches, the single largest trending query in India that hour. Corroborated by https://glyphsignal.com/google-trends/in for the same date, which lists "gift nifty live" first with a 2,000 traffic score.

## Where it would live

A new domain, not a portfolio asset. Nothing in the portfolio is a markets property: digipincode owns pincodes, examstatus owns results, airqualitynearme owns air. Forcing a Nifty number onto a near-me site would break the "where is the nearest X" template, and forcing it onto skmtools would put a live market feed on a tools page.

## What it is

Every trading morning before 09:15 IST, a large slice of Indian retail searches "gift nifty live" to guess the open. The query is the single biggest trending search in the country on 15 December 2026, ahead of a Premier League match and a Bigg Boss episode. It is also the most commoditised: NSE itself, every broker app and a dozen finance sites publish the same number, live.

The only uncrowded angle is not the number but the gap: GIFT Nifty's implied open versus the Nifty's actual 09:15 print, logged daily and scored for accuracy over a month. Nobody publishes the scoreboard.

## The three name candidates

1. **giftnifty.live** — the query verbatim plus a `.live` extension that explains itself. Register this first.
2. **preopen.in** — broader (NSE pre-open, BSE, GIFT Nifty), a better category name later, but nobody searches "preopen" today.
3. **niftypreopen.com** — two keywords and `.com` authority, but longer than the query and already crowded by broker landing pages.

Availability is not verified for any of the three. Check them at a registrar (Namecheap or BigRock) before any work starts; a domain being free today is not a promise it is free tomorrow.

## How to build it

Cheapest first version, 8 hours: one page, one cron. Pull the GIFT Nifty pre-open print before 09:15 IST and the Nifty open at 09:15, store both, and render a table of the last 30 trading days with the implied-versus-actual delta. No live ticker, no chart library, no auth. The daily row is the product.

## How it earns

Thinly. Broker affiliate pays per funded account, but the largest Indian brokers run small or no affiliate programmes, and the searcher wants a number, not an account. Realistic: ₹0–5,000 a month at best, against a daily cron that breaks whenever NSE changes a page.

## Pros

- The demand is proven on the day: 2,000+ band, rank 1 in India.
- The accuracy scoreboard is genuinely uncrowded, and it is a link magnet for finance writers.
- A daily-return cron is a shape the portfolio already runs well (isrotracker, examstatus).

## Cons

- Angle fit 1/5 — a new domain with no portfolio authority behind it.
- Freshness burden: the page is worthless if the cron misses a morning.
- The query lives for fifteen minutes a day, so the ad inventory is tiny.
- Risk 3/5: publishing a market number carries an accuracy obligation, and any hint of a tip crosses into advice the owner must not give.

## The fix

Stop trying to win the live number — NSE wins that. Publish only the scoreboard: how close GIFT Nifty's implied open came to the actual open, every trading day, with the miss in points. That is a table nobody else keeps, and it needs no live feed at all.

## reuse_as

A monthly reference table: "GIFT Nifty implied open versus actual open, month by month" — 30 rows, no live data, no cron on the critical path. It can sit as a single page on any markets property the owner eventually owns, or as a free downloadable on skmtools.

## revisit_after

31 March 2027 — revive only if the owner has bought or built a markets property by then. Without one, this stays a new-niche note and nothing more.

## Keywords

`gift nifty live` · `gift nifty today` · `nifty pre open market live` · `gift nifty live chart` — Google Trends India, 15 Dec 2026, 05:29 IST snapshot: "gift nifty live" 2,000+ searches, rank 1 (third-party estimate, Google's rounded band, mirrored by trandboli and glyphsignal). No Search Console data exists because the portfolio has no markets property.

## Data needed

NSE's GIFT Nifty pre-open page and the Nifty 09:15 IST open print, captured daily with a stated capture time on every row. Both public; the discipline is the timestamp, not the data.

## Risk

Every row must carry its capture time and a "not investment advice" line. No stock tips, no price targets, no "buy" language — the owner is not a registered adviser and the brand-safety list rules out anything that reads as advice.
