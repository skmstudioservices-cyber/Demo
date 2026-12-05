# 3 December bank strike — which branches and ATMs actually open

**Verdict given:** PARK (window closed) · **Original score:** 38/45 · **Revival:** 1/10
**Tier:** T1 · **Window:** 3 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/429d732a925f81f78b6acdb211ed1ec6
**Parked on:** 2026-12-05, in the run that built the consensus miss index.
**Why parked:** the strike was called for 3 December 2026 and this run is 5 December. The page's entire value was "is my branch open this morning". It is now a record of a day nobody is searching for.

## Where it would live

banksnearme, with a secondary block on atmsnearme.

## What it is

A single table — bank, sector, strike expected (strong / marginal / none), source, advisory link — over the near-me branch and ATM locator, so a reader on the morning of the strike sees which banks near them are shut.

## How to build it

The table is public data: the AIBEA/AIBOA/BEFI joint circular of 17 November 2026, the IDBI UFIOE call of 23 November, and the bank advisories published on 1 December. Below it, the existing banksnearme city locator filtered to branches that are open. **Effort: 5 hours.**

## How it earns

banksnearme city page → "which branches are open today" → branch and ATM detail → sponsored listing or lead form.

## Pros

- The build is five hours and needs no design pass
- Every input is a published circular or a bank's own advisory
- The underlying question — is my branch open today — recurs on every holiday and every strike

## Cons

- The value is entirely date-bound; a day after, it is an archive page
- The subject is a labour dispute over the IDBI–Fairfax sale, which invites an editorial position the site has no standing to take
- No Search Console rows for any strike query in the 31 Oct – 27 Nov 2026 window

## The fix

Do not rebuild this as a strike page. The durable version of the same question already ships: `builds/tools/bank-holiday-checker` answers "is my bank open today" for the whole calendar, including holidays. Bolt a strike flag onto that checker when the next strike is called, and skip the standalone page.

**reuse_as:** A strike flag inside the existing bank-holiday-checker, driven by a one-line list of participating banks.

**revisit_after:** never — the strike has passed, and the reusable part is a flag on a build that already exists.

## Keywords

bank strike 3 december 2026; bank holiday 3 december 2026; are banks open on 3 december; which banks are on strike on 3 december; atm near me open; bank strike full list of banks. Demand evidence: none in Search Console for the window; demand was editorial (NDTV Hindi, 1 December 2026; Goodreturns, 1 December 2026), not measured.

## Data needed

AIBEA/AIBOA/BEFI joint circular (17 November 2026); IDBI UFIOE strike call (Moneycontrol, 23 November 2026); bank advisories as published (Goodreturns, 1 December 2026); RBI December 2026 holiday calendar so a strike is not read as a holiday.

## Risk

Medium. A labour dispute over a named sale. Report the strike as fact, attribute every valuation objection to the unions that made it, take no position on privatisation, and name no individual employee.

## Source trend

https://www.thehindu.com/newsletter/the-morning-brew/
