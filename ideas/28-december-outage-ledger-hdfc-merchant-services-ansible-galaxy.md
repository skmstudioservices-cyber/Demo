# The 28 December outage ledger - HDFC Merchant Services trending in India while Ansible Galaxy has been down 24 hours (skmtools, WEAK)

**Verdict:** WEAK · **Original score:** 29/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 3 days
**Notion card:** https://app.notion.com/p/444d732a925f81779951ecc4c97a19d9
**Source trend:** https://woid.io/hn/ (2026-12-28)

## Where it would live

skmtools - the free-tool surface, which already runs checkers.

## What it is

A dated table: service, what users report, operator-confirmed or user-reported, first-seen date, status-page link, resolved date. One row per service.

## How to build it

Read the Ansible Galaxy status page and the Hacker News submission; read the Google Trends India row for HDFC Merchant Services; label each row confirmed or reported. No scraping, no automated monitoring on day one.

**Effort:** 2 hours.

## How it earns

skmtools business visibility audit enquiry - a weak path, because an outage reader is not a buyer.

## Pros

Cheap to build and it proves the method: two independent surfaces (Hacker News, Google Trends India) both carrying an outage on the same day.

## Cons

Angle fit 2/5 - the portfolio has no payments or developer-tools audience. One of the two rows has no operator confirmation, so half the table would be 'users report'.

## The fix

Do not build the ledger as a page. If it is built, build it as a single skmtools checker row and only for services the portfolio already writes about (bank net banking, UPI).

## Reuse as

An 'is it down' checker row appended to the existing bank internet-banking status card, which already has a host.

## Revisit after

2026-12-31 - both outages will have resolved and the evidence goes stale.

## Keywords

hdfc merchant services down | ansible galaxy down | is hdfc merchant services down today | galaxy.ansible.com status | hdfc merchant services disruption news

## Data needed

Ansible Galaxy: Hacker News submission of 28 Dec 2026 (167 points, geerlingguy) linking status.ansible.community, 'down over 24 hours, no ETA'. HDFC Merchant Services: a Google Trends India row only (200+ searches, 11:14 IST, 28 Dec 2026, Apex Influence feed) - no operator statement found.

## Risk

Never assert an outage without the operator's own status page. Separate 'users report' from 'confirmed', and date each line.

## Update 29 December 2026 — the ledger gains a bank

SBI restored its digital banking, including YONO and UPI, at 3:01 am on 29 December 2026 after a disruption that began on 28 December; YONO resumed at 11:22 pm (indianopinion.org daily digest, 29 Dec 2026, 00:31 UTC). That is a third row for the same ledger, and the first one where a bank the portfolio's banksnearme pages actually cover is the subject.

The verdict does not change. banksnearme answers "nearest branch or ATM" and has no standing on a bank's uptime; the row is evidence, not a host. Card score 29 -> 31.
