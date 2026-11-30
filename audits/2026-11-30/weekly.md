# Weekly site audit — 30 November 2026

**Data window:** 31 October – 27 November 2026 (28 days, `data_state: final`). **Source:** Google Search Console, 78 `siteOwner` properties. **Pulled:** 30 November 2026, 09:05 IST.

## The headline

**224 clicks from 57,418 impressions across 78 properties — a 0.39% click-through rate.**

At 2% CTR the same impressions are **1,148 clicks**. The gap is **924 clicks a month**, 5.1× what the network earns today, from demand that is already in the index.

**The 199 → 224 change is settling data, not growth.** The 28 November audit pulled the identical window (31 Oct – 27 Nov) and read 199 clicks from 50,753 impressions. Today the same dates read 224 clicks from 57,418. That is +25 clicks and +6,665 impressions on unchanged dates, with CTR flat at 0.39%. Search Console finalises the last 2–3 days, so a window ending today−2 understates every site. This report ends at today−3 and will still move a little if re-pulled tomorrow.

## Verification watch

Today's property list: 84 entries, **78 `siteOwner`** and **6 `siteUnverifiedUser`**. Compared against `audits/2026-11-28/data.json` (78 properties, all measured):

| Check | Result |
|---|---|
| (a) Dropped from `siteOwner` to `siteUnverifiedUser` since 28 Nov | **None.** |
| (b) Disappeared from the account entirely | **None.** 78 owned then, 78 owned now, same URLs. |
| (c) Still `siteUnverifiedUser` | **6 properties** — listed below. |

The six below return HTTP 403 to the Search Console API, so they contribute no rows and cannot be measured. They were not in the 28 November audit either, so **no site has gone dark between audits** — but they are one mis-click away from becoming invisible, and one of them is a duplicate of a site we do own.

| Property | Last seen as `siteOwner` | What it is | What to do |
|---|---|---|---|
| skmtools.india-in.workers.dev | never in either recorded audit (28 Nov 2026 is the first) | Duplicate of `skmtools.pages.dev`, which **is** owned and verified | **Delete.** Two properties for one site splits any data the worker would have earned. |
| skm-analytics.india-in.workers.dev | never in either recorded audit | Internal analytics tooling | **Delete.** Will never have search demand. |
| cms.india-in.workers.dev | never in either recorded audit | Internal CMS | **Delete.** |
| spoc-writer.india-in.workers.dev | never in either recorded audit | Internal writing tool | **Delete.** |
| my-cms-dashboard.india-in.workers.dev | never in either recorded audit | Internal dashboard | **Delete.** |
| skm-ai-worker.india-in.workers.dev | never in either recorded audit | Internal AI worker | **Delete.** |

**Rule going forward:** a property that is not `siteOwner` is not in the table, and nobody notices. If a public site ever drops to `siteUnverifiedUser`, the fix is one click — the meta tag is usually already live in the `<head>`; re-verify rather than delete. Only internal tooling should be deleted.

## The table

Every property with **100 or more impressions** in the window — 15 of 78. "Clicks lost vs 2% CTR" is **this report's own arithmetic**: impressions × 0.02 − actual clicks. It is a planning figure, not a forecast.

| Site | Clicks | Impressions | CTR | Avg pos | Clicks lost vs 2% CTR |
|---|---:|---:|---:|---:|---:|
| toiletsnearme | 78 | 33,294 | 0.23% | 7.8 | 588 |
| evchargersnearme | 7 | 8,090 | 0.09% | 78.0 | 155 |
| petrolpumpsnearme | 16 | 4,020 | 0.40% | 16.7 | 64 |
| restareanearme | 60 | 3,916 | 1.53% | 5.7 | 18 |
| cngpumpsnearme | 22 | 2,918 | 0.75% | 10.0 | 36 |
| washroomsnearme | 1 | 2,023 | 0.05% | 8.1 | 39 |
| railwaystationnearme | 11 | 799 | 1.38% | 21.9 | 5 |
| issspotter | 0 | 399 | 0.00% | 60.4 | 8 |
| floodsnearme | 4 | 384 | 1.04% | 8.7 | 4 |
| karvachauth | 4 | 371 | 1.08% | 25.8 | 3 |
| digipincode | 10 | 215 | 4.65% | 6.5 | -6 |
| banksnearme | 1 | 171 | 0.58% | 10.9 | 2 |
| mapsnearme | 1 | 156 | 0.64% | 11.2 | 2 |
| atmsnearme | 0 | 130 | 0.00% | 75.5 | 3 |
| churchesnearme | 1 | 126 | 0.79% | 10.3 | 2 |

