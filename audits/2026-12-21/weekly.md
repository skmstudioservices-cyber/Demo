# Weekly site audit — 21 December 2026

**Data window:** 21 November – 18 December 2026 (28 days, ending today−3, `data_state: final`). **Source:** Google Search Console, 78 `siteOwner` properties. **Pulled:** 21 December 2026, 09:06 IST.

## The headline

**290 clicks from 88,296 impressions across 78 owned properties — a 0.33% click-through rate.**

At 2% CTR the same impressions are **1,766 clicks**. The gap is **1,476 clicks in 28 days, about 1,581 a month**, from demand that is already in the index and already being shown.

**toiletsnearme holds 71% of that gap.** One site accounts for 1,055 of the 1,476 missing clicks — more than six times what the other 77 properties are short by, combined.

**The 28-day total fell from 298 to 290 clicks while impressions rose 10.7% — and this fall is not settling.** Re-pulled today, the previous window (14 Nov – 11 Dec) reads **298 clicks / 81,596 impressions**, the same to the click and the impression as recorded on 14 December. Both windows are settled, so the comparison is like for like, and inside it the click rate dropped:

| Measure | 14 Nov – 11 Dec | 21 Nov – 18 Dec | Change |
|---|---:|---:|---:|
| Clicks | 298 | 290 | −8 |
| Impressions | 81,596 | 88,296 | +8,700 (+10.7%) |
| CTR | 0.365% | 0.328% | −0.037 pts |
| CTR, toiletsnearme excluded | 0.537% | 0.449% | −0.088 pts |

More impressions, fewer clicks. The loss is concentrated in the 77 sites that are not toiletsnearme, whose CTR fell twice as far.

**The shape fits the December 2026 core update.** Google released it on 2 December and marked it complete on 18 December 2026 (Search Engine Journal, 18 Dec 2026; Search Engine Land, 18 Dec 2026). The network's worst week, 5–11 December, sits inside the rollout; the week containing the completion, 12–18 December, is the first up-week since 4 December.

| Week | Clicks | Impressions | CTR |
|---|---:|---:|---:|
| 21–27 Nov 2026 | 81 | 20,312 | 0.40% |
| 28 Nov – 4 Dec 2026 | 91 | 23,781 | 0.38% |
| 5–11 Dec 2026 | 55 | 22,240 | 0.25% |
| **12–18 Dec 2026** | **63** | **21,963** | **0.29%** |

Weeks 1–3 reproduce the 14 December pull exactly (81 / 20,312, 91 / 23,781, 55 / 22,240) and are settled. **Week 4 ends on 18 December — today−3 — so its rise from 55 to 63 clicks may be settling data rather than recovery.** Re-check it on 28 December before treating it as an inflection.

**One site is going dark and it is not a CTR story.** petrolpumpsnearme fell from 993 impressions in the week to 27 November, to 964, to 342, to **43** in the week to 18 December. Average position went from 14.7 to 25.9. That is an indexation collapse, it started on 7–8 December, it is now eleven days old and outside the settling zone, and no title or description change will fix it.

## Verification watch

Today's property list: **84 entries — 78 `siteOwner`, 6 `siteUnverifiedUser`, 0 other.** The 14 December audit recorded the same three counts. Compared against `audits/2026-12-07/data.json` (77 owned, full URL list), `audits/2026-12-14/data.json` and the two audits before it:

| Check | Result |
|---|---|
| (a) Dropped from `siteOwner` to `siteUnverifiedUser` since 14 Dec | **None.** The 78 owned properties today are exactly the 77 owned on 7 December plus the YouTube creator profile. |
| (b) Disappeared from the account entirely | **One — `https://demo-vmv.pages.dev/`. Third consecutive audit missing.** |
| (c) Still `siteUnverifiedUser` | **6 properties**, all internal tooling or a duplicate. Unchanged since 28 November. |

### (a) Nothing dropped this week

