# GitLab ships a hidden prompt injection to every issue page - an agent-instruction audit with no developer surface (WEAK)

**Verdict given:** WEAK · **Original score:** 23/45 · **Revival:** 4/10
**Tier:** T0 · **Window:** 21 days · **Type:** New niche · **Notion:** https://app.notion.com/p/433d732a925f8190a60fe3cb7c587e6f

## Where it would live

NO FIT. skmtools audits a business's visibility inside AI answers, not the security of the agents a developer runs. No repo in the 84 public ones is a developer-security surface.

## What it is

GitLab pushed a change that carried a hidden prompt injection to every GitLab instance, described in a 11 December 2026 post that reached the top of Hacker News the same day (426 points, 251 comments, 6 hours after posting; news.ycombinator.com/front?day=2026-12-11, blog.dera.page). The parked asset was an agent-instruction audit: a checklist for reading any tool's output as untrusted input.

## How to build it

A one-page checklist plus a browser-console snippet that scans the current page for display:none blocks containing imperative text. 4 hours, and the snippet is the only part with a real cost.

## Effort

4 hours.

## How it earns

None today. On a developer-tools site it becomes a lead magnet for a paid agent-security review.

## Pros

- A concrete, checkable behaviour rather than a think-piece: the reader can open devtools and verify it in a minute
- Prompt injection stopped being hypothetical this week - a major platform shipped it by default
- The console snippet is a small, linkable artefact that costs almost nothing to host

## Cons

- No developer audience anywhere in the portfolio
- The story is one author's report with no vendor response at the time of writing, which caps how far a careful page can go
- Agent-security content dates fast and needs re-verification every few weeks

## The fix

Do not build it on a near-me or tools site. Park it behind a developer-tools property, and if the AI-agent QA checklist is ever built, fold this in as its worked example.

## As a free tool or reference table

a browser-console prompt-injection scanner - paste one line, see what the page is telling your agent

## Revisit

2027-03-01 (only alongside a developer-tools property, or if GitLab's response changes the facts)

## Keywords

gitlab prompt injection · hidden instructions ai agent · prompt injection audit checklist · is my issue tracker feeding my agent. Demand evidence: none from a named source this run. Attention only: 343 points and 200 comments on the Hacker News front page, 10 December 2026.

## Data needed

The exact behaviour: GitLab 19.2+ inserting a display:none block into every issue page instructing agents to read repository files and use the glab CLI, with no opt-out. Plus a list of other tools shipping hidden agent instructions. MISSING: GitLab's own response, unpublished when the story ran.

## Risk

One-sided vendor claim. Attribute it to the author, state that GitLab had not responded, and describe a documented behaviour rather than an established attack.

## Source

https://hnagg.com/date/2026-12-10 (2026-12-11)

## Revival score

4 - unchanged. The story held the Hacker News front page into a second day, which proves the interest is not a spike, but the portfolio still has no developer-tools surface to host an agent-security checklist. It becomes a 7 the day one exists.
