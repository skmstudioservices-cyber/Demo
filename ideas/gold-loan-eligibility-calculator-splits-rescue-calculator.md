# How much gold loan will I get - the pre-loan eligibility calculator

**Verdict given:** PARK · **Original score:** 24/45 · **Revival:** 5/10
**Tier:** T0 · **Window:** 45 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/42fd732a925f8108abcaeeb822e291d7

## Where it would live

A tab inside skmtools' gold-loan LTV rescue calculator.

## What it is

The mirror of the rescue calculator: before you borrow, how much will the bank give against 10 grams at today's rate and the applicable LTV slab. Same RBI paras 19 and 20, same IBJA price series, zero new data.

## How to build it

One extra tab on the shipped calculator: grams x rate, apply the slab, print the sanctioned amount and the monthly interest at a stated rate. Two hours on top of the existing build.

## Effort

2 hours.

## How it earns

Same route as the rescue calculator - a visibility audit enquiry, weakly.

## Pros

- Reuses every input the rescue calculator already holds
- Real pre-purchase intent - people search this before they walk into a branch
- Two hours, not a new build

## Cons

- Splits the same query set across two URLs on one domain
- The rescue calculator is the urgent story; this is the calm one
- Two gold pages compete for the same impressions, which the portfolio has already been burned by on the certificate clock

## The fix

Ship it as a second tab inside the rescue calculator. Promote it to its own URL only if Search Console shows a distinct query cluster after 60 days.

## Keywords

gold loan calculator / how much loan for 10 grams gold / gold loan per gram today / gold loan eligibility calculator - demand evidence: no Search Console export for skmtools and no keyword tool queried this run, so no volume is printed.

## Data needed

RBI paras 19-20 slabs (85/80/75%) and the IBJA price series already assembled for the rescue calculator.

## Risk

Financial-adjacent: arithmetic only, no lender ranking, no best-rate claim.

## Reuse as

A tab inside builds/tools/gold-loan-ltv-rescue/ - 'before you borrow' beside 'after the price fell'.

## Revisit after

2027-01-07

## Revival reason

Revival 5 - the content is free and the intent is real, but as a separate page it cannibalises the rescue calculator. As a tab it is worth doing this week; as a URL it is worth nothing.

## Source trend

https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12859 (2025-09-29)
