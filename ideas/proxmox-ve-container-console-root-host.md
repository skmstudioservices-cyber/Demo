# Proxmox VE's container-console flaw lets a guest reach root on the host - the homelab and SMB patch board (NO FIT, WEAK)

**Verdict:** WEAK · **Original score:** 23/45 · **Revival:** 4/10 · **Tier:** T0 · **Window:** 3 days
**Notion card:** https://app.notion.com/p/443d732a925f81ae8e15f0f93a4f9fc5
**Source trend:** https://news.ycombinator.com/front?day=2026-12-26

## Where it would live

No host. No portfolio site has a server, homelab or virtualisation audience.

## What it is

One dated row: product, CVE, affected versions, fixed version, the vendor advisory link. The Hacker News front page of 26 December 2026 carried a StepSecurity report that a Proxmox VE flaw lets container console users run commands as root on the host.

## How to build it

Verify the CVE id, affected versions and fixed version from the StepSecurity post and the Proxmox advisory, then print one row. Never describe the exploit.

**Effort:** 2 hours.

## How it earns

Nothing. No host site, no buyer in the portfolio's audience.

## Pros

- Clear, current, high-severity flaw with an active HN thread (135 points).
- A one-row patch table is trivially cheap.

## Cons

- No host site: angle fit 1/5.
- Three-day window; the advisory detail is not yet verified.
- The audience (homelab and SMB sysadmins) overlaps nothing in the portfolio.

## The fix

Do not build as a page. Keep it as one row in a patch table for a future hosting or dev-tools site, and only after the CVE is verified.

## Reuse as

A one-line patch row: product, CVE, affected versions, fixed version, advisory link.

## Revisit after

2027-06-01 - only if a hosting or dev-tools domain is added.

## Keywords

proxmox ve vulnerability | proxmox cve root | proxmox security update | proxmox lxc root host

## Data needed

StepSecurity advisory carried on the Hacker News front page of 26 December 2026 (135 points, 59 comments): a Proxmox VE flaw lets container console users run commands as root on the host. Need the CVE id, affected versions and fixed version from the StepSecurity post and the Proxmox advisory.

## Risk

Vendor advisory and fixed version only. Never describe exploitation steps.
