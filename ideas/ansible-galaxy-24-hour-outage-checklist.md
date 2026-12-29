# Ansible Galaxy down for 24 hours with no ETA — the dependency-outage checklist a build pipeline needs (skmtools)

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 3/10 · **Tier:** T1 · **Window:** 2 days
**Notion card:** https://app.notion.com/p/444d732a925f819bbb5fe3553dc87c8b
**Source trend:** https://news.ycombinator.com/front?day=2026-12-28 (2026-12-28)

## Where it would live

skmtools (no natural host page)

## What it is

Six steps to try before paging a human — pin, mirror, cache, vendor, retry window, escalate — with a status-link row per package registry.

## How to build it

One checklist page. Two hours.

## Effort

2 hours.

## How it earns

None. A checklist earns the visit only.

## Pros

Cheap, reusable, and the same page answers every registry outage.

## Cons

Angle fit 2/5; the outage is a one-day story; no buyer.

## The fix

Do not build it as an outage page. Keep the six steps as a reusable block and publish it only when a registry is actually down and the term is being searched.

## reuse_as

A reusable six-step dependency-outage checklist block.

## Revisit after

2027-06-01

## Keywords

ansible galaxy down | galaxy.ansible.com not working | ansible galaxy status | ansible collection install failing. No volume figure claimed: no named volume source obtained on 28 December 2026.

## Data needed

The Ansible Galaxy status notice and timestamps; the HN thread of 28 December 2026 (191 points); a mirror/fallback list per package manager.

## Risk

Report the outage as the project reported it, with the time. No speculation on cause.

## Source trend

https://news.ycombinator.com/front?day=2026-12-28 · 2026-12-28

## Update 29 December 2026 — the outage is now a breach

A major breach of Ansible's official registry was reported by lava.security on 29 December 2026 (519 points on Hacker News, 29 Dec 2026). The checklist's first question changes from "is the registry up" to "is the artefact I just installed the one that was published".

Revival stays 3: the question got sharper, the host site still does not exist. Card score 24 -> 26.
