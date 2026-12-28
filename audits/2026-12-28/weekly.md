# Weekly site audit — 28 December 2026

**Data window:** 28 November – 25 December 2026 (28 days, ending today−3, `data_state: final`). **Source:** Google Search Console, 75 `siteOwner` properties. **Pulled:** 28 December 2026, 09:05 IST.

## The headline

**278 clicks from 86,313 impressions across 75 owned properties — a 0.32% click-through rate.**

At 2% CTR the same impressions are **1,726 clicks**. The gap is **1,448 clicks in 28 days, about 1,551 a month**, from demand that is already in the index and already being shown.

**toiletsnearme holds 80% of that gap.** One site accounts for 1,161 of the 1,448 missing clicks.

**Three properties dropped out of the measured set this week, and one of them was the third-largest site in the portfolio.** `washroomsnearme`, `floodsnearme` and `asiangamesmedaltally2026` moved from `siteOwner` to `siteUnverifiedUser` since 21 December. An unverified property returns HTTP 403 to the Search Console API, so its data does not appear in this table and does not raise an error — it simply is not there. That is the mechanism by which a site goes dark without anyone noticing, and it fired three times in one week. **Re-verify them today.** See the verification watch below.

**The like-for-like comparison is flat, and the rise is not growth.** Measured on the 75 properties that are owned in both windows:

| Measure | 21 Nov – 18 Dec | 28 Nov – 25 Dec | Change |
|---|---:|---:|---:|
| Clicks | 279 | 278 | −1 |
| Impressions | 82,432 | 86,313 | +3,881 (+4.7%) |
| CTR | 0.338% | 0.322% | −0.016 pts |
| CTR, toiletsnearme excluded | 0.521% | 0.520% | −0.001 pts |

The 21 December audit published 290 clicks / 88,296 impressions for 78 properties. That figure is reconstructed exactly today — 279 + 11 clicks and 82,432 + 5,864 impressions, where the 11 clicks and 5,864 impressions are the three properties that have since gone unverified. **The previous window is settled, so this comparison is like for like.**

Inside the flat total, **five sites lost most of their impressions in a step change and one site gained a great deal**, which is why a network total that looks stable is not:

| Site | Week to 4 Dec | Week to 11 Dec | Week to 18 Dec | Week to 25 Dec | Change, first half of window to last week |
|---|---:|---:|---:|---:|---:|
| mapsnearme | 434 | 1,100 | 331 | **3** | −99% |
| petrolpumpsnearme | 964 | 342 | 43 | **24** | −98% |
| evchargersnearme | 1,730 | 1,722 | 1,308 | **529** | −69% |
| cngpumpsnearme | 626 | 682 | 594 | **287** | −54% |
| railwaystationnearme | 865 | 632 | 230 | **366** | −58% |
| restareanearme | 266 | 230 | 1,186 | **1,857** | +598% |
| toiletsnearme | 16,225 | 14,595 | 16,765 | **19,314** | +19% |

Network week by week: **86 clicks / 22,021 impressions → 52 / 20,276 → 62 / 21,101 → 78 / 22,915** (CTR 0.39% → 0.26% → 0.29% → 0.34%). **The final week ends on 25 December — today−3 — so its rise from 62 to 78 clicks may be settling data rather than recovery. Re-pull it on 4 January 2027 before treating it as an inflection.**

The five collapses are dated inside the December 2026 core update rollout (started 2 December, marked complete 18 December 2026 — Google Search Status Dashboard, 18 Dec 2026; Search Engine Land, 18 Dec 2026). **I am not asserting a cause.** The dates fit; nothing here proves it. What is certain is that five sites went from hundreds of impressions a day to a handful, and that those dates are between 7 and 16 December, well outside the settling zone.

## Verification watch

Today's property list: **84 entries — 75 `siteOwner`, 9 `siteUnverifiedUser`, 0 other.** The 21 December audit recorded 78 owned and 6 unverified. Compared against `audits/2026-12-21/data.json` (the 78 owned properties, by URL):

