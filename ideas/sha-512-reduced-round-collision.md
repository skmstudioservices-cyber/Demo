# SHA-512's 37-step collision — which of your systems still rests on it (skmtools)

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 3 days
**Notion card:** https://app.notion.com/p/443d732a925f817c8178e9a3bc2bb211
**Source trend:** https://news.ycombinator.com/front?day=2026-12-27 (2026-12-27)

## Where it would live

skmtools, as a single explainer page off the tools index. It does not belong on any near-me site — a hash function ends in no place.

## What it is

On 27 December 2026 a paper on iacr.org reported practical 37- and 38-step collisions on SHA-512 and reached 397 points on Hacker News. Reduced-round results do not break full SHA-512, but they raise the fair question of which systems still assume the round count does not matter. The asset is a short, dated explainer with one table: where SHA-512 is used in a small Indian business stack, and whether this result touches each use.

## How to build it

1) Read the paper and pull the round counts, the complexity and the authors. 2) Build the usage table: TLS certificate signatures, password hashing choices, file checksums, git object hashes. 3) One paragraph per row saying whether a 37-step collision changes anything. 4) A dated 'as of 27 December 2026' stamp and a link to the paper. 3 hours.

**Effort:** 3 hours.

## How it earns

skmtools audit enquiry — the site's existing route. The click path would be: table row -> 'is my site using a weak hash' -> skmtools audit form. The link is weak and should not be pretended otherwise.

## Pros

A real paper, a number in the headline, and a question a business owner can answer about their own stack in ten seconds. It costs three hours and the sourcing is a single primary document.

## Cons

Angle fit 2/5 and purchase intent 1/5. A hashing result sits nowhere near a buying decision, no portfolio site has standing in cryptography, and the news half-life is 48 hours.

## The fix

Build it only if skmtools ships a security page that needs the answer. Otherwise leave it: a security-news item is not an asset.

## Reuse as

A standing 'which hash is in my stack' reference table on skmtools — one row per hash function, what it is used for, and what has and has not been broken. That table is useful every time a cryptography story lands, without needing the story.

## Revisit after

2027-06-30

## Revival reason

3 - a genuine cryptographic result, but reduced-round collisions on SHA-512 break nothing anyone runs today, and skmtools has no buyer for a hashing explainer. It becomes worth something only if a shipped product turns out to depend on a 37-step assumption, which is unlikely.

## Keywords

sha-512 collision | is sha-512 broken | sha-512 vs sha-256 | sha-512 reduced rounds. No volume figure claimed: no named volume source obtained on 28 December 2026.

## Data needed

The IACR paper 'New Collision Attacks on SHA-512 (37- and 38-step practical collisions)', its round counts and complexity; the Hacker News thread of 27 Dec 2026 (397 points, 131 comments) for the reaction.

## Risk

Do not write that SHA-512 is broken. These are reduced-round collisions at 37 and 38 steps; the headline must say so. Attribute to the paper's authors.
