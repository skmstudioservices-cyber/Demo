# Weekly site audit — 7 December 2026

**Data window:** 7 November – 4 December 2026 (28 days, ending today−3, `data_state: final`). **Source:** Google Search Console, 77 `siteOwner` properties. **Pulled:** 7 December 2026, 09:00 IST.

## The headline

**276 clicks from 72,516 impressions across 77 properties — a 0.38% click-through rate.**

At 2% CTR the same impressions are **1,450 clicks**. The gap is **1,174 clicks a month**, 4.3× what the network earns today, from demand that is already in the index.

**The total rose from 224 to 276 clicks, and most of that is not our work.** Three things moved inside this window and only one of them was us:

1. **The November 2026 core update ran 10–24 November**, complete as of 24 Nov 2026, 06:03 PT (Google Search Status Dashboard). toiletsnearme's impressions start climbing on 11 November — the day after the update was released — and go from 750/day to 3,100/day by 29 November.
2. **The window moved.** Only one of its 28 days overlaps the last audit's last day. Like-for-like weeks are in the comparison section below.
3. **restareanearme fell off a cliff on 29 November** and has not come back. That is the most expensive single fact in this report and it is covered first in the site diagnosis.

## Verification watch

Today's property list: **83 entries — 77 `siteOwner`, 6 `siteUnverifiedUser`**. The 30 November audit recorded 84 entries and 78 owned. Compared against `audits/2026-11-30/data.json` and `audits/2026-11-28/data.json`:

| Check | Result |
|---|---|
| (a) Dropped from `siteOwner` to `siteUnverifiedUser` since 30 Nov | **None.** |
| (b) Disappeared from the account entirely | **One — `https://demo-vmv.pages.dev/`.** |
| (c) Still `siteUnverifiedUser` | **6 properties**, all internal tooling or a duplicate — unchanged from 30 Nov. |

### (b) The one that disappeared

| Property | Last seen as `siteOwner` | What it was doing | What to do |
|---|---|---|---|
| `https://demo-vmv.pages.dev/` | **30 November 2026** — present and owned in both the 28 Nov and 30 Nov audits | 1 click, 2 impressions in the 31 Oct – 27 Nov window; 50% CTR on two impressions is noise, not a finding | **Decide, do not ignore.** This is the Demo repo's earlier Pages project; the hub now serves `skm-lab.pages.dev`. If it is superseded, delete the property and stop carrying it — it will never have search data. If it is still a live public surface, re-add and re-verify (the meta tag is usually already in the head section, so it is one click). It contributes nothing to the table either way, but a property that vanishes from an audit is how a real site goes dark unnoticed. |

### (c) The six still unverified

These return HTTP 403 to the Search Console API, so they contribute no rows. None has ever been `siteOwner` in a recorded audit.

| Property | Last seen as `siteOwner` | What it is | What to do |
|---|---|---|---|
| `skmtools.india-in.workers.dev` | never in either recorded audit (first audit 28 Nov 2026) | Duplicate of `skmtools.pages.dev`, which **is** owned and verified | **Delete.** |
| `skm-analytics.india-in.workers.dev` | never | Internal analytics receiver | **Delete.** |
| `cms.india-in.workers.dev` | never | Internal CMS | **Delete.** |
| `spoc-writer.india-in.workers.dev` | never | Internal writing tool | **Delete.** |
| `my-cms-dashboard.india-in.workers.dev` | never | Internal dashboard | **Delete.** |
| `skm-ai-worker.india-in.workers.dev` | never | Internal AI worker | **Delete.** |

**Rule going forward:** a property that is not `siteOwner` is not in the table, and nobody notices. If a public site ever drops to `siteUnverifiedUser`, re-verify it — one click, the meta tag is usually live. Only internal tooling should be deleted. No public site dropped this week.

## The table

Every property with **100 or more impressions** in the window — 15 of 77. "Clicks lost vs 2% CTR" is **this report's own arithmetic**: impressions × 0.02 − actual clicks. It is a planning figure, not a forecast, and it assumes 2% is reachable at every position, which it is not at position 75.