| Check | Result |
|---|---|
| (a) Dropped from `siteOwner` to `siteUnverifiedUser` since 21 Dec | **Three — `washroomsnearme`, `floodsnearme`, `asiangamesmedaltally2026`.** All three were `siteOwner` on 21 December. |
| (b) Disappeared from the account entirely | **One — `https://demo-vmv.pages.dev/`. Fourth consecutive audit missing.** No new disappearances. |
| (c) Still `siteUnverifiedUser` | **Six**, unchanged since 28 November — all internal tooling or a duplicate. |

**Verified again today, not assumed:** a live query against each of the three dropped properties returned `HTTP 403 — "User does not have sufficient permission for site"`. That is the exact mechanism by which a property goes dark without anyone noticing: it does not fail, it does not warn, it simply has no rows.

### (a) The three that dropped — all public, all re-verify

| Property | Last seen as `siteOwner` | What it was doing | What to do |
|---|---|---|---|
| `https://washroomsnearme.pages.dev/` | **21 December 2026** | 9 clicks, **5,766 impressions**, 0.16% CTR, position 7.9 in the 21 Nov – 18 Dec window — the third-largest property by impressions in that window | **Re-verify today.** It is a public site with real demand, not tooling. One click if the meta tag is still in the head. If it will not re-verify, the 301 into toiletsnearme (due 5 December, 23 days overdue) becomes the only option left. |
| `https://floodsnearme.pages.dev/` | **21 December 2026** | 2 clicks, 98 impressions, **2.04% CTR** — the network's second-best click rate in that window | **Re-verify.** Public live-data site; the meta tag is usually already live. |
| `https://asiangamesmedaltally2026.pages.dev/` | **21 December 2026** | 0 clicks, 0 impressions in both of the last two windows | **Re-verify only if the page stays live.** The 2026 Asian Games ended 4 October 2026 and the page is stale; deleting the property is equally defensible. |

**`washroomsnearme` is the one that matters, and the timing is not a coincidence.** The 21 December audit flagged this site for an impressions collapse inside the settling zone — 487 impressions on 13–15 December, **49 on 16–18 December** — and asked for it to be re-checked today. It is now unverified. The likeliest reading is that **one event on the site around 16–18 December caused both**: something changed on `washroomsnearme.pages.dev` (a rebuild, a redirect, a removed verification tag), and the property lost ownership at the same time as its impressions stopped. **That is a hypothesis, not a finding** — the sandbox cannot reach `*.pages.dev`, so no live page was inspected.

### (b) The one that disappeared — fourth audit, still no decision

| Property | Last seen as `siteOwner` | What it was doing | What to do |
|---|---|---|---|
| `https://demo-vmv.pages.dev/` | **30 November 2026** — present and owned in both the 28 Nov and 30 Nov audits | 1 click, 2 impressions in the 31 Oct – 27 Nov window | **Delete it.** Missing for four audits, superseded by `skm-lab.pages.dev`, contributed nothing to any table since November. If it is still a live public surface, re-add and re-verify — one click. Either way, stop carrying an open question in the audit. |

### (c) The six still unverified — twenty-nine days of carrying dead entries

These return HTTP 403 to the Search Console API, so they contribute no rows and no warning.

| Property | Last seen as `siteOwner` | What it is | What to do |
|---|---|---|---|
| `skmtools.india-in.workers.dev` | never in any recorded audit (first audit 28 Nov 2026) | Duplicate of `skmtools.pages.dev`, which **is** owned and verified | **Delete.** |
| `skm-analytics.india-in.workers.dev` | never | Internal analytics receiver | **Delete.** |
| `cms.india-in.workers.dev` | never | Internal CMS | **Delete.** |
| `spoc-writer.india-in.workers.dev` | never | Internal writing tool | **Delete.** |
| `my-cms-dashboard.india-in.workers.dev` | never | Internal dashboard | **Delete.** |
| `skm-ai-worker.india-in.workers.dev` | never | Internal AI worker | **Delete.** |

All six are internal tooling or a duplicate, none will ever have search data, and all six have been on this list since 28 November. **Delete all six and `demo-vmv.pages.dev` in one sitting; re-verify the three that dropped today.** Ten clicks in a Search Console settings page.

