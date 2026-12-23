# The AI coding bill board - per-million-token cost across Gemini, Claude and GPT, on one date

**Verdict:** PARK · **Original score:** 27/45 · **Revival score:** 6/10 · **Tier:** T0 · **Window:** 30 days
**Type:** Portfolio asset · **Notion card:** https://app.notion.com/p/430d732a925f81b8a444ff477b550488
**Source trend:** https://news.ycombinator.com/front?day=2026-12-08

## Where it would live

skmtools. It already answers 'what is this costing me' for visibility, and a per-million-token board is the same arithmetic one audience over. Angle fit 3/5 - the audience is a developer, and skmtools' buyer is a small business owner.

## What it is

Google doubled API prices for its Gemini coding models on 8 December 2026 (Hacker News front page, 8 Dec 2026). The board would be three columns per model - input, output and cached input per million tokens - plus a workload slider (tokens per task x tasks per day) and a monthly bill. Method block naming each vendor's price page and its access date.

## How to build it

1) Transcribe three vendor price pages on one day, in one currency. 2) Build the table and the two-field workload calculator. 3) Add the 'last checked' stamp and the method block. 5 hours once the data is in hand.

**Effort:** 5 hours

## How it earns

Weak: skmtools audit enquiry. The stronger path is a developer email list the portfolio does not have yet, which is a separate build.

## Pros

- A recurring question with no single trustworthy board in India
- The arithmetic is trivial and the page needs no backend
- Refreshes itself as a habit - a monthly update is a reason to return

## Cons

- The 8 Dec price change surfaced only as a one-line Hacker News item; no price sheet was retrieved, so the trigger is unverified
- Prices move weekly, so a stale board is worse than no board
- Developers do not convert into a visibility-audit buyer
- The page competes with vendor documentation, which always wins on freshness

## The fix

Get the data before the page. Transcribe each vendor's official price page on a single day, in one currency, with the FX rate and its source. If that cannot be done in one sitting, the board should not exist.

## If it ships as a small tool or table

A three-row reference table appended to any existing skmtools cost page, rather than a standalone board; or a monthly 'what AI coding cost this month' newsletter item.

## Revisit after

2027-01-15 - revisit once the three official price pages can be transcribed in one sitting; kill it if that is still not possible

## Keywords

gemini api pricing; claude code cost per month; ai coding cost calculator; gpt token price india - no volume figure obtained this run, so none is printed

## Data needed

Each vendor's official price page, transcribed on one date, in one currency, with the FX rate and its source. Do not use a blogger's comparison table as the primary source. The 8 December 2026 change needs a primary confirmation before it is printed.

## Risk

A stale price board is worse than none. Every row needs an access date and the page needs a 'last checked' stamp. Never present a vendor's list price as what a customer will pay after committed-use discounts.

## Refresh — 23 December 2026

New price points for the board: Moonshot's Kimi K3.2 Flash launched 22 December 2026 at $0.30 per million input tokens and $1.20 per million output, cache hits at $0.006, 1M-token context (Hacker News front page, 22 Dec 2026). Mistral launched Discovery on 22 December with Mistral 5 Flash (422B), 5 Nano and Large 4. Anthropic's Opus 5.6 changelog of 21 December states data retention on by default, including through cloud providers.

The DeepSeek-versus-Claude claim circulating on Hacker News - up to 56x cheaper per request against Claude Sonnet - is the author's claim, not a measurement. Attribute it or leave it out.

Verdict unchanged: no portfolio site serves a developer choosing a model.

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
