# The 31 December close — Nifty 2026 is down 3.25%, the first losing year since 2015, and the ₹10,000-a-month SIP board (skmtools)

**Verdict:** SHIP NOW · **Original score:** 38/45 · **Revival:** 9/10 · **Tier:** T3 · **Window:** 5 days
**Notion card:** https://app.notion.com/p/43dd732a925f81b896aec761220ad8a4
**Source trend:** https://www.thehindubusinessline.com/data-stories/data-focus/nifty-likely-to-end-2026-in-the-red-for-the-first-time-since-2015/article71856404.ece (2026-12-25)

## Where it would live

skmtools — the SIP / return board with an audit-enquiry CTA; SKM-Studio tools page.

## What it is

Enter a monthly SIP and an assumed return: the page prints the corpus at the 2026 Nifty close (−3.25% YTD) against the same SIP in a flat year, with the year's high/low and month moves beside it.

## How to build it

One static page, a JSON of the NSE closes, and the standard SIP future-value formula. 4 hours.

**Effort:** 4 hours.

## How it earns

skmtools audit enquiry via the SIP / return board CTA; SKM-Studio tools page.

## Pros

- Tied highest-scored Draft not overdue (38/45) on 27 Dec 2026
- Clean calculator on the right site — skmtools owns 'a number, not an essay'
- T3 recurring: the year-in-review SIP board returns every 31 December
- NSE closes are dated and checkable

## Cons

- 5-day window: the 31 December close is over the moment the year ends
- The pump-gap card was earlier-due (28 Dec) so this lost the tiebreak on 27 Dec 2026
- Price index excludes dividends — easy to misreport

## The fix

Ship the calculator as an evergreen SIP board and date the 2026 close block; refresh each 31 December.

## Reuse as

A free SIP / return calculator with a dated year-in-review panel; refreshes every 31 December on the same URL.

## Revisit after

2027-12-20

## Keywords

nifty 50 2026 return | nifty annual return 2026 | nifty first down year since 2015 | nifty 31 december 2026 close | nifty sip return 2026 | nifty year to date 2026. Demand evidence: no first-party volume; the card cites no search-volume figure.

## Data needed

NSE daily close: Nifty 50 closed 2025 at 26,129.60; closed 25,280.40 on 24 Dec 2026 = −3.25% YTD (about −849 points); total-return index −1.85% YTD; 2026 high 26,328.55 (2 Jan), low 22,231.80 (8 Oct); Nov +13.44%, Mar −11.31% (The Hindu BusinessLine, 25 Dec 2026).

## Risk

Arithmetic, not advice. State the figure is the price index (dividends excluded); quote NSE closes with dates; no forecast of the 31 December close.

## Revival reason

9 — built 27 Dec 2026. Hub: https://skm-lab.pages.dev/builds/tools/nifty-2026-sip-board/ · design: /designs/layouts/nifty-2026-sip-board/ · Demo tag build/nifty-2026-sip-board-2026-12-27. Was 7 (parked) on 27 Dec 2026; the card tied at 38/45 and was the earliest-due non-overdue Draft (due 30 Dec).