**Rule going forward:** a property that is not `siteOwner` is not in the table, and nobody notices. If a *public* site ever drops to `siteUnverifiedUser`, re-verify it — one click, the meta tag is usually live. Only internal tooling should be deleted. **Check the `siteOwner` count against the previous audit's `data.json` at the start of every audit, before the table.**

## The table

Every property with **100 or more impressions** in the window — 15 of 75. Properties under 100 impressions are in the long-tail paragraph below. "Clicks lost vs 2% CTR" is **this report's own arithmetic**: impressions × 0.02 − actual clicks. It is a planning figure, not a forecast, and it assumes 2% is reachable at every position. The evidence in the next section says it is not reachable on map-pack queries, so read the gap as a ranking of sites, not as a sum of recoverable clicks.

| Site | Clicks | Impressions | CTR | Avg pos | Clicks lost vs 2% CTR (own arithmetic) | Previous window (clicks / impr) |
|---|---:|---:|---:|---:|---:|---|
| toiletsnearme | 177 | 66,899 | 0.26% | 7.0 | +1,161 | 168 / 61,140 |
| evchargersnearme | 3 | 5,289 | 0.06% | 73.4 | +103 | 5 / 6,485 |
| restareanearme | 40 | 3,539 | 1.13% | 5.1 | +31 | 38 / 2,553 |
| cngpumpsnearme | 13 | 2,189 | 0.59% | 13.8 | +31 | 16 / 2,405 |
| railwaystationnearme | 5 | 2,093 | 0.24% | 18.3 | +37 | 9 / 2,289 |
| mapsnearme | 4 | 1,868 | 0.21% | 13.6 | +33 | 4 / 1,992 |
| petrolpumpsnearme | 7 | 1,373 | 0.51% | 15.0 | +20 | 14 / 2,342 |
| churchesnearme | 0 | 551 | 0.00% | 7.9 | +11 | 0 / 516 |
| issspotter | 0 | 515 | 0.00% | 68.0 | +10 | 0 / 687 |
| digipincode | 25 | 476 | 5.25% | 8.2 | −15 | 19 / 355 |
| karvachauth | 0 | 294 | 0.00% | 30.2 | +6 | 0 / 386 |
| protestsnearme | 0 | 293 | 0.00% | 7.9 | +6 | 0 / 300 |
| yt-creator *(YouTube channel profile, not a website)* | 0 | 213 | 0.00% | 24.5 | +4 | 1 / 202 |
| banksnearme | 0 | 198 | 0.00% | 8.4 | +4 | 0 / 255 |
| aadhaarcenternearme | 0 | 151 | 0.00% | 15.6 | +3 | 0 / 112 |

**15 rows: 274 clicks, 85,941 impressions.** digipincode is the only property ahead of a 2% CTR, at 5.25% — the network's proof that a snippet can earn clicks when the query has no map pack in front of it.

**washroomsnearme is not in this table because it is no longer owned, not because it has no traffic.** On the 21 November – 18 December window it took 5,766 impressions and 9 clicks at position 7.9. Its 28 November – 25 December figures cannot be read while it is unverified.

### The long tail — 60 properties, 4 clicks, 372 impressions

**27 properties between 1 and 99 impressions:** earthquakenearme (68, 2 clicks), busstopnearme (50), cafenearme (45), laundrynearme (29), hotelnearme (27), mosquesnearme (27), lodgenearme (17), tailorshopnearme (16), autostandnearme (10), paintshopnearme (10), skmtools (8), templesnearme (7), erickshawstandnearme (7), bikestandnearme (6), carrepairsnearme (6), metrocityproperties (6), tirenearme (6), dhabanearme (5), bharatlive (4, 1 click), bakerynearme (4), safealleys (4), mobilerepairnearme (3, 1 click), courtnearme (2), hospitalsnearme-9cp (2), atmsnearme (1), bicyclestandnearme (1), bustrackr (1).