## What is wrong, site by site

Ranked by money, not by interest. The top ten carry **56,214 of 57,418 impressions (97.9%)** and 203 of 224 clicks.

### 1. toiletsnearme — not a snippet problem, a SERP problem
33,294 impressions, 78 clicks, **0.23% CTR at average position 7.8**. Worth **588 clicks** at 2%.

The live title, fetched 30 November 2026, is *"Clean Public Toilet Near Me — 8,178 Washrooms, Free & 24-Hour"* — a count, a promise and a freshness signal. The count and the free/24-hour promise are the two elements the 28 November audit asked for, and both are already live. CTR went from 0.24% to 0.23% while impressions rose 15%.

So it is neither a ranking problem (7.8 is page one) nor a snippet problem (the snippet is strong). The click is being taken above the organic result. The shape inside the data says so: broad queries lose, narrow ones do not — "public toilet near me" 5,440 impressions at position 7.6 and **0.06%** CTR, against "washrooms near me" 448 impressions at position 8.4 and **0.67%** CTR. The broader the query, the worse the click.

I cannot measure SERP composition from Search Console. What I can measure is a well-written title at position 7.8 earning 0.23%, and I am not going to recommend another title rewrite on that evidence.

**Do:** make the city page the ranking unit instead of the homepage — the homepage takes 28,252 of 33,294 impressions, Delhi only 3,969. Then build the query shapes that do not resolve in a map: "Sulabh toilet charges", "public toilet in Delhi open at night", "is there a toilet at <metro station>".

### 2. evchargersnearme — ranking problem, proven by position
8,090 impressions, 7 clicks, **0.09% CTR at position 78.0**. Worth **155 clicks**.

The homepage alone takes 3,301 impressions at position **78.7** for 2 clicks. Page eight does not get clicks from any snippet. The one page with real substance, `/ev-charging-networks-in-india/`, sits at **87.8**.

No title rewrite touches this. **Do:** cut to the cities with actual charger density and give each one operator names, connector types and tariffs.

### 3. petrolpumpsnearme — ranking problem, and the long tail proves it
4,020 impressions, 16 clicks, **0.40% at position 16.7**. Worth **64 clicks**.

Where it ranks, it converts hard: "petrol pump distance from my location" 23 impressions at position 5.3 and **8.7% CTR**; "petrol pump from my location" 32 impressions at position 6.0 and **6.25%**. Where it does not rank, nothing happens. The head term is on page two. This is the highest-intent query set in the portfolio and it is one position band away from paying.

**Do:** one page per city on "petrol pump near me <city>", with the price in the title.

### 4. restareanearme — the only site above 1.5%, and it is one page
3,916 impressions, 60 clicks, **1.53% at position 5.7**. Worth only **18 clicks** — it is already close to the target.

2.1% of network impressions, **27% of network clicks**. One page, answering one question in its first forty words, then nine highway corridors. The live title is *"Rest Area Near Me — Safe Highway Stops & NHAI Wayside Amenities"*.

Its weakness is inventory, not copy: "0 stops recorded" on NH48, 5 stops across 9 corridors. It ranks on the answer, not the data.

**Do:** do not touch the template — copy it. Then fill the corridor pages.

### 5. cngpumpsnearme — sitting on the page-one boundary
2,918 impressions, 22 clicks, **0.75% at position 10.0**. Worth **36 clicks**.

