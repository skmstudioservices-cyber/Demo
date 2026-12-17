# Who gets the 1 lakh slots - the EU car quota allocation league (skmtools, PARK)

**Verdict:** PARK · **Original score:** 30/45 · **Revival:** 5/10 · **Tier:** T0 · **Window:** 21 days
**Notion card:** https://app.notion.com/p/439d732a925f8122a281f813355e1b16 (the parent card; this is an alternative shape of the same story)
**Source trend:** https://www.consilium.europa.eu/en/press/press-releases/2026/12/09/eu-india-council-greenlights-signature-of-historic-free-trade-agreement/ (2026-12-09)

## Where it would live

skmtools, as a second page beside the quota ladder - `/tools/eu-car-quota-allocation/`.

## What it is

A brand-by-brand league table of who is claiming the 1 lakh year-one internal-combustion slots: marque, the models it would bring, the CIF band each model sits in, units claimed, and the share of the band pool it takes. The reader question is "will my brand actually get slots, or is the quota already spoken for".

## How to build it

1) Start from the published schedule: 100,000 year-one ICE units split 34,000 / 33,000 / 33,000 by CIF band (Autocar India, 16 December 2026).
2) List the European marques selling or planning to sell CBU in India and map each model to a band by CIF value.
3) Take each brand's stated Indian volume ambition from its own press material, dated, and label it an ambition, not a claim.
4) Sum the ambitions against each band pool and print the over-subscription multiple.
5) Refresh monthly.

Effort: 9 hours for a first pass; 2 hours a month to maintain.

## How it earns

Feeds the same skmtools audit enquiry as the ladder, plus a plausible dealer-facing report. Weakly: a league table of unconfirmed ambitions is a clipping service with arithmetic on top.

## Pros

- The over-subscription multiple is a genuinely new number: ambitions summed against a national ceiling.
- Every brand's ambition is published by the brand, so the sourcing is clean and attributed.
- It updates monthly, which the ladder does not.

## Cons

- **The allocation mechanism does not exist publicly yet.** Until customs or DGFT notifies how slots are divided, every number in the table is an ambition, not an allocation.
- Summing marketing ambitions produces a number that is easy to read as a forecast.
- Naming brands next to "will not fit" invites a correction letter, and the correction would be right.
- Nine hours of build against a table that is 90% estimates.

## The fix

Wait for the allocation mechanism. The day customs or DGFT publishes how the quota is divided, this page becomes the only place that shows the split against the ceiling, with real numbers. Until then, the ladder carries the arithmetic and this stays parked.

## Reuse

**reuse_as:** A standing "quota utilisation" panel inside the ladder page - one line per band showing claimed against pool - rather than a separate brand league.
**revisit_after:** 2027-03-31 (or the day the allocation mechanism is notified, whichever is first)

## Keywords

india eu fta car quota allocation | which cars get the eu quota | mercedes bmw audi india fta slots | eu car quota 1 lakh who gets it | india eu fta car importers list

Demand evidence: none measured. No Search Console property in the portfolio carries these queries; no third-party volume figure was obtained for this run, so none is printed.

## Data needed

Year-one band split 34,000 / 33,000 / 33,000 (Autocar India, 16 Dec 2026); each marque's stated Indian volume ambition from its own release, dated; model CIF values, which are not public and would have to be estimated from list prices net of duty - the weakest link in the build.

## Risk

Naming a brand as "not fitting" is a factual claim the page could not support. Any version must state that allocation is unpublished, label every volume as the brand's own ambition, and carry the date of each ambition.

## Revival score

**5/10** - the story is sound and the ceiling is published, but the one number that makes the page real, the allocation, does not exist yet. Five is "build it the day the mechanism is notified", not "build it this month".