| Site | Clicks | Impressions | CTR | Avg pos | Clicks lost vs 2% CTR | Previous audit (clicks / impr) |
|---|---:|---:|---:|---:|---:|---|
| toiletsnearme | 122 | 45,690 | 0.27% | 7.4 | +792 | 78 / 33,294 |
| evchargersnearme | 7 | 7,291 | 0.10% | 74.9 | +139 | 7 / 8,090 |
| petrolpumpsnearme | 22 | 4,641 | 0.47% | 14.7 | +71 | 16 / 4,020 |
| washroomsnearme | 6 | 3,727 | 0.16% | 7.9 | +69 | 1 / 2,023 |
| restareanearme | 59 | 3,677 | 1.60% | 5.5 | +15 | 60 / 3,916 |
| cngpumpsnearme | 20 | 2,662 | 0.75% | 10.6 | +33 | 22 / 2,918 |
| railwaystationnearme | 12 | 1,603 | 0.75% | 17.8 | +20 | 11 / 799 |
| issspotter | 0 | 596 | 0.00% | 63.1 | +12 | 0 / 399 |
| mapsnearme | 2 | 579 | 0.35% | 11.8 | +10 | 1 / 156 |
| karvachauth | 1 | 410 | 0.24% | 26.8 | +7 | 4 / 371 |
| digipincode | 12 | 302 | 3.97% | 7.5 | −6 | 10 / 215 |
| churchesnearme | 1 | 260 | 0.38% | 8.8 | +4 | 1 / 126 |
| floodsnearme | 3 | 219 | 1.37% | 8.9 | +1 | 4 / 384 |
| banksnearme | 1 | 189 | 0.53% | 10.7 | +3 | 1 / 171 |
| protestsnearme | 0 | 147 | 0.00% | 7.6 | +3 | 0 / 44 |

The previous-audit column is **not** a like-for-like comparison: that window was 31 Oct – 27 Nov, this one is 7 Nov – 4 Dec, and 27 of 28 days differ. It is there to show direction, not change. Only digipincode beats 2% (3.97% at position 7.5) and it is the one site whose ceiling is indexation, not copy.

The 15 rows above carry 268 of 276 clicks and 71,993 of 72,516 impressions. The top ten carry **97.7% of impressions and 90.9% of clicks**. The per-site gaps sum to 1,173 against the headline 1,174 — that difference is rounding, not a missing site.

## What is wrong, site by site

Ranked by money, not by interest.

### 1. toiletsnearme — the city pages work; 77% of impressions never touch them
45,690 impressions, 122 clicks, **0.27% CTR at position 7.4**. Worth **792 clicks** at 2% — 67% of the entire network gap.

The split inside the site is the finding:

| Page | Impressions | Clicks | CTR | Avg pos |
|---|---:|---:|---:|---:|
| Homepage `/` | 35,267 | 73 | 0.21% | 7.5 |
| `/delhi/` | 7,981 | 24 | 0.30% | 7.5 |
| `/ghaziabad/` | 1,003 | 6 | 0.60% | 11.0 |
| `/gurugram/` | 763 | 6 | 0.79% | 7.6 |
| `/meerut/` | 579 | 5 | 0.86% | 11.4 |

