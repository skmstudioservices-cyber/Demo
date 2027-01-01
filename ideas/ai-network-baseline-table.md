# The network baseline table — 52 near-me properties, one AI-click row each, published as an aggregate (skmtools / near-me cluster)

**Verdict:** PARK · **Original score:** 39/45 (the parent concept; this is its step 3, set aside) · **Revival:** 9/10 · **Tier:** T1 · **Window:** 90 days
**Notion card:** the parent, "The 18 May baseline" — https://app.notion.com/p/43dd732a925f8154b846e9ba8a6b894a
**Source trend:** https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms (9 December 2026)

## Where it would live

skmtools, at `/ai-baseline-benchmark/network/`, one click from the calculator that shipped on 22 December 2026. It is not a separate domain and not a near-me page: the near-me cluster supplies the data, skmtools publishes it.

## What it is

The published network aggregate the parent card asks for: one row per Search Console property in the portfolio, each carrying AI clicks, AI impressions, AI CTR, AI click share and the ratio of AI CTR to classic CTR, summed to a single network line at the top. One API call per property with `scope=generativeAi`, one without, identical dates from 18 May 2026.

The reason it is worth more than the calculator is that it produces a first-party number no third party has: what AI features actually send to a 52-property Indian utility network. Every one of the four benchmark studies is a US or agency sample. There is no Indian equivalent on record.

## How to build it

1) A service account or OAuth token with read access to the 84 Search Console properties. 2) A loop over the 52 near-me properties with impressions, calling `searchAnalytics.query` twice per property — `scope=generativeAi` and the default `overall` — with no dimensions and one date range. 3) A stored JSON snapshot per run, so the table can be diffed month to month instead of recomputed. 4) A published table with the network aggregate at the top and per-property rows behind a `<details>`, and the rule the card already sets: **the network aggregate only, never a single property's numbers without the owner's say-so**. 5) The same four-number arithmetic as the calculator, applied to the network row, so the two pages agree by construction.

## Effort

9 hours. The API work is 3 hours. The rest is the permission question and the snapshot store. The binding constraint is not code, it is consent.

## How it earns

It is the page that makes the whole AI cluster citable. A journalist writing "what do AI answers do to Indian utility sites" has no first-party number anywhere; this is one. It routes to the same place the calculator does — `/audit/` — but with a much stronger reason to click: the reader has just seen a real cohort, not a US publisher sample.

## Pros

First-party, Indian, dated and reproducible. It converts an opinion market ("AI is killing traffic") into a measurement with a sample size. It also gives the near-me cluster a reason to exist as a portfolio rather than 50 unrelated sites, which is the argument the 30 November audit could not make.

## Cons

It needs the owner's permission, property by property, and that permission does not exist yet. It also publishes a number about the owner's own sites that a competitor can read, and a bad month becomes a public bad month. Both are real, and neither is a technical problem.

## The fix

Ask the owner one question before writing any code: publish the aggregate only, or the aggregate plus a per-property table with site names? The aggregate alone is safe and still unprecedented. The per-property version needs a second decision and probably an exclusion for the eight properties that carry measurable impressions.

## reuse_as

A dated quarterly reference table — "AI clicks across 52 Indian utility sites, Q4 2026" — refreshed each quarter, which is the version that earns links repeatedly instead of once. If the owner never grants access, it degrades cleanly into a public method page: the exact API call, the exact four numbers, and a worked example, which is still the only Indian-facing how-to for the `generativeAi` scope.

## Revisit after

2027-01-15 — two weeks after the calculator's publish-by date, once it is clear whether the calculator earns enough attention to justify the permission ask.

## Keywords

search console ai clicks india | ai overviews traffic indian websites | generative ai report search console api | ai click share benchmark india | how much traffic does ai overviews take india | near me site ai traffic

## Data needed

Per property: web impressions, web clicks, AI impressions, AI clicks, over an identical date range from 18 May 2026. Source: the owner's own Search Console, via the Search Analytics API with `scope=generativeAi` (Google Search Central, 9 December 2026). Benchmark context for the published page: Define Media 72 publishers (3 December 2026), Search Engine Land 52 sites (7 December 2026), Amsive 270 domains (10 December 2026), AccuRanker 83,991 sites (15 December 2026).

## Risk

Low on brand safety, high on consent. No third party is named and no allegation is made, but the numbers are the owner's own and publishing them is irreversible. The card's own rule applies: aggregate only unless the owner says otherwise. Also carry the dataset's limits on the page — no position, no query, AI Overviews and AI Mode combined, nothing before 18 May 2026 — or the table will be read as a causal claim.

## Why the revival score is 8

The concept is sound, the arithmetic is already proven in the shipped calculator, and the only blocker is a yes/no from the owner rather than a missing dataset or a missing host site. It loses two points because a bad quarter becomes public and because the calculator may already satisfy the demand without it.

## Revival score

8 - the concept is sound, the arithmetic is already proven in the shipped calculator, and the only blocker is a yes/no from the owner rather than a missing dataset or a missing host site. It loses two points because a bad quarter becomes public and because the calculator may already satisfy the demand without it. **Re-scored 1 Jan 2027: Search Console shipped AI Mode / AI Overviews reporting on 4 Dec 2026 and the beacon repo (11 Dec 2026) gives the network first-party visit data — the measurement blocker this record names has cleared.**