No owned property fell to `siteUnverifiedUser` between 14 and 21 December, and none was added or removed. Nothing went dark through the 403 path.

### (b) The one that disappeared — third audit, no decision

| Property | Last seen as `siteOwner` | What it was doing | What to do |
|---|---|---|---|
| `https://demo-vmv.pages.dev/` | **30 November 2026** — present and owned in both the 28 Nov and 30 Nov audits | 1 click, 2 impressions in the 31 Oct – 27 Nov window; a 50% CTR on two impressions is noise, not a finding | **Delete it.** It has been missing for three audits and has contributed nothing to any table since November. This is the Demo repo's earlier Cloudflare Pages project; the hub now serves `skm-lab.pages.dev`. It is superseded, so it will never have search data. If it turns out to be a live public surface after all, re-add and re-verify — the meta tag is usually already in the head, so it is one click. Either way, stop carrying an open question in the audit. |

### (c) The six still unverified — twenty-three days of carrying dead entries

These return HTTP 403 to the Search Console API, so they contribute no rows and no warning. **Verified again today, not assumed:** a live query against `https://cms.india-in.workers.dev/` returned `403 — "User does not have sufficient permission for site"`. That is the exact mechanism by which a property goes dark without anyone noticing.

| Property | Last seen as `siteOwner` | What it is | What to do |
|---|---|---|---|
| `skmtools.india-in.workers.dev` | never in any recorded audit (first audit 28 Nov 2026) | Duplicate of `skmtools.pages.dev`, which **is** owned and verified | **Delete.** |
| `skm-analytics.india-in.workers.dev` | never | Internal analytics receiver | **Delete.** |
| `cms.india-in.workers.dev` | never | Internal CMS | **Delete.** |
| `spoc-writer.india-in.workers.dev` | never | Internal writing tool | **Delete.** |
| `my-cms-dashboard.india-in.workers.dev` | never | Internal dashboard | **Delete.** |
| `skm-ai-worker.india-in.workers.dev` | never | Internal AI worker | **Delete.** |

All six are internal tooling or a duplicate, none will ever have search data, and all six have been on this list since 28 November. **Delete all six in one sitting, and the demo-vmv property with them.** Seven clicks in a Search Console settings page closes a question that has been open for three weeks.

**Rule going forward:** a property that is not `siteOwner` is not in the table, and nobody notices. If a *public* site ever drops to `siteUnverifiedUser`, re-verify it — one click, the meta tag is usually live. Only internal tooling should be deleted.

## The table

Every property with **100 or more impressions** in the window — 16 of 78. "Clicks lost vs 2% CTR" is **this report's own arithmetic**: impressions × 0.02 − actual clicks. It is a planning figure, not a forecast, and it assumes 2% is reachable at every position. The evidence in the next section says it is not reachable on map-pack queries, so read the gap as a ranking of sites, not as a sum of recoverable clicks.

