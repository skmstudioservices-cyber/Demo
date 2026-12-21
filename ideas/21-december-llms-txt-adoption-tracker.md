# llms.txt adoption, measured monthly — the tracker behind the 14.7% (PARK)

**Verdict:** PARK · **Original score:** 31/45 · **Revival:** 7/10 · **Tier:** T4 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/43cd732a925f8134b082eb890cca7e29 (no separate card — filed as a PARK alternative of the 21 December 2026 AI-crawler build)
**Source trend:** https://www.incredible.one/research/ai-crawler-robots-audit (2026-12-16)

## Where it would live

skmtools, at /trackers/llms-txt-adoption/ - a tracker, not a tool, because the page holds one number that moves. It is the sibling of the AI-crawler audit and shares its source list.

## What it is

Every month, fetch /llms.txt from the same 1,000 domains, strip soft-404s, HTML shells, JSON errors and binary payloads, and publish the count with the date. The first reading is already published by someone else: 147 of the top 1,000 Tranco domains served a verified llms.txt on 16 December 2026, which is 14.7%, and 28 of those 147 also blocked at least one AI crawler (incredible.one, CC BY 4.0). The tracker's job is the second, third and fourth reading, on the same method, so the line means something.

## How to build it

1) Freeze the domain list to the Tranco list generated on a stated date, and keep the file. 2) Fetch robots.txt and llms.txt once per domain with a named user-agent and a redirect limit of 5, per RFC 9309. 3) Classify: real Markdown, soft-404, HTML shell, JSON error, binary. 4) Publish count, share, the delta on last month, and the method paragraph verbatim each time. 8 hours for the first run, 1 hour a month after.

**Effort:** 8 hours.

## How it earns

skmtools audit enquiries. A tracker earns links, not clicks, and the links are what make the audit page rank. Secondary: a monthly email, which is the only asset here that compounds.

## Pros

A dated running number is the most linkable object a small site can own, and this one has a public baseline to argue with. The method is cheap to repeat. The audience - SEO and AI-search practitioners - links generously to numbers they can cite.

## Cons

The first number is already published by a better-resourced team, so the first edition adds nothing. A monthly cadence is a commitment the owner has broken before (see the log). And an unrefreshed tracker is worse than no tracker: it becomes a wrong number with a date on it.

## The fix

Ship it only after the fetch script has run twice. Publish edition one as a delta against incredible.one's 16 December 2026 baseline rather than as a standalone count, so the page has a reason to exist on day one.

## Reuse as

The same fetch-and-classify script becomes a 'which of my 84 zones publish llms.txt' audit for the portfolio, which is a Data Collector deliverable and a publishable study in its own right.

## Revisit after

2027-01-31

## Keywords

llms.txt adoption | how many sites have llms.txt | llms.txt vs robots.txt | llms.txt example | does llms.txt work. No volume claim: no named volume source obtained on 21 December 2026. Baseline evidence: 147 of 1,000 domains, 14.7%, incredible.one snapshot 16 December 2026.

## Data needed

Tranco Top-1M list, generated date stated. 1,000 live robots.txt files and 1,000 /llms.txt responses per run, with content-type and first-200-bytes classification. The incredible.one 16 December 2026 baseline for the delta.

## Risk

Low. The only real risk is method drift: if the classification rule changes between editions, the line is meaningless. Publish the method verbatim every month and never restate an old number under a new method.
