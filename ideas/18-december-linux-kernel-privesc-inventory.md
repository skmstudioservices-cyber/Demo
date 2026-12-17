# Linux privilege escalation on every kernel from v4.20 - the host inventory the portfolio has never had (Internal fix, WEAK)

**Verdict:** WEAK · **Original score:** 21/45 · **Revival:** 1/10 · **Tier:** T1 · **Window:** 7 days
**Notion card:** https://app.notion.com/p/431d732a925f8190bdc3f1fe1f9e078e
**Source trend:** https://www.tldrhn.io/day/2026-12-17 (2026-12-17)

## Where it would live

Internal only. No public property, no audience, no page.

## What it is

A disclosure on 17 December 2026 described a Linux privilege escalation affecting every kernel from v4.20 (596 points on Hacker News). The portfolio runs on Cloudflare Pages, Workers and Supabase, so most of it is not a Linux host - but the VPS and container layer is, and nobody has ever written down what is on it.

## How to build it

1) Read the disclosure and its affected version range. 2) Write down every VPS, container and self-hosted service the portfolio actually runs. 3) Read each kernel version. 4) Patch anything affected. Step 2 is the real work and it is the same step the last two kernel advisories needed.

**Effort:** 3 hours.

## How it earns

None. The value is avoided compromise.

## Pros

The inventory is the asset, not the CVE. Once it exists, every future kernel advisory takes ten minutes instead of three hours. It is the third kernel-level item in three weeks, which is the actual signal.

## Cons

No audience, no keyword, no money page, link magnet 1/5. As a concept it scores 21/45 and is the weakest item in this run. It is a chore wearing a concept's clothes.

## The fix

Build the inventory once and stop filing these as pipeline cards. A single table - host, provider, kernel, last patched - turns every future advisory into a lookup.

## Reuse as

A host-and-dependency register, shared with the PgBouncer record above. One table, two problems solved.

## Revisit after

2027-06-30

## Revival reason

1/10 - it is not an idea, it is a maintenance chore. It survives only as the host register in the reuse line, which is worth an hour once and nothing after that.

## Keywords

None. Internal patch audit, no search demand and no audience.

## Data needed

1) The disclosure and its affected version range (from v4.20 onward). 2) The kernel version of every VPS or container the portfolio runs. 3) Whether any public host runs an affected build with an unprivileged local user.

## Risk

Internal only. Do not publish a working escalation path or name an exposed host. This is the third kernel-level item in three weeks - the pattern matters more than any single CVE, and it points at a missing asset inventory rather than a missing page.
