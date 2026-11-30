# AI agent cost audit — what a Gemini or Claude quota burn actually costs a small team

**Verdict given:** WEAK · **Original score:** 24/45 · **Revival:** 5/10
**Tier:** T1 · **Window:** 60 days · **Type:** New niche · **Notion:** https://app.notion.com/p/428d732a925f81f5b437c8c95dbad0af

## Where it would live

NEW NICHE — a developer-tools site. skmtools is the nearest property but its buyer is a shop owner asking 'am I in the AI answer', not a developer asking 'what does my agent cost'.

## What it is

A calculator: pick a model, enter tokens in and out per task and tasks per day, and get a monthly bill, plus a comparison against the cheaper model in the same family. A second panel shows what a quota-multiplier bug costs — the Antigravity case, priced.

## How to build it

One static page with a JSON price table per model, a small calculator, and a sourced 'known multiplier issues' list with links to each issue. Four to six hours once the price table exists.

## Effort

6 hours.

## How it earns

None today. On a developer site it becomes an affiliate to inference providers and a paid 'agent spend review' service.

## Pros

- A real, rising story: a CLI flag burning 4x Gemini quota, account bans over Gemini usage, and Claude degradation claims all hit the HN front page in the same week
- The price table is small, public and stable enough to maintain
- A cost calculator is the kind of page developers link to

## Cons

- No site in the portfolio serves developers
- The story's spine is contested — one-sided user reports, no vendor response
- Prices change and every row needs a date

## The fix

Do not build it on a near-me site. If skmtools ever adds a developer tier, this becomes its first free tool. Otherwise it is a new niche with a contested data spine and no traffic source.

## Reuse

a per-task LLM cost calculator — a free tool that earns links from developer newsletters

## Revisit after

2027-03-01 (only if skmtools launches a developer product)

## Keywords

gemini api quota cost · claude code cost per month · ai agent running cost calculator · llm cost per task. Demand evidence: none from a named source this run — attention only, via the Hacker News front page of 29 Nov 2026.

## Data needed

Published per-token prices from Google and Anthropic, with the date read; the Antigravity issue #1890 report (4x quota per token in v1.5.17 versus v1.5.16); a usage model. MISSING: any independent verification of the multiplier claims.

## Risk

Contested vendor claims. Attribute every allegation to the poster, note that the vendor has not responded, and never state a quota bug as established fact.

## Source trend

https://thecontext.dev/en/briefing/2026-11-30/
