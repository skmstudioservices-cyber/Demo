# Delhi EV Registration Deadline

**Verdict given:** PARK · **Notion score:** 33/45 · **Revival score:** 7/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 36 days

## Where it would live

EVchargersnearme — the site already covers charging points in 15 cities and can carry a registration-deadline page.

## What it is

A page that folds the Delhi EV registration deadline into an EV capacity index: how many chargers exist per registered EV, city by city.

## How to build it

Take the Vahan registration counts and the OpenStreetMap charger counts already in the repo; compute chargers per 1,000 EVs; render the city table plus a deadline explainer.

**Effort:** about 8 hours.

## How it makes money

Charger-installation lead gen and EV-finance affiliate. The intent is genuinely near a purchase.

## Pros

- The charger-per-EV ratio is a number nobody publishes at city level
- Fits the existing site's data model with no new infrastructure

## Cons

- Registration deadlines move, so the page needs a freshness cron
- Vahan data is fiddly to join to city boundaries

## The fix — what would make it worth building

Build it as the EV capacity index first and treat the deadline as the hook. The index survives the deadline; the deadline page does not.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. That is worth more than a dead card: a free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** the charger-per-EV ratio table, reusable as a standing index

**Revisit after:** 2027-01-15 (next window)

## Carried from the Notion card

- **Compact keywords:** Delhi EV registration rule 2027 | electric three wheeler Delhi | Delhi EV policy 2026 | e-N1 goods carrier registration. Demand evidence: none collected - parked before keyword work.
- **Data needed:** Delhi EV Policy 2026 phased mandate: e-3W (L5) and e-N1 goods carriers only from 1 Jan 2027; e-2W only from 1 Apr 2028 (ET Energy, 25 Nov 2026). CAQM target of 32,062 EV charging points in Delhi by Dec 2029.
- **Risk line:** Regulatory dates: cite the Delhi EV Policy 2026 via ET Energy, 25 Nov 2026. Do not interpret exemptions - point to the notification. Risk score 4/5.
- **Source trend:** https://energy.economictimes.indiatimes.com/news/renewable/delhi-govt-to-set-up-540-public-ev-chargers-across-180-locations/136156836
- **Notion card:** https://app.notion.com/423d732a925f81deb997d2eef2aa46a1

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
