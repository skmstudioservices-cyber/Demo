# The barrier-free toll list — which plazas lose the boom first, and what it saves you

**Verdict:** PARK · **Original score:** 38/45 · **Revival:** 6/10 · **Tier:** T1 · **Window:** 45 days
**Notion card:** https://app.notion.com/p/432d732a925f81ec85cdc3ecbcafa488
**Source trend:** https://timesofindia.indiatimes.com/india/high-traffic-toll-plazas-to-get-priority-for-barrierless-tolling/articleshow/1 (2026-12-15)

## Where it would live

tollplazanearme

## What it is

The Ministry of Road Transport is sequencing high-traffic and city-limit plazas into barrier-free (MLFF) tolling first. The asset is a list: plaza, corridor, state, current mode, announced MLFF status, and the queue minutes the change removes. A 'is my plaza on the list' checker, not an essay.

## How to build it

7 hours, most of it reconciling the ministry's list against the plaza data the site already holds. The checker itself is a filter over a table.

**Effort:** 7 hours.

## How it earns

tollplazanearme plaza pages. Fuel and tyre affiliate on the corridor pages, plus the FASTag comparison slot which already converts on the MLFF penalty calculator.

## Pros

- The site already has the plaza inventory, so the list is an enrichment rather than a new dataset
- tollplazanearme already shows toll-query impressions in Search Console, unlike most of the cluster
- The MLFF penalty calculator already exists on the hub and this list feeds it

## Cons

- The published list is partial and will change; a stale 'is it barrier-free' answer is worse than none
- The build competes for the same hour as the circle-rate page and loses on freshness
- No dated per-plaza confirmation exists yet — the ministry has announced sequencing, not a notification

## The fix

Build it after the first notified plaza list, not after the announcement. Until then the honest asset is a single page that says which corridors are sequenced and links the existing MLFF penalty calculator.

## Reuse

**reuse_as:** A 'will this plaza be barrier-free' checker as a free tool, with the announced status and the date of the announcement printed beside each answer.

**revisit_after:** 2027-01-20

## Keywords

barrier free toll plaza near me | MLFF toll plaza list India | toll plaza without stopping | Electronic City toll plaza FASTag | Attibele toll plaza | toll plaza near me open

## Data needed

Plaza name, NH corridor, state, current mode (FASTag / hybrid / MLFF), announced status and announcement date, from the ministry's releases. Plaza coordinates and opening hours already exist in the tollplazanearme inventory.

## Risk

A wrong 'barrier-free' claim sends a driver into a queue. Print the announcement date beside every status and label unconfirmed plazas 'not announced'.

## Revival score

**6/10** — 6/10 — the right site, the right shape, and the inventory already exists. Held back only because no per-plaza notification has been published; build the week the first list is notified.
