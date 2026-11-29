# The 19 kg operator — a commercial-cylinder cost calculator for small kitchens

**Verdict given:** PARK (right idea, wrong order) · **Original score:** not separately scored — sibling of the 38/45 LPG board card · **Revival:** 7/10
**Tier:** T3 · **Window:** 365 days · **Type:** New niche · **Notion:** https://app.notion.com/p/427d732a925f81a7b548ee65d86ef6c2 (no separate card — this is a sibling of the LPG cylinder price board card, recorded here so it is not lost)

## Where it would live

The same gas-agency near-me property, as `/commercial-cylinder-cost/`. Secondary home: a small-restaurant or tiffin-service costing site, if one is ever registered.

## What it is

A cost calculator built for the buyer of 19 kg cylinders, not 14.2 kg ones. A tiffin service, a café, a small restaurant or a hostel kitchen buys the commercial cylinder, pays 2.24 times the household rate per kilogram, and absorbs a price revision every single month rather than once in six. Inputs: cylinders a month, city, and the dish count or covers served. Output: monthly gas cost, cost per cover, cost per kg, and how much a ₹10 revision moves the month.

The hook is one line: **a small kitchen pays ₹148.42 a kilogram for gas that a household buys at ₹66.34.**

## How to build it

1. Reuse the 11-city commercial table from `builds/tools/lpg-cylinder-cost-calculator/`.
2. Add the operating inputs — cylinders a month, days open, covers a day — and compute cost per cover.
3. Add a revision sensitivity strip: what ₹10, ₹20 and ₹30 a cylinder do to the month and to the cost per cover.
4. Do not invent a benchmark for "good" cost per cover. Publish the number and let the operator judge.

## Effort

4 hours on top of the household build — the data, the design tokens and the revision clock all carry over.

## How it earns

Distributor lead gen for commercial connections (a different, higher-value sale than a household refill), plus affiliate to commercial kitchen equipment and LPG bulk suppliers. A restaurant owner searching this is mid-decision, not browsing.

## Pros

- The data is already collected and verified for the household build; marginal cost is near zero.
- The commercial buyer has money and a recurring, monthly reason to check.
- No competitor publishes a per-kg or per-cover commercial figure.

## Cons

- No host site yet — the gas-agency property does not exist.
- "Cost per cover" needs the operator's own numbers, so the page cannot promise a benchmark.
- Splits the audience before the household page has proved it can rank.

## The fix

Ship the household page first and let it settle for a month. If it holds impressions, this becomes the second page on the same domain with the same design and half the build cost. Building both at once splits the outreach effort across two audiences that need different pitches.

## Keywords

commercial lpg cylinder price today · 19 kg cylinder price [city] · lpg cylinder for restaurant · commercial gas connection cost · lpg cost per plate. Demand evidence: none from a named source this run — no volume figure was available, so none is printed. Attention signal: the 19 kg rate is republished monthly by Goodreturns, Moneycontrol and Jagran Josh, which means the query recurs.

## Data needed

Commercial 19 kg rates for 11 cities — Jagran Josh, 29 Nov 2026 (already on the build). Monthly revision history for 19 kg: only the 1 Nov 2026 change (₹10, to ₹2,820 in Delhi) is currently sourced, from Emitrawala, 1 Nov 2026. MISSING: a 12-month commercial rate series. That is the blocker on the sensitivity strip.

## Risk

Low. No named company, no allegation. Do not tell an operator what their margins should be — publish the cost and stop. Never present the ₹/cover figure as an industry benchmark.

## Reuse as

A cost-per-unit calculator template: the same shape works for any input whose price is a pass-through — diesel for a transporter, electricity for a cold store, flour for a bakery.

## Revisit after

2027-01-15 — one month after the household page's publish-by date, once there is evidence it ranks.