Position 10.0 is the last page-one slot. The same site logged **44 GA4 sessions** in the identical window (Google Analytics, 31 Oct – 27 Nov 2026) against 22 Search Console clicks, so half its visits are not organic search at all.

**Do:** price per kg by city. "CNG pump near me" plus a number is the page.

### 6. washroomsnearme — a duplicate of toiletsnearme, competing with itself
2,023 impressions, 1 click, **0.05% CTR at position 8.1**. Worth **39 clicks**.

Same query, two properties: "washroom near me" gives toiletsnearme 7,335 impressions and 21 clicks, and washroomsnearme 401 impressions and 1 click. Position 8.1 with 0.05% is the worst click rate in the portfolio at a page-one position.

**Do:** one property, not two. Either 301 this into toiletsnearme's washroom path, or re-scope it to the adjacent demand nobody in the portfolio covers — public showers and bathing facilities.

### 7. railwaystationnearme — ranking problem, low ceiling
799 impressions, 11 clicks, **1.38% at position 21.9**. Worth **5 clicks**.

The CTR is healthy: 1.38% at position 21.9 means it wins the clicks it is offered. The query set is just small — "nearest railway station from my location" is 45 impressions. **Do:** one page per metro, then stop.

### 8. issspotter — ranking problem, and no money behind it
399 impressions, **0 clicks, 0.00% at position 60.4**.

Not one click from 399 impressions in 28 days. The query set is global and partly German ("aktuelle position der iss") on an India-facing portfolio, and there is no purchase intent anywhere in it. **Do:** nothing this quarter.

### 9. floodsnearme — a working snippet on a season that has passed
384 impressions, 4 clicks, **1.04% at position 8.7**. Worth **4 clicks**.

`/chhattisgarh-floods-2026/` earns 7 impressions, 2 clicks and **28.57% CTR** at position 8.4; the homepage takes 372 impressions for 1 click. Monsoon demand is gone until June 2027.

### 10. karvachauth — recurring, and the window shut in October
371 impressions, 4 clicks, **1.08% at position 25.8**. Worth **3 clicks**.

Karva Chauth 2026 has passed. The site holds decaying demand at position 25.8 and its GA4 property logged 22 sessions in the same window. **Do:** rebuild for October 2027, in September 2027.

### The long tail — 24 properties under 100 impressions, 39 with none

24 properties earned between 1 and 99 impressions (406 impressions, 8 clicks between them); 39 earned nothing at all. Together they are 0.7% of network impressions. They are not broken — they are not found. The only one worth naming is **digipincode**, which at 215 impressions, 10 clicks and **4.65% CTR (position 6.5)** has the best click rate in the network on a site with 155,000 generated pages: its ceiling is indexation, not copy. Everything else here stays dark on purpose.

## Monetisation calendar

Every recommendation gets a build window and a cash-out date. A fix with no deadline is a wish; a page built after its window is next year's page.

