# Air purifier CADR sizing calculator — how much purifier your room and today's AQI actually need

**Verdict given:** PARK · **Original score:** 38/45 · **Revival:** 9/10
**Tier:** T1 · **Window:** 90 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/427d732a925f8168955fd8f99e22a3c1
**Parked on:** 2026-11-30, in the run that built the wedding tailoring deadline calculator.
**Promoted:** 2026-12-01 — built as `builds/tools/air-purifier-cadr/` (index.html, spec.md, draft.md, meta.json), staged on skm-lab, publish by 6 December 2026. This record stays as the reasoning trail.

## Where it would live

airqualitynearme

## What it is

Room volume plus a target air changes per hour gives the CADR a purifier needs; the calculator then sizes the machine and says how many units a hall actually takes. Demand is measured, not guessed: Amazon India reported purifier sales doubling in a week, Xiaomi about 4x year-on-year, Croma more than double in 2026, and Zepto searches up 2.7-fold after Diwali.

## How to build it

Inputs: room length, width, height, use (bedroom / living room), today's AQI band. Output: required CADR, number of units, and a table of published CADR per model. Reuse the paper/ink calculator shell from wedding-tailoring-deadline — same panel, same result-as-margin-note. **Effort: 5 hours.**

## How it earns

airqualitynearme -> calculator -> affiliate purifier listings sized to the answer, plus a 'second unit for the bedroom' block. Click path: AQI page -> 'what purifier do I need today' -> calculator -> affiliate table.

## Pros

- The strongest money page in the pipeline: a purchase-intent query with retailer-reported demand
- 90-day window, so it does not rot
- The formula is simple enough to print, which is what makes it quotable

## Cons

- Affiliate-only monetisation, thin margins
- Brand CADR numbers are self-published and need checking model by model
- Three retailer-reported sales figures in one post looks promotional if handled badly

## The fix

Build the sizing maths and the model table, then let the money sit in one clearly-labelled affiliate block below the result. Every sales claim carries the retailer and the date, labelled retailer-reported.

**reuse_as:** A free 'what CADR do I need' widget on every city AQI page — the tool is the lead magnet, the affiliate table is the money.

**revisit_after:** 2026-12-02 — build it next unless the window on something hotter closes first.

## Keywords

air purifier cadr calculator; what size air purifier for my room; air purifier for 300 sq ft room; best air purifier for delhi pollution; air purifier square feet coverage

## Data needed

CADR per model as published by each brand; room volume from user input; ACH target per use (bedroom vs living room). Demand: Amazon sales doubled in a week (The Hindu, 15 Nov 2026); Xiaomi ~4x YoY and Croma more than doubled in 2026 (The Hindu, 15 Nov 2026); Zepto searches up 2.7-fold post-Diwali (Mashable India, 18 Nov 2026); Xiaomi expects the category to grow ~20% YoY. All retailer- or brand-reported, none audited.

## Risk

Low. No brand is criticised; recommend on published CADR and room volume only, never on taste or on air-quality claims that cannot be measured. Affiliate disclosure on every buy link.

## Source trend

https://www.thehindu.com/news/cities/Delhi/delhis-air-quality-deteriorates-to-very-poor-as-aqi-rises-to-311/article71758183.ece

## Revisit after

2026-12-06 — Build is in the hub (built 1 Dec, publish_by 6 Dec) and the winter AQI season is live now. Promote.

_Re-scored 1 December 2026: revival 9 → 9. Build is in the hub (built 1 Dec, publish_by 6 Dec) and the winter AQI season is live now. Promote._
