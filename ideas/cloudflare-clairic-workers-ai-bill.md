# Cloudflare's Clairic extraction models go open-weight on Workers AI — the bill for an 80-site portfolio

**Verdict given:** WEAK · **Original score:** 25/45 · **Revival:** 4/10
**Tier:** T4 · **Window:** 90 days · **Type:** Internal fix · **Notion:** https://app.notion.com/p/429d732a925f8162bc26ccdd6d9e5b93

## Where it would live

Internal. The whole portfolio runs on Cloudflare Pages and Workers, so this is a cost question about the owner's own stack.

## What it is

Not a page. A one-off comparison: current Workers AI spend against the new per-token pricing for Clairic and Clairic-flash, and a decision on whether any extraction job should move.

## How to build it

Read the Cloudflare post, read the Workers AI spend from the dashboard, do the arithmetic. Two hours, and most of it is waiting on access.

## Effort

2 hours.

## How it earns

It reduces the owner's own inference cost. It does not earn anything.

## Pros

- Directly relevant — every site in the portfolio runs on this stack
- A cost review is cheap and the answer is a number, not an opinion

## Cons

- Not content: no audience, no search demand, no link value
- The Cloudflare integration is not authorised, so the spend side cannot be read this run
- Vendor evals and vendor pricing are both claims, not measurements

## The fix

Do not build anything. When Cloudflare is authorised, read the Workers AI spend once and compare it with the new per-token pricing. If it moves the number, act on the bill.

## Keywords

workers ai pricing; cloudflare clairic extraction model; open weight extraction model cost; cloudflare ai free tier limits. Demand evidence: none sourced — no figure printed.

## Data needed

1) Cloudflare's post: Clairic and the new 9B Clairic-flash extraction models are open-weight on Hugging Face and hosted on Workers AI, with evals and pricing (Cloudflare blog via Hacker News, 1 Dec 2026). 2) Current Workers AI spend from the Cloudflare dashboard — the Cloudflare integration is not authorised this run.

## Risk

Low. Vendor pricing and eval claims must be labelled as the vendor's own.

## Reuse as

A line item in the owner's own cost sheet, not a public asset.

## Revisit after

2027-03-01 — revisit when the Cloudflare integration is authorised, or if Workers AI spend crosses a threshold worth arguing about

## Revival score

4/10 — worthless as content, useful as a two-hour bill review. Four because it is cheap and directly about the stack the whole portfolio runs on.

## Source trend

https://hn.urlbox.com/day/2026-12-01
