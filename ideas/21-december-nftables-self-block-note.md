# The blocklist that dropped its own API replies — a one-paragraph warning, and the two posts that already own it (WEAK)

**Verdict:** WEAK · **Original score:** 22/45 · **Revival:** 2/10 · **Tier:** T0 · **Window:** 3 days
**Notion card:** https://app.notion.com/p/43cd732a925f8134b082eb890cca7e29 (no separate card — filed as a WEAK alternative of the 21 December 2026 AI-crawler build)
**Source trend:** https://tadadakcode.com/posts/block-anthropic-traffic-robotic/ (2026-12-20)

## Where it would live

No page. It is 90 words inside the audit tool's 'what a network-level block does that this does not' section, which is where it already lives and where it does the most work.

## What it is

Anthropic's inbound API range overlaps its outbound service range, so a source-address drop rule on a server that calls the Claude API drops its own replies. The fix is one line - an 'established,related accept' above the drops - and the general lesson is that an enforcement layer aimed at a vendor will hit your own dependency on that vendor.

## How to build it

Do not build. The tool's method section already carries the sentence and the source. Anything longer duplicates two posts that are better sourced.

**Effort:** 0 hours.

## How it earns

None. It earns nothing and routes nowhere.

## Pros

A genuinely useful trap, stated in one line, and it makes the audit tool look like it was written by someone who read the whole thread.

## Cons

Owned by two better-placed write-ups within a day. A standalone page would be a summary of a summary. The window was 48 hours and it is gone.

## The fix

Keep it as the 90-word paragraph it is. If it ever needs to grow, it grows into the WAF reference table in the rule-generator idea, not into a page of its own.

## Reuse as

A one-line warning in any future tool that touches IP blocking: 'does the range you are blocking contain the service you depend on?'

## Revisit after

never - the two source posts are better, the window closed on 21 December 2026, and the paragraph already sits in the build that needed it

## Keywords

nftables anthropic block api broken | robotic repo nftables bug | block anthropic api timeouts. No volume claim: no named volume source obtained on 21 December 2026.

## Data needed

Anthropic's IP address documentation (inbound 160.79.104.0/23 and 153.61.224.0/22 against the outbound 160.79.104.0/21); the LEXUGE/robotic nftables file at commit 74d4b06; the two 20 December 2026 write-ups.

## Risk

Low. Do not name any individual as having made the mistake. Describe the range overlap, not a person's error.
