# GRAP Stage II raises your parking fee — the Delhi parking-cost board

**Verdict** PARK · **Original score** 30/45 · **Revival** 4/10 · **Tier** T0 · **Window** 30 days
**Would live on** carparkingnearme (Delhi city pages)
**Notion card** https://app.notion.com/p/42fd732a925f8115ac50f2dd7b9c14a0

## What it is

Stage II of the Graded Response Action Plan raises vehicle parking fees in Delhi-NCR as a measure to discourage private cars. Delhi's Pollution Control Committee restated that Stage II is in force on 6 December 2026, and listed "enhance vehicle parking fees" among the measures. carparkingnearme holds the Delhi parking lots. The idea was a board showing what your usual lot costs while Stage II is in force.

## Why it was parked

The connection is real — parking fees are the only Stage II measure with a commercial page already in the portfolio. The data is the problem. The fee change is set in prose in MCD and NDMC notifications, lot by lot and zone by zone. No consolidated rate schedule is published as data. Building the board means either hand-collecting rates from 200-plus lots or publishing a generic "fees are higher" page. The second one is not an asset.

## How it would be built

1. Pull the MCD and NDMC parking notifications with their notification numbers and dates.
2. Map each lot in carparkingnearme's Delhi extract to its zone.
3. Show standard rate, Stage II rate and the multiplier, each row carrying its notification number.
4. Where the multiplier is set in prose rather than a table, say so instead of computing a number.

**Effort** 9 hours. **Earns** display on carparkingnearme plus local parking-operator listings.

## Pros

- The one Stage II measure with a commercial page in the portfolio
- Repeats every winter, so the build is not one-season
- Delhi parking queries are local and commercially adjacent

## Cons

- No consolidated rate table exists — every number has to be read out of a PDF
- carparkingnearme has no measurable Search Console footprint on file
- A wrong parking rate is a small but real credibility cost, lot by lot

## The fix

Wait for either a published rate table from MCD or NDMC, or for carparkingnearme's own collected rate data to reach critical mass. Either one flips this to BUILD NEXT. Until then the honest version is a two-line explainer, not a board.

## Reuse as

A "what Stage II changes for drivers" checklist inside the GRAP stage board — one bullet, no numbers. It earns the internal link without claiming a rate.

## Revisit after

2027-10-01 — one month before the next winter GRAP season, when the season's notifications are out and the rate question can be answered from documents rather than guesses.

## Keywords

delhi parking charges grap 2 / grap stage 2 parking fee / mcd parking rate delhi / ndmc parking charges / parking near me delhi — demand evidence: none on file. carparkingnearme has no Search Console impression data recorded in the portfolio, and no keyword tool was run.

## Data needed

MCD and NDMC parking notifications and rate schedules; the Stage II measure text (DPCC, 6 Dec 2026); lot-level rates per zone. Columns: lot, zone, standard rate, Stage II rate, multiplier, notification number and date.

## Risk

Low. No named individual, no allegation. The failure mode is printing a rate the municipal body has not notified.