| Site | Clicks | Impressions | CTR | Avg pos | Clicks lost vs 2% CTR (own arithmetic) | Previous audit (clicks / impr) |
|---|---:|---:|---:|---:|---:|---|
| toiletsnearme | 168 | 61,140 | 0.27% | 6.9 | +1,055 | 147 / 53,496 |
| evchargersnearme | 5 | 6,485 | 0.08% | 73.4 | +125 | 6 / 6,582 |
| washroomsnearme | 9 | 5,766 | 0.16% | 7.9 | +106 | 8 / 5,657 |
| restareanearme | 38 | 2,553 | 1.49% | 5.2 | +13 | 48 / 2,568 |
| cngpumpsnearme | 16 | 2,405 | 0.67% | 13.6 | +32 | 18 / 2,074 |
| petrolpumpsnearme | 14 | 2,342 | 0.60% | 14.9 | +33 | 21 / 3,953 |
| railwaystationnearme | 9 | 2,289 | 0.39% | 17.0 | +37 | 13 / 2,199 |
| mapsnearme | 4 | 1,992 | 0.20% | 13.5 | +36 | 5 / 1,665 |
| issspotter | 0 | 687 | 0.00% | 65.5 | +14 | 0 / 767 |
| churchesnearme | 0 | 516 | 0.00% | 7.9 | +10 | 1 / 451 |
| karvachauth | 0 | 386 | 0.00% | 27.5 | +8 | 1 / 439 |
| digipincode | 19 | 355 | 5.35% | 7.8 | −12 | 14 / 347 |
| protestsnearme | 0 | 300 | 0.00% | 7.8 | +6 | 0 / 235 |
| banksnearme | 0 | 255 | 0.00% | 8.2 | +5 | 1 / 222 |
| yt-creator *(YouTube channel profile, not a website)* | 1 | 202 | 0.50% | 25.8 | +3 | 1 / 205 |
| aadhaarcenternearme | 0 | 112 | 0.00% | 14.6 | +2 | 0 / 62 |

**16 rows: 283 clicks, 87,785 impressions.** digipincode is the only property ahead of a 2% CTR, at 5.35% — the network's proof that a snippet can earn clicks when the query has no map pack in front of it.

### The long tail — 62 properties, 7 clicks, 511 impressions

**26 properties between 1 and 99 impressions:** floodsnearme (98, down from 187), earthquakenearme (84), hotelnearme (52), cafenearme (48), busstopnearme (29), laundrynearme (27), mosquesnearme (25), lodgenearme (25), tailorshopnearme (16), autostandnearme (15), paintshopnearme (11), templesnearme (11, down from 49), bikestandnearme (9), erickshawstandnearme (8), blogger:metrocityproperties (7), skmtools (7), atmsnearme (7, down from 45), carrepairsnearme (6), tirenearme (6), safealleys (5), bakerynearme (4), dhabanearme (4), bharatlive (2), hospitalsnearme-9cp (2), mobilerepairnearme (2), bicyclestandnearme (1).

**36 properties with zero impressions in 28 days**, including four public sites that held impressions in earlier audits: medicalshopnearme, airqualitynearme, restaurantsnearme, examstatus [workers.dev]. These are not failures to fix. They are 36 properties that have never had measurable demand, and the rule stands — **no new sites, no traffic work on these, until the demand already in hand is converted.**

## What is wrong, site by site

The ten sites with the most impressions, ordered by **clicks lost** rather than by interest. Each gets one label, because the fix differs completely depending on which one it is.

### 1. toiletsnearme — snippet and map pack, not ranking (1,055 clicks)

61,140 impressions, 168 clicks, 0.27% CTR, average position 6.9. It ranks. It is not being clicked.

The proof is page-level and it rules out indexation: **35 pages earn impressions**, so the site is indexed. The homepage takes 35,208 impressions and 62 clicks — **0.18% at position 7.6**. The Delhi page takes 17,946 impressions and 50 clicks — 0.28% at position 6.0. Those two pages are 87% of the site.

Compare the same template on a query with no local pack: restareanearme, "rest area near me", 870 impressions, 13 clicks, **1.49%** at position 4.0. And digipincode, where a searcher wants a pincode rather than a place, runs at **5.35%**.

**The cause is above the result, not inside it.** On "washroom near me", "public toilet near me" and "toilet near me", Google answers with a map and a local pack before any organic link. A description cannot win a click that the map has already taken. The 14 December audit reached the same conclusion and stopped rewriting titles here; this week's page-level split confirms it.

**What that means for the arithmetic:** the 1,055-click figure is the size of the prize, not a number a title rewrite will produce. The recoverable part is the impression share that sits on non-map queries, and that share is not measurable from the query dimension at top-10 depth. It is measurable by pulling the site's full query list with impressions and tagging each query for whether a local pack appears. That is a two-hour job and it decides whether this site is a 1,000-click opportunity or a 300-click one.

