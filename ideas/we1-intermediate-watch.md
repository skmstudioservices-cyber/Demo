# The WE1 watch — which big sites still chain through a P-256 intermediate

**Slug:** `we1-intermediate-watch`  
**Verdict given:** WEAK · **Original score:** 18/45 · **Revival score:** 2/10  
**Tier:** T1 · **Window:** 21 days · **Status in pipeline:** Draft  
**Notion card:** https://app.notion.com/p/42dd732a925f8173a3addb7d2234fec9

## Where it would live

Nowhere on its own. One paragraph of /p256-certificate-checker/.

## What it is

A watch page listing well-known sites that still chain through Google Trust Services' WE1 intermediate, whose key is P-256 under a P-384 root — six of the eight affected sites in the Sulat survey (The Hacker News, 4 Dec 2026).

## How to build it

2 hours to build, plus an unbounded refresh burden, because every listed chain can change at renewal.

**Effort:** 2 hours.

## How it earns

Nothing direct.

## Pros

- A vivid worked example: a P-384 root does not save a P-256 intermediate
- Names people recognise, which is why a writer would cite it

## Cons

- A snapshot of other companies' infrastructure that changes without notice
- Naming specific companies as affected is a correction magnet
- No search demand for the intermediate's name outside a few hundred practitioners

## The fix

Use WE1 as the worked example inside the checker's explanation, and keep the survey as a dated citation rather than a page.

## Reuse as

One worked-example paragraph and a two-row diagram (root P-384, intermediate P-256, verdict affected) that explains the rule better than prose.

## Revisit after

`2027-01-10`

## Keywords

we1 intermediate p-256; google trust services p-256. No measured demand: nothing in Search Console.

## Data needed

Live chain checks of a named list of sites. Not ownable, not refreshable, and it names third parties.

## Risk

Medium. Naming companies as affected by a certificate change invites corrections and complaints; the survey itself says the sample was small and not random.

## Source trend

https://thehackernews.com/2026/12/google-chrome-to-distrust-p-256-ca-keys.html (published 2026-12-04)
