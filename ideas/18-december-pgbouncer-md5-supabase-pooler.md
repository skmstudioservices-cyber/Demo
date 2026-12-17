# PgBouncer 1.26.2's MD5 auth bypass - is the Supabase pooler behind mapsnearme on an affected build (Internal fix, WEAK)

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 2/10 · **Tier:** T1 · **Window:** 7 days
**Notion card:** https://app.notion.com/p/439d732a925f816b872dee259fc841a3
**Source trend:** https://www.tldrhn.io/day/2026-12-17 (2026-12-17)

## Where it would live

Internal only. mapsnearme runs on Supabase, and Supabase's connection pooler is PgBouncer, so the question is operational rather than editorial.

## What it is

PgBouncer 1.26.2 fixes ten CVEs, including a login bypass when the password is literally 'MD5' (283 points on Hacker News, 17 December 2026). The check is four steps and the answer is either a version bump or a clean bill of health.

## How to build it

1) Read the PgBouncer 1.26.2 release notes and list the ten CVEs. 2) Read the Supabase project's pooler version from the dashboard. 3) Confirm the auth method is scram-sha-256, not md5. 4) If affected, bump and rotate the database password. Two hours, most of it the version read.

**Effort:** 2 hours.

## How it earns

None. The value is the avoided breach cost on the near-me data spine.

## Pros

A concrete question with a two-day answer. If the answer is 'not affected', that is a fact worth writing down for the next CVE. It is the third pooler-adjacent advisory in three weeks, which suggests the check should be standing rather than ad hoc.

## Cons

As a concept it scores 24/45 and deserves the flag: no audience, no keyword, no money page, link magnet 1/5. It is not an asset, it is a chore.

## The fix

Stop filing these as concepts. Add a standing 'dependency advisory' line to the Dev checklist so the version read happens on every release note rather than when a Hacker News post makes the front page.

## Reuse as

A dependency-version register: service, current version, latest secure version, last checked. One table that answers every future CVE question in a minute.

## Revisit after

2027-06-30

## Revival reason

2/10 - never as a page. It survives only as the standing dependency register in the reuse line, which is a one-off table that answers every future CVE in a minute.

## Keywords

None. Internal security check, no search demand and no audience.

## Data needed

1) The PgBouncer 1.26.2 changelog and the ten CVE identifiers (pgbouncer.org, 17 Dec 2026). 2) The pooler version Supabase runs for the mapsnearme project. 3) Whether the project's auth method is md5 or scram-sha-256.

## Risk

Internal only. Never publish exploit detail or name an affected project publicly. A database exposed this way is the one failure mode the near-me cluster cannot survive, because the whole asset is the data.
