# The Biennale pass ladder - which of five passes pays off

**Verdict given:** PARK · **Original score:** 30/45 · **Revival:** 6/10
**Tier:** T2 · **Window:** 104 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/42fd732a925f818188f2da597cc3b3cd

## Where it would live

mapsnearme, folded into `/india-biennale-2026-venues/` as a control on the day-route planner, not as a page of its own.

## What it is

The Biennale sells five passes: one day at ₹100, three days at ₹200, a week at ₹400, the season at ₹3,000 and premium at ₹10,000 (official booking page, read 7 December 2026). A visitor planning two visits has a genuine break-even question, and nobody has answered it with the venue count attached: 22 venues, and the planner on this build says 7 fit in a car day.

## How to build it

Add a pass selector to the existing planner. Given days planned and venues per day, compute passes needed and cost per venue for each rung of the ladder; print the cheapest rung and the saving over buying day passes one at a time. Roughly 2 hours on top of the shipped prototype.

## Effort

2 hours.

## How it earns

Nothing directly. It keeps a reader on the venue page longer and gives them a reason to bookmark it, which is the page's whole job.

## Pros

- The pass prices are official, dated and unambiguous
- Cost per venue is a number nobody publishes and every one-day visitor would use
- Sits naturally inside the calculator that already exists

## Cons

- The arithmetic is a division; it cannot carry a page
- Prices can change mid-run and the page would need a re-read date
- No search demand measured this session for the pass queries

## The fix

Do not give it a page. Ship it as a toggle inside the day-route planner: one select for the pass, one line of output for cost per venue.

## Keywords

india biennale pass price / is the biennale season pass worth it / biennale three day pass - demand evidence: none gathered this session; the price ladder itself is from the official booking page, read 7 December 2026.

## Data needed

The five pass prices with the read date, and venues covered per day from the planner's own output.

## Risk

Low. Every price must carry the read date and link the official booking page; a stale price is the only failure mode.

## Reuse as

A pass selector inside the venue planner - one control, one output line, no new page.

## Revisit after

2027-12-01 - the next Biennale season, when the pass ladder is republished and the same toggle is worth carrying forward.

## Revival reason

Revival 6 - the data is solid and the question is real, but it is two hours of work that only makes sense attached to the planner, so it should be done as part of the promotion, not as its own build.

## Source trend

https://indiabiennale.culture.gov.in/booking-ticket/book (read 2026-12-07)