### 2. evchargersnearme — ranking (125 clicks)

6,485 impressions, 5 clicks, 0.08% CTR, **average position 73.4**. Twenty-one pages earn impressions, so it is indexed and it is being shown — on page 7 and 8, where nobody looks. The Pune page is the clearest case: 548 impressions at position 82.7. Position 73 is the whole explanation; there is no snippet problem to solve at a position no one scrolls to.

### 3. washroomsnearme — snippet, and a duplicate (106 clicks)

5,766 impressions, 9 clicks, 0.16% CTR, position 7.9. **100% of its impressions land on one URL** — the homepage — which is an indexation fact and also the reason it cannot grow: there is nothing else to rank. On the shared query "washroom near me" it takes 2,509 impressions and 4 clicks (0.16%) while toiletsnearme takes 9,976 and 36 (0.36%). Two properties, one query set, and the weaker one is diluting the stronger.

**The 301-or-re-scope decision was due on 5 December and is now 16 days overdue.** It is the cheapest fix in the portfolio.

Watch this one: impressions fell from 487 on 13–15 December to **49 on 16–18 December**. Those three days are inside the settling zone, so it may be an artefact — but if it holds on 28 December, the site is going the way of petrolpumpsnearme and the 301 becomes urgent rather than merely overdue.

### 4. railwaystationnearme — ranking, plus one page (37 clicks)

2,289 impressions, 9 clicks, 0.39% CTR, **position 17.0**. **One page earns impressions** — the homepage. Where it does rank it converts: "nearest railway station from my location" takes 125 impressions, 4 clicks and **3.2%** at position 7.4. So the demand is real and the snippet works; there is simply no city page carrying it at a rankable position.

### 5. mapsnearme — indexation, thin (36 clicks)

1,992 impressions, 4 clicks, 0.20% CTR, position 13.5. **153 pages earn impressions** — more than any other property — but that is **13 impressions per page over 28 days**. The site is indexed at scale and earns nothing per page, because individual business pages have no demand behind them yet. This is a directory waiting for listings nobody searches for; more pages will not fix it.

### 6. petrolpumpsnearme — indexation collapse (33 clicks, and falling)

2,342 impressions for the window, 14 clicks, but the window hides the event:

| Week | Impressions | Clicks | Avg position |
|---|---:|---:|---:|
| 21–27 Nov | 993 | 7 | 14.7 |
| 28 Nov – 4 Dec | 964 | 6 | 13.7 |
| 5–11 Dec | 342 | 1 | 17.4 |
| 12–18 Dec | **43** | **0** | 25.9 |

From 1–6 December it took 710 impressions and 2 clicks. From 8–18 December it took **90 impressions and 1 click**, and on 16 and 17 December it recorded zero. **One page earns impressions for the whole site.** Position moved from 14.7 to 25.9 and then the impressions stopped.

This started on 7–8 December, the day the December spam update ran (8–9 Dec 2026) and four days after the core update began. **I am not asserting a cause.** Three are possible and none is proven: the core update reclassified the pages, the spam update touched them, or something on the site changed. What is certain is that a site with 2,342 impressions in the window has 43 in its final week, and that this is eleven days old — well outside the settling zone.

### 7. cngpumpsnearme — ranking (32 clicks)

2,405 impressions, 16 clicks, 0.67% CTR, **position 13.6** — page 2. Two pages earn impressions: the homepage at 2,321 and Jaipur at 87, and the Jaipur page ranks 9.4 and still earns zero clicks on 87 impressions. The homepage is the whole site, and page 2 is where the click stops. Moving 13.6 to under 10 is the entire job.

### 8. issspotter — ranking (14 clicks)

687 impressions, 0 clicks, **position 65.5**, one page. It is shown on page 7. The queries are worth noting: the top ones are German — "aktuelle position der iss", "aktuelle position iss", "aktueller standort der iss". The site is being shown to a German-language audience it was not built for, at a position where it will never be clicked. This is not a snippet problem and no description will fix it.

