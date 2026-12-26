# Four frontier models in twelve days — the AI-visibility checker needs a model picker, not one answer (skmtools, PARK)

**Verdict:** PARK · **Original score:** 27/45 · **Revival:** 5/10 · **Tier:** T0 · **Window:** 10 days
**Notion card:** https://app.notion.com/p/442d732a925f811c835ada0e9cccb2b1
**Source trend:** https://news.ycombinator.com/front?day=2026-12-26 (2026-12-26)

## Where it would live

skmtools — it already ships an AI-visibility checker.

## What it is

The checker runs the same brand prompt against each frontier model and stores whether the domain is cited, so the answer becomes a per-model table rather than one yes or no.

## How to build it

Add a model selector to the existing checker, run the same prompt against each model, store the result with the date and the model version. 6 hours after the ten-check upgrade ships.

**Effort:** 6 hours.

## How it earns

skmtools AI-visibility audit enquiry — the paid audit follows the free check.

## Pros

- Model releases are now weekly: GPT-6.3 Astra 14 Dec, Claude Opus 5.6 22 Dec, Mistral 5 23 Dec, Claude Opus 5.6 #1 on 26 Dec 2026 — every launch is a dated reason to refresh.
- It is an upgrade to a tool skmtools already owns, not a new site.
- A per-model citation table is quotable in one sentence.

## Cons

- No public per-model citation data — the only source is our own test runs.
- Depends on the ten-check upgrade landing first.
- Purchase intent is weak: 'is my site cited by ChatGPT' is not a buying query.

## The fix

Build it only after the ten-check upgrade ships; then add the model picker as a second column on the same page, not a new page.

## Reuse as

A small 'which model cites you' checker: one prompt, four models, four yes or no answers with the date — a lead magnet for the paid audit.

## Revisit after

2027-01-10

## Keywords

is my site cited by chatgpt | ai visibility checker india | which ai model cites my website | ai search visibility audit | llm citation checker

## Data needed

Claude Opus 5.6 takes #1 on the Artificial Analysis Intelligence Index (Hacker News front page, 26 Dec 2026). Claude Opus 5.6 launched 22 Dec 2026 and Mistral 5 on 23 Dec 2026 (Product Hunt weekly leaderboard, week of 21 Dec 2026). GPT-6.3 Astra and DeepSeek V4.1 Flash, 14 Dec 2026 (Hacker News, December 2026). Per-model citation data: none public — must be run by us.

## Risk

Quote each model's score only with its source and date; never claim citation behaviour for a model we have not tested.

## Revival reason

5 — overlaps two existing records: the ten-check upgrade (revival 8) and the Nvidia 'which model cites your site' board (revival 2). The model churn is real and dated — Claude Opus 5.6 took #1 on the Artificial Analysis Intelligence Index on 26 December 2026 — but without our own per-model citation run the picker is a dropdown with nothing behind it.
