# IndiGo's Azure morning - the airline-outage board nobody owns (NEW NICHE)

**Verdict:** WEAK · **Original score:** 30/45 (raised from 21 on 14 December 2026) · **Revival:** 4/10 · **Tier:** T0 · **Window:** 3 days
**Notion card:** https://app.notion.com/p/436d732a925f817490fdfb5ee386bf12
**Source trend:** https://indianexpress.com/article/india/microsoft-azure-outage-live-updates-indigo-flights-cancelled-chennai-airport-passengers-stranded-11004727/ (Indian Express, 14 December 2026)

## Where it would live

Nowhere in the portfolio today. The nearest owner would be a new `airlinestatus` surface, or a "flight cancelled today" block bolted onto an airport page. `hotelnearme` is the only adjacent property and the 5 December 2026 portfolio flags it as having no measurable Search Console footprint, so it cannot carry the traffic.

## What it is

On 14 December 2026 AajTak reported that a disruption in Microsoft Azure affected IndiGo's flight operations, with some flights cancelled and others rescheduled. One report, one language, no independent confirmation of the scope and no figure for how many flights moved.

The page that would exist is a per-airline outage board: which airline, which day, how many flights cancelled and rescheduled, what the airline itself said, and where the passenger checks status. It is the "is my flight running" page, one day at a time.

## How to build it

1) Verify the outage against the airline's own status page and the airport departure board before writing a line. 2) Pull the airport's published cancellation count for the day. 3) Record the vendor only as the airline or the outlet names it, with the attribution in the sentence. 4) Publish a dated board that expires at midnight. 5) Add a permanent "check your flight" block pointing at the airline's own status page rather than copying its data.

Six hours, most of it verification, which is the point.

## How it earns

Nothing in the portfolio. As a new niche it would earn on travel-insurance affiliate, airport-hotel lead gen and a status-alert email list. That is a 30-day build with no existing audience, against a 48-hour story.

## Pros

- The query "is my flight cancelled today" is asked every fog morning in December and January, not only on outage days
- The same template would have served the 72 IGI cancellations on 12 December 2026 and every fog day to 15 February 2027
- No Indian site owns an airline-outage board the way flight-tracking sites own flight status

## Cons

- Single source, single language, unconfirmed scope on the day
- Naming Azure as the cause of a passenger's cancellation is a defamation risk the portfolio has no standing to take
- No host site, no audience, no email list - a new niche built for a 48-hour story
- Airlines publish their own status faster than any aggregator can

## The fix

Stop treating it as an outage story. Build the standing "fog-season flight board" on the airport page instead: which of DGCA's 22 fog-window airports is affected today, how many flights were cancelled, and where the passenger checks status. That page has a 63-day life to 15 February 2027, it repeats every winter, and it does not depend on naming a vendor.

## reuse_as

A small free tool: "how likely is my morning flight to be delayed at this airport in December-January", using each airport's historical fog-day count and CAT-III status. No news hook needed, no vendor named, and it is the same arithmetic every winter.

## revisit_after

2027-06-01 - revisit only if a travel or airport surface exists by then. Without a host site the concept cannot be revived, whatever the story does.

## Keywords

IndiGo flights cancelled today (no portfolio site ranks; no GSC data) | Azure outage India (none) | why is my IndiGo flight cancelled (none) | airline IT outage today (none) | flight status check IndiGo (none)

## Data needed

Airline, date, flights cancelled, flights rescheduled, the vendor as named by the airline, the airline's own statement URL, the airport's cancellation count, and a timestamp per figure. Cross-checked against the airline status page and the airport departure board.

## Risk

HIGH. A single Hindi-language report is not enough to name a vendor as the cause of a passenger's cancellation. Report only what the airline or airport says; attribute the Azure link to the outlet that made it; imply no negligence. If the cause is unconfirmed on the day, publish nothing.

## Refresh — 14 December 2026, 12:10 IST

The card was written at 03:15 IST on one AajTak line with no figures. By midday the numbers existed, so the reason for the low score has changed.

- **281 IndiGo flights cancelled** as of 8:30 am IST, over 12% of the airline's 2,200+ daily flights; Delhi worst hit with 90 (45 arrivals, 45 departures), then Mumbai, Hyderabad, Kolkata, Bengaluru and Chennai (Indian Express, 14 December 2026).
- **Microsoft incident YG6T-SK8:** Azure Storage failures from 10:50 pm IST on 13 December to 10:00 am IST on 14 December, caused by the Host Agent (RDAgent) terminating or failing to start, with indications of memory corruption; 97.8% of affected storage nodes restored by 5:58 am; no evidence of a cyberattack found in the initial investigation (Business Standard, 14 December 2026).
- **The airline has not split Azure-caused cancellations from other cancellations** — say so rather than attributing all 281 to the outage.
- The Ministry of Civil Aviation said it was monitoring and would ensure refunds were processed.

Score 21 → 30 and revival 3 → 4: the data availability axis is now genuinely good and the cause is attributed to the vendor's own incident record rather than to a reporter's inference. It stays WEAK for the original reason — there is still no airline or airport surface in the portfolio, and a three-day board cannot earn a link. **The fix line is unchanged: this is a case for a new `airlinestatus` or `airportnearme` surface, not for a near-me facility site.**
