# The key type that leaked - Dropbear's ECDSA bug and the 30-second check no Indian host offers (skmtools)

**Verdict given:** WEAK · **Notion score:** 27/45 · **Revival score:** 4/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 7 days

## Where it would live

skmtools, and it fits badly. skmtools sells a visibility audit to Indian small businesses; a sysadmin worried about an SSH key is not that buyer and never becomes one. The page would be on-brand for a developer-tools site the portfolio does not own.

## What it is

A timing leak in Dropbear SSH (CVE-2026-146431, published by NIST and on Hacker News on 14 December 2026, 313 points) can allow an attacker to extract an ECDSA private key. Almost nobody knows which host-key type their own server uses, and the fix - rotate to Ed25519 - takes one command. The asset is a single page that asks one question, prints the exact command to answer it, and shows the rotation. It is a check, not an essay, and it deliberately contains no exploit detail.

## How to build it

1. Write the one-line command that lists host key types (`ssh-keygen -l -f /etc/ssh/ssh_host_*_key.pub`).
2. A version table of affected Dropbear releases, from the advisory.
3. A rotation block for Ed25519, with the `known_hosts` and `authorized_keys` steps people forget.
4. A short 'what this CVE does not mean' section, because the HN thread overstates it.

**Effort:** about 4 hours. The risk is not build time, it is publishing a security page without a security audience.

## How it makes money

None. There is no money page for this reader anywhere in the portfolio. That is the reason the score is 27 and the verdict is WEAK, not the quality of the idea.

## Pros

- A real CVE with a real one-command fix, so the page has utility rather than commentary
- The query set is stable and recurs with every SSH advisory, not just this one
- Nobody publishes the check well - the ranking pages are advisory copies with no command in them

## Cons

- No host site: nothing in the portfolio serves sysadmins or hosts
- No buyer: the skmtools audience is a shop owner, and a shop owner does not run Dropbear
- The window is days and the audience is global, so an India-first framing adds nothing
- Security pages carry an accuracy obligation a 4-hour build does not budget for

## The fix - what would make it worth building

Do not build it as a page. Fold the check into the existing post-quantum readiness checker (28/45, WEAK, revival 7) as one more row in the same 'which key type am I actually using' question. That page already needs a reason to exist and this gives it one.

## As a reusable asset

**Reusable as:** one row in a key-and-certificate inventory table - key type, where it lives, whether a published CVE exposes it, and the one command that replaces it. As a tool it is a paste-your-public-key checker that names the algorithm and says whether to rotate.

**Revisit after:** 2027-06-30

## Carried from the Notion card

- **Compact keywords:** dropbear ssh cve-2026-146431 (no volume obtained); ecdsa private key extraction (none obtained); switch ssh key to ed25519 (none obtained); is my ssh server vulnerable (none obtained). No demand evidence obtained this run.
- **Data needed:** 1) The CVE record for CVE-2026-146431 from NIST NVD - title and affected component only. 2) The affected Dropbear version range from the advisory. 3) The host-key listing command and the Ed25519 rotation steps, tested. Nothing else; do not publish an exploit path.
- **Risk line:** Security content. Publish the check and the fix, never the extraction method or a working exploit. Attribute the CVE to NIST. Never claim any Indian host or company is affected.
- **Source trend:** https://news.ycombinator.com/front?day=2026-12-14 (2026-12-14)
- **Notion card:** https://app.notion.com/p/436d732a925f81d299a7f3e7b12b590a

## Re-score - 14 December 2026

Revival 4. The CVE is real and the fix is a command, but nothing in the portfolio can host it and nobody in the portfolio's audience would read it. Its only route back is as a row inside the post-quantum checker, which is itself still WEAK.