**33 properties with zero impressions in 28 days**, including public sites that have never had measurable demand: medicalshopnearme, airqualitynearme, restaurantsnearme, salonnearme, dentistsnearme, parksnearme, policestationsnearme, tollplazanearme, examstatus [workers.dev], digipincode [workers.dev], karvachauth [workers.dev], isrotracker, bloodbanksnearme, gymnearme, mechanicnearme, busstationnearme and the blogspot domains. These are not failures to fix. They are properties with no demand to defend, and the rule stands — **no new sites, no traffic work on these, until the demand already in hand is converted.**

## What is wrong, site by site

The ten sites with the most impressions, ordered by **clicks lost** rather than by interest. Each gets one label, because the fix differs completely depending on which one it is.

### 1. toiletsnearme — snippet and map pack, not ranking (1,161 clicks)

66,899 impressions, 177 clicks, 0.26% CTR, average position 7.0. It ranks. It is not being clicked.

The proof is page-level and it rules out indexation: **36 pages earn impressions**, so the site is indexed. The homepage takes 32,981 impressions and 51 clicks — **0.15% at position 8.0**. The Delhi page takes 22,161 impressions and 59 clicks — 0.27% at position 6.0. Those two pages are **82% of the site**. The site's best page is not a city page: `highway-toilets-near-me` takes 131 impressions, 8 clicks, **6.11%** — the only page on the site with a real click rate, and it is a non-map query shape.

The 14 December and 21 December audits reached the same conclusion and stopped rewriting titles here. **The cause is above the result, not inside it.** On "washroom near me" (10,441 impressions, 30 clicks, 0.29% at position 6.4) and "public toilet near me" (10,114 impressions, 16 clicks, 0.16% at position 6.6), Google answers with a map and a local pack before any organic link.

**What that means for the arithmetic:** the 1,161-click figure is the size of the prize, not a number a title rewrite will produce. The recoverable part is the impression share on non-map queries — and one page on this site already proves that share exists and converts at 6.11%. **The work is building more pages in that shape, not editing the ones that compete with the map pack.**

### 2. evchargersnearme — indexation collapse on 16 December, on top of a ranking problem (103 clicks)

5,289 impressions, 3 clicks, 0.06% CTR, **average position 73.4**. Twenty-one pages earn impressions, so it is indexed and it was being shown — on page 7 and 8, where nobody looks.

The window hides an event. Daily impressions: **259 on 15 December, 80 on 16 December, about 75 a day since** (the week to 25 December is 529, against 1,308 the week before). The site was flat at ~250 a day for the whole of November and the first half of December, then halved in a day. That is not a title problem and not a snippet problem — **two separate problems: a 73.4 average position, and a step change on 16 December that removed 70% of the impressions.**

Do not start with the position. **First find out why the impressions stopped on 16 December** — the page count, the sitemap, what Google is serving — because ranking work on a site that is losing its index has nothing to act on.

### 3. restareanearme — snippet, and still the most alarming number in the report (31 clicks)

3,539 impressions, 40 clicks, 1.13% CTR, position 5.1. Its impressions are **fully recovered and still rising** — 266, 230, 1,186, **1,857** in the week to 25 December. Its click rate is not:

| Period | Impressions | Clicks | CTR | Avg position |
|---|---:|---:|---:|---:|
| 21–27 Nov (pre-collapse) | 871 | 21 | **2.41%** | 4.8 |
| 29 Nov – 11 Dec (trough) | 300 | 1 | 0.33% | 5.5 |
| 12–18 Dec | 1,186 | 13 | 1.10% | 5.5 |
| 19–25 Dec | 1,857 | 23 | **1.24%** | 4.8 |

And its top query is now the clearest single proof in the portfolio: **"rest area near me", 1,426 impressions, 13 clicks, 0.91% at position 3.9.** The 21 December audit recorded the same query at 870 impressions, 13 clicks and 1.49% at position 4.0. **Impressions up 64%, position improved, clicks identical.** A position-3.9 result converting at 0.91% is a snippet problem in its purest form — nothing above the result is taking those clicks.

This is the network's benchmark site, the one the 30 November audit said to copy. **Until this is explained, do not roll the template out anywhere else.**

### 4. cngpumpsnearme — ranking, and now a halving (31 clicks)

