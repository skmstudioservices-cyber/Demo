# PSL 2027 runs 18 March to 2 May — nine days before the IPL and still no cricket surface

**Verdict:** WEAK · **Original score:** 21/45 · **Revival:** 3/10 · **Tier:** T2 · **Window:** 137 days
**Notion card:** https://app.notion.com/p/438d732a925f812c8643dd3ef85a8443
**Source trend:** https://news.abplive.com/sports/cricket/ipl-2027-schedule-announcement-opening-match-and-final-dates-revealed-1880342 (2026-12-16)

## Where it would live

Nowhere in the portfolio. There is no cricket property among the 84 public repositories, and the two nearest neighbours — hotelnearme and restaurantsnearme — are both flagged in `config/portfolio.md` (5 Dec 2026) as having no measurable Search Console footprint: hotelnearme carried 13 queries and roughly 25 impressions in the 1 Nov – 2 Dec 2026 window.

## What it is

Two calendars were fixed within a day of each other. On 15 December 2026 BCCI told the ten franchises in Goa that IPL 2027 runs 27 March to 30 May; on 16 December the same reporting carried the PSL 2027 window, 18 March to 2 May, with the two leagues overlapping for five and a half weeks (Cricbuzz, 16 Dec 2026; Cricinfo, 16 Dec 2026; ABP Live, 16 Dec 2026). Both are media-reported. Neither is an official schedule release.

The asset this would have been: a cricket-venue board — stadium, gates, nearest railway station and bus stand, hotels within 3 km, food open late on match night — serving every league from one template rather than one page per tournament.

## How to build it

20 hours. 6 on the venue template, 8 to seed match rows once a fixture list exists, 3 to wire the near-me hand-off per city, 3 on a weekly refresh. The cheapest first version is one city, one stadium, live during the season rather than before it.

**Effort:** 20 hours.

## How it earns

It does not, today. The only route is hotel and travel affiliate through hotelnearme, and that property has no demand on file to defend or extend. Listing enquiries are the second route and they need local businesses to care about a cricket crowd, which is a one-week window per city.

## Pros

- Two hard, sourced dates, both inside the 90-day window, that fix the whole March–May cricket calendar at once
- The venue-to-bed shape is one the portfolio already builds (Demo `builds/tools/stadium-to-bed`), so the template exists
- A single cricket property would absorb IPL, WPL, PSL and bilateral tours — the fifth cricket card in a row would stop being a new card

## Cons

- No host site, no cricket authority, no internal link path from a pincode page to a fixture
- PSL dates are media-reported and Pakistan-hosted; the audience overlap with the portfolio's Indian local-search users is close to zero
- This is the sixth cricket card in the pipeline and the fifth with no surface — the pattern, not the event, is the problem
- Sports search is the most competitive vertical in Indian search and incumbents publish within minutes

## The fix

Stop creating one card per cricket event. Either commit to a single cricket-venue property with one job — "which stadium, which gate, which station, which hotel" — or add cricket to the kill list in `config/brand-safety.md` so future runs stop proposing it. Half-measures produce a seventh card.

## Reuse

**reuse_as:** A venue block inside a future sports property. The fixture data itself is a commodity and cannot become a free tool; the venue-to-bed mapping can.

**revisit_after:** 2027-02-15 — before the PSL window opens, and before IPL fixture lists land, when a one-city pilot is still buildable

## Keywords

psl 2027 schedule; psl 2027 start date; ipl 2027 schedule pdf; ipl 2027 match list; ipl match today stadium. Demand: no Search Console property in the portfolio carries cricket queries in the 1 Nov – 2 Dec 2026 window, and no third-party volume figure was obtained this run, so no number is quoted.

## Data needed

PCB's official PSL 2027 schedule (dates, venues, match list) — not published as of 16 Dec 2026. BCCI's IPL 2027 fixture list. Stadium coordinates from OpenStreetMap. Hotel inventory from hotelnearme's own OSM extracts.

## Risk

Low on brand safety. No implied affiliation with PCB, BCCI or any franchise; venue names only. Any India–Pakistan league comparison stays factual and carries no political framing.

## Revival score

**3/10** — the dates are real and inside the window, but nothing in the portfolio can host them, the PSL audience is not the portfolio's audience, and this is the sixth time the same gap has been written down. Build only if a cricket property is bought or built first.
