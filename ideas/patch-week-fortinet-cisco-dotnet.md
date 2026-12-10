# Patch week - Cisco SEG root RCE under active exploitation, HashiCorp's CI compromise and the Fortinet flaw, with no security site to host the board (WEAK)

**Verdict given:** WEAK · **Original score:** 26/45 · **Revival:** 3/10
**Tier:** T0 · **Window:** 7 days · **Type:** New niche · **Notion:** https://app.notion.com/p/432d732a925f815ebd23fe671ffd063f

## Where it would live

**NO FIT.** None of the 84 sites is read by a sysadmin. skmtools sells a business-visibility audit to Indian small businesses; its buyer does not search for a CVE number.

## What it is

Three advisories are live in the same week. Cisco's Secure Email Gateway carries an unauthenticated root remote code execution under active exploitation (on the Hacker News front page on 10 December 2026). HashiCorp's HCSEC-2026-64 reports potentially malicious activity in its CI systems on 5 December 2026 with no evidence yet that published releases were compromised, and it is rotating credentials. Fortinet confirmed in-the-wild exploitation of a FortiManager authentication bypass rated CVSS 9.6 (9-10 December 2026). The asset would be a four-row 'patch this week' board with affected and fixed versions for each.

## How to build it

Four rows, one per advisory, each with the affected version range, the fixed build and the exploit status from the vendor's own advisory. 4 hours, most of it reading advisories.

## Effort

4 hours.

## How it earns

None. No security money page, no affiliate, no buyer anywhere in the portfolio.

## Pros

- Genuinely urgent, with primary-source advisories so the data is clean
- A four-row board is cheap and dates itself
- CVE-number search is steady and commercial in the security press

## Cons

- No host site and no plausible one this quarter
- Admins read vendor advisories first and aggregators never
- Out of date within days, and negligent-looking if not maintained
- Publishing patch guidance for an exploited edge device carries a small liability surface

## The fix

Only worth building as a two-line 'what to patch this week' box inside a product that already serves Indian SMEs and already has a technical audience. Without that product this belongs to the security press, not to this portfolio.

## Keywords

cisco secure email gateway rce fix; hashicorp ci compromise hcsec-2026-64; fortimanager auth bypass fix; fortinet cvss 9.6 patch. Demand evidence: none obtained - these are admin queries and the portfolio has no admin audience.

## Data needed

1) Cisco advisory for Secure Email Gateway and its active-exploitation note. 2) HashiCorp HCSEC-2026-64 (5 December 2026). 3) Fortinet advisory and CVSS score. 4) Affected and fixed version ranges, in a table, each read on the build date.

## Risk

Must not read as a scan result or as an accusation against a named vendor's competence. Attribute every claim to the vendor advisory and date it.

## Reuse as

a four-row 'patch this week' checklist template - advisory, affected versions, fixed version, exploit status - reusable in any newsletter or client email

## Revisit after

2027-03-31 — Revival 3: the data is clean and the build is cheap, but there is no host and no buyer, and the same shape returns every few weeks - which argues for a checklist template, not a page.

## Source trend

https://news.ycombinator.com/front?day=2026-12-10
