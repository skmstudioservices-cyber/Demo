# PCS Prelims rank predictor - the page that would have to invent its own number

**Verdict given:** WEAK · **Notion score:** 22/45 · **Revival score:** 2/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 60 days

## Where it would live

examstatus, which is exactly why it is tempting: the audience is right and the page shape already exists on the site.

## What it is

A rank predictor takes a candidate's marks and returns an expected rank against 3.28 lakh others. Every site that publishes one is modelling a score distribution nobody has published. UPPSC releases a merit list, not a histogram, and the marks of unsuccessful candidates are never disclosed - so the percentile behind any predicted rank is invented, then presented to a reader whose next three years depend on it.

## How to build it

Two hours, because there is no data to gather. Pick a normal distribution, pick a mean and a standard deviation from last year's estimated cutoff, print a rank. The speed is the problem, not the virtue.

**Effort:** about 2 hours.

## How it makes money

High intent, high traffic, and no defensible way to earn it. Ads on a page that misleads candidates is the worst version of the portfolio's economics.

## Pros

- The single highest-volume query in the exam cycle - 'pcs prelims expected rank' and its variants
- It would rank within days of the key.

## Cons

- The output would be fabricated
- A predicted rank needs a score distribution that UPPSC does not publish, so the page would either invent one or dress up a coaching institute's guess as its own
- That breaks the portfolio's one rule - no figure without a source and a date - on the one page where the reader most needs it to hold.

## The fix — what would make it worth building

None that keeps the rank. The honest version of the same intent is the accuracy check already built: 'here is your score, here is the accuracy your target needed, here is the field you are in.' It answers 'where do I stand' without inventing a position. If UPPSC ever publishes a marks statement with all candidates' scores, this becomes buildable - and that is the only condition under which it should be reopened.

## As a reusable asset

**Reusable as:** The score board that shipped on 6 December 2026 is this idea's honest replacement. Keep the rank predictor as the documented reason the board refuses to print a rank.

**Revisit after:** never - unless UPPSC publishes a full marks statement or score distribution, which it has never done

## Carried from the Notion card

- **Compact keywords:** pcs prelims expected rank · uppsc pcs rank predictor · pcs prelims 2026 rank · uppsc prelims marks vs rank · pcs cutoff and rank. Demand evidence: no keyword tool was run in this session; no volume figure is printed.
- **Data needed:** Required and not available: the score distribution of all 3,28,240 candidates who appeared. UPPSC publishes a merit list only, and the marks of unsuccessful candidates are not disclosed.
- **Risk line:** HIGH - fabrication risk. A predicted rank presented to a candidate is an unsourced number with a real consequence. This is the one concept in the run that the portfolio's own rules forbid, whatever the traffic.
- **Source trend:** https://www.hindustantimes.com/genesis/uppsc-pcs-2026-prelims-conclude-across-75-districts-3-28-lakh-candidates-appear-101796559375615.html (2026-12-06)
- **Notion card:** https://app.notion.com/p/42dd732a925f81d5b21ed6e27eaf4aa8

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
