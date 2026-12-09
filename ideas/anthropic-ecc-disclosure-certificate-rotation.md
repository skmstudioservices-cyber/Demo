# Anthropic disclosed an elliptic-curve weakness and banned crypto research in the same week - the certificate-rotation checklist

**Verdict:** WEAK · **Original score:** 26/45 · **Revival:** 5/10 · **Tier:** T0 · **Window:** 5 days

**Notion card:** https://app.notion.com/p/431d732a925f81f88005f44aea76a856

**Source trend:** https://news.ycombinator.com/front?day=2026-12-09 (2026-12-09)

## Where it would live

skmtools. It already carries a post-quantum badge checker, so it has the only security surface in the portfolio.

## What it is

On 9 December 2026 Anthropic restricted its models from researching ways to break widely deployed cryptography and disclosed an elliptic curve cryptography vulnerability in the same disclosure cycle; the Guardian and BBC both carried it, and it reached the Hacker News front page twice. Chrome separately moved config signing from P-256 to a hybrid post-quantum MLDSA and P-256 scheme.

## How to build it

Do not build as a new page. The action is to add a 'which curves and which CAs' block to the existing post-quantum badge checker.

**Effort:** 2 hours.

## How it earns

Indirect, through the existing skmtools audit.

## Pros

- Real, dated, attributable security news
- The portfolio already owns the adjacent checker, so the marginal cost is two hours

## Cons

- Second-order story: a policy change and a disclosure, not a break
- The portfolio has no security audience
- Overlaps the post-quantum card already in the pipeline

## The fix

Do not create a page. Add two rows to the PQ badge checker: which curve the certificate uses, and which Indian CA issued it - the latter already a card in this pipeline.

## Reuse as

Two extra checks inside the existing certificate checker.

## Revisit after

never

## Keywords

elliptic curve vulnerability 2026 | certificate curve check | ml-dsa certificate | is my site post quantum ready

## Data needed

Anthropic's disclosure and usage policy; Chrome's config-signing change; CT-log data for the CA lookup.

## Risk

Do not characterise the disclosure as a break of deployed cryptography - Anthropic's own wording is a research restriction plus a disclosed vulnerability. Attribute precisely.

## Revival score

5/10. Worth two hours inside an existing tool, never worth its own page.