2,189 impressions, 13 clicks, 0.59% CTR, **position 13.8** — page 2. Three pages earn impressions: the homepage at 2,045 and Jaipur at 124, and Jaipur ranks 9.6 and earns zero clicks. The homepage is the whole site, and page 2 is where the click stops.

The step change: **594 impressions in the week to 18 December, 287 in the week to 25 December**, and a daily run that fell from ~100 to ~35–50 through the week. Both problems are real. **Fix the indexation question first** — a position-13 site that loses half its impressions in a week is not stable enough to do ranking work on.

### 5. railwaystationnearme — ranking, and the position is sliding (37 clicks)

2,093 impressions, 5 clicks, 0.24% CTR, **position 18.3**, up from 17.0 last audit. **One page earns impressions** — the homepage — and the weekly position went **15.6 → 18.4 → 21.4 → 22.0** while weekly impressions went 865 → 632 → 230 → 366.

Where it does rank it converts: "nearest railway station from my location" takes 143 impressions, 2 clicks and **1.40% at position 8.4**; "nearest railway station" takes 29 impressions and 1 click at position 10.6. The demand is real and the snippet works. There is simply no city page carrying it at a rankable position, and the one page it has is drifting down. **City pages are the fix; the drift makes it urgent.**

### 6. mapsnearme — indexation collapse, the largest in the portfolio (33 clicks)

1,868 impressions for the window, 4 clicks, position 13.6. **152 pages earn impressions** — more than any other property — and the window hides the whole story:

| Week | Impressions | Clicks |
|---|---:|---:|
| 28 Nov – 4 Dec | 434 | 1 |
| 5–11 Dec | 1,100 | 3 |
| 12–18 Dec | 331 | 0 |
| 19–25 Dec | **3** | **0** |

**On 13 December it took 150 impressions. From 14 December it has taken 15 in twelve days** (0, 4, 2, 1, 5, 1, 0, 0, 2, 0, 0, 0). Position, where there is any, is still 9–22. This is not a ranking story and not a snippet story: a site with 152 pages earning impressions went to zero on a single date and has stayed there for two weeks. **Fourteen days is well outside the settling zone.**

This is the second site in two weeks to collapse this way — petrolpumpsnearme did it on 7–8 December. Two sites, one signature, both inside the December core update rollout. **Find what they have in common before fixing either one.**

### 7. petrolpumpsnearme — indexation collapse, second week (20 clicks)

1,373 impressions, 7 clicks, 0.51% CTR, position 15.0. The window again hides it:

| Week | Impressions | Clicks | Avg position |
|---|---:|---:|---:|
| 28 Nov – 4 Dec | 964 | 6 | 13.8 |
| 5–11 Dec | 342 | 1 | 21.5 |
| 12–18 Dec | 43 | 0 | 16.5 |
| 19–25 Dec | **24** | **0** | 13.4 |

**One page earns impressions for the whole site.** The collapse began 7–8 December, the day the December spam update ran (8–9 Dec 2026), and it has now continued for **eighteen days** with no recovery. Last week's audit said this was eleven days old and outside the settling zone; this week it is worse. **The position has recovered to 13.4 and the impressions have not — that is the signature of pages that are no longer being served, not pages that are ranked badly.**

### 8. churchesnearme — snippet, and the map pack (11 clicks)

551 impressions, **0 clicks**, position 7.9, one page. Position 7.9 with zero clicks from 551 impressions is not a ranking problem — the page is on page 1. Impressions are falling too: 205 → 137 → 71 weekly. This is the same signature as toiletsnearme and washroomsnearme: the queries are map-intent and the map pack answers them. **Nothing here to fix; do not spend hours on it.**

### 9. issspotter — ranking (10 clicks)

515 impressions, 0 clicks, **position 68.0**, one page. Shown on page 7. Impressions are falling (212 → 212 → 58 → 33 weekly). Not a snippet problem; no description fixes a position of 68.

### 10. digipincode — indexation, and the one thing that is working (15 clicks *ahead* of target)

476 impressions, 25 clicks, **5.25% CTR**, position 8.2. **Three pages earn impressions out of a 155,000-page surface** — that is the number that proves it is an indexation problem, not a demand problem or a snippet problem.

