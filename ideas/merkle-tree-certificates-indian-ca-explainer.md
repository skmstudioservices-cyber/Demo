# Merkle Tree Certificates, explained for Indian CAs — the migration after this one

**Slug:** `merkle-tree-certificates-indian-ca-explainer`  
**Verdict given:** PARK · **Original score:** 26/45 · **Revival score:** 6/10  
**Tier:** T2 · **Window:** 400 days · **Status in pipeline:** Draft  
**Notion card:** https://app.notion.com/p/42dd732a925f8113915cfec7affb3e48

## Where it would live

skmtools — /merkle-tree-certificates/ as a guide, then a test-root checker.

## What it is

Chrome's own post-quantum plan for HTTPS is Merkle Tree Certificates, supported alongside CAs from early 2027, with a Test MTC Root Store open for testing now. The P-256 distrust is explicitly an interim step. The asset is the explainer Indian CAs and hosting resellers will need for the second migration, written while the first one is still in progress and the audience is already reading.

## How to build it

A guide first (what an MTC is, why it replaces a chain, what a CA must disclose), then a checker against the Test MTC Root Store once CAs issue test MTCs to external parties. 8 hours for the guide.

**Effort:** 8 hours.

## How it earns

Same skmtools audit path as the certificate clock; the guide is the top of the same funnel.

## Pros

- Chrome has already committed to the date and the direction, so the topic is not speculative
- Almost no plain-language Indian coverage exists
- Becomes the reference page for the second migration if it lands before the traffic does

## Cons

- No search demand until Chrome ships support and the term enters the press
- Technical detail moves fast; a wrong explanation of MTCs is expensive to correct
- The first migration is the one with a deadline, and it will absorb the attention

## The fix

Publish only after the first production MTC issuance, and publish with a working test-root checker rather than an essay — the same shape as the certificate clock.

## Reuse as

A 'second migration' reference page and a one-screen diagram of chain-versus-MTC that any security explainer can embed.

## Revisit after

`2027-02-15`

## Keywords

merkle tree certificates explained; merkle tree certificate india; chrome mtc support. No measured demand: nothing in Search Console for these phrases.

## Data needed

Chrome's MTC announcements (February 2026 and 3 December 2026), the CQRP testing instructions, the Test MTC Root Store CA list. All public and dated.

## Risk

Low. Technical accuracy only; cite Chrome and the CCADB on every claim, and never imply MTCs are live in production.

## Source trend

https://blog.google/security/keeping-https-connections-safe-in-chrome/ (published 2026-12-03)
