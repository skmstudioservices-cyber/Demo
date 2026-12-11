# TRACE Act: GitHub and Hugging Face would have to register users of Qwen, DeepSeek and Kimi (WEAK: no policy surface in the portfolio)

**Verdict:** WEAK · **Original score:** 26/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 10 days
**Notion card:** https://app.notion.com/p/433d732a925f81d69f34db80e8935ba6
**Source trend:** https://zeli.app/digest/2026-12-11 (2026-12-11)

## Where it would live

None. skmtools is a business-visibility tool; turning it into a US AI-policy page would cost more standing than the traffic is worth.

## What it is

The top story on Hacker News on 11 December 2026 was an essay arguing that the TRACE Act - introduced by two US lawmakers - would force Hugging Face and GitHub to register users of covered models, naming Chinese families Qwen, DeepSeek and Kimi and their fine-tunes (HN item 50847856, 1,604 points and 782 comments, 11 Dec 2026; zeli.app digest, 11 Dec 2026). The Indian reader's question is whether fine-tuning and shipping an open-weight model from India creates a registration duty.

## How to build it

1) Read the bill text, not the essay. 2) Build a three-input checker: model family, distribution route, weights modified or not. 3) One paragraph per clause. 5 hours - but only after a committee date exists.

**Effort:** 5 hours.

## How it earns

None. No owned domain converts a policy reader into a buyer.

## Pros

- Genuine, dated, high-heat story: the single biggest item on HN that day.
- The Indian fine-tuning community is large and has no single page explaining what a US registration duty would mean for it.
- A three-input checker is a small, reusable build if the bill ever moves.

## Cons

- Angle fit 1/5. Nothing in 84 repos has any standing on US legislation.
- A bill at introduction stage has no dated outcome and no table to build from.
- The source is an argument by an essayist, not a report - restating it risks presenting a contested claim as fact, which is the exact failure the brand-safety list guards against.

## The fix

Wait for a committee hearing or a mark-up. The moment there is a date, the reference table ('covered model families, and what the registration duty asks of you') writes itself in two hours and can live on skmtools as a free checker rather than a news page.

## Reuse as

An 'is my model covered' checker with three inputs - model family, distribution route, weights modified - shipped as a free tool on skmtools. A lead magnet for the AI-visibility product, not a story page.

## Revisit after

2027-03-01

## Keywords

trace act explained (no evidence obtained) | trace act open source models (none) | will trace act ban deepseek in india (none) | trace act hugging face registration (none)

## Data needed

The TRACE Act bill text and introduction date; registration, provenance-disclosure and audit-access clauses; the list of covered model families; the compute threshold if one is written into the text.

## Risk

High. Report the bill as introduced and attribute every claim to whoever made it. Never repeat an allegation against a named CEO as established fact - the HN headline does exactly that, and the page must not.

## Revival score

**3/10** — Revival 3: the story is loud but the fit is nil, and only a committee date makes it buildable. Not 0, because the checker shape survives the story.
