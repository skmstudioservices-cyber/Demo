# The city-limit screen — a 24/45 concept the data cannot support (tollplazanearme)

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/43bd732a925f81f5aeb3dc3e45a834f7
**Source trend:** https://timesofindia.indiatimes.com/india/high-traffic-toll-plazas-to-get-priority-for-barrierless-tolling/articleshow/136576189.cms (2026-12-09)

## Where it would live

tollplazanearme, as a sibling of the shipped `/mlff/barrier-free-toll-plazas/` page — a second tab on the same table, not a second URL.

## What it is

The ministry's two criteria for who goes barrier-free next are published: plazas inside city limits, and plazas where vehicles wait longest. The screen would take a plaza and answer whether it meets either test, so a reader can see who is next in the queue before NHAI says so.

## How to build it

1. Take the 11-row plaza table from the shipped build.
2. Add two columns: inside municipal limits (yes / no / unknown), and a waiting-time band.
3. Score each plaza 0–2 on the two criteria and rank.
4. Label every unknown rather than filling it.

That is 3 hours of code and an unbounded amount of data collection, because step 2 has no source.

**Effort:** 3 hours of build, with no honest way to fill the columns.

## How it earns

It does not, on its own. The audience is a driver, and a driver does not care which plaza qualifies next — only whether the one they cross has a barrier. The operator audience that would care has no route to a tollplazanearme money page.

## Pros

- The criteria are official and dated, so the page would be answering a question the ministry itself raised.
- The table already exists; the marginal build is small.
- It would make the shipped page look like the first of a series rather than a one-off.

## Cons

- **Data availability 1/5.** NHAI does not publish which plazas sit inside municipal limits, and no public source publishes per-plaza waiting time.
- A screen built on our own guesses would label real plazas as qualifying or not qualifying without evidence — the exact failure mode the portfolio's "no figure without a source" rule exists to prevent.
- Purchase intent 2/5. A driver searching "is my toll plaza barrier free" is not buying anything.

## The fix

Wait for an input. Either a notified NHAI list of plazas with city-limit status, or a published average waiting time per plaza, turns this from a guess into a table. The shipped build already names the two plazas the ministry chose, which is the useful half of this idea delivered honestly.

## If it ships as a tool

A "will my plaza be next" badge on each plaza page, driven by whatever official list eventually exists. Two lines of copy, no new page.

## Revisit

2027-03-31 — after the IHMCL award on bundle KA-01, which may come with the qualification criteria in writing.

## Keywords

mlff toll plaza list india | which toll plazas are barrier free | toll plaza waiting time india | barrier free toll plaza near me. Demand: none obtained. tollplazanearme has no query-level figure on file in the Search Console window 1 Nov – 2 Dec 2026.

## Data needed

Per-plaza city-limit status (municipal boundary) and per-plaza average waiting time. Neither is published by NHAI or MoRTH as at 19 December 2026. The criteria themselves are in the Times of India, 9 December 2026.

## Risk

Low legal risk, high accuracy risk. The page would make factual claims about named real plazas from variables nobody publishes.

## Revival score

**3/10** — the criteria are real and the host site fits, but the two inputs that make the screen work do not exist in public. It revives the moment an official list appears, and not before.
