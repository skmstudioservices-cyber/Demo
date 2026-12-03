# Which scale is your app on? — the app-by-app AQI scale lookup

**Verdict given:** WEAK · **Original score:** 29/45 · **Revival:** 5/10
**Tier:** T4 · **Window:** 180 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/42bd732a925f81528d49e5439aa0c91d

## Where it would live

airqualitynearme — `/which-aqi-app/`, beside the scale converter.

## What it is

A lookup table naming, app by app, which AQI scale each Indian weather and air-quality app actually reports — so the next screenshot argument ("my phone says 489, CPCB says 307") ends in one search instead of a thread.

## How to build it

Install each app, read its value at the same moment as a known concentration, and work out which breakpoint table reproduces it. Six apps is a two-hour audit. Publish the test date, the app version, the reading and the implied scale in one table.

## Effort

3 hours for a six-app snapshot, plus 1 hour a month to keep it honest.

## How it earns

Weakly and indirectly. It sits next to the converter, keeps people on the site after they arrive, and routes to the purifier board. No affiliate path of its own.

## Pros

- Answers a question people ask in exactly those words during a smog week
- Cheap as a one-off snapshot
- Makes the converter more credible by naming who reports what

## Cons

- The data cannot be gathered at scale. No published list says which scale each app uses; every row is a manual test
- It goes stale after any app update, and a stale row about a named company is a correction request
- Naming third-party products turns a neutral explainer into a set of testable claims about other people's software

## The fix

Do it as a dated snapshot of six named apps with the method shown and the test date in the title, never as a "current" list. If the snapshot earns links, repeat it monthly and archive the old ones. Do not attempt ten apps or a live claim.

## Keywords

which aqi does google show · aqi.in vs cpcb · weather app aqi scale india · why does my app say hazardous. Demand evidence: no volume figure sourced this run — none is printed.

## Data needed

For each of six to ten named apps: the reading shown, the concentration it implies, the scale it matches, the app version and the date tested. No public source lists this.

## Risk

Names third-party products. Every row is a claim about a specific app version on a specific date. Publish the method and the test date, correct on request, and make no claim about intent or accuracy.

## Reuse as

A single "which scale does your app use?" FAQ entry on the converter page, with the table as an optional appendix.

## Revisit after

2026-12-20 — if the converter page is ranking for the screenshot queries by then, the FAQ entry is enough and this stays a kill; if not, build the six-app snapshot.

## Source trend

https://www.livemint.com/news/india/delhi-aqi-today-capital-wakes-up-to-hazardous-air-as-pollution-index-hits-489-most-polluted-indian-city-hits-824-11796262118961.html