And it is rising, week by week: 115 → 72 → 84 → **205** impressions, 4 → 2 → 7 → **12** clicks. The homepage runs 18 clicks from 347 impressions (5.19%) at position 6.6; the West Bengal page 7 clicks from 109 (6.42%) at position 10.0. **This is the highest ceiling in the portfolio and the only property where the numbers are going the right way.** Every indexed page is a pincode enquiry.

## Monetisation calendar

Today is 28 December 2026. Every line has a start, an end, and a date after which the work stops paying. **No revenue is connected to this audit and no rupee value is placed on a click** — "how it earns" names the route, not a figure.

| Priority | What | Build window | Cash-out until | How it earns |
|---|---|---|---|---|
| **P0** | **Re-verify the three dropped properties** — `washroomsnearme`, `floodsnearme`, `asiangamesmedaltally2026` in Search Console; delete the six unverified internal entries and `demo-vmv.pages.dev` | 28 – 29 Dec 2026 | — | Restores 5,766 impressions and 9 clicks of measured demand to the table. Without it the audit is blind to the third-largest property in the portfolio. |
| **P1** | **mapsnearme indexation triage** — confirm what Google is serving for 20 sample URLs, check `robots.txt`, sitemap and the last deploy, request re-indexing on the 5 worst | 28 Dec 2026 – 9 Jan 2027 | 31 Mar 2027 | Restores 152 pages that were earning impressions at 110 a day until 13 December. Directory listing enquiries once a page has demand; at 3 impressions a week it earns nothing from any route. |
| **P1** | **petrolpumpsnearme triage, week two** — same checks as mapsnearme, done side by side, because the two collapsed the same way | 28 Dec 2026 – 9 Jan 2027 | 31 Mar 2027 | Restores 1,373 impressions and the fuel-affiliate and pump-listing surface. Eighteen days of collapse with no recovery. |
| **P1** | **toiletsnearme non-map query pages** — 10 pages in the searcher's own words where no map pack answers: "Sulabh toilet charges", "public toilet in Delhi open at night", "toilet at New Delhi railway station", "pay and use toilet price", "highway toilet near me" | 29 Dec 2026 – 17 Jan 2027 | 30 Jun 2027 | The only impression base in the network at this size. Its own `highway-toilets-near-me` page converts at **6.11%** — proof the shape works. City pages carry listing enquiries and local lead-gen. |
| **P1** | **restareanearme snippet recovery** — read the live title and description against what Search Console serves, restore the first-forty-words answer block, add price and open-hours to the snippet | 29 Dec 2026 – 10 Jan 2027 | 30 Jun 2027 | At its own pre-collapse 2.41%, the current 3,539 impressions are 85 clicks instead of 40 — **45 clicks a month** from the network's best-converting template. Also decides whether the template is worth copying. |
| **P1** | **washroomsnearme → toiletsnearme 301** (only after re-verification; if it will not re-verify, this is the only option) | 29 Dec 2026 – 9 Jan 2027 | 30 Jun 2027 | Consolidates 5,766 impressions and 9 clicks onto the property that already ranks 7.0 for the shared query. Two sites splitting one query set is a tax paid every week. **The decision was due 5 December — 23 days overdue.** |
| **P2** | **evchargersnearme — diagnose the 16 December step change first**, then the 73.4 → top 30 position job: consolidate 21 thin pages into 8 city pages with real charger counts and one page per network operator | 5 Jan – 28 Feb 2027 | 30 Sep 2027 | Charger affiliate and installer leads. 5,289 impressions already exist at a position nobody clicks; the demand is measured, the index and the rank are the blockers. |
| **P2** | **railwaystationnearme + cngpumpsnearme city pages** — one page earning impressions each today; build the 10 highest-demand cities on both | 12 Jan – 8 Feb 2027 | 31 Mar 2027 | Both already convert where they rank (railway 1.40% at position 8.4). Station pages carry local listing enquiries; CNG pages carry the fuel-purchase affiliate route. |
| **P3** | **digipincode indexation** — 3 pages of a 155k-page surface earn impressions. Diagnose with URL Inspection on 20 samples, then fix what is common to the ones that fail | 1 Feb – 31 Mar 2027 | 31 Dec 2027 | The highest ceiling in the portfolio: 25 clicks from 476 impressions at 5.25%, the network's best CTR, and rising every week. Every indexed page is a pincode enquiry. |
| **P3** | **mapsnearme, one city done properly** — real listings, hours, phone — instead of 152 thin pages | 1 Mar – 30 Apr 2027 | 31 Dec 2027 | Directory listing enquiries, once a page has demand behind it. Do not add pages before one city works. |
| **Park** | **issspotter** — position 68.0, one page, 515 impressions, 0 clicks, and falling | Revisit 1 Mar 2027 | — | Nothing until there is a reason to rank. |
| **Park** | **karvachauth** — off-season; 294 impressions at position 30.2 in December | Revisit 1 Oct 2027 | — | The annual spike is the only money here. Refresh two weeks before the 2027 date, not before. |

