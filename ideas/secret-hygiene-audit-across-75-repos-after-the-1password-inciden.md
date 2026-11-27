# Secret hygiene audit across 75 repos after the 1Password incident

**Verdict given:** WEAK · **Notion score:** 26/45 · **Revival score:** 8/10
**Tier:** T0 · **Type:** Internal fix · **Pipeline status:** Draft · **Window when proposed:** 14 days

## Where it would live

Internal — this is an owner task, not a public page.

## What it is

An audit of every repo for committed secrets after the 1Password incident.

## How to build it

Run a secret scanner across all repos; list findings by repo and severity; fix and log each.

**Effort:** about 10 hours.

## How it makes money

None. It protects existing revenue.

## Pros

- The highest-risk item on this list if a key is actually exposed
- Cheap insurance against a breach

## Cons

- Not a content asset
- Findings must never be written to Notion or a public page

## The fix — what would make it worth building

Do it as an internal task now, and log only the counts and the repo names in the central log — never the values. This should not be a card at all.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. That is worth more than a dead card: a free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** a reusable repo secret-scanning script

**Revisit after:** 2026-12-15 (build now if the window is open)

## Carried from the Notion card

- **Compact keywords:** Not a keyword play — internal security work with no public page.
- **Data needed:** 1) The 1Password Security Incident is still the #3-4 story on the Hacker News front page on 26 Nov 2026 with 1,460 points and 632 comments — Trendoday HN snapshot, 11:29 UTC 26 Nov 2026. 2) The portfolio is 74 public repos, not 75; correct the title before it ships. 3) Scan all 74 for committed .env, keys, tokens and hardcoded credentials, and for Astro build output that leaks server-only vars.
- **Risk line:** High if done publicly — a self-audit that names a live key is a disclosure. Audit privately, publish only the aggregate and the method. This is an internal fix, not a linkable asset; there is no money page.
- **Source trend:** https://news.ycombinator.com/front
- **Notion card:** https://app.notion.com/424d732a925f8113b814f7ea541a6f5d

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
