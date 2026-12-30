# Noida and Greater Noida cut the e-bus minimum fare from Rs 20 to Rs 10 — a fare is not a place

**Verdict:** WEAK · **Original score:** 16/45 · **Revival:** 2/10 · **Tier:** T0 · **Window:** 7 days
**Notion card:** https://app.notion.com/p/446d732a925f8194b1f4f1032acd9e48
**Source trend:** https://www.aajtak.in/amp/breakingnews/story/breaking-news-aajtak-in-hindi-30-december-2026-ntc-drmt-2734366-2026-12-30 (2026-12-30)

## Where it would live

NO FIT. busstopnearme could carry a fare line but the near-me cluster has no fare surface, and a fare is not a place.

## What it is

One row on a route-fare table: city, operator, minimum fare before and after, effective date.

## How to build it

Read the fare notification, confirm the date and the routes it covers, add the row. Thirty minutes.

**Effort:** 0.5 hours.

## How it earns

Nothing. busstopnearme has no money page for fares.

## Pros

A clean dated price change in a city the near-me cluster already covers.

## Cons

Angle fit 1/5, purchase intent 1/5, monetisation 1/5. No table exists to put the row on, so building it means building the table first.

## The fix

Do not build a page. If the near-me cluster ever holds route fares, this is one row on it.

## Reuse as

One row on a city bus-fare reference table — the reusable part is the table, not the fare.

## Revisit after

2027-11-30 - 2 — a one-city fare change with no route-level table behind it and no site to land on. busstopnearme answers 'where is the nearest stop', not 'what does the ticket cost'. It is a data row on a route table the cluster does not hold, not an asset.

## Keywords

noida e-bus fare 10 rupees | greater noida electric bus ticket price | nmrc e-bus fare list. No volume figure claimed: no named volume source obtained on 30 December 2026.

## Data needed

The fare notification and its date; the route list and the per-route fare table if one is published. Reported 30 December 2026 (Aaj Tak).

## Risk

Low. Attribute the fare change to the authority's announcement of 30 December 2026; do not state fares for routes not in the notification.
