# The ML-DSA key upgrade checklist for Indian dev teams — which key, by when, and the one command that does it

**Verdict given:** WEAK · **Original score:** 25/45 · **Revival:** 5/10
**Tier:** T0 · **Window:** 90 days · **Type:** New niche · **Notion:** https://app.notion.com/p/42dd732a925f810daeeddc3e7e821238

## Where it would live

Nowhere in the portfolio, which is the problem. skmtools serves Indian small businesses, not sysadmins; the near-me cluster answers "where is the nearest X". The nearest possible home is an appendix table on skmtools' PQC checker.

## What it is

A one-page table: current key algorithm (P-256, ED25519, Curve25519), the replacement (P-384, RSA-4096, ML-DSA), the deadline that applies, and the exact command to rotate. Plus the four things that broke for people who did it this week — Git over HTTPS, SSH between macOS and Ubuntu, older hardware keys, and CI runners.

## How to build it

Take the two Hacker News posts of 4–5 December 2026 — Seth Larson's key-upgrade walkthrough and the "what broke when I enabled PQC for Git and SSH" note — and turn them into a table with a tested command per row. Test each command in a container before publishing. Four hours, most of it testing.

## Effort

4 hours. Two of them are the testing, and the testing is not optional.

## How it earns

Nothing directly. There is no buyer in the query, no product to route to, and skmtools' audit enquiry is a weak match for a sysadmin.

## Pros

- The HN front page carried four PQC posts in 24 hours on 5 December 2026; the interest is real and it is developer interest
- The commands are public and reproducible, so the data cost is near zero
- It is the natural appendix to the PQC readiness board, which is a buildable card

## Cons

- No site in the portfolio has a developer audience — the forced-connection sentence needs a clause, which is the tell
- GitHub, Cloudflare and every security blog already answer this; there is no gap to own
- A wrong command locks someone out of their own server, so the risk sits on the least valuable page in the run

## The fix

Do not build it as a page. Build it as the last section of the PQC readiness board on skmtools, where the reader has just been told their domain fails and needs the next step. Same content, a reader who is already in the funnel, and no domain to register.

## Reuse as

A reference table — key type, replacement, deadline, command — as the footer of the PQC checker at skmtools. Earns the visit without a page.

## Revisit after

2027-06-30. Revisit only if the PQC readiness board ships and shows real traffic; otherwise the table lives inside that page and never becomes its own asset.

## Keywords

"upgrade ssh key to ml-dsa"; "pqc ssh key"; "ed25519 to ml-dsa"; "post quantum pgp key". No sourced search volume — do not print a figure until one is attributable.

## Data needed

Key algorithms in current use, replacement targets, the deadline each maps to, and one tested command per row. Sources: sethmlarson.dev (4 Dec 2026), nordlenord.github.io (5 Dec 2026), NIST FIPS 204.

## Risk

Low, with one hard rule: every command must be tested before publishing. Do not imply any named CA or vendor is compromised — the eMudhra weak-key story stays an attributed allegation, never a finding.

## Source trend

Hacker News front page, 5 December 2026 — https://news.ycombinator.com/front?day=2026-12-05
