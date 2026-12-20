# Cloudflare is blocking visitors who avoid fingerprinting - the bot-management audit of our own 84 zones (skmtools)

**Verdict:** WEAK · **Original score:** 26/45 · **Revival:** 5/10 · **Tier:** T0 · **Window:** 5 days
**Notion card:** https://app.notion.com/p/43cd732a925f816b90fcc84702d5350e
**Source trend:** https://news.ycombinator.com/item?id=50976255

## Where it would live

skmtools, as a column inside the AI-crawler audit tool - not a page of its own.

## What it is

For each of the 84 Cloudflare zones, print whether bot fight mode is on, how many managed challenges fired in 30 days, and how many requests were blocked. A zone blocking real visitors shows up as a blocked-request count with no crawler name attached.

## How to build it

1) Pull per-zone security settings and the 30-day blocked-request count from the Cloudflare API. 2) Flag any zone with bot fight mode on and a block rate above the portfolio median. 3) Show it beside the crawler columns so the reader sees both sides of the same decision.

**Effort:** 3 hours.

## How it earns

None directly. It protects the portfolio's own traffic, which is worth more than the page.

## Pros

Three hours, and it audits assets the owner already controls. It is the only version of this story with a first-party number.

## Cons

The reader who searches it is a developer with a broken site, not a buyer. And the story itself is a forum report, not a Cloudflare announcement.

## The fix

Fold it into the AI-crawler audit as one column. Do not ship a second tool.

## Reuse as

A diagnostic column in the AI-crawler audit, plus a one-line internal note to the owner if any zone is over-blocking.

## Revisit after

2027-02-28 - or the day the AI-crawler audit ships, whichever is first.

## Keywords

cloudflare blocking real users | cloudflare fingerprinting block | why is my site blocking visitors. No volume claim.

## Data needed

Per-zone bot fight mode state, managed-challenge rules and 30-day blocked-request counts from the Cloudflare API; the dated report (HN, 558 points, 20 Dec 2026).

## Risk

Low-medium. It is a user report, not a vendor announcement - say who reported it and that Cloudflare has not confirmed it.