### 9. restareanearme — snippet, and the most alarming number in the report (13 clicks)

2,553 impressions, 38 clicks, 1.49% CTR, position 5.2. Its impressions **fully recovered** from the core-update trough — 871 in the week to 27 November, 266, 230, then **1,186** in the week to 18 December. Its clicks did not:

| Period | Impressions | Clicks | CTR | Avg position |
|---|---:|---:|---:|---:|
| 21–27 Nov (pre-collapse) | 871 | 21 | 2.41% | 4.8 |
| 29 Nov – 11 Dec (trough) | 300 | 1 | 0.33% | 5.5 |
| 12–18 Dec (recovered) | 1,186 | 13 | **1.10%** | 5.5 |

**Impressions came back 36% above their pre-collapse level and the click rate halved at the same position.** This is the network's benchmark site — the one the 30 November audit said to copy, not redesign — and it is now earning 1.1% where it earned 2.4%. If that holds, the template is worth half what it was worth three weeks ago, and the "copy the restarea template" plan needs re-examining before it is rolled out anywhere else.

### 10. churchesnearme — snippet (10 clicks)

516 impressions, **0 clicks**, position 7.9, one page. Position 7.9 with zero clicks from 516 impressions is not a ranking problem — the page is on page 1. Query-level: "church distance from my location" takes 14 impressions at position 5.0 and earns nothing; "any church near my location" 2 impressions at 7.5. The queries are map-intent and the map pack answers them, exactly as with toiletsnearme and washroomsnearme.

**Two more with the same signature, outside the top ten:** banksnearme (255 impressions, 0 clicks, position 8.2) and protestsnearme (300 impressions, 0 clicks, position 7.8). Zero clicks from a page-1 position, three sites, 1,071 impressions — one pattern, not three coincidences.

## Monetisation calendar

Today is 21 December 2026. Every line has a start, an end, and a date after which the work stops paying. **No revenue is connected to this audit and no rupee value is placed on a click** — "how it earns" names the route, not a figure.