City pages convert at 1.4× to 4.1× the homepage, and they do it at *worse* positions (Ghaziabad and Meerut win at 11.0 and 11.4, where the homepage's 7.5 wins nothing). The last audit's recommendation — make the city page the ranking unit — is validated by the data, and it is still 77% unbuilt: the homepage holds 35,267 of 45,690 impressions.

The single biggest query block is also the worst: **"public toilet near me", 7,553 impressions, 7 clicks, 0.09% CTR at position 7.2.** Against "washroom near me", 9,438 impressions at 0.37%, position 6.7. Same site, same position band, 4× the click rate. The broad query is being answered by a map, and a map is what the SERP already shows above it.

**Do:** roll the city template from 5 cities to 25, starting with the 15 cities that already have impressions. Then build the query shapes a map cannot answer: "Sulabh toilet charges", "public toilet in Delhi open at night", "toilet at <metro station>".

### 2. evchargersnearme — a ranking problem with no head term at all
7,291 impressions, 7 clicks, **0.10% CTR at position 74.9**. Worth **139 clicks**.

The homepage takes 3,051 impressions at position **75.6** for 2 clicks. `/ev-charging-networks-in-india/` sits at 87.2. Worse than the position: the site has **no head query**. Its ten biggest queries in the window are 60 kW / 100 kW / AC-slow variants of 1–15 impressions each. It is not losing "ev charging station near me" — it is not in that result at all.

This is an indexation-and-depth problem, not a copy problem. No title rewrite moves a page from 75 to page one.

**Do:** cut to the 8 cities with real charger density, and give each page operator names, connector types, tariffs and hours. Then re-measure in 8 weeks.

### 3. petrolpumpsnearme — one page, ranked 14.7, converting at 6% when it ranks
4,641 impressions, 22 clicks, **0.47% at position 14.7**. Worth **71 clicks**.

Every one of the 4,641 impressions lands on the homepage. Where it reaches page one the query is worth money: "petrol pump from my location" 51 impressions at **5.88%** (position 6.3), "petrol pump distance from my location" 26 at **7.69%** (position 4.8), "my location to petrol pump distance" 27 at **3.70%** (position 3.1). The head term "near by petrol pump from my location" is 389 impressions at 1.80% and position 8.1.

**Do:** one page per city on "petrol pump near me <city>", with today's price in the title. This is the highest-intent query set in the portfolio and it is one position band from paying.

### 4. washroomsnearme — the duplicate got 84% bigger while the decision stayed open
3,727 impressions, 6 clicks, **0.16% CTR at position 7.9**. Worth **69 clicks**.

The 30 November audit set a 5 December deadline to either 301 this into toiletsnearme or re-scope it to public showers. It is now 7 December and neither happened. In the meantime the site was indexed properly: weekly impressions went from 15 (7–13 Nov) to 1,729 (28 Nov – 4 Dec).

"washroom near me" now splits two ways: toiletsnearme 9,438 impressions / 35 clicks (0.37%), washroomsnearme 1,240 / 3 (0.24%). Combined, 10,678 impressions earn 38 clicks. Every week this stays open, the split costs more.

**Do:** decide this week. 301 to `toiletsnearme.pages.dev/washroom/` is the cheap option and removes a self-competing duplicate. Re-scoping to public showers and bathing facilities opens a second money page with no competitor in the portfolio — it is also a bigger build.

### 5. restareanearme — the best page in the network lost 94% of its impressions on 29 November
3,677 impressions, 59 clicks, **1.60% at position 5.5**. Worth only **15 clicks** now — because most of its traffic is gone.

The daily series is a cliff, not a drift:

| Date | Impressions | Clicks |
|---|---:|---:|
| 27 Nov | 173 | 3 |
| 28 Nov | 196 | 3 |
| **29 Nov** | **12** | **0** |
| 30 Nov | 6 | 0 |
| 1 Dec | 3 | 0 |
| 2 Dec | 5 | 0 |
| 3 Dec | 20 | 0 |
| 4 Dec | 24 | 1 |

The homepage went from **1,067 impressions at position 4.8** (21–28 Nov) to **70 impressions at position 5.6** (29 Nov – 4 Dec). "rest area near me" went from 277 impressions at position 3.0 to 34 at 5.6.

What it is **not**: the page is "Submitted and indexed", robots allowed, last crawl 29 November 2026 05:24 UTC, fetch SUCCESSFUL (Search Console URL Inspection, pulled 7 Dec 2026). It is not an indexation problem and not a snippet problem — the CTR held at 1.4–2.9% on what little was left.

What changed around it: the last content commit on `restareanearme` was 9 November ("rebuild on Astro 7 — corridor pages, sourced data, QA gate"). Between then and the cliff the repo only received a deferred analytics `<script>` tag (29 Nov, 03:52 UTC) and three analytics-only commits. Google recrawled the page at 05:24 UTC on 29 November — 90 minutes after that deploy. The November core update had completed on 24 November, five days earlier.

So there are two candidates and I am not going to pick one without more data: **a core-update demotion that landed on the next recrawl**, or **the 4–28 November level was a fresh-page boost expiring**. The analytics tag is the third suspect and the cheapest to eliminate, because it is the only thing that changed.

**Do, in this order:** (1) revert the beacon on this one site and request indexing — if the impressions return within a week, the tag was the cause; (2) if they do not, treat it as a core-update demotion and rebuild the page around the thing no competitor has — real, sourced corridor data, which is what the 9 November commit started and did not finish (the page says "501 wayside amenities, 94 operational" but its corridor table is indicative, not per-stop); (3) re-measure on 22 December against the 4–28 Nov baseline of ~150 impressions/day.

This is the only page in the network above 1.5% CTR. Losing it costs about 90 clicks a month at its pre-cliff rate.

### 6. cngpumpsnearme — sitting on the page-one boundary
2,662 impressions, 20 clicks, **0.75% at position 10.6**. Worth **33 clicks**.

The homepage carries 2,644 of 2,662 impressions at position 10.6 and 0.76% CTR. Position 10.6 is the wrong side of the boundary. The one city page in the data, `/jaipur/`, has 20 impressions, 0 clicks, position 9.6 — too thin to rank on its own yet.

**Do:** price per kg by city, in the title. "CNG pump near me" plus a number is the page.

### 7. railwaystationnearme — impressions doubled, CTR halved
1,603 impressions, 12 clicks, **0.75% at position 17.8**. Worth **20 clicks**.

Impressions went from 799 to 1,603 and average position improved from 21.9 to 17.8, but CTR fell from 1.38% to 0.75%. That is what page two looks like: more of the query set is being shown, at positions that do not earn clicks. The head term still converts hard — "nearest railway station from my location", 75 impressions, **8.00% CTR at position 6.5**.

**Do:** one page per metro, then stop. The query set is small and the ceiling is low.

### 8. issspotter — a ranking problem with no money behind it
596 impressions, **0 clicks, 0.00% at position 63.1**. Worth 12 clicks at 2%, which it will not get.

The query set is global and partly German ("aktuelle position der iss", 6 impressions at position 50.0) on an India-facing portfolio, and there is no purchase intent anywhere in it. **Do:** nothing this quarter.

### 9. mapsnearme — being shown for business names, not categories
579 impressions, 2 clicks, **0.35% at position 11.8**. Worth 10 clicks.

The query set is entity names: "allied fruits khan market" 8 impressions at position 6.2, "anand lab shivaji nagar timings" 1 impression at 16.0. A directory ranking on brand names is doing its job; it is not going to become a near-me site. **Do:** leave it. If anything, it is a listing-enquiry surface, not a traffic surface.

### 10. karvachauth — the season is over
410 impressions, 1 click, **0.24% at position 26.8**. Worth 7 clicks.

Karva Chauth 2026 has passed. Queries are still in the past tense ("2026 me karwa chauth ka chand kab niklega", position 35.7). **Do:** rebuild for October 2027, in September 2027 — and not before.

### The long tail — 24 properties under 100 impressions, 38 with none

24 properties earned between 1 and 99 impressions (523 impressions, 8 clicks between them); 38 earned nothing at all. Together 0.7% of network impressions. They are not broken — they are not found. The only one worth naming is **digipincode**, which at 302 impressions, 12 clicks and **3.97% CTR (position 7.5)** has the best click rate in the network on a site with 155,000 generated pages: its ceiling is indexation, not copy. Everything else here stays dark on purpose.

## Monetisation calendar

Every recommendation gets a build window and a cash-out date. A fix with no deadline is a wish; a page built after its window is next year's page.

| # | What | Build window | Cash-out until | How it earns |
|---|---|---|---|---|
| 1 | **toiletsnearme** — city template from 5 to 25 cities, then non-map query shapes ("Sulabh toilet charges", "open at night") | 8 – 19 Dec 2026 | 30 Jun 2027 | Facility dataset (OSM-derived, 136 cities) licensed as a feed to municipal bodies and civic apps. 792 clicks/month is the traffic that makes a licence worth buying. Display RPM is secondary. |
| 2 | **restareanearme** — revert the beacon, then rebuild on real corridor data; re-measure 22 Dec | 8 – 15 Dec 2026 (diagnose), 16 Dec – 15 Jan 2027 (rebuild) | 30 Sep 2027 | Highway-side lead gen: fuel-card and hotel-booking affiliate on "rest stop on NH48" style queries, plus NHAI-adjacent sponsorship. It is the only page above 1.5% CTR — it is the proof the template works. |
| 3 | **washroomsnearme** — 301 into toiletsnearme, or re-scope to public showers | 8 – 12 Dec 2026 (overdue since 5 Dec) | 31 Dec 2027 | Removes a self-competing duplicate over 10,678 impressions of one query set; re-scoping opens a showers money page with no competitor in the portfolio. |
| 4 | **petrolpumpsnearme** — city pages with today's price in the title | 15 – 31 Dec 2026 | 31 Mar 2027 | Fuel-card and lubricant affiliate on "petrol price in <city> today", a query that returns daily. 71 clicks/month at 2%, on top of the 22 arriving now. |
| 5 | **cngpumpsnearme** — price per kg by city | 22 Dec 2026 – 10 Jan 2027 | 30 Jun 2027 | CNG conversion-kit installer lead gen at ₹500–2,000 a lead, plus display. 33 clicks/month at 2%. |
| 6 | **evchargersnearme** — cut to 8 charger-dense cities, add operator / connector / tariff | 5 – 25 Jan 2027 | 31 Mar 2027 | Charger-installer and fleet-charging lead gen. Fix position first: 139 clicks is the ceiling at 2%, and 0.10% is what page eight pays. |
| 7 | **digipincode** — cut the thinnest pages, consolidate to district level | 5 – 31 Jan 2027 | 30 Sep 2027 | Pincode lookup API for logistics and checkout forms. 3.97% CTR proves the query fits; 302 impressions proves the index does not. |
| 8 | **railwaystationnearme** — one page per metro | 12 – 26 Jan 2027 | 30 Jun 2027 | Low. Station-adjacent hotel and retiring-room affiliate. Build it because it is a day's work, not because it is big. |
| 9 | **karvachauth** — 2027 refresh, chand timing by city | 1 Sep – 15 Oct 2027 | 31 Oct 2027 | Ad RPM on a one-week annual spike. Build it in September or skip the year. |
| 10 | **issspotter, mapsnearme, protestsnearme, the 62 properties under 100 impressions, any new site** | not scheduled | — | No demand or no money. Leave dark. |

## The order I would do it in

1. **This week (8 – 14 December):** revert the beacon on restareanearme and request indexing — it is 20 minutes and it either restores the network's best page or eliminates the only suspect we control. Then close the washroomsnearme decision, four days past its deadline. Then extend the toiletsnearme city template to the 15 cities that already have impressions; it is a copy job and it is 792 clicks of upside.
2. **Next two weeks (15 – 28 December):** petrol pump city pages with the daily price title, then CNG price per kg. Both are one template applied to a query set we already rank on.
3. **Later, but dated:** EV city cut by **25 January 2027**; digipincode indexation cut by **31 January 2027**; railway station metro pages by **26 January 2027**; restareanearme rebuild by **15 January 2027** if the revert does not restore it; Karva Chauth refresh by **15 October 2027**.
4. **Not at all:** any new site, until the 1,174 clicks already sitting in the index are converted. issspotter. mapsnearme. The 62 properties under 100 impressions. Any paid traffic pointed at a 0.27% CTR landing page. Any title rewrite on evchargersnearme, which is at position 75 and needs content, not copy.

## Comparison — like-for-like, and what it is worth

The last audit's window (31 Oct – 27 Nov) was **re-pulled today**: 223 clicks and 57,416 impressions, against 224 and 57,418 on 30 November. That window has **settled** — a 1-click, 2-impression difference — which means the 30 November figures can be trusted as a baseline.

Week by week inside this window, all settled:

| Week | Clicks | Impressions | CTR |
|---|---:|---:|---:|
| 7 – 13 Nov | 34 | 13,284 | 0.26% |
| 14 – 20 Nov | 71 | 15,221 | 0.47% |
| 21 – 27 Nov | 80 | 20,272 | 0.39% |
| 28 Nov – 4 Dec | 91 | 23,739 | 0.38% |

Clicks are up 2.7× from the first week to the last, and **most of it is one site's indexation plus one update's timing**: toiletsnearme alone accounts for +46 of the +57 clicks and +9,436 of the +10,455 impressions; washroomsnearme added +5 clicks on +1,714 impressions (it was indexed around 14 November); restareanearme gave back −7 clicks and −1,073 impressions. Strip those three and the remaining 74 properties moved from 10 to 23 clicks and from 5,141 to 5,519 impressions — real but small, and spread across railwaystationnearme (+4 clicks), digipincode (+4), petrolpumpsnearme (+4) and mapsnearme (+1).

**Read this as: a rising total here is settling data, a core update and one site's index growth — not proof the work paid.** Work did ship in the window: toiletsnearme took content, schema and fee-correction commits between 30 November and 2 December, plus an OSM data refresh on 2 December (repo history, checked 7 December 2026). But its impressions began climbing on 11 November, three weeks before any of that landed, so the rise cannot be credited to it. The city-page CTRs are the one number that reflects the work, and they are in the site diagnosis above, not in the network total.

## Method and caveats

- **Window:** 7 November – 4 December 2026, 28 days, ending today−3 (not today−2). Search Console finalises the last 2–3 days. Even at today−3 the last two days look under-filled: 3 December shows 4 clicks on 2,369 impressions (0.17%) against a 0.38–0.47% trend, and 4 December 11 on 2,644. Expect both to rise a little if re-pulled tomorrow.
- **Property count:** 83 entries, 77 `siteOwner` measured, one `dimensions: []` totals query each, `data_state: final`. 6 `siteUnverifiedUser` return 403 and are excluded — named in the verification watch, not dropped silently. 1 property (`demo-vmv`) disappeared from the account since 30 November and is named there too.
- **Detail pull:** top 10 queries and top 5 pages for the five largest sites (toiletsnearme, evchargersnearme, petrolpumpsnearme, washroomsnearme, restareanearme); top 6 queries and top 3 pages for sites 6–10. Plus a 35-day daily series per property, so every weekly figure above is computed from the same pull. Full data in `data.json`.
- **Google Analytics:** authorised and queried. 20 GA4 properties, **516 sessions** in the same window, against 276 Search Console clicks. Only 20 of the 77 Search Console properties have a GA4 property, so there is no per-site join across the table. Two things stand out: **restareanearme logged 5 GA sessions against 59 organic clicks**, so its GA property is not measuring that site's search traffic at all; and **examstatus (23 sessions) and asiangamesmedaltally2026 (19 sessions) have traffic with zero Search Console clicks**, so it is direct or referral, not search.
- **Not measured:** revenue, affiliate clicks and backlinks. No such data is connected; those columns stay empty rather than guessed.
- **What lagged:** query-level rows are sampled by Google, and positions are averaged across devices and locations — treat position as directional. Site-level totals are not sampled.
- **What I could not see:** the sandbox cannot reach `*.pages.dev` through its proxy, so live titles were not fetched this week; page content for restareanearme was read through a web fetch (7 Dec 2026) and its index status through URL Inspection. The restareanearme attribution is a correlation with three candidate causes, and the report says so rather than picking one.
- **Core update context:** November 2026 core update released 10 November, complete 24 November 2026 06:03 PT (Google Search Status Dashboard). A December 2026 core update was preannounced on 24 November with no start date; if it begins, stop attributing changes to November and start a new baseline.
