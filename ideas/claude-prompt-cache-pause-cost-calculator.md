# Claude's 5-minute cache vs GPT's 30 — the pause-cost line on an AI agent bill

**Verdict given:** PARK · **Original score:** 27/45 · **Revival:** 6/10
**Tier:** T1 · **Window:** 14 days · **Type:** New niche · **Notion:** https://app.notion.com/p/42ad732a925f81c0819cfe24620ce6e1

## Where it would live

NEW NICHE. No developer-tool property. skmtools audits local-business visibility; its buyer asks 'am I in the AI answer', not 'what does my agent session cost'.

## What it is

A 30-day study of coding-agent traffic found expired prompt caches were 23.1% of the Claude bill against 9.3% for GPT, because Claude's default cache lives 5 minutes and GPT's 30. The asset is a calculator with one input the developer actually knows — how long they leave the keyboard — and one output: the extra dollars a pause costs at each TTL, for a stated session size.

## How to build it

Static page, one JSON price table per model (cache read 0.05x, cache write 1.25x, TTL 5 min / 1 h optional at 2.0x for Claude; 30 min / 12 h at 2.5x for GPT), one slider for pause length, one output. Six hours once the price table is verified against the vendors' own pages.

## Effort

6 hours.

## How it earns

None today. On a developer site it becomes an inference-provider affiliate and a paid 'agent spend review'. On skmtools it would be a non-sequitur.

## Pros

- The finding is counter-intuitive and checkable: the same session costs more purely because you went to lunch
- The inputs are public price pages, so the calculator can be rebuilt in an afternoon
- 'Reduce Claude Code bill' is a query with a buyer behind it — a developer who already pays

## Cons

- One third-party study of one traffic sample — the 23.1% is not a law of nature
- Vendor pricing and TTL defaults change without notice, which silently breaks the output
- No site in the portfolio can host it, so it is a niche proposal, not a page

## The fix

Build it only on a developer-tools property, and make the TTL and price table a dated JSON file the page reads, so a price change is a data edit rather than a rewrite. Until then it stays a record.

## Reuse as a tool or table

A one-screen free tool — 'what does your lunch break cost your agent' — that a dev-tools site can ship in a day, and a reference table of cache TTLs by provider.

## Revisit

2027-03-01 — revisit if a developer-tools property is registered, or if a second independent study confirms the TTL effect

## Keywords

claude prompt cache cost · prompt caching ttl comparison · anthropic cache write pricing · reduce claude code bill · gpt vs claude api cost per session. Demand evidence: none from a named source — no keyword tool was queried this run, so no volume figure is printed. Attention only: 389 Hacker News points on 1 Dec 2026.

## Data needed

Requesty 30-day study of coding-agent traffic, 24 Oct – 22 Nov 2026: expired caches 23.1% of the Claude bill vs 9.3% for GPT; Claude TTL 5 min (1 h optional at 2.0x write), GPT 30 min (12 h optional at 2.5x); cache read 0.05x, write 1.25x (reported on the Hacker News front page, 1 Dec 2026, 389 points). Vendor price pages for Anthropic and OpenAI, read on the build day.

## Risk

Low. Label the study as a third-party estimate with its sample size, and show the method. Never present a stale TTL constant as current — date every price row.

## Source trend

https://hn.urlbox.com/day/2026-12-01
