> **BUILT 4 December 2026.** This idea is no longer parked. It shipped to the hub as `builds/trackers/gold-rate-near-me/` — the board that reconciles eight published gold rates and prices a chain at each one. Record kept for the reasoning; the build is the artefact.

# Gold rate near me — jeweller board comparison

**Verdict given:** PARK · **Original score:** 39/45 · **Revival:** 7/10
**Tier:** T0 · **Window:** 365 days · **Type:** New niche · **Notion:** https://app.notion.com/p/425d732a925f8195b9c5db8ae0443bd4
**Parked on:** 2026-11-30, in the run that built the wedding tailoring deadline calculator.

## Where it would live

NEW NICHE — a gold-rate property. Name candidates: rateboard.in (register first), sonarate.in, goldrate.city — availability not checked, confirm at a registrar.

## What it is

A city-by-city board of the jeweller association's daily rate for 22K and 24K gold and 999 silver, with yesterday's number beside today's so the page shows direction rather than a level. 'Gold rate today' is the highest-peaking query in India across November 2026 on the third-party trend reading cited on the card, and silver started trending alongside it on 28 November.

## How to build it

A daily scrape of IBJA plus the six city jeweller associations, a small D1 table, and one template page per city per day. The near-me map layer reuses the existing template. **Effort: 16 hours.**

## How it earns

Jewellery affiliate plus lead gen to local jewellers; a 'gold rate near me' map layer mirroring the near-me template; sponsored city pages in the festive fortnight.

## Pros

- Perennial query with a daily reason to return
- Fits the existing near-me template almost exactly
- Silver trending alongside gold doubles the keyword surface

## Cons

- Money-advice adjacency: a rate page slides into a 'buy now' page if nobody guards it
- Needs a daily data pull and a refresh owner — the first missed day kills trust
- New domain, no authority, and the incumbents are large

## The fix

Build it as a rates board only — source, timestamp and yesterday's number on every row, never a buy/sell call. Park it until a data pull can be scheduled daily; a stale board is worse than no board.

**reuse_as:** A free 'today's rate in your city' widget any jeweller can embed — the embed is the link engine.

**revisit_after:** 2026-12-05 — needs a domain decision and a daily data owner before it can be built.

## Keywords

gold rate today; silver rate today; gold rate near me; silver rate today india; gold rate 22 carat today; silver coin price today; gold rate today bangalore. No keyword tool is connected; the near-me and carat variants are unverified.

## Data needed

IBJA daily rate plus each city jeweller association (Mumbai, Delhi, Chennai, Kolkata, Bengaluru, Hyderabad) where it publishes separately. Market context for the week ended 28 Nov 2026: gold +4.36% and silver +6.50% on the week (marketcalls.in, 28 Nov 2026).

## Risk

Money-advice adjacency. Publish rates with source and timestamp, never a buy/sell call. No 'best time to buy' framing.

## Source trend

https://stanrunge.dev/stats/ind/trends

## Revival score

**Re-scored 1 Jan 2027: a gold build now exists in the hub (builds/tools/gold-true-cost, gold-rate-today, gold-chain-true-cost, all Dec 2026) and the NEW NICHE argument is live — the fix has moved from impossible to a domain decision.**
