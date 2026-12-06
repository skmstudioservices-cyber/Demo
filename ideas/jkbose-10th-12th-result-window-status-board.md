# JKBOSE Class 10 and Class 12 results - the status board, not the predicted date

**Verdict given:** PARK · **Notion score:** 27/45 · **Revival score:** 5/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 18 days

## Where it would live

examstatus - the result and job-status tracker (Workers + D1 + cron). It exists to answer exactly one question, 'is the result out yet', with a dated clock rather than a prediction. Angle fit 4/5 on purpose, 2/5 on evidence: the site has no measurable demand.

## What it is

JKBOSE is expected to declare the Class 10 result around 15 December 2026 and the Class 12 result around 25 December 2026. Both dates are press estimates reported by the Economic Times on 6 December 2026; JKBOSE has published neither. Results appear on jkresults.nic.in and jkbose.nic.in. The temptation is a countdown to 15 December, and that is exactly what makes the page wrong the moment the board slips a day.

## How to build it

A two-row status board: exam, latest official notice, last checked (timestamp), official link. A cron poller hits jkresults.nic.in and jkbose.nic.in twice a day and writes a row only when the page changes. About 3 hours, most of it the poller and the change detection.

**Effort:** about 3 hours.

## How it makes money

Display only. examstatus carries no paid offer and no affiliate that survives brand safety, so the return is traffic that a later exam page can convert.

## Pros

- A dated 'last checked' timestamp is the one thing every competing result page lacks
- The poller is reusable for every board result in the calendar
- JKBOSE serves a large, underserved audience in Jammu and Kashmir

## Cons

- examstatus has zero query impressions in the Search Console window (31 Oct - 27 Nov 2026), so there is no demand to defend
- Both dates are unannounced, so a countdown would be fabricated precision
- The result traffic is three days long and then gone
- Two competing dates for two exams doubles the chance of being wrong

## The fix — what would make it worth building

Build the poller, not the page, and only when the site has at least one result query with impressions. The fix is to publish 'last checked 09:41 IST' and never a predicted date.

## As a reusable asset

A generic result-status poller: give it a board, two URLs and a selector, and it produces the 'last checked' board for any exam. That is the reusable asset, and it is worth more than the JKBOSE page itself.

**Revisit after:** 2026-12-12

## Carried from the Notion card

- **Compact keywords:** jkbose 10th result 2026 date · jkbose class 12 result date · jkresults.nic.in result 2026 - demand evidence: none. examstatus has zero query impressions in the Search Console window (31 Oct - 27 Nov 2026) and is not a ranked property. No third-party volume is claimed.
- **Data needed:** JKBOSE official notices (jkbose.nic.in) · jkresults.nic.in link status checked twice daily · the two expected dates as reported by Economic Times, 6 Dec 2026, labelled expected and never official.
- **Risk line:** Never publish a result date JKBOSE has not announced. Attribute both expected dates to the outlet and date them. A wrong result date is the fastest way to lose an exam audience for a year.
- **Source trend:** https://economictimes.indiatimes.com/topic/cbse-date-sheet-2026 (2026-12-06)
- **Notion card:** https://app.notion.com/p/42ed732a925f81658dd5f254992f6630

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
