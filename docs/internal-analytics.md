# Internal analytics — how it works, and how to rebuild it

Written 30 November 2026, after finding that the pipeline had been broken since the day it was deployed.

## The two pipelines

| | v2 (legacy) | v3 (current) |
|---|---|---|
| Endpoint | `digipincode.india-in.workers.dev/api/collect` | `skm-analytics.india-in.workers.dev/collect` |
| Database | `pincode-india-db` → table `events` | `analytics-db` → `site`, `session`, `pageview`, `area`, `event`, `heatmap_point` |
| Payload | one flat event | a batch: session + pageviews + areas + events |
| Geo | none | country / region / city / colo from Cloudflare's edge |
| Read by | `/admin?pw=` (private) and `/api/events-summary` (public) | `/summary` (public) |
| Status | working, ~950 writes/day | fixed and deployed 30 Nov 2026, awaiting traffic |

The v3 beacon **dual-writes**: the batch to the analytics worker, and a flat event to the legacy collector. That is deliberate — switching over cannot lose data.

## The bug that hid for six weeks

The analytics worker queued the `site` INSERT into a batch and then ran `SELECT id FROM site` immediately. On a site's first request the row did not exist, the lookup returned nothing, and the handler answered **500 `site_lookup_failed`** and returned *before* the batch ran. Not one row was ever written, for any site, since deployment.

Then the fix itself was committed on 29 November but the deploy workflow was `workflow_dispatch` only — so the live worker stayed on the 18 November build. The lesson: **a committed fix is not a deployed fix.**

`/selftest` now exists so this cannot hide again. It writes a site row and a session row, reads them back, deletes both, and reports:

```
GET https://skm-analytics.india-in.workers.dev/selftest
{"ok":true,"wrote":true,"read_back":1,"cleaned":true}
```

## What is collected, and what is deliberately not

**Collected:** path, referrer *host* (not the full URL), device class, browser, OS, viewport, engaged milliseconds, max scroll %, section views, search keyword, IST timestamp, and city / region / country / colo from the edge.

**Not collected:** IP address, cookies, precise coordinates, cross-site identifiers. The session id is random per tab and lives in `sessionStorage`; it dies when the tab closes, which is why there is no consent banner.

**Why not a cookie.** A cookie groups sessions across visits, which is genuinely better for retention analysis — but it triggers consent requirements in the EU and UK and turns the data personal. `sessionStorage` gives the same session grouping with none of that. If you later want cross-visit retention, that is the moment to add a cookie and a banner, not before.

**Why not client-side geolocation.** It needs a permission prompt most visitors refuse, and it would store something close to a precise location. The edge already knows city and colo — enough to answer "which cities use this site", and coarse enough to be safe.

**Why not store the IP even hashed.** Cloudflare-style truncation is defensible, but nothing in the five decisions below needs it. Not collecting it is cheaper than protecting it.

## The five decisions this data can settle

1. **Is the site used at all?** Sessions per host. A site with zero after a week of real traffic has a broken beacon or a broken deploy — not a content problem.
2. **When is it used?** Sessions by IST hour → when to publish, when a sale lands, when to expect load.
3. **Which pages hold attention?** Scroll % and engaged seconds per path → which pages to deepen and which to cut.
4. **Which cities to build next?** City and colo counts → the next city page to ship.
5. **What do people actually want?** The `kw` field — the exact terms typed into your own search box. Search Console only samples this.

Anything beyond those five needs a question first and a metric second. A dashboard without a decision attached is decoration.

## Rebuilding it from scratch

1. Create a D1 database `analytics-db` and apply the schema in `analytics-worker/` (`site`, `session`, `pageview`, `area`, `event`, `heatmap_point`, `agg_*`).
2. Deploy `analytics-worker/` to a Worker with the `ANALYTICS_DB` binding. The deploy workflow now runs on any push touching `analytics-worker/**`.
3. Verify with `GET /selftest` — it must return `wrote: true`.
4. Copy `js/analytics.js` (v3) into each site repo. It is the same file everywhere.
5. Confirm it is actually served: `curl -s https://<site>/js/analytics.js | head -3`. A 404 here is silent failure — that is exactly how six sites went dark.
6. Open a site in a browser, let the tab close or hide, then check `GET /summary`. The host should appear.
7. Only once every site shows up in `/summary`, remove the legacy dual-write.

## The check that must run weekly

Per site, assert three things: the beacon file returns 200, it contains the analytics endpoint, and the host appears in `/summary` with at least one session. A site failing all three is dark, and no amount of content work will ever show in its numbers.

That check belongs in the Weekly Site Audit, next to the Search Console verification watch.
