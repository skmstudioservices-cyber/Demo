# The DKIM weak-key sweep - 96 of the top million domains can still be forged

**Verdict given:** WEAK · **Original score:** 26/45 · **Revival:** 4/10
**Tier:** T1 · **Window:** 30 days · **Type:** New niche · **Notion:** https://app.notion.com/p/42ed732a925f81fbaa9ecfd5aa50db5f

## Where it would live

No site. skmtools is the nearest property but its buyer is an Indian shop owner asking whether they appear in AI answers, not a sysadmin asking whether a DNS record is forgeable.

## What it is

Twenty years after CVE-2008-0166 limited Debian-generated keys to 32,768 possibilities, 96 of the Tranco top million domains still publish a DKIM key weak enough to let someone forge mail from that domain (Hacker News front page, 5 Dec 2026, citing dreamstation.systems). The check is one DNS TXT lookup on the selector: key type, bit length, pass or fail. No database and no crawl.

## How to build it

One field, one lookup. A Cloudflare Worker reads the selector TXT record and returns key type, bit length and a verdict against the weak set, plus two lines on what a weak DKIM key does and does not mean. Four hours once the weak-key list is fixed.

## Effort

4 hours.

## How it earns

None today. On a mail-security or deliverability site it becomes an affiliate to DMARC and email-security vendors, and a paid inbox-placement audit.

## Pros

- A real, checkable finding with a twenty-year-old CVE behind it
- The check is a single public DNS lookup, so the tool is cheap and needs no data pipeline
- Security writers link to checkers
- The same trend produced two shipped Product Hunt products on 5 December (arewepostquantum.com, Quantum Guard for Mac), so the appetite is proven

## Cons

- No developer or sysadmin audience anywhere in the portfolio
- The SSH-key and TLS-checker cards already own this trend family on skmtools
- A checker with no site to host it earns nothing

## The fix

A host site. Either a mail-deliverability niche domain, or a paid 'is your domain forgeable' audit sold into Indian SMBs through skmtools - and the second only works if skmtools ever sells security rather than visibility.

## Reuse

A reference table rather than a tool: the DKIM key types still in the wild, with bit lengths and what each one means. That is the kind of table a security blogger links to once.

## Revisit after

2027-06-01 - revisit only if a mail-security site enters the portfolio.

## Keywords

- dkim key too weak
- is my dkim record secure
- dkim 1024 bit vulnerability
- cve-2008-0166 dkim
- check dkim dns record

## Data needed

Public DNS: the DKIM selector TXT record per domain, key type and bit length; the Tranco top-million list; the CVE-2008-0166 weak-key set for the comparison.

## Risk

Low. Say only that a published key is short, never that a domain has been spoofed. No naming of victims beyond what the published source said.

## Source trend

https://news.ycombinator.com/front?day=2026-12-05 (2026-12-05)
