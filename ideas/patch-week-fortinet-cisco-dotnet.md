# Patch week - Fortinet 9.6, Cisco SEG and the .NET Framework flaw, with no security site to host the board (WEAK)

**Verdict given:** WEAK · **Notion score:** 24/45 · **Revival score:** 3/10
**Tier:** T0 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 4 days

## Where it would live

**NO FIT.** The portfolio has 84 sites and none of them is read by a sysadmin. skmtools sells a business-visibility audit to Indian small businesses; its buyer does not search for a CVE number.

## What it is

Three advisories landed together on 9-10 December 2026: Fortinet confirmed in-the-wild exploitation of a FortiManager authentication bypass rated CVSS 9.6, Cisco's Secure Email Gateway carries an unauthenticated root remote code execution under active exploitation, and a .NET Framework flaw allows code execution without authentication. The asset would be a four-row 'patch this week' board with affected versions and the fixed build for each.

## How to build it

Four rows, one per advisory, each with the affected version range and the fixed version from the vendor advisory. 4 hours, most of it reading advisories rather than writing.

**Effort:** about 4 hours.

## How it makes money

None. No security money page, no affiliate, no buyer anywhere in the portfolio.

## Pros

- The story is genuinely urgent and the advisories are primary sources, so the data is clean
- A four-row board is cheap and dates itself
- Search for CVE numbers is steady and commercial in the security press

## Cons

- No host site, and no plausible one this quarter
- The audience is admins, who read vendor advisories first and aggregators never
- A page like this is out of date in days and looks negligent if it is not maintained
- Publishing patch guidance for an exploited edge device carries a small liability surface of its own

## The fix — what would make it worth building

Only worth building as a two-line 'what to patch this week' box inside a product that already serves Indian SMEs and already has a technical audience. If that product does not exist, the honest answer is that this trend belongs to the security press, not to this portfolio.

## As a reusable asset

**Reusable as:** a four-row 'patch this week' checklist template - advisory, affected versions, fixed version, exploit status - reusable in any newsletter or client email.

**Revisit after:** 2027-03-01

**Why revival 3:** Revival 3: the data is clean and the build is cheap, but there is no host and no buyer, and the same shape returns every few weeks - which is the argument for a checklist template, not a page.

## Carried from the Notion card

- **Compact keywords:** fortimanager auth bypass fix; fortinet cvss 9.6 patch; cisco secure email gateway rce; .net framework remote code execution patch. Demand evidence: none obtained - these are admin queries and the portfolio has no admin audience.
- **Data needed:** 1) Fortinet advisory and CVSS score (fortiguard.com, 10 Dec 2026). 2) Cisco advisory for Secure Email Gateway. 3) Microsoft advisory for the .NET Framework flaw. 4) Affected and fixed version ranges, in a table.
- **Risk line:** Must not read as a scan result or as an accusation against a named vendor's competence. Attribute every claim to the vendor advisory and date it.
- **Source trend:** https://news.ycombinator.com/front?day=2026-12-10 (2026-12-10)
- **Notion card:** https://app.notion.com/p/432d732a925f815ebd23fe671ffd063f


---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
