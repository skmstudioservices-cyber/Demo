# Power cut near me — the DISCOM outage board no portfolio site owns

**Verdict given:** PARK · **Original score:** 27/45 · **Revival:** 6/10
**Tier:** T1 · **Window:** 365 days · **Type:** New niche · **Notion:** https://app.notion.com/p/42dd732a925f81abb9a1dc17efad24ff

## Where it would live

NEW NICHE. Nothing in the 84-repo portfolio holds electricity outage data; electricityofficernearme answers a billing-office question, not an outage one.

## What it is

A city + area table of scheduled and live power cuts, scraped from DISCOM outage notices (TANGEDCO, BESCOM, MSEDCL, BSES, Tata Power Delhi, Adani Electricity), with an email/WhatsApp alert for a saved area. Area-to-pincode mapping comes from digipincode-india.

## How to build it

One state first: parse TANGEDCO's outage page into area, window start, window end; join to pincode; ship a static city page plus an alert form. 6 days for one state, 2 days per extra DISCOM.

## Effort

48 hours.

## How it earns

City outage pages carry the search; the alert captures the address. Inverter/UPS affiliate and local electrician lead-gen sit under the alert, not under the article.

## Pros

- No site in the portfolio answers it, and the query is typed during the outage itself — highest possible intent
- Alert capture builds an addressable list for a utility audience
- Reuses digipincode's area-to-pincode mapping and the near-me page template

## Cons

- No public API anywhere; every DISCOM is a bespoke scrape that breaks without notice
- Coverage gaps are punished hard — a user whose area is missing never returns
- Seasonal demand: Tamil Nadu and Delhi peak in different months, so a single-state build looks dead half the year

## The fix

Build one state only, in that state's peak season, and say on the page exactly which DISCOMs are covered. Never claim national coverage from one feed.

## Reuse

A 'is the power out in my area' widget that embeds on any of the near-me sites, fed by the same one-state parser.

## Revival score

**6/10** — The query is real and unserved, but every DISCOM publishes outages differently and nothing here parses them yet. Worth building the day one state's feed is confirmed parseable — not before.

## Keywords

power cut near me · current power cut in my area · electricity outage today [city] · power shutdown schedule tomorrow · EB power cut timing

## Data needed

DISCOM outage notices (TANGEDCO, BESCOM, MSEDCL, BSES Rajdhani/Yamuna, Tata Power Delhi, Adani Electricity); state load dispatch centre notices; area-to-pincode map from digipincode-india. No API.

## Risk

Low. Never publish a restoration time as fact — attribute it to the DISCOM and timestamp it. No electrical-safety advice.

## Source trend

https://trends24.org/trends/in (2026-12-05)
