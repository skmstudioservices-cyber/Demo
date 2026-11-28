# The silver per-gram board for 15 cities — the rate page no aggregator keeps current

**Verdict given:** PARK · **Original score:** 28/45 · **Revival:** 4/10
**Tier:** T1 · **Window:** 10 days · **Type:** New niche · **Notion:** https://app.notion.com/p/426d732a925f8148a1a9eccf6734e9ff

## Where it would live

NEW NICHE — a bullion or personal-finance site. No near-me map site can host a per-city silver rate with any authority.

## What it is

A rate page per city: MCX silver close, converted to per-gram, plus the local premium. It is the page everyone searches for and nobody keeps current.

## How to build it

MCX close per day into a D1 table; a per-city premium field that a jeweller association or a partner supplies; a per-gram and per-tola display with the timestamp on every row. Refresh on a cron, not by hand.

## Effort

14 hours.

## How it earns

Jeweller affiliate and bullion-dealer lead gen. The intent is a purchase, so the click is worth more than an ad impression.

## Pros

- 'Silver rate today' is a daily-habit query in every Indian language
- The calculator from the same trend (36) supplies the traffic that justifies it

## Cons

- The city premium is the whole product and no public source publishes it
- Without it the page is 15 copies of the MCX number with a fake local flavour

## The fix

Do not build 15 city pages. Build the calculator first, then add ONE city rate only if a jeweller association publishes a verifiable premium for it. A rate that is wrong by ₹2,000 is worse than no page.

## Reuse

As a small free tool or reference: a per-gram converter widget — a free tool that earns the visit even without the city table

## Keywords

silver rate today [city] · silver price per gram · silver rate 1 gram · silver coin price today · silver rate near me. Demand evidence: Google Trends India 28 Nov 2026 shows ચાંદી 5K+, चाँदी 5K+ and వెండి 500+ — Google Trends volume bands, third-party estimates (GlyphSignal and Stan Runge India trends pages, 28 Nov 2026). No keyword-tool figure available this run.

## Data needed

MCX silver daily close (Bullion World contract table, retrieved 28 Nov 2026: ₹4,20,048/kg on 29 Jan; ₹2,23,815 on 5 Oct; ₹1,87,490 on 5 Nov; ₹1,43,384 on 25 Nov; ₹1,54,704 on 27 Nov). MISSING: a per-city premium for making charges and GST, by city, from a named source. That field is the blocker.

## Risk

Low legal risk, high accuracy risk. A city-wise silver rate that is wrong by ₹2,000 damages trust permanently. Never publish a city rate without a named source and a timestamp.

## Source trend

https://bullionworld.in/mcx-future-silver-price.php

## Revisit

2027-05-28 (six months; only if a jeweller association publishes city premiums)

## Why revival is 4/10

The underlying demand is real and in three languages, but the missing per-city premium is the whole product. Nothing to build until a source exists.
