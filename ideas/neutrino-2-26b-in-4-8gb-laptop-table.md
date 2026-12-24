# Neutrino-2 put a 26B reasoning model in 4.8 GB — the 'will it run on my laptop' table, and the developer audience skmtools does not serve (skmtools, WEAK)

**Verdict:** WEAK · **Original score:** 21/45 · **Revival:** 4/10 · **Tier:** T1 · **Window:** 20 days
**Notion card:** https://app.notion.com/p/440d732a925f81acae60e3670f3c4a05
**Source trend:** https://news.ycombinator.com/front?day=2026-12-24 (2026-12-24)

## Where it would live

skmtools — nearest surface (free browser tools, AI-visibility checker), but it has no model or benchmark page and no developer audience.

## What it is

One row per open-weight model — parameters, quantised size, RAM needed with context, tokens per second on a stated machine, licence, release date — plus one input: your available RAM. Output: the models that fit.

## How to build it

Pull each number from the model card or the vendor post, date it, mark it vendor-reported, render eight rows and the RAM input. No benchmark of our own, no download links.

**Effort:** 5 hours.

## How it earns

skmtools audit enquiry, as a lead magnet only — not a ranked page.

## Pros

A genuinely useful table; the vendor numbers are dated and specific (4.8 GB, 102.1 tokens/s on a fanless 16 GB M5 MacBook Air, 98.8% of the 19.5 GB release across nine benchmarks).

## Cons

Vendor-reported numbers that change weekly, so maintenance is permanent; developer audience, not the skmtools buyer; no purchase intent; angle fit 2/5 and monetisation 1/5.

## The fix

Do not build it as a page. Ship it as a one-screen 'will this model fit my RAM' widget inside the existing skmtools tool index, and only if a developer-facing site exists.

## Reuse as

A single-input RAM-fit widget: type your available RAM, get the models that fit, with size and licence.

## Revisit after

2027-02-15

## Keywords

run 26b model on laptop | neutrino 2 ram requirements | local llm ram requirements | how much ram for 26b model | 4.8 gb model 26b. No volume figure claimed: no named volume source obtained on 24 December 2026.

## Data needed

Fermion Research's Neutrino-2 post of 24 Dec 2026 (4.8 GB footprint; 102.1 tokens/s structured output with a draft module vs 44.4 standard decoding on a fanless 16 GB M5 MacBook Air; 6.3 GB with the full 131K context under Fermion-KV; 98.8% of the 19.5 GB release's average across nine benchmarks). One row each for GLM-5.4, the Mistral 5 open-weight previews and Moonshot Kimi 3.2 Flash, with licence and size.

## Risk

Every performance figure is the vendor's own and unverified by us. Label each 'vendor-reported' with its date and never present it as an independent benchmark. No price or licensing claim without the model card.
