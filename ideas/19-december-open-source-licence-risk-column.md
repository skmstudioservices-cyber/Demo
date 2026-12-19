# CockroachDB closes its source - the licence-risk column every Indian SaaS stack now needs (skmtools)

**Verdict:** WEAK · **Original score:** 26/45 · **Revival:** 4/10 · **Tier:** T0 · **Window:** 14 days
**Notion card:** https://app.notion.com/p/43bd732a925f81248185f7db2a972c9e
**Source trend:** https://news.ycombinator.com/front (2026-12-19)

## Where it would live

skmtools, and only nominally. The forced-connection sentence needs a clause of justification, which is the WEAK test.

## What it is

On 19 December 2026 Cockroach Labs said new CockroachDB and Pebble source code will no longer be published, citing AI-driven security and IP risk. It is the latest in a line - Elastic, Redis, MongoDB, HashiCorp, Sentry - and the pattern, not the announcement, is the asset: a dated column of who changed their licence, when, and what it cost the teams that had built on it.

## How to build it

1) A ten-row table: project, original licence, new licence, date of change, whether a fork survived, and one sentence on the practical consequence. 2) A sort by date. 3) A single explanatory paragraph on what a source-available licence does and does not permit. 4) No advice on which database to pick. Five hours, all from public announcements.

**Effort:** 5 hours.

## How it earns

skmtools audit enquiry, very weakly. This is a developer query with no buying moment attached.

## Pros

Cheap, factual, evergreen-ish, and the table format is exactly what gets cited. Every row is checkable in the project's own repository.

## Cons

Wrong audience for every site in the portfolio. No purchase intent at all. The story is already 24 hours old and every developer newsletter has covered the announcement itself.

## The fix

Stop treating it as news. Publish it as a reference table with no date in the title, and pitch it once to a developer newsletter rather than trying to rank for it.

## Reuse as

A 'licence changed, here is what it cost you' reference table - ten rows, sortable by year, permanently linkable from any future post about a licence change.

## Revisit after

2027-02-01

## Revival score

4 - the shape is cheap and durable (a ten-row table with a date per row, which is exactly what developer newsletters cite) but the audience does not match any host site. A developer choosing a database is not a small business buying a visibility audit. Revives only if the portfolio ever grows a developer-facing surface.

## Keywords

is CockroachDB still open source; open source licence change risk; BSL licence database; which databases went closed source; licence audit for SaaS stack

## Data needed

Cockroach Labs' announcement of 19 Dec 2026 and its stated reason; the licence history of ten comparable projects from their own repositories and announcements. No figure is claimed.

## Risk

Low. Report the announcement as the company's own statement and its stated reason. Do not characterise motive or predict the company's finances.
