# The 77.55% — Delhi's respiratory admissions went from 12,023 to 21,348 in the Deepavali month

**Verdict:** PARK · **Original score:** 26/45 · **Revival:** 5/10 · **Tier:** T0 · **Window:** 7 days
**Notion card:** https://app.notion.com/p/439d732a925f81139ba2cc6611038f35
**Source trend:** https://www.thehindu.com/news/the-hindu-morning-digest-december-17-2026/article71825322.ece (2026-12-17)

## Where it would live

`airqualitynearme` — the Delhi city page, as a second table under the live AQI, not as a standalone story page. The site has a live feed and a city page template; it has no narrative surface and does not need one.

## What it is

The Delhi government filed an affidavit on air pollution during the Deepavali month in the Supreme Court. It puts hospital admissions for respiratory problems at 21,348 for 5–30 November 2026, against 12,023 in the comparable earlier window — a 77.55% rise. The Chief Justice's remark that "the air is slightly better this time" was recorded in the same hearing on 16 December 2026.

The asset is the pairing, not the number: for each of those 26 days, the CPCB station reading for Delhi next to that day's admission count. Nobody has laid the two series side by side, because the affidavit figure is a single aggregate and the AQI series is per station per hour.

## How to build it

4 hours. One hour to transcribe the affidavit's two figures and the window, one to pull 26 days of CPCB Delhi averages from the CPCB API, two to render the two-column table and a small chart on the city page template.

**Effort:** 4 hours.

## How it earns

Weakly. `airqualitynearme`'s money path is purifier and mask affiliate on the city page, and a table of hospital admissions does not sit near a purchase decision — it sits near a health worry. Any affiliate placed beside it would read as exploiting the worry.

## Pros

- The number is official, dated and specific: 12,023 → 21,348, a 77.55% rise, 5–30 November 2026
- It is a two-series table, which is the shape that gets cited and linked
- The Chief Justice's "slightly better" line gives the page its tension without editorialising

## Cons

- `airqualitynearme` has no measurable Search Console footprint and is on the portfolio's explicit no-plan list from the 30 November 2026 audit
- The story is health-adjacent; a table of admissions invites a causation claim the affidavit does not make
- A seven-day window on a site with no demand is the exact mistake the log records twice
- Delhi's AQI coverage is the most crowded beat in Indian media; the aggregate figure was in every morning digest on 17 December

## The fix

Do not publish it as a story now. Hold the two figures until the next Deepavali cycle and publish the table on the Delhi city page as a year-on-year series — the 2026 affidavit against the 2027 one, same 26-day window. The comparison is the asset; a single year is a news item that decays in a week.

## Reuse

**reuse_as:** A two-column reference table on the `airqualitynearme` Delhi page — AQI band on the left, admission count on the right — that the city page can carry permanently and refresh every November. No new URL.

**revisit_after:** 2027-10-15 — three weeks before the next Deepavali, when the affidavit is filed again and the comparison becomes year-on-year

## Keywords

delhi aqi hospital admissions; delhi pollution respiratory cases november 2026; aqi 400 what happens to hospital admissions; delhi air quality admission data; deepavali pollution delhi hospital

## Data needed

Delhi government affidavit filed in the Supreme Court: admissions 12,023 → 21,348 between 5 and 30 November 2026, +77.55%, reported in The Hindu morning digest, 17 December 2026. Paired against CPCB Delhi station averages for the same 26 days, pulled from the CPCB API and dated. No individual patient data.

## Risk

A health story. No medical advice and no causation claim — the affidavit shows one month's correlation, not a cause. No individual's case, no hospital named as failing. `airqualitynearme` has no measurable demand, so this is parked rather than built.

## Revival score

**5/10.** The number is real, official and quotable, and the two-series table is a shape that earns links. It loses five points for the host: a site with no measurable impressions cannot carry a seven-day story, and the fix is a year away. Build it as the Delhi page's permanent November table, not as a page of its own.
