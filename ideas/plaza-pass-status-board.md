# Plaza-by-plaza local pass status board — which of the 740+ plazas will actually issue it

**Verdict given:** PARK · **Notion score:** n/a (follow-up to the built card) · **Revival score:** 7/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 20 days

## Where it would live

tollplazanearme — as the sortable index above the plaza pages, plus a pass badge on each individual plaza page. Same site as the calculator that shipped on 2 December 2026, one level deeper.

## What it is

One row per NHAI fee plaza: state, corridor, car toll, closed-user-fee yes/no, service road available yes/no, and therefore pass-issuable yes / no / unknown. The 740+ plazas NHAI lists as live on the Rajmargyatra app are the seed set.

## How to build it

Join the existing plaza coordinates to three new boolean columns, render a filterable table, and add the badge to the plaza page template. The gates are the product; the join is the work.

**Effort:** about 8 hours.

## How it makes money

Plaza pages are the money pages: local-servicing ads on the corridor pages, a sponsor slot for a concessionaire or a FASTag issuer, and a lead-gen handoff into the Rajmargyatra app. The board is also the internal-link spine that lets 155k plaza pages pass equity to each other.

## Pros

- Answers the one question the calculator deliberately cannot: does *this* plaza issue the pass
- Turns a one-off news story into a standing filter that survives the trend
- Every plaza page is already indexed, so the badge is a template change rather than a new page

## Cons

- The exclusion data is not published — closed-user-fee status and service-road availability are in no machine-readable NHAI list
- A wrong "issuable: yes" sends someone to a booth that refuses them
- 740+ plazas × three unverified booleans is a large surface for error, and the Rajmargyatra list changes without notice

## The fix — what would make it worth building

Do not guess. Ship a three-state board (issuable / not issuable / unknown) with **unknown as the default** and an explicit "confirmed by <source> on <date>" column, marking a plaza only when NHAI or the concessionaire publishes it. That is a Data Collector job: pull the Rajmargyatra plaza list, match it to the existing coordinate set, and flag closed-user-fee stretches from the NHAI fee notification PDFs.

## As a reusable asset

A general "which plaza accepts what" reference — local pass, monthly pass, general annual pass, MLFF — that outlives this one scheme and becomes the standing reference page for every future toll product.

**Reusable as:** a per-plaza toll-product acceptance table, three states, every cell dated

**Revisit after:** 2027-01-15 (after Data Collector has the Rajmargyatra list and the fee notifications)

## Carried from the Notion card

- **Compact keywords:** toll plaza local pass list | which toll plaza gives local pass | rajmargyatra plaza list | closed user fee plaza list | toll plaza 20 km from my house. Demand evidence: none pulled this run — no volume figure printed.
- **Data needed:** NHAI Rajmargyatra live-plaza list (740+ per rajmargyatra.nhai.gov.in, accessed 2 Dec 2026); existing tollplazanearme coordinates; NHAI fee notifications for closed-user-fee stretches; service-road status per plaza, which likely needs a field check.
- **Risk line:** Medium. The page is a claim about a named plaza's status. Three-state labelling plus a confirmed-on date keeps it honest; anything else is a guess presented as an answer. Risk 3/5.
- **Source trend:** https://www.pib.gov.in/PressReleasePage.aspx?PRID=2329077
- **Notion card:** https://app.notion.com/p/429d732a925f81f5a4ede06f60373e4c

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
