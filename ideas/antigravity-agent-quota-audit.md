# Antigravity custom agents burn 4x quota — the agent-cost audit

**Verdict given:** WEAK · **Original score:** 20/45 · **Revival:** 2/10
**Tier:** T1 · **Window:** 14 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/428d732a925f810db93edb5a68859ae0

## Where it would live

skmtools — but only nominally. skmtools audits whether a single-location Indian business shows up in search and AI answers. Developer quota accounting is a different audience with a different wallet.

## What it is

A GitHub issue on google-antigravity/antigravity-cli (#1890) reports that custom-agent configurations consume roughly four times the weekly and five-hour quota per token compared with the default agent, normalised by recorded input and output tokens on a consumer OAuth plan. A project collaborator confirmed that custom, plugin and sub-agent usage carries a higher weight by design, then closed the issue. The idea would be a small calculator: given a plan, a token volume and an agent type, what a month actually costs.

## How to build it

Half a day for the calculator. The problem is that the weights are not published, so the calculator would encode one user's measurement as if it were a rate card.

## Effort

4 hours.

## How it earns

None. No affiliate path, no audit upsell, no Indian local intent.

## Pros

- A concrete multiplier that people will search for while the issue is fresh
- Product Hunt and HN both carried agent-cost stories this week, so the topic is warm

## Cons

- One reporter's measurement on one plan is not a rate card
- Developer audience with no overlap with skmtools' buyers
- The maintainer closed the issue; the story has no second act

## The fix

Do not build a calculator on an unpublished weight. If anything ships, it is a one-page 'how to read your own quota burn' method — measure tokens yourself, divide, compare plans — which needs no invented multiplier.

## As a small free tool instead

a generic 'cost per unit of work' calculator template that could serve a business audience instead — the arithmetic is the asset, not the subject

## Revisit

2027-01-05 — by then either Google publishes the weights or the topic is dead

## Keywords

google antigravity quota · custom agent token cost · gemini quota multiplier · antigravity cli quota 4x. Demand evidence: no Search Console data and no volume figure available this run — none is printed.

## Data needed

GitHub issue google-antigravity/antigravity-cli#1890 (30 Nov 2026): 4x weekly and 5-hour quota burn on 1.5.17 vs 1.5.16, measured on Gemini 4 Neon (XHigh), consumer OAuth plan. A second user on Enterprise Plus saw no difference with 1.5.20. Maintainer confirmed higher weighting for custom agents is intentional. MISSING: published per-plan weights.

## Risk

Low legal, high accuracy. The 4x is one user's measurement on one plan — say so. Never generalise it to all plans.

## Source trend

https://github.com/google-antigravity/antigravity-cli/issues/1890
