# Clef 2 on Workers AI — what 1,000 classifications actually cost against GPT-6.3 and DeepSeek v4.1

**Verdict:** WEAK · **Original score:** 26/45 · **Revival:** 4/10 · **Tier:** T0 · **Window:** 14 days
**Notion card:** https://app.notion.com/p/437d732a925f818db185d908dfe744ee
**Source trend:** https://www.producthunt.com/leaderboard/daily/2026/12/15 (2026-12-15)

## Where it would live

skmtools, the only Workers AI surface in the portfolio. The link holds only because the site already runs Workers AI for its AI-visibility checker; the audience is wrong — that is a developer question and skmtools sells to Indian small businesses.

## What it is

Cloudflare shipped Clef 2, a more accurate open-weight decision model, on Workers AI, and it placed 12th on Product Hunt on 15 December 2026 with 112 votes (producthunt.com daily leaderboard, 15 Dec 2026). The asset is a cost table for one fixed job — classifying 1,000 short business descriptions into eight categories — across Clef 2, GPT-6.3 Astra and DeepSeek v4.1-Flash, with measured latency, measured accuracy on the same 1,000 items, and the price per 1,000 derived from each vendor's published rate.

## How to build it

8 hours: 2 to assemble and hand-label the 1,000-item sample, 3 to run all three models and record latency, 1 to compute price per 1,000 from published rates, 2 for the page and the method paragraph.

**Effort:** 8 hours.

## How it earns

skmtools AI-visibility checker. A developer reading a model-cost table is not the buyer of a local-visibility audit, so the conversion is close to zero.

## Pros

- The method is simple and reproducible, which is what makes a cost table quotable
- Workers AI is already part of the stack, so the Clef 2 run is free to the owner
- Nobody publishes a like-for-like three-model table for a fixed, stated task

## Cons

- Angle fit 2/5: skmtools sells visibility audits, not model selection
- Vendor pricing changes without notice, so the page decays within a quarter
- The audience is a few thousand developers worldwide and none of them are local buyers
- The launch got 112 votes — this is a small story, not a trend

## The fix

Publish it as a permanent reference table on skmtools rather than a launch-day post, refresh the price column quarterly, and stop calling it news. A dated cost table keeps a long tail; a launch explainer does not.

## Reuse

**reuse_as:** A free 'what will this job cost' calculator: pick a task size, pick a model, get the price and the measured latency. Reference table plus arithmetic, no launch hook.

**revisit_after:** 2027-02-01

## Keywords

cloudflare workers ai pricing | clef 2 model | cheapest model for classification | llm cost per 1000 requests — demand: no Search Console evidence. The launch placed 12th on Product Hunt on 15 Dec 2026 with 112 votes (producthunt.com daily leaderboard, 15 Dec 2026).

## Data needed

Published per-token or per-neuron pricing for Clef 2 on Workers AI, GPT-6.3 Astra and DeepSeek v4.1-Flash, each with the page and the date read; a fixed 1,000-item classification sample with hand labels; measured latency and accuracy per model on that sample.

## Risk

No benchmark claim without a published method and a fixed sample — state the sample, the labels and the scoring. Vendor pricing changes without notice, so every price carries the date it was read.

## Revival score

**4/10** — 4/10 — as a dated reference table it is genuinely useful and cheap to refresh, and the owner already pays for Workers AI. It stays at four because no buyer in the portfolio's audience reads it.
