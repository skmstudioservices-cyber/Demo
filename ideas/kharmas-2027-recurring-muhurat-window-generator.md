# Kharmas 2027 — the recurring muhurat-window generator

**Verdict given:** PARK · **Notion score:** 30/45 · **Revival score:** 8/10
**Tier:** T3 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 365 days

## Where it would live

tailorshopnearme — /wedding-dates-2027/, feeding the existing wedding-tailoring-deadline tool and the city tailor pages.

## What it is

Kharmas and the vivah muhurat list are both computed from the Sun's position, not scraped. A static generator takes a year and emits city-wise muhurat pages plus the Kharmas start and end, in the shape the karvachauth repo already proves: one date, many cities, annual repeat.

## How to build it

Fork the karvachauth generator (suncalc-based, static output to Cloudflare Pages). Add a muhurat module: nakshatra, tithi, yoga and karana rules for vivah, the Dhanu ingress for Kharmas, and the Makar Sankranti exit. Cross-check every emitted date against Drik Panchang before publishing and state the method on the page so a wrong date is catchable.

**Effort:** about 6 hours.

## How it makes money

Bridal and grooming lead handoff on salonnearme and tailorshopnearme city pages, plus the tailoring deadline calculator as the entry point. Ads on the muhurat pages themselves.

## Pros

- The generator is reusable every year at near-zero marginal cost
- The query set is enormous, dated and repeats on a fixed calendar
- The 2026 build already proves the shape; this is a refresh, not a new idea
- Kharmas is the deadline that makes the wedding pages urgent

## Cons

- The 2026 window is already covered by the wedding-tailoring-deadline build
- Panchang dates differ between publishers and a wrong one is a real harm
- Religious content needs care: dates and ritual only
- No volume figure obtained from a named source this run

## The fix — what would make it worth building

Do not build a 2027 page in December 2026. Build the generator in September 2027, the week Drik Panchang publishes the 2027 list, and let it emit both the muhurat pages and the Kharmas window from one run.

## As a reusable asset

**Reusable as:** A year-agnostic muhurat and Kharmas generator, plus a plain reference table of the next three years' windows that any of the wedding-adjacent sites can embed

**Revisit after:** 2027-09-01 — the week the 2027 panchang lists are published. If no wedding-adjacent money page exists by then, kill it.

## Carried from the Notion card

- **Compact keywords:** kharmas 2027 · vivah muhurat 2027 · shadi muhurat 2027 · wedding dates 2027 · kharmas kab hai (demand evidence: annual repeat of the 2026 query set; no named-source volume figure obtained this run)
- **Data needed:** Sun's ingress into Dhanu each year from an ephemeris (computed, not scraped); nakshatra and tithi tables; a second panchang source to cross-check every date.
- **Risk line:** Medium. Religious dates only, no commentary on belief. Compute from an ephemeris and publish the method so an error is visible.
- **Source trend:** https://www.drikpanchang.com/shubh-dates/shubh-marriage-dates-with-muhurat.html?year=2026
- **Notion card:** https://app.notion.com/p/428d732a925f81de9681ed97190ea99c

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
