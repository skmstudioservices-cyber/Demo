# The 8 special trains - what the Railways runs when 250 flights die (railwaystationnearme)

**Verdict given:** PARK · **Notion score:** 31/45 · **Revival score:** 6/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 2 days

## Where it would live

railwaystationnearme, which already owns the station page and the 'station near me' query (108 impressions and 55 impressions respectively, 1 Nov - 2 Dec 2026, Search Console). The question 'is anything extra running from my station today' is the same query with a date attached, so the fit is natural rather than forced.

## What it is

A Microsoft Azure storage outage cancelled more than 250 IndiGo flights on 14 December 2026, affecting about 51,000 passengers, and Indian Railways ran eight special services on key routes - New Delhi-Patna, New Delhi-Mumbai, Mumbai-Hazrat Nizamuddin and Chennai-Bengaluru (Ministry of Railways, via Indian Express, 14 December 2026). No near-me site tells a traveller whether one of those specials leaves from their own station. The asset is a standing block on the station template: 'special and diverted trains from this station today', with the date printed and the source named.

## How to build it

1. Build the block on the station template, empty by default.
2. A daily check of Indian Railways press releases for special and diverted services, entered by hand at first.
3. Station-code matching so a special appears on both end pages.
4. A timestamp and a source line on every entry.

**Effort:** about 5 hours for the block and the manual loop. A feed does not exist, and that is the real cost.

## How it makes money

None directly. The value is a reason to return to the station page during disruption weeks, which supports the site's standing rather than a sale. railwaystationnearme has the weakest commercial route of the near-me cluster.

## Pros

- The station page already exists and already ranks for the query; this adds a date to a page that has none
- Every disruption week - fog, outages, festival rush - makes the block useful again without new work
- The data is public and official, so the page can be right where social media is guessing

## Cons

- The event is a one-off and the eight services are dated; the content is stale within a day
- No feed exists, so the block depends on a daily manual check that will lapse
- Two days of window against five hours of build - it cannot ship in time to help this week
- railwaystationnearme has almost no commercial route, so the payoff is retention only

## The fix - what would make it worth building

Do not build it as a page about 14 December. Build the standing block on the station template and fill it from Railways press releases, so the next disruption needs no work. Revisit before the December 2027 fog season, when the same thing happens by definition.

## As a reusable asset

**Reusable as:** a reference table of 'special and diverted trains today' keyed by station code - the same table also serves fog diversions, festival specials and the Kumbh and Sabarimala rush. One table, several calendars feeding it.

**Revisit after:** 2027-12-01

## Carried from the Notion card

- **Compact keywords:** special trains today (no volume obtained); trains running extra today (none obtained); station near me (108 impressions, 1 Nov - 2 Dec 2026, Search Console); nearest railway station from my location (55 impressions, same window). Only the last two have first-party demand evidence.
- **Data needed:** 1) The eight special services and their routes from the Ministry of Railways note of 14 Dec 2026. 2) Station codes for each end. 3) A source that updates when specials are notified - Indian Railways press releases, checked daily. MISSING: no feed exists, so the block would be stale within a day without the manual loop.
- **Risk line:** None material. Never imply a train is running or cancelled without a Railways source and a timestamp printed on the page.
- **Source trend:** https://indianexpress.com/article/india/indigo-flight-cancellations-microsoft-azure-outage-indian-railways-trains-11005593/ (2026-12-14)
- **Notion card:** https://app.notion.com/p/436d732a925f81fdbd24c12d1d0e0b82

## Re-score - 14 December 2026

Revival 6. The concept is wrong as a page about one outage and right as a standing block on a template that already ranks. Worth building the block, never worth building the article.
