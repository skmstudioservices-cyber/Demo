# TRAI's outage rebate — what a 30-hour network outage is actually worth on your bill

**Verdict given:** WEAK · **Notion score:** 26/45 · **Revival score:** 4/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 60 days

## Where it would live

NO FIT as a page. There is no telecom property in the portfolio, and no near-me site can host a billing calculator honestly.

## What it is

A calculator, not an article. Enter your monthly plan, your billing cycle length and the hours you were down; it returns the proportional rent rebate for postpaid, or the validity extension in days for prepaid. The rule: rebate = (monthly plan ÷ days in the billing cycle) × qualifying outage days, where more than 12 hours in a calendar day counts as one full day, and only outages over 24 hours qualify.

## How to build it

Three hours. One input form, one formula, one results line, and a short method paragraph citing the regulation. The hard part is the caveat, not the code.

**Effort:** about 3 hours.

## How it makes money

None directly. A free tool like this earns the visit and the email signup, not a click to a paid offer — which is exactly why it belongs in the tool library rather than on a site.

## Pros

- The regulation is now final and the arithmetic is unambiguous: 1 January 2027 start, 12 hours counts as a day, 24 hours is the trigger (TRAI, 1 Dec 2026)
- It is a computation, so it can ship as a free tool with no host site and no editorial voice
- Every telecom outage story after 1 January 2027 sends a fresh wave of searches to whoever owns the calculator

## Cons

- No telecom site, and a calculator on an unrelated domain earns no authority for the query
- The user needs their own billing cycle length, which most people do not know
- Telecom outage news is spiky and unplanned — the tool earns in bursts nobody can schedule

## The fix — what would make it worth building

Ship it as a standalone free tool in the hub's tool library rather than as a page: one input form, one formula, the regulation quoted underneath. It costs three hours and it is the only form this idea earns in.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. That is worth more than a dead card: a free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** A standalone free tool in the hub library: 'outage rebate calculator'. Three inputs, one formula, the regulation quoted below. This is the version worth building.

**Revisit after:** 2027-01-01 — the commencement date. Build it in the last week of December so it is live before the first post-rule outage story.

## Carried from the Notion card

- **Compact keywords:** trai outage rebate | network outage compensation india | how much rebate for network outage | prepaid validity extension outage | significant network outage meaning — no volume figure sourced this run
- **Data needed:** TRAI Standards of QoS of Access (Wireline and Wireless) and Broadband Service (Amendment) Regulations, 2026, notified 1 December 2026, in force 1 January 2027 with some provisions from 1 April 2027. Significant network outage, wireless: service unavailable in a district over 4 hours, or in more than 10% of cells in a circle for over 4 continuous hours. Wireline: over 4 hours across a district, or 10,000 subscribers / 10% of subscribers, whichever is lower. Rebate trigger: outage over 24 hours. Postpaid: proportional rent rebate on the subscribed tariff, next billing cycle. Prepaid: validity extended by the number of outage days. Over 12 hours in a calendar day counts as one full day.
- **Risk line:** Low, but do not tell a subscriber they are owed money for a past outage — the rules start 1 January 2027. Show the arithmetic and let the reader take it to their operator.
- **Source trend:** https://www.thehindubusinessline.com/news/trai-mandates-rebates-extend-plan-validity-for-network-outages-from-january-1/article71765071.ece
- **Notion card:** https://app.notion.com/p/425d732a925f8146ad25d7fadc4b327c

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*


## 1 January 2027 update

The amended TRAI Quality of Service rules are in force from today. Operators must compensate subscribers for qualifying outages longer than 24 hours — additional plan validity for prepaid, a proportional rental rebate for postpaid — with force majeure events excluded, and some provisions starting 1 April 2027 (Business Standard, 31 Dec 2026). Operators must also publish typical 4G and 5G download and upload speeds beside each plan (IT Voice, 31 Dec 2026). Still no telecom property in the portfolio to host the calculator. Notion score 26 to 27, verdict WEAK.
