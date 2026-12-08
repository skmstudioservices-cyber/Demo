# The bank SMS goes quiet - HDFC from 1 January 2027, ICICI from 7 January, and the bank-wise table nobody has built

**Verdict given:** WEAK · **Notion score:** 27/45 · **Revival score:** 4/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 30 days

## Where it would live

banksnearme. It is the only banking surface in the portfolio and its job is 'where is my branch' - an SMS-alert rule is a different question on the same audience.

## What it is

RBI's Commercial Banks (Responsible Business Conduct) Third Amendment Directions, issued 24 June 2026, require instant SMS alerts for electronic banking transactions above Rs 500 and leave the Rs 500-and-below band to each bank. HDFC Bank will stop SMS alerts for UPI transactions of Rs 500 or less from 1 January 2027; ICICI Bank from 7 January 2027. Email alerts continue for all amounts (IBTimes India, 7 December 2026).

## How to build it

A single table: bank, cut-over date, what stops, what continues, and the bank's own notice link. Ten rows if SBI, Axis, Kotak, PNB and BoB are checked individually. 3 hours, most of it the bank-by-bank verification - the report names only two banks.

**Effort:** about 3 hours.

## How it makes money

banksnearme city and branch pages. No affiliate or lead path exists on an SMS-alert rule; the page is a reference table with nothing behind it.

## Pros

- A dated consumer change with a per-bank stagger, which is exactly the shape a table wins
- High emotional search intent - people notice a missing alert and go looking
- The RBI direction gives the rule a citable primary source

## Cons

- Angle fit 2/5 - banksnearme answers 'where is the nearest branch', not 'why did my alert stop'
- No money page: there is no product to sell next to an SMS alert
- The stagger is bank-by-bank and most banks have not announced, so the table is two rows deep today
- Every personal-finance outlet will publish the same list

## The fix — what would make it worth building

Do not build it as a page on banksnearme. Add a 'your bank's alert rules' row to the existing branch pages, and only once at least six banks have published their own cut-over dates - a two-row table is not a table.

## As a reusable asset

**Reusable as:** A 'what your bank changed this month' row inside the December and January bank-holiday boards, which already exist and already carry a bank-by-bank structure.

**Revisit after:** 2027-01-07 - after ICICI's date passes, check how many banks published their own notices. Six or more makes the table worth a page; fewer keeps it a row.

## Carried from the Notion card

- **Compact keywords:** bank sms alert charges / hdfc bank sms alerts stopped / icici sms alert 500 / rbi sms alert rules 2027 / why am i not getting sms for upi - demand evidence: unmeasured. banksnearme's best recorded query is 'banks nearby' at 144 impressions (Search Console, 1 Nov - 2 Dec 2026).
- **Data needed:** RBI Responsible Business Conduct Third Amendment Directions, 24 June 2026. The Rs 500 threshold. Each bank's own cut-over date - HDFC 1 Jan 2027, ICICI 7 Jan 2027 as reported (IBTimes India, 7 Dec 2026). SBI, Axis, Kotak, PNB and BoB positions, which the report does not give.
- **Risk line:** Medium. Do not present any bank's date as national policy - the RBI direction sets a threshold and leaves the sub-Rs 500 choice to each bank. Attribute every bank's date to that bank's own notice.
- **Source trend:** https://www.ibtimes.co.in/banks-stop-sms-alerts-transactions-rs-500-january-2027-what-customers-need-know-908975
- **Notion card:** https://app.notion.com/p/430d732a925f81a6a47ee44ec626e86e

## Revival score

4/10. The best of this run's weak set on search intent, but the host site answers a different question and there is no money page. Worth a row, not a page.

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
