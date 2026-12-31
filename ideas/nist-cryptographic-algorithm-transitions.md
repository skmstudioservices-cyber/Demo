# NIST's cryptographic algorithm transitions — the long-horizon anchor for the 15 March 2027 certificate cliff (skmtools, WEAK)

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 6/10 (raised 1 Jan 2027) · **Tier:** T4 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/42cd732a925f816abfc7ffe5f130967b
**Source trend:** https://news.ycombinator.com/front?day=2026-12-31 (2026-12-31)

## Where it would live

skmtools — the certificate clock and the post-quantum key decoder already exist there.

## What it is

One dated table: algorithm class, NIST deprecation date, NIST disallow date, what the reader's own certificate uses. The 15 March 2027 ECDSA P-256 CA distrust date is the near row; the NIST dates are the horizon rows.

## How to build it

Read the NIST Cryptographic Algorithm Transitions page and transcribe the dates per algorithm class; add the reader's check (the certificate's signature algorithm); date every row and cite NIST. 4 hours.

**Effort:** 4 hours.

## How it earns

Nothing direct. skmtools' audit enquiry is the money page and a NIST timeline does not feed it.

## Pros

645 points and 397 comments on the 31 Dec 2026 Hacker News front page; the table is short and durable; it gives the existing 15 March 2027 card a long-horizon anchor.

## Cons

Angle fit 2/5, purchase intent 1/5 — the reader is a sysadmin, not a small-business owner. Duplicates two existing skmtools certificate cards.

## The fix

Do not build a new page. Add a 'NIST dates' block to the existing 15 March 2027 certificate clock, with the transition dates quoted from NIST.

## Reuse as

A dated reference row per algorithm class — deprecation, disallow, what to use instead — reusable for every future advisory.

## Revisit after

2027-03-15

## Keywords

nist cryptographic algorithm transitions | cryptographic algorithm transition timeline | post-quantum migration deadline | is my certificate ecdsa | when do i need to change my tls certificate. No volume figure claimed — no named volume source obtained on 31 December 2026.

## Data needed

NIST's Cryptographic Algorithm Transitions page (nist.gov), linked from the Hacker News front page of 31 Dec 2026 (645 points, 397 comments). The transition dates per algorithm class were not transcribed at carding time — read the NIST page before printing any date. The sibling card's anchor is Chrome's 15 March 2027 distrust of ECDSA P-256 CAs.

## Risk

Security story. No 'you will be hacked' framing and no scare language. Cite NIST and the CA/Browser Forum only; never extrapolate a date they have not published.


## 1 January 2027 update

NIST's Cryptographic Algorithm Transitions page was the third-biggest Hacker News story on 31 December (about 680 points, 420+ comments — HN front page, 31 Dec 2026). The 1 Jan 2027 sweep re-scored the deadline board it anchors: the card 'The post-quantum deadline board' moves to BUILD NEXT at 29/45, because the page is a dated deadline table that needs no new data — pull the dates from csrc.nist.gov and date every row. Revival raised 4 to 6 for that reason. The card it pairs with, the 15 March 2027 Chrome ECDSA cliff, is unchanged.