## The order I would do it in

**1. This week (28 December – 3 January 2027)**

- **Re-verify the three dropped properties and delete the seven dead entries.** Ten clicks in a Search Console settings page. Until `washroomsnearme` is verified, the third-largest site in the portfolio is invisible to this audit — and 5,766 impressions of demand is sitting behind a 403.
- **mapsnearme and petrolpumpsnearme triage, side by side.** Two sites, the same signature, collapsed twelve days apart. One diagnosis may cover both. Nothing else in this audit is actively getting worse at this rate.
- **Restart the washroomsnearme 301 decision** once it is re-verified — due 5 December, 23 days overdue.

**2. Next two weeks (4 – 17 January 2027)**

- **toiletsnearme non-map query pages** — 10 pages in the shape of its own 6.11%-CTR highway page. The largest single pot of money in the portfolio.
- **restareanearme snippet recovery** — 45 clicks a month at its own previous CTR, and it decides whether the template is still worth copying.
- **evchargersnearme step-change diagnosis** before any ranking work. 70% of its impressions went on 16 December.

**3. Later, but dated**

- **12 Jan – 8 Feb 2027:** railwaystationnearme and cngpumpsnearme city pages. 68 clicks of the gap between them, both already converting where they rank.
- **1 Feb – 31 Mar 2027:** digipincode indexation. The biggest ceiling, the least certain, and the only property going the right way.
- **1 Mar – 30 Apr 2027:** mapsnearme, one city done properly.
- **January 2027 core update** — Google preannounced it on 16 December 2026 and gave no date beyond the month (Search Engine Journal, 19 Dec 2026). **Do not read any week of January as a result of your own work until it has finished.** Hold the re-pull of week 4 to 4 January 2027 and compare like for like.

**4. Not at all**

- **No new sites.** 1,448 clicks of demand are already in the index, 80% of it on one property. Building a 76th site before converting the 75 is the definition of the mistake this audit exists to catch.
- **No traffic work on the 33 zero-impression properties.** They have no demand to defend.
- **No more title rewrites on toiletsnearme.** Three audits have exhausted them; the page-level data says the click is taken above the result.
- **No snippet work on issspotter** (position 68.0) **or churchesnearme** (map pack, 0 clicks from position 7.9).
- **No roll-out of the restarea template until its own CTR is explained.** It is still at 1.24% where it was 2.41% four weeks ago.
- **No ranking work on evchargersnearme, cngpumpsnearme or railwaystationnearme until the December drops are explained.** Ranking work on a site that is losing its index has nothing to act on.

## Method and caveats

**Window.** 28 November – 25 December 2026, 28 days, ending today−3 (28 Dec − 3 = 25 Dec). Not today−2: Search Console keeps finalising the last two or three days, and a window ending 26 December would understate every site, largest sites most. The rule is in `audits/README.md`.

