# Maha Shivratri 6 March and Holi 22 March 2027 — the two temple nights outside the 90-day window

**Verdict given:** PARK · **Notion score:** 30/45 · **Revival score:** 7/10
**Tier:** T3 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 116 days to the first event

## Where it would live

templesnearme — the site already carries temple location, darshan-timing and festival pages, and both events are temple nights with a city-level question ("which temple near me, what time, is there a queue"). Secondary: hotelnearme for the Maha Shivratri overnight vigil, because the observance runs past midnight and pilgrims travel for it.

## What it is

Two dated temple pages, built once and refreshed annually:

1. **Maha Shivratri, Saturday 6 March 2027** — the four-prahar puja timings for each city, the Nishita Kaal window (12:07 AM to 12:57 AM on 7 March for New Delhi, per Drik Panchang), which temples near you stay open all night, and the queue expectation at the big Jyotirlinga sites.
2. **Holi, Monday 22 March 2027** — Holika Dahan on Sunday 21 March, the temple programme around it, and the "where is the bonfire near me" question.

The asset is the **per-city timing table**, not the festival essay. Every outlet writes the essay; nobody publishes a city-by-city puja-time and open-all-night table with the source on each row.

## How to build it

Reuse the pattern already proven on karvachauth: one generator, one timing table per city, one temple list per city. Inputs are the Nishita Kaal window, temple open-hours from the templesnearme dataset, and the queue note. Ship as `/maha-shivratri-2027/` and `/holi-2027/` with a city selector, not 200 static pages.

**Effort:** about 6 hours for both, because the generator already exists.

## How it makes money

hotelnearme stay listings for the overnight vigil, plus temple-town travel and darshan-guide affiliate. Maha Shivratri is the stronger of the two: it is a night-long observance, so the searcher is often a traveller, not a local.

## Pros

- Both dates are already sourced and confirmed, 116 and 132 days out, so there is no rush and no excuse to miss the window
- The karvachauth generator carries over, so marginal cost is a data refresh plus a copy pass
- A T3 recurring asset that compounds — the same page refreshes every year
- The "which temple is open all night near me" query has no good answer today

## Cons

- Both events fall outside the current 90-day card window, so building now spends hours on traffic that arrives in March
- Maha Shivratri timings move with the tithi and differ by city; a wrong Nishita Kaal makes the page useless
- Holi is the weaker of the two — it is a daytime festival with less temple-specific search

## The fix — what would make it worth building

Build it in the **last week of February 2027**, not now. Set the revisit date to 1 February 2027 and let it fire. The one thing worth doing today is confirming the Nishita Kaal per city against two independent panchangs, because that table is the whole asset and it is the part that cannot be rushed.

## As a reusable asset

If it never becomes a page, it becomes the **annual temple-timing generator** — one template that takes a festival date, a per-city puja window and a temple list, and outputs a city table. That generator already half-exists from karvachauth and would serve Maha Shivratri, Holi, Janmashtami, Diwali and Navratri from the same code.

**Reusable as:** a festival-timing generator for any temple night — the reusable part is the city × time-window table, not the copy

**Revisit after:** 2027-02-01 — five weeks before Maha Shivratri, which is when the page has to be live to catch the run-up

## Carried from the Notion card

- **Compact keywords:** maha shivratri 2027 date · maha shivratri puja time [city] · which temple is open all night on shivratri · shivratri 2027 chaturdashi time · holi 2027 date · holika dahan 2027 time · holi temple near me. Demand evidence: no third-party volume figure was available this run and none is printed. Attention signal: Drik Panchang, Tithi Vidya and The Daily all republished 2027 festival calendars in November 2026, so the query recurs annually.
- **Data needed:** Maha Shivratri 2027 — Saturday 6 March; Chaturdashi tithi begins 12:03 PM on 6 Mar and ends 1:46 PM on 7 Mar; Nishita Kaal puja 12:07 AM to 12:57 AM on 7 Mar; Parana 6:40 AM to 1:46 PM on 7 Mar (Drik Panchang, New Delhi). Holi 2027 — Holika Dahan Sunday 21 March (Purnima begins 6:22 PM), Holi Monday 22 March (Tithi Vidya, updated 28 Nov 2026). MISSING: the per-city Nishita Kaal table and temple open-hours for the night, which is the build blocker.
- **Risk line:** Religious festival content. Keep it observational and practical — timings, temple hours, queue notes. Do not comment on the practice itself, and do not present a panchang computation as overriding a temple's own announcement. Note that timings differ by a minute or two between panchangs and say so.
- **Source trend:** https://www.drikpanchang.com/festivals/maha-shivaratri/maha-shivaratri-date-time.html
- **Notion card:** https://app.notion.com/p/428d732a925f81c786ffe09c9aafb852

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*

## Re-score — 23 December 2026 (revival 7 → 8)

The premise that parked this record has expired. It was held at 7 because both festival dates sat outside the 90-day card window; **Holi on Monday 22 March 2027 is now inside that window** (the window this sweep covers closes on 23 March 2027), so the page must be live by **19 March 2027** — three days before the festival — and the build is a data refresh plus a copy pass, not a new build.

The "three official lists disagree on Holi" blocker recorded on the pipeline card is also weaker than it looked. Two independent calendars agree: Drik Panchang's 2027 festival list and timeanddate both give **Rangwali Holi on Monday 22 March 2027** and **Holika Dahan on Sunday 21 March 2027**, with the Purnima tithi running from 6:21 pm on 21 March to 4:13 pm on 22 March (New Delhi). Any list still showing 21–24 March is describing regional variation, not a disputed date.

What has not changed is the real blocker: the per-city Nishita Kaal and Holika Dahan muhurat table plus temple open-hours. No single source publishes it, and it is the entire asset.

**Action:** build both pages by 19 March 2027; keep the same URLs for the 2028 refresh. Maha Shivratri (6 March 2027) is already inside the window and its own pipeline card is due 3 March 2027.
