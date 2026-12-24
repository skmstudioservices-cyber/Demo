# Claude 5.6 dropped guaranteed JSON outputs and bills you when it fails — the developer's fallback checklist, and the page no site here can host

**Verdict given:** WEAK · **Notion score:** 23/45 · **Revival score:** 1/10
**Tier:** T0 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 3 days

## Where it would live

No host. skmtools serves Indian small businesses, not developers shipping LLM pipelines; no other portfolio site touches developer tooling.

## What it is

A five-row table: model, what it guarantees about structured output, what it charges on a failure, date, source. Under it a three-step fallback — validate against a schema, retry with a repair prompt, and cap the spend.

## How to build it

Read Anthropic's own changelog first. If the change is confirmed, five rows and three steps; 2 hours. If it is not confirmed, do not build.

**Effort:** about 2 hour(s).

## How it makes money

None. No developer audience, no affiliate path, no product to point at.

## Pros

- Concrete and checkable: a named model, a named behaviour, a named billing change
- The fallback checklist is genuinely useful to anyone shipping a pipeline

## Cons

- Angle fit 2/5 and purchase intent 1/5 — the reader is not a buyer the portfolio has
- The claim is unverified outside one outlet; a Hacker News title is not a specification
- A page that repeats an unverified claim about a named vendor's product is a liability
- No monetisation: developers who need this read the vendor docs

## The fix — what would make it worth building

Do not build as a page. If it ever ships it is a five-row dated comparison table of structured-output guarantees, and nothing else.

## As a reusable asset

**Reusable as:** A five-row comparison table — model, structured-output guarantee, failure billing, date, source — which is the only part that survives contact with a changelog.

**Revisit after:** 2026-12-31 — one week, to see whether the change is confirmed in Anthropic's own release notes.

## Carried from the Notion card

- **Compact keywords:** claude 5.6 json output | structured output fallback | llm json schema validation | claude billing failed tool calls. No volume figure claimed: no named volume source obtained on 25 December 2026.
- **Data needed:** Hacker News, 24 December 2026: 'Claude 5.6 kills guaranteed JSON outputs and bills you when it fails' (notebookcheck, via https://news.ycombinator.com/front?day=2026-12-24). Must be checked against Anthropic's own changelog before a single line ships.
- **Risk line:** Vendor claim about a named company's product. Attribute to the outlet that reported it and verify against the changelog; do not present it as a defect or as a reason to avoid the product.
- **Source trend:** https://news.ycombinator.com/front?day=2026-12-24 (2026-12-24)
- **Notion card:** https://app.notion.com/p/440d732a925f811fbe80c969409e91bc

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