| Priority | What | Build window | Cash-out until | How it earns |
|---|---|---|---|---|
| **P1** | **petrolpumpsnearme indexation triage** — fetch the homepage and 3 city pages, confirm what Google is serving, check `robots.txt` and sitemap submission, request re-indexing on the 5 worst URLs | 22 – 31 Dec 2026 | 31 Mar 2027 | Restores 2,342 impressions and the fuel-affiliate and pump-listing surface. A site at 43 impressions a week earns nothing from any route. |
| **P1** | **washroomsnearme → toiletsnearme 301** (or re-scope to public showers, which nobody else in the portfolio covers) | 22 – 26 Dec 2026 | 30 Jun 2027 | Consolidates 5,766 impressions and 9 clicks onto the property that already ranks 6.9 for the shared query. Two sites splitting one query set is a tax paid every week. |
| **P1** | **toiletsnearme non-map query pages** — build 10 pages in the searcher's own words where no map pack answers: "Sulabh toilet charges", "public toilet in Delhi open at night", "toilet at New Delhi railway station", "pay and use toilet price" | 22 Dec 2026 – 9 Jan 2027 | 30 Jun 2027 | The only impression base in this network where a 1.5%+ CTR has been observed. City pages carry listing enquiries and local lead-gen; these pages add the demand the map pack cannot take. |
| **P2** | **restareanearme click-rate recovery** — re-audit the live title and description against what Search Console is serving, restore the first-forty-words answer block, add the price and open-hours line to the snippet | 5 – 16 Jan 2027 | 30 Jun 2027 | At its own pre-collapse 2.41%, the current 2,553 impressions are 62 clicks instead of 38 — 24 clicks a month from the network's best-converting page. Also decides whether the template is still worth copying. |
| **P2** | **evchargersnearme position 73 → top 30** — consolidate the 21 thin pages into 8 city pages with real charger counts, internal links from the homepage, and one page per network operator | 5 Jan – 28 Feb 2027 | 30 Sep 2027 | Charger affiliate and installer leads. 6,485 impressions already exist at a position nobody clicks; the demand is measured, the rank is the only blocker. |
| **P2** | **railwaystationnearme + cngpumpsnearme city pages** — one page earning impressions each today; build the 10 highest-demand cities on both | 12 Jan – 8 Feb 2027 | 31 Mar 2027 | Both already convert where they rank (railway 3.2% at position 7.4). Station pages carry local listing enquiries; CNG pages carry the fuel-purchase affiliate route. |
| **P3** | **digipincode indexation** — 3 pages of a 155k-page surface earn impressions. Diagnose with URL Inspection on 20 samples, then fix what is common to the 17 that fail | 1 Feb – 31 Mar 2027 | 31 Dec 2027 | The highest ceiling in the portfolio: 19 clicks from 355 impressions at 5.35%, the network's best CTR. Every indexed page is a pincode enquiry. This is the only line here that could change the network's shape. |
| **P3** | **mapsnearme** — 153 pages at 13 impressions each. One city done properly (real listings, hours, phone) instead of 153 thin pages | 1 Mar – 30 Apr 2027 | 31 Dec 2027 | Directory listing enquiries, once a page has demand behind it. Do not add pages before one city works. |
| **Park** | **issspotter** — position 65.5, one page, German-language demand the site was not built for | Revisit 1 Mar 2027 | — | Nothing until there is a reason to rank for German queries. |
| **Park** | **karvachauth** — off-season; 386 impressions at position 27.5 in December | Revisit 1 Oct 2027 | — | The annual spike is the only money here. Refresh two weeks before the 2027 date, not before. |

## The order I would do it in

**1. This week (22 – 28 December)**

- **petrolpumpsnearme triage.** A site losing 87% of its impressions in eleven days is the only thing in this audit that is actively getting worse. Nothing else on this list is urgent in the same way.
- **washroomsnearme 301 decision** — due 5 December, 16 days overdue, 20 minutes of work.
- **Delete the seven dead Search Console entries** (six unverified plus `demo-vmv.pages.dev`). Not traffic work; it stops the next audit wasting a section on them.

**2. Next two weeks (29 December – 11 January)**

- **toiletsnearme non-map query pages** — 10 pages, the largest single pot of money in the portfolio, and the only toiletsnearme fix the evidence still supports.
- **restareanearme click-rate recovery** — because it also answers whether the template the portfolio was going to copy is still worth copying.
- **Re-pull weeks 3 and 4 on 28 December** and check two things: whether the 12–18 December rise was settling, and whether washroomsnearme's 16–18 December collapse was real.

**3. Later, but dated**

- **5 Jan – 28 Feb 2027:** evchargersnearme ranking work. 125 clicks of the gap, blocked purely on position.
- **12 Jan – 8 Feb 2027:** railwaystationnearme and cngpumpsnearme city pages. 69 clicks of the gap between them, both already converting where they rank.
- **1 Feb – 31 Mar 2027:** digipincode indexation. The biggest ceiling, the least certain, and it needs the two months above to be quiet first.
- **1 Mar – 30 Apr 2027:** mapsnearme, one city done properly.

**4. Not at all**

- **No new sites.** 1,476 clicks of demand are already in the index, 71% of it on one property. Building a 79th site before converting the 78th is the definition of the mistake this audit exists to catch.
- **No traffic work on the 36 zero-impression properties.** They have no demand to defend.
- **No more title rewrites on toiletsnearme.** The 14 December audit exhausted them and this week's page-level data confirms why: at position 6.9 with 0.18% CTR on the homepage, the click is taken above the result. Rewriting a description cannot win it back.
- **No snippet work on issspotter.** Position 65.5 is not a description problem.
- **No roll-out of the restarea template until its own CTR is explained.** It halved at an unchanged position in the space of three weeks.

