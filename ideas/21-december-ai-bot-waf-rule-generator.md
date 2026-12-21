# The AI-bot WAF rule generator — an edge rule for the crawlers robots.txt does not stop (WEAK)

**Verdict:** WEAK · **Original score:** 27/45 · **Revival:** 3/10 · **Tier:** T1 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/43cd732a925f8134b082eb890cca7e29 (no separate card — filed as a WEAK alternative of the 21 December 2026 AI-crawler build)
**Source trend:** https://news.ycombinator.com/item?id=50976255 (2026-12-20)

## Where it would live

skmtools, as a second tab of /tools/ai-crawler-audit/ - not a page of its own. The audit answers the policy question; this would answer the enforcement question on the same screen.

## What it is

The reader pastes the same robots.txt, and the tool emits a Cloudflare WAF custom-rule expression that matches the operator ASNs and published crawler ranges of the bots the file already disallows, plus the matching nftables table for a bare Linux host. The 20 December 2026 Hacker News thread (1,380 points, 598 comments, item 50976255) is the demand proof; the LEXUGE/robotic repo is the artefact everyone was linking.

## How to build it

1) Fetch the three OpenAI JSON files, Anthropic's bots.json and the Cloudflare bot reference at build time, never from memory. 2) Emit the WAF expression with an explicit http.host scope, because the popular inline rule matches every proxied hostname in the zone. 3) Refuse to emit nftables without an 'established,related accept' line above the drops - the documented self-block trap is that 160.79.104.0/21 contains the address replies to api.anthropic.com come from. 4) Print the fetch timestamp on every rule. 6 hours, most of it the two guards.

**Effort:** 6 hours.

## How it earns

skmtools visibility-audit enquiry, the same money page as the audit tool. A generated rule is a free giveaway; the paid work is doing it across a property and verifying it did not break checkout.

## Pros

It is the exact next click after the audit, so intent is already proven. The self-block trap is a genuinely useful warning almost nobody publishes. Both IP sources are official and machine-readable.

## Cons

Every generated rule is stale the week after it ships, and a stale block rule fails silently. The tool cannot verify that the rule works without the reader's Cloudflare account, which the portfolio does not have access to. Cloudflare's own AI Crawl Control already does the enforcement, better, for free, for anyone on their edge.

## The fix

Do not generate rules. Publish a dated reference table instead: per operator, the official IP source URL, what the list covers, what it misses, and the date it was last checked. A table that says 'this is where the truth lives' cannot go stale in a dangerous way; a generator can.

## Reuse as

A dated 'where each AI operator publishes its IP ranges' reference table - four rows, five columns, rechecked monthly. That is the version that earns a link from a Cloudflare or security newsletter.

## Revisit after

2027-03-31

## Keywords

cloudflare waf block ai crawlers | block claudebot cloudflare | anthropic asn block | nftables block anthropic | block gptbot at the edge. No volume claim: no named volume source obtained on 21 December 2026. Demand evidence is the HN thread at 1,380 points and 598 comments, 20 December 2026.

## Data needed

openai.com/gptbot.json, openai.com/searchbot.json, openai.com/chatgpt-user.json; claude.com/crawling/bots.json; Cloudflare's AI Crawl Control bot reference (developers.cloudflare.com/ai-crawl-control/reference/bots/); Cloudflare's WAF custom-rule expression limits. All fetched live, all stamped.

## Risk

A wrong block rule takes a site down or, worse, gives a false sense of protection. Never emit a rule that drops inbound traffic without the established-connection guard. Never claim a WAF rule is complete: an origin IP hit directly bypasses it entirely.
