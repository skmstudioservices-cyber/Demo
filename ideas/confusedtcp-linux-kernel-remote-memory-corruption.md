# ConfusedTCP — Linux remote kernel memory corruption on the default configuration, and the one-line patch check

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 14 days
**Notion card:** https://app.notion.com/p/446d732a925f8187a925ee876f38217a
**Source trend:** https://orangebot.ai/hacker-news-top-stories (2026-12-30)

## Where it would live

skmtools has the nearest surface (a patch-check page), but its audience is small-business owners, not sysadmins. No real host today.

## What it is

One dated row per affected kernel version with the fixing commit and a single check line the reader runs on their own machine. A reference table, not a live board.

## How to build it

Read the Openwall post and the kernel commit, list affected versions, write the check command from the commit, date every line. Do not state whether an exploit is public without the advisory saying so.

**Effort:** 4 hours.

## How it earns

Nothing direct. skmtools' audit enquiry is the only money page and a kernel advisory does not feed it.

## Pros

Loud on Hacker News (167 points on the 30 December front page); a genuinely short check; the table shape is reusable for every advisory.

## Cons

No CVE read, no public exploit confirmed, no reader in the portfolio. Angle fit 2/5, purchase intent 1/5. Duplicates the glibc card's shape.

## The fix

Do not build a page. If a security niche ever exists, this is row two in an advisory table that the glibc card would start.

## Reuse as

A dated 'is my Linux box patched' checklist row — kernel version, fixing commit, one check command — reusable for the next advisory.

## Revisit after

2027-03-30

## Keywords

confusedtcp exploit | linux kernel remote memory corruption 2026 | is my linux kernel patched | confusedtcp cve. No volume figure claimed: no named volume source obtained on 30 December 2026 unless stated in the record.

## Data needed

Openwall disclosure (30 Dec 2026); affected kernel versions; the fixing commit; whether a public exploit exists (HN commenters said no public exploit as of 30 Dec 2026 — attributed, not fact).

## Risk

Security story with no named CVE yet. Never say an exploit is public or in the wild without the vendor or Openwall saying so. No patch commands that are not verified against the commit.
