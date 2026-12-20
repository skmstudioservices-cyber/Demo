# NRI remittance timing table - the rupee at 92.3 with FPIs buying and DIIs selling, and no host to hold it (NEW NICHE)

**Verdict:** PARK · **Original score:** 29/45 · **Revival:** 5/10 · **Tier:** T1 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/43cd732a925f8182905af0919a92e517
**Source trend:** https://nextgenintel.substack.com/p/the-rupee-rose-while-the-dollar-hit

## Where it would live

No host. Would need a new domain - check availability at a registrar; do not assume any name is free.

## What it is

One table: the RBI reference rate per day for 90 days, the spread between the day's high and low across three providers, and the cost of sending $1,000 on each day. The reader sees what a week of waiting actually cost, in rupees, instead of a forecast.

## How to build it

1) Pull the RBI reference rate daily into a static JSON. 2) Record one provider's quote per corridor per day - USD-INR, GBP-INR, AED-INR, CAD-INR, SGD-INR. 3) Compute the 7-day and 30-day cost of delay for a fixed remittance. 4) Publish the spread, never a prediction.

**Effort:** 12 hours.

## How it earns

Remittance affiliate or a paid rate-alert subscription. Neither exists today.

## Pros

The intent is purchase-adjacent and repeats monthly. The arithmetic is unambiguous and self-verifying. Nobody in the portfolio is competing for it.

## Cons

No site can claim it, and the queries are dominated by banks and transfer providers with far more authority. Two sources gave different rupee closes for adjacent days (92.27 on 19 Dec, 92.32 on 18 Dec), which is exactly the ambiguity a rate page cannot afford.

## The fix

Ship it as a free rate-watch table on a domain that already has a reason to exist, not as a comparison page. If no such domain appears, fold the daily rate into bharatlive as one tile and stop there.

## Reuse as

A single daily tile on bharatlive - 'what $1,000 bought you this day last week' - which costs an hour and needs no domain.

## Revisit after

2027-06-30 - or immediately if a remittance affiliate relationship lands.

## Keywords

usd to inr forecast | best time to send money to india | nri remittance charges comparison | rupee vs dollar today. No volume claim.

## Data needed

RBI reference rate per day; FPI and DII net flows (FPIs bought ₹10,393.43 crore in the week to 18 Dec 2026 while DIIs sold about ₹900 crore, NextGen Intel, 19 Dec 2026); rupee closes 92.27 on 19 Dec (HexaWealth) and 92.32 on 18 Dec (Aalok Daily Wrap); provider quotes for five corridors.

## Risk

Medium. No forecast of your own - historical spread only. Print both rupee closes and name each source.