## Method and caveats

**Window.** 21 November – 18 December 2026, 28 days, ending today−3 (21 Dec − 3 = 18 Dec). Not today−2: Search Console keeps finalising the last two or three days, and a window ending 20 December would understate every site, largest sites most. The rule is in `audits/README.md`.

**Settlement, tested rather than assumed.** The previous window, 14 Nov – 11 Dec, was re-pulled today: **298 clicks / 81,596 impressions**, identical to what the 14 December audit recorded. Weeks 1–3 of the current window also reproduce the 14 December pull exactly. So the 298 → 290 comparison is like for like, and the fall is real. **The one place where settling could still be doing the talking is the final week:** 12–18 December ends on today−3, and its 63 clicks may rise. A rising total there would be settling, not growth, and the same caution applies to washroomsnearme's 16–18 December collapse.

**Property count.** 84 entries in the account: 78 `siteOwner` measured, 6 `siteUnverifiedUser` excluded by name and returning HTTP 403 (re-confirmed live today against one of them), 0 other. One owned property is a YouTube creator profile, not a website — it is in the table and labelled, so the network total reconciles. One property, `demo-vmv.pages.dev`, has been absent for three audits and is reported above rather than silently dropped.

**What is sampled.** Site totals are not sampled. Query and page rows are: Google returns the top rows by clicks, positions are averaged across devices and locations, and the query dimension here is capped at the top 10 by clicks. So "pages with impressions" is a lower bound on indexation, not a crawl count, and query shares are floors.

**What lagged.** Google Analytics is authorised and returned data: **550 sessions across 20 properties** in the same window (Toilets Near Me 289, EV Chargers Near Me 53, Digipincode Worker 42), against 553 sessions recorded on 14 December. GA4 sessions are not comparable with the 290 GSC clicks — sessions include direct, referral and repeat visits — so they are used as a sanity check only and are not in the table. The GA property list covers 20 of the 78 Search Console properties, so no network-wide session figure is asserted.

**What is missing.**

- **Revenue, affiliate clicks and backlinks are not connected.** No rupee value is placed on a click anywhere in this report.
- **Live titles and descriptions were not fetched.** The sandbox cannot reach `*.pages.dev`, so the restareanearme snippet diagnosis is inferred from CTR and position, not read off the page. That inference is why its fix is dated to January rather than done today.
- **The map-pack hypothesis is not yet measured.** The evidence for it is circumstantial but consistent: every site in the portfolio whose queries carry a local pack runs at 0.00–0.39% CTR at page-1 positions (toilets 0.27% at 6.9, washrooms 0.16% at 7.9, churches 0.00% at 7.9, banks 0.00% at 8.2, protests 0.00% at 7.8), while the sites whose queries have no map pack run at 1.49–5.35% (restarea 1.49% at 5.2, digipincode 5.35% at 7.8). Five of five against two of two is a pattern, not a proof. The test is the toiletsnearme full query pull described above, and it decides whether the 1,476-click gap is 1,476 or something much smaller.
- **No cause is asserted for petrolpumpsnearme.** Three candidates are named and none is proven. The measurement is certain; the explanation is not.

---

*Sources for the ranking context: Search Engine Journal, "Google's December 2026 Core Update Finishes Rolling Out", 18 December 2026 — https://www.searchenginejournal.com/google-december-2026-core-update-complete/602140/ ; Search Engine Land, "Google December 2026 core update rollout is now complete", 18 December 2026 — https://searchengineland.com/google-december-2026-core-update-rollout-is-now-complete-504537 . Every traffic figure above is from Google Search Console, pulled 21 December 2026 for the window 21 November – 18 December 2026, and is reproducible from `data.json` in this folder.*