| # | What | Build window | Cash-out until | How it earns |
|---|---|---|---|---|
| 1 | **toiletsnearme** — city pages as the ranking unit, plus non-map query shapes | 1 – 12 Dec 2026 | 30 Jun 2027 | Facility dataset (OSM-derived, 8,178 toilets, 136 cities) licensed as a feed to municipal bodies and civic apps. 588 recovered clicks/month is the traffic that makes the licence worth buying. Display RPM is secondary. |
| 2 | **restareanearme** template copied to toilets, washrooms, cng, railwaystation | 1 – 8 Dec 2026 | no expiry | Indirect, and the largest single number here: at restareanearme's 1.53% CTR today's impressions would be **861 clicks instead of 224** — +637 clicks. That base is what every other money model below is priced against. |
| 3 | **washroomsnearme** — 301 into toiletsnearme, or re-scope to public showers | 1 – 5 Dec 2026 | 31 Dec 2027 | Removes a self-competing duplicate for 7,700 impressions of the same query; if re-scoped to showers it opens a second money page with no competitor in the portfolio. |
| 4 | **petrolpumpsnearme** — city pages + daily price in the title | 8 – 22 Dec 2026 | 31 Mar 2027 | Fuel-card and lubricant affiliate on "petrol price in <city> today", a query that returns daily. 64 clicks/month at 2%. |
| 5 | **cngpumpsnearme** — price per kg by city | 15 – 31 Dec 2026 | 30 Jun 2027 | CNG conversion-kit installer lead gen plus display; 36 clicks/month at 2%, on top of the 22 organic already arriving. |
| 6 | **evchargersnearme** — cut to charger-dense cities, add operator/connector/tariff | 1 Dec 2026 – 15 Jan 2027 | 31 Mar 2027 | Charger-installer and fleet-charging lead gen at ₹500–2,000 a lead. Fix position first: 155 clicks is the ceiling at 2%, and 0.09% is what a page-eight result pays. |
| 7 | **digipincode** — cut the thinnest pages, consolidate to district level | 5 – 31 Jan 2027 | 30 Sep 2027 | Pincode lookup API for logistics and checkout forms. 4.65% CTR proves the query fits; 215 impressions proves the index does not. |
| 8 | **karvachauth** — 2027 refresh, chand timing by city | 1 Sep – 15 Oct 2027 | 31 Oct 2027 | Ad RPM on a one-week annual spike. Build it in September or skip the year. |
| 9 | **issspotter, long tail, new sites** | not scheduled | — | No demand or no money. Leave dark. |

## The order I would do it in

1. **This week (30 Nov – 6 Dec):** copy the restareanearme template to the four near-me sites (item 2 — it is a copy job, not a build), decide washroomsnearme's fate (301 or re-scope), and start the toiletsnearme city-page split. Nothing here needs a deploy to a new project.
2. **Next two weeks (7 – 20 Dec):** petrol pump city pages with the daily price title, then CNG price per kg. Both are one template applied to a known query set.
3. **Later, but dated:** EV city cut by **15 January 2027**; digipincode indexation cut by **31 January 2027**; Karva Chauth refresh by **15 October 2027**. Each is a project, not a week.
4. **Not at all:** new sites, until the 924 clicks already sitting in the index are converted. issspotter. The 63 properties under 100 impressions. Any paid traffic pointed at a 0.39% CTR landing page.

## Method and caveats

- **Window:** 31 October – 27 November 2026, 28 days, ending today−3 (not today−2). Search Console finalises the last 2–3 days; a window ending 28 November would understate the largest sites most.
- **Property count:** 78 `siteOwner` properties measured, one `dimensions: []` totals query each, `data_state: final`. 6 `siteUnverifiedUser` properties return 403 and are excluded — named in the verification watch, not dropped silently.
- **Comparison to last week:** the 28 November report pulled the *same* dates and read 199 clicks / 50,753 impressions against today's 224 / 57,418. This is **settling data, not growth**. A true week-over-week comparison needs the 4 – 31 December window and does not exist yet.
- **Detail pull:** top 10 queries and top 5 pages for the five sites with the most impressions (toiletsnearme, evchargersnearme, petrolpumpsnearme, restareanearme, cngpumpsnearme); top 6 queries and top 3 pages for sites 6–10. Full data in `data.json`.
- **Google Analytics:** authorised and queried. 20 GA4 properties, **456 sessions** in the same window across the network. Only 20 of the 78 Search Console properties have a GA4 property, so there is no per-site join across the table. Where both exist, GA4 sessions run about 2× Search Console clicks — toiletsnearme 164 sessions vs 78 clicks, cngpumpsnearme 44 vs 22, karvachauth 22 vs 4 — so organic search is not the whole visit and this table undercounts total traffic.
- **Not measured:** revenue, affiliate clicks and backlinks. No such data is connected; those columns stay empty rather than guessed.
- **What lagged:** query-level rows are sampled by Google, and positions are averaged across devices and locations — treat position as directional, not exact. Two live titles were fetched directly (toiletsnearme, restareanearme, 30 Nov 2026); the rest were not, because the sandbox cannot reach `*.pages.dev` through its proxy.
