# The 22 airports in DGCA's fog window, 15 December to 15 February (NEW NICHE: airportnearme)

**Verdict:** PARK · **Original score:** 38/45 · **Revival:** 7/10 · **Tier:** T2 · **Window:** 62 days

**Notion card:** https://app.notion.com/p/434d732a925f8178896adfd2410311ec

**Source trend:** https://www.thehindu.com/news/national/air-india-ai-express-announce-steps-to-mitigate-fog-related-flight-disruptions/article71804342.ece (2026-12-11)

## Where it would live

A new domain, airportnearme. Nothing in the portfolio is an airport property: examcentrenearme owns exam halls, railwaystationnearme owns stations, busstationnearme owns bus stands. An airport page cannot be forced onto any of them without the reader noticing.

## What it is

DGCA's fog-window guidance runs 15 December 2026 to 15 February 2027 and names 22 fog-affected airports (The Hindu, 11 Dec 2026). Air India and Air India Express both published low-visibility plans on the same day (The Hindu, 11 Dec 2026), and 72 flights were cancelled at Indira Gandhi International in one day on 12 December 2026 on low visibility (Akashvani News, 12 Dec 2026). The asset is one page per airport: CAT-III ILS status, the airport's own cancellation and delay figure with a timestamp, the nearest hotel and the nearest station, and a 'your flight, your airport, today' strip.

## How to build it

9 hours for the cheapest version: a 22-row static table with IATA code, city, CAT-III ILS yes/no and the source URL, plus an embedded delay feed per airport. Reuse the restareanearme template wholesale. No map in v1.

**Effort:** 9 hours

## How it earns

No money page today. It earns the domain and the email list. First monetisation is hotel and cab affiliate on the airport page; second is a 'fog alert' email that fires when an airport's own feed shows a cancellation run.

## Pros

Hard date window that repeats every winter, so the page has a guaranteed annual revival. The near-me template already exists and already beats the network on CTR (restareanearme 1.53% vs 0.39%, 30 Nov 2026 audit). Airport queries are high-intent and high-CPM (travel, hotels, cabs).

## Cons

No host site exists, so this is a domain purchase and a build, not a page. The CAT-III ILS status of 22 airports is not in one public table and needs assembling airport by airport. 'airport near me' has no measurable Search Console footprint in the portfolio (1 Nov - 2 Dec 2026 window), so there is no demand evidence to justify the domain today.

## The fix

Split it. Ship the 22-row static table as a free reference page on a site that already exists — railwaystationnearme's Delhi and Mumbai pages, where the airport-to-station link is genuine — and only buy the domain once that table earns a link or 500 sessions.

## What it becomes

**reuse_as:** A free reference table: 'which Indian airports can land in fog, and which can't'. It is useful in December, linkable from any travel piece, and costs nothing to keep current once built.

**Revisit after:** 2027-11-01

## Keywords

airport near me (no measurable Search Console footprint, 1 Nov - 2 Dec 2026 audit); flight cancelled today (no portfolio site ranks; no third-party estimate available); IGI airport fog today; nearest airport to me; fog delay flight status

## Data needed

Per airport: IATA code, city, CAT-III ILS yes/no, annual fog-day count, the airport's own delay feed, source URL, as-of timestamp. The 22-airport list from DGCA's fog-window guidance as reported 11 Dec 2026; live cancellations from the airport operator, never estimated.

## Risk

Weather reporting only. No claim about any airline's safety, maintenance or finances. Cancellation counts must carry the airport's or the regulator's own figure and date.

## Why this revival score

The window is real and repeats annually, and the template exists. It is parked on the host site, not on the idea: build the 22-row table on railwaystationnearme in December 2027 and the domain question answers itself.

## Refreshed 23 December 2026 — the morning that proved the page, again

At Delhi on 23 December 2026 visibility at Palam fell from 600 m the previous morning to 50 m between 08:00 and 08:30, Noida airport sat at 50 m, and Safdarjung held 300 m. RVR was 75-150 m at Palam and 75 m at Noida. Flightradar24 counted more than 150 flights delayed and over 20 cancelled; the figure was "more than 100" in the same morning's early reports. AQI was 319 at 07:00 under GRAP Stage II, with an IMD yellow alert for dense fog. (Hindustan Times, 23 Dec 2026, 09:38 IST; PTI via ThePrint, 23 Dec 2026; The Hindu, 23 Dec 2026, 13:54 IST; News18, 23 Dec 2026, 10:23 IST.)

What this changes: nothing about the verdict, and everything about the evidence. The 50 m / 300 m split inside one city is the asymmetry the table explains, and it is now on the record with a timestamp. The blocker is still no host site and no public per-airport RVR feed.

Revival held at 7. Window tightened from 62 to 55 days because the fog window closes on 15 February 2027.

## 27 December 2026 — re-scored, skipped on the tie-break

38/45, PARK, due 10 January 2027, window 55 days. It lost to the CUET PG 2027 document checker on due date alone, and the blocker is unchanged: no airportnearme site exists. The fog window runs to 15 February 2027, so there is still time.

## 28 December 2026 — re-scored, skipped on the tie-break

38/45, PARK, due 10 January 2027, window 55 days. It lost to the golden-hour board (also 38/45, due 30 December 2026) on due date alone. The blocker is unchanged: no airportnearme host site and no public per-airport RVR feed. The fog window runs to 15 February 2027.

## 1 January 2027 — built

Picked as the highest-scored card still in Draft that was not overdue (38/45, due 10 January 2027). The three cards above it on score were skipped: the ₹100-a-day failed-payment clock (41) is In build, "If the repo goes to 6.00% on 4 December" (40) has a 10-day window that closed on 14 December, and "The 18-month arrears table" (39) was due 15 December 2026. The cited-page-type swap (37) was also due 29 December 2026 and is closed.

Shipped as a hub build, not a site: `builds/tools/fog-window-board/` — the RVR-to-CAT-III classifier, the 62-day fog window clock, the fog exposure index (0.60 RVR + 0.40 season), and the 22-airport table. Live at https://skm-lab.pages.dev/builds/tools/fog-window-board/. Design frozen at `designs/layouts/fog-window-board/`.

The blocker is unchanged — airportnearme does not exist — so the interim host named in the fix line is `railwaystationnearme`'s Delhi and Mumbai station pages, where the airport-to-station link is real. Card moved to In build; the owner promotes.
