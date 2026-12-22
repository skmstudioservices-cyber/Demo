# The Indian AI-crawler refusal index — how many .in sites behind Cloudflare actually refuse ChatGPT, Claude and Perplexity (PARK)

**Slug:** `ai-crawler-refusal-index-india` · **Verdict:** PARK · **Original score:** 30/45 · **Revival:** 5/10
**Tier:** T1 · **Window:** 45 days · **Revisit after:** 2027-03-15
**Notion card:** <https://app.notion.com/p/43ed732a925f8195be07f0c8d088eba5>
**Source trend:** <https://maruostudio.com/en/blog/cloudflare-blocking-ai-crawlers/> — 12 December 2026 scan, page published 22 November 2026, corrected 19 December 2026

## Where it would live

skmtools, at `/research/ai-crawler-refusal-index/`. Aggregates only — four percentages, one city cut, one method section. No named sites.

## What it is

The base rate everyone quotes is Canadian. On 12 December 2026 a scan of 1,000 small-business sites found 247 behind Cloudflare that answered a normal browser, and 35 of those refused at least one of four AI crawlers — ClaudeBot 33 times, GPTBot 27, PerplexityBot 22, OAI-SearchBot once. Of the 22 refusing PerplexityBot, exactly one said so in its own `robots.txt`. Nobody has run that for India.

## How to build it

1. Assemble 1,000 `.in` homepages that are behind Cloudflare (server header or `cf-ray` presence).
2. Fetch each twice with a browser user agent; keep only those that answer normally.
3. Fetch each with the published user agents for GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot; record status code, `cf-mitigated`, server header.
4. Re-run a day later; count only refusals confirmed on both passes.
5. Publish aggregates plus the method. Offer the site list privately to a journalist on the record.

**Effort:** about 20 hours, most of it domain assembly and de-duplication.

## How it earns

Lead generation for the skmtools AI visibility audit. The index proves the audit has something to find; the CTA is "your site is in one of these buckets — find out which".

## Pros

- The one number in this space that has been measured but never measured for India: a clean, attributable, first-party claim.
- Zero editorial risk as aggregates — no named site, no allegation of intent.
- Repeatable quarterly, so it becomes a series rather than a one-off page.

## Cons

- Twenty hours of crawl plus a legal read before publishing a single number.
- The named-site version is the more linkable version, and it is the one that cannot be published.
- A refusal rate is a lagging number; without a dated refresh the page decays.

## The fix

Publish aggregates only, with the domain-selection rule printed in full. If a journalist wants the site list, give it privately on the record — the press gets the story, the portfolio avoids the fight.

## Reuse as

A free one-page "how does my site compare" checker: enter your domain, see your four status codes against the national refusal rate. That version needs no crawl of anyone else's site and ships in about two hours on top of the edge checker's engine.

## Keywords

`how many websites block ai crawlers` · `ai crawler block rate india` · `which sites block chatgpt` · `cloudflare ai crawler statistics`

## Data needed

1,000 `.in` homepages behind Cloudflare; four crawler user agents per site, two runs each; status code, `cf-mitigated` header, server header; city and platform classification.

## Risk

Naming individual sites that block AI crawlers reads as a public accusation of bad SEO practice. Publish aggregates only, or ask each site first. Make no claim about intent: a refusal may be a deliberate policy, an inherited rule, or a WAF default.