**Settlement, tested rather than assumed.** The previous window, 21 Nov – 18 Dec, was re-pulled today: **279 clicks / 82,432 impressions** across the 75 properties that are still owned. Add back the three properties that went unverified (9 clicks / 5,766 impressions for washroomsnearme, 2 / 98 for floodsnearme, 0 / 0 for asiangamesmedaltally2026) and the total is **290 clicks / 88,296 impressions — exactly what the 21 December audit published**. The previous window is settled, so 279 → 278 clicks is a real comparison and not an artefact of the property list shrinking. **The one place where settling could still be doing the talking is the final week:** 19–25 December ends on today−3, and its 78 clicks may rise. A rising total there would be settling, not growth.

**Property count.** 84 entries in the account: **75 `siteOwner` measured, 9 `siteUnverifiedUser` excluded by name**, 0 other. All three properties that dropped since 21 December were re-queried live today and returned HTTP 403. One owned property is a YouTube creator profile, not a website — it is in the table and labelled, so the network total reconciles. One property, `demo-vmv.pages.dev`, has been absent for four audits and is reported above rather than silently dropped.

**What is sampled.** Site totals are not sampled. Query and page rows are: Google returns the top rows by clicks, positions are averaged across devices and locations, and the query dimension here is capped at the top 10 by clicks. So "pages with impressions" is a lower bound on indexation, not a crawl count, and query shares are floors. Page-dimension impressions can exceed the property total (toiletsnearme: 72,412 across 36 pages against 66,899 for the property), so page-level shares are read as shares of the page report, not of the total.

**Google Analytics is authorised and returned data.** **510 sessions across 20 properties** in the same window (Toilets Near Me 273, Digipincode Worker 66, EV Chargers Near Me 47, Digital Pincode Blogger 22, CNG Pumps Near Me 22), against 550 sessions recorded on 21 December for the previous window. GA4 sessions are not comparable with the 278 Search Console clicks — sessions include direct, referral and repeat visits — so they are used as a sanity check only and are not in the table. The GA property list covers 20 of the 75 Search Console properties, so no network-wide session figure is asserted. Nothing returned Unauthorized this week.

**What lagged.** The daily series for the last three days (23–25 December) is inside the settling zone. Every step-change claim above is dated 7, 14 or 16 December, which is outside it.

**What is missing.**

- **Revenue, affiliate clicks and backlinks are not connected.** No rupee value is placed on a click anywhere in this report.
- **Live titles and descriptions were not fetched.** The sandbox cannot reach `*.pages.dev`, so the restareanearme snippet diagnosis is inferred from CTR and position, not read off the page.
- **No cause is asserted for the five December collapses.** The December 2026 core update ran 2–18 December 2026 and the December spam update 8–9 December 2026 (Google Search Status Dashboard, 18 Dec 2026). Five sites lost most of their impressions inside that window; that is a correlation and this report does not turn it into a cause.
- **The map-pack hypothesis is still not measured.** The evidence is circumstantial but consistent: sites whose queries carry a local pack run at 0.00–0.59% CTR at page-1 positions (toilets 0.26% at 7.0, churches 0.00% at 7.9, protests 0.00% at 7.9, banks 0.00% at 8.4), while sites whose queries have no map pack run at 1.13–5.25% (restarea 1.13% at 5.1, digipincode 5.25% at 8.2). The test is the toiletsnearme full query pull with local-pack tagging, and it decides whether the 1,448-click gap is 1,448 or something much smaller.
- **The washroomsnearme event is unexplained.** The 21 December audit flagged a 16–18 December impressions collapse; the property is now unverified. One event on the site probably caused both. The page could not be fetched to confirm it.

---

*Sources for the ranking context: Google Search Status Dashboard, "December 2026 core update", rollout complete 18 December 2026 — https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X ; Search Engine Land, "Google December 2026 core update rollout is now complete", 18 December 2026 — https://searchengineland.com/google-december-2026-core-update-rollout-is-now-complete-504537 ; Search Engine Journal, "Fake Dates, Two Core Updates & A Rank Check Wall", 19 December 2026 (January 2027 core update preannounced 16 December 2026) — https://www.searchenginejournal.com/seo-pulse-two-core-updates-rank-check-wall-ga4-ai-report/602061/ . Every traffic figure above is from Google Search Console, pulled 28 December 2026 for the window 28 November – 25 December 2026, and is reproducible from `data.json` in this folder.*
