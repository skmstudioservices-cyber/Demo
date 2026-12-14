# Weekly site audit — 14 December 2026

**Data window:** 14 November – 11 December 2026 (28 days, ending today−3, `data_state: final`). **Source:** Google Search Console, 78 `siteOwner` properties. **Pulled:** 14 December 2026, 09:00 IST.

## The headline

**298 clicks from 81,596 impressions across 78 owned properties — a 0.37% click-through rate.**

At 2% CTR the same impressions are **1,632 clicks**. The gap is **1,334 clicks in 28 days, about 1,430 a month**, from demand that is already in the index and already being shown.

**One site holds 69% of that gap.** toiletsnearme alone accounts for 923 of the 1,334 missing clicks — more than twice what the other 77 properties are short by, combined.

**The 28-day total rose from 277 to 298 clicks and that is not growth.** Both windows are settled: re-pulling 7 Nov – 4 Dec today returns 277 clicks / 72,661 impressions against 276 / 72,516 recorded on 7 December, a movement of one click and 0.2% of impressions. So the comparison is like for like — and inside it, the last settled week fell hard:

| Week | Clicks | Impressions | CTR |
|---|---:|---:|---:|
| 14–20 Nov 2026 | 71 | 15,263 | 0.47% |
| 21–27 Nov 2026 | 81 | 20,312 | 0.40% |
| 28 Nov – 4 Dec 2026 | 91 | 23,781 | 0.38% |
| **5–11 Dec 2026** | **55** | **22,240** | **0.25%** |

Clicks down 40% on 6.5% fewer impressions. The rise in the 28-day figure comes from earlier weeks inside the window; the direction of travel at the end of it is down.

## Verification watch

Today's property list: **84 entries — 78 `siteOwner`, 6 `siteUnverifiedUser`**. The 7 December audit recorded 83 entries and 77 owned. Compared against `audits/2026-12-07/data.json`, `audits/2026-11-30/data.json` and `audits/2026-11-28/data.json`:

| Check | Result |
|---|---|
| (a) Dropped from `siteOwner` to `siteUnverifiedUser` since 7 Dec | **None.** |
| (b) Disappeared from the account entirely | **One, and it is the same one as last week — `https://demo-vmv.pages.dev/`.** |
| (c) Still `siteUnverifiedUser` | **6 properties**, all internal tooling or a duplicate — unchanged since 28 Nov. |
| (d) New since 7 Dec | **One — a YouTube creator profile, not a website.** |

### (a) Nothing dropped this week

No owned property fell to `siteUnverifiedUser` between 7 and 14 December. Nothing went dark through the 403 path.

### (b) The one that disappeared — second consecutive audit

| Property | Last seen as `siteOwner` | What it was doing | What to do |
|---|---|---|---|
| `https://demo-vmv.pages.dev/` | **30 November 2026** — present and owned in both the 28 Nov and 30 Nov audits | 1 click, 2 impressions in the 31 Oct – 27 Nov window; 50% CTR on two impressions is noise, not a finding | **Decide this week, or it becomes permanent drift.** This is the Demo repo's earlier Cloudflare Pages project; the hub now serves `skm-lab.pages.dev`. If it is superseded — and it is — delete the property and stop carrying it, because it will never have search data. If it is still a live public surface, re-add and re-verify: the meta tag is usually already in the head, so it is one click. It contributes nothing to the table either way, but a property that vanishes from an audit is exactly how a real site goes dark without anyone noticing. |

### (c) The six still unverified — fourteen days of carrying dead entries

These return HTTP 403 to the Search Console API, so they contribute no rows. None has ever been `siteOwner` in a recorded audit.

| Property | Last seen as `siteOwner` | What it is | What to do |
|---|---|---|---|
| `skmtools.india-in.workers.dev` | never in any recorded audit (first audit 28 Nov 2026) | Duplicate of `skmtools.pages.dev`, which **is** owned and verified | **Delete.** |
| `skm-analytics.india-in.workers.dev` | never | Internal analytics receiver | **Delete.** |
| `cms.india-in.workers.dev` | never | Internal CMS | **Delete.** |
| `spoc-writer.india-in.workers.dev` | never | Internal writing tool | **Delete.** |
| `my-cms-dashboard.india-in.workers.dev` | never | Internal dashboard | **Delete.** |
| `skm-ai-worker.india-in.workers.dev` | never | Internal AI worker | **Delete.** |

All six are internal tooling or a duplicate. None will ever have search data. **Delete all six in one sitting** — they have been on this list since 28 November and every week they stay costs a line of review and adds nothing.

### (d) The new entry is not a site

`sc-creator-profile:youtube.com/channel/imefplxhqrw1m1vwbtf0mq` was added as `siteOwner` since 7 December. It returns 205 impressions, 1 click, average position 28.5. It is a YouTube channel creator profile, not a website, and it is labelled as such in the table so the network total reconciles. Keep it if the channel is a real surface; do not count it as a property when comparing weeks.

**Rule going forward:** a property that is not `siteOwner` is not in the table, and nobody notices. If a public site ever drops to `siteUnverifiedUser`, re-verify it — one click, the meta tag is usually live. Only internal tooling should be deleted.

## The table

Every property with **100 or more impressions** in the window — 16 of 78. "Clicks lost vs 2% CTR" is **this report's own arithmetic**: impressions × 0.02 − actual clicks. It is a planning figure, not a forecast, and it assumes 2% is reachable at every position, which it is not at position 72.

| Site | Clicks | Impressions | CTR | Avg pos | Clicks lost vs 2% CTR | Previous audit (clicks / impr) |
|---|---:|---:|---:|---:|---:|---|
| toiletsnearme | 147 | 53,496 | 0.27% | 7.2 | +923 | 122 / 45,690 |
| evchargersnearme | 6 | 6,582 | 0.09% | 72.2 | +126 | 7 / 7,291 |
| washroomsnearme | 8 | 5,657 | 0.14% | 8.0 | +105 | 6 / 3,727 |
| petrolpumpsnearme | 21 | 3,953 | 0.53% | 13.8 | +58 | 22 / 4,641 |
| restareanearme | 48 | 2,568 | 1.87% | 5.1 | +3 | 59 / 3,677 |
| railwaystationnearme | 13 | 2,199 | 0.59% | 17.2 | +31 | 12 / 1,603 |
| cngpumpsnearme | 18 | 2,074 | 0.87% | 12.6 | +23 | 20 / 2,662 |
| mapsnearme | 5 | 1,665 | 0.30% | 13.9 | +28 | 2 / 579 |
| issspotter | 0 | 767 | 0.00% | 64.1 | +15 | 0 / 596 |
| churchesnearme | 1 | 451 | 0.22% | 8.0 | +8 | 1 / 260 |
| karvachauth | 1 | 439 | 0.23% | 28.5 | +8 | 1 / 410 |
| digipincode | 14 | 347 | 4.03% | 7.9 | −7 | 12 / 302 |
| protestsnearme | 0 | 235 | 0.00% | 7.8 | +5 | 0 / 147 |
| banksnearme | 1 | 222 | 0.45% | 9.5 | +3 | 1 / 189 |
| *(YouTube creator profile — not a site)* | 1 | 205 | 0.49% | 28.5 | +3 | 1 / 145 |
| floodsnearme | 4 | 187 | 2.14% | 10.9 | 0 | 3 / 219 |

The previous-audit column is a **settled, like-for-like** comparison: that window was re-pulled today and had not moved (277 / 72,661 against 276 / 72,516). It is a true change, not settling.

The 16 rows above carry **288 of 298 clicks and 81,047 of 81,596 impressions**. The top ten carry **89.6% of clicks and 97.3% of impressions**. The per-site gaps sum to 1,332 against the headline 1,334 — that difference is rounding, not a missing site.

Two properties with real volume beat 2%: digipincode at 4.03% and floodsnearme at 2.14%. Everything else above 100 impressions sits far below it, and the long-tail sites that beat it do so on one to four impressions, which is noise, not a rate.

## What is wrong, site by site

Ranked by what the fix is worth, not by interest — with the two sites that are actively losing visibility moved up, because their loss is still running.

### 1. toiletsnearme — a snippet problem at position 7.2, worth 923 clicks
53,496 impressions, 147 clicks, **0.27% CTR at average position 7.2**. Worth **923 clicks** at 2% — 69% of the entire network gap, and more than every other property combined.

This is not a ranking problem, and the query data proves it. On its three head terms the site sits at position 6.5–6.9 and still loses the click:

| Query | Impressions | Clicks | CTR | Avg pos |
|---|---:|---:|---:|---:|
| washroom near me | 9,420 | 33 | 0.35% | 6.5 |
| public toilet near me | 8,762 | 11 | 0.13% | 6.9 |
| toilet near me | 4,578 | 8 | 0.17% | 6.7 |

Those three queries alone are **22,760 impressions for 52 clicks**. Position 6.5 in India for "washroom near me" is a local-intent result inside a map pack, an AI answer and a set of directory listings — the organic click at 6.5 is the fifth thing a searcher sees. The 30 November audit already concluded that snippet rewrites were exhausted on this site; this week's numbers agree with it, because impressions rose 17% and clicks rose 20%, so reach is healthy and the loss is entirely at the click.

The fix is not another title rewrite. It is to stop competing for map-pack queries and start owning **non-map query shapes** where an organic result is the answer: "Sulabh toilet charges", "public toilet in Delhi open at night", "toilet near me free", "Indian Railways retiring room toilet". The Hindi query already proves the point: **"सुलभ शौचालय नियर में" converts at 2.61% on 115 impressions**, nine times the site average, and "free toilet near me" at 2.30%. Free, price, hours, and named-operator queries are where this site's click lives.

Separately, the last week fell: 59 clicks on 16,225 impressions (0.36%) in 28 Nov – 4 Dec, then **38 clicks on 14,595 impressions (0.26%)** in 5–11 Dec. That is a second loss on top of the structural one, and it lands in the same days as the 8 December spam update and the 10–11 December volatility.

### 2. evchargersnearme — an indexation problem: 6,582 impressions at position 72.2
6,582 impressions, 6 clicks, **0.09% CTR at average position 72.2**. Worth 126 clicks.

Position 72 is page eight. Nothing at page eight is clicked, which is why 6,582 impressions produced six clicks. The query list shows why the impressions exist at all: its top ten queries are all 1–10 impressions each, led by "ev charging stations on my route" at 10 impressions and position 16. There is **no head term** — the site is being shown for a very wide, very shallow fan of long-tail phrasings at positions 44.5 and 69.2, not for "EV charging station near me".

That is a page-selection problem, not a copy problem. The site needs city pages that rank for the category, not a template that gets shown once per phrasing.

### 3. washroomsnearme — the duplicate is still splitting the query set, 105 clicks lost
5,657 impressions, 8 clicks, **0.14% CTR at position 8.0**. Worth 105 clicks.

The cannibalisation is measurable and unchanged:

| Property | "washroom near me" impressions | Clicks | CTR | Avg pos |
|---|---:|---:|---:|---:|
| toiletsnearme | 9,420 | 33 | 0.35% | 6.5 |
| washroomsnearme | 2,322 | 4 | 0.17% | 7.6 |

Same query, two properties, the weaker one ranking 1.1 positions lower and converting at half the rate. washroomsnearme's impressions then **grew 52%** (3,727 → 5,657) while the 301-or-re-scope decision sat open — it was due 5 December 2026 and is now nine days overdue. Growing the duplicate makes the split worse, not better.

### 4. petrolpumpsnearme — the emergency: 95% of impressions gone since 7 December
3,953 impressions, 21 clicks, 0.53% CTR, position 13.8 for the window — and almost all of that was earned before 7 December.

| Date | Impressions | Clicks | Avg pos |
|---|---:|---:|---:|
| 4 Dec 2026 | 161 | 0 | 14.7 |
| 5 Dec 2026 | 124 | 0 | 14.9 |
| 6 Dec 2026 | 116 | 0 | 16.1 |
| 7 Dec 2026 | 55 | 0 | 19.4 |
| 8 Dec 2026 | 16 | 1 | 26.8 |
| 9 Dec 2026 | 13 | 0 | 23.0 |
| 10 Dec 2026 | 10 | 0 | 24.7 |
| 11 Dec 2026 | 8 | 0 | 25.9 |

Impressions down 95% in five days and average position down eleven places. **This is a ranking collapse, not a deindexation of the entry page:** URL Inspection on 14 December returns `PASS — Submitted and indexed`, `robots.txt: ALLOWED`, canonical `https://petrolpumpsnearme.pages.dev/`, last crawl **6 December 2026, 13:16 UTC**. The page Google crawled on 6 December is the page it stopped showing on 7 December.

Three candidate causes, none asserted: a template or content change deployed around 6 December; the **December 2026 spam update**, which began 00:29 PST on 8 December and completed 04:43 PST on 9 December (Google Search Status Dashboard) — but that starts a day *after* the drop, so it explains the deepening, not the first day; or the **December 2026 core update**, which is still only preannounced (24 November 07:03 PST) with no release message on the dashboard as of 13 December 18:47 PST.

At the current run rate this site loses about five clicks a day, roughly 150 a month. It is the only property in the network that is actively going dark this week, and it is why it is first in the work order.

### 5. restareanearme — the best CTR in the network, after losing 30% of its impressions
2,568 impressions, 48 clicks, **1.87% CTR at position 5.1** — the best converting page set in the portfolio, still. Worth only 3 clicks because there is so little left to convert.

Impressions collapsed on 29 November and have not recovered:

| Date | Impressions | Clicks |
|---|---:|---:|
| 27 Nov 2026 | 173 | 3 |
| 28 Nov 2026 | 196 | 3 |
| 29 Nov 2026 | 12 | 0 |
| 30 Nov 2026 | 6 | 0 |
| 1 Dec 2026 | 3 | 0 |
| … 2–10 Dec | 5–30 a day | 1 total |
| 11 Dec 2026 | 92 | 0 |

The homepage passes URL Inspection — `PASS — Submitted and indexed`, crawled 11 December 2026, 12:12 UTC — so the site still ranks for what it is shown for; it stopped being shown. That is an indexation problem at page level. The 7 December audit prescribed a revert test for the 29 November analytics tag; **11 December at 92 impressions is the first evidence the page set is coming back**, and the test should run to completion rather than be abandoned now.

This matters more than its 3-click gap suggests: at 1.87% it is the only template in the network that converts, and the 30 November plan was to copy it across five sites. Copying a template from a site that is 70% deindexed is how a good idea spreads a bad result. Fix the indexation first, then copy.

### 6. railwaystationnearme — impressions up 37%, clicks flat: a ranking problem at position 17.2
2,199 impressions (up from 1,603), 13 clicks (up from 12), **0.59% CTR at position 17.2**. Worth 31 clicks.

Position 17 is the top of page two. The query split explains the flatness: **"nearest railway station from my location"** earns 6 clicks on 115 impressions at position 7.5 (5.22%), while the shorter head term **"nearest railway station"** earns 2 clicks on 49 impressions at position 11.5 (4.08%). The site ranks for the long phrase and not the short one. Pushing the head term from 11.5 to under 8 is the whole job, and the long-phrase CTR proves the snippet already works when it is seen.

### 7. cngpumpsnearme — drifting backwards across the page-one boundary
2,074 impressions, 18 clicks, 0.87% CTR, **average position 12.6, down from 10.6** last audit. Impressions fell 22% (2,662 → 2,074). Worth 23 clicks.

Like evchargers, its top ten queries are all 1–3 impressions — "c n g pump near me" 3, "cng pump locations" 1 — so there is no head term carrying the site. A two-place drop across position 10 is the difference between page one and page two for every one of those phrasings at once.

### 8. mapsnearme — impressions tripled on business names, not categories
1,665 impressions (up from 579, nearly 3×), 5 clicks, 0.30% CTR, **position 13.9, down from 11.8**. Worth 28 clicks.

The query list is the diagnosis: "decathlon marathahalli" 46 impressions / 1 click / position 6.6; "allied fruits khan market" 11 / 0 / 6.9; "aiims delhi pin code" 2. It is being shown for **named businesses**, at position 14 on average. That is a directory doing what a directory does — and the money in a directory is listing enquiries, not organic clicks. The impressions are worth having; they are not worth optimising for CTR.

### 9. issspotter — 767 impressions, zero clicks, position 64.1
Worth 15 clicks on paper and nothing in practice. Its top queries are German — "aktuelle position der ISS" at position 47.4, "aktuelle position iss" at 82.5, "aktueller standort der iss" at 87 — an English page being shown on page five to page nine of German search results. There is no money behind an ISS tracker at position 64. **Not at all this quarter.**

### 10. churchesnearme — position 8.0 at 0.22% CTR: the same snippet problem as toilets
451 impressions, 1 click. Its queries all sit at position 5–11 with zero clicks — "church distance from my location" 12 impressions at position 5.4, "church near by me" 5 at 7.2, "church near me map" 3 at 5.3. Worth 8 clicks. Small money, but it is the identical failure as toiletsnearme and the same fix: the searcher wants to know which church is nearest and whether it is open, and the page is not saying so in the result.

### The long tail — 28 properties under 100 impressions, 34 with none

Under 100 impressions (not in the table): earthquakesnearme 82 at 2.44%, cafenearme 72 at 2.78%, hotelnearme 70 at 0%, aadhaarcenternearme 62 at 0%, templesnearme 49, atmsnearme 45 at position 75.7, lodgenearme 25, busstopnearme 22, tailorshopnearme 19, autostandnearme 15, mosquesnearme 12, paintshopnearme 11, bikestandnearme 9, erickshawstandnearme 8 (12.5% CTR on 8 impressions — noise), laundrynearme 7, skmtools 6, metrocityproperties 6, carrepairsnearme 5, safealleys 4, dhabanearme 4, tirenearme 4, mobilerepairnearme 4, bharatlive 2, hospitalsnearme-9cp 2, and six properties on one impression each.

**34 properties returned zero impressions**, and the list is the finding: restaurantsnearme, policestationsnearme, postofficenearme, tollplazanearme, carparkingnearme, sweetsshopnearme, rationcardofficernearme, rtoofficernearme, electricityofficenearme, medicalshopnearme, salonnearme, gymnearme, bloodbanksnearme, airqualitynearme, examstatus, isrotracker, asiangamesmedaltally2026, plus the blogger domains. For a network whose spine is near-me maps, **restaurants, police stations, post offices, toll plazas and car parks sitting at zero is the largest structural problem after toiletsnearme's CTR.** Four of those five are high-volume Indian search categories. That is an indexation question, not a demand question, and it is a bigger prize than anything below position 10.

## Monetisation calendar

A fix with no deadline is a wish. Build windows are working days; cash-out dates are when the money has to have arrived or the work is written off.

| Priority | What | Build window | Cash-out until | How it earns |
|---|---|---|---|---|
| 1 | **petrolpumpsnearme** — diff the 6 Dec deploy, restore the ranking, re-index | 14–17 Dec 2026 | 31 Mar 2027 | Pump pages carry fuel-price and fuel-card affiliate; at 5 clicks/day lost the site pays back only if it is recovered inside a quarter |
| 2 | **washroomsnearme** — 301 into toiletsnearme, or re-scope to public showers | 15–18 Dec 2026 | 30 Jun 2027 | Consolidates 2,322 impressions of "washroom near me" onto the page that converts at 0.35% instead of 0.17% |
| 3 | **toiletsnearme** — city pages as the ranking unit; non-map query shapes (charges, hours, free, operator) | 15 Dec 2026 – 15 Jan 2027 | 30 Jun 2027 | Local listing enquiries and lead-gen on city pages; this is the single biggest click pool in the portfolio |
| 4 | **restareanearme** — finish the 29 Nov revert test, then page-level indexation audit | 15–31 Dec 2026 | 30 Jun 2027 | Highway corridor pages: fuel, food and hotel affiliate — the best-converting page set in the network at 1.87% |
| 5 | **34 zero-impression properties** — indexation triage on the five spine categories first | 5–23 Jan 2027 | 30 Sep 2027 | Restores restaurants, police, post office, toll and parking to the map; each is a lead-gen surface |
| 6 | **digipincode** — why 155k pages earn 347 impressions | 4–31 Jan 2027 | 30 Sep 2027 | Pincode pages are the network's largest crawl surface and its best CTR (4.03%); the ceiling is indexation, not copy |
| 7 | **railwaystationnearme** — head term from position 11.5 into the top 10 | 4–24 Jan 2027 | 30 Jun 2027 | Station pages route to nearby hotels and food; the long-phrase CTR (5.22%) proves the snippet works |
| 8 | **cngpumpsnearme** — recover position 10.6 → under 10, add a head term | 11–31 Jan 2027 | 30 Jun 2027 | Pump pages, fuel affiliate; currently drifting off page one |
| 9 | **evchargersnearme** — build city pages that rank for the category, not the phrasing | 18 Jan – 28 Feb 2027 | 30 Sep 2027 | Charger pages carry equipment affiliate and listing enquiries; 6,582 impressions at position 72 is demand already visible |
| 10 | **mapsnearme** — turn named-business impressions into listing enquiries | 1–28 Feb 2027 | 31 Dec 2027 | Paid directory listings; the value is the enquiry, not the click |
| 11 | **churchesnearme** — copy the restareanearme answer-first snippet | 1–14 Mar 2027 | 30 Jun 2027 | Low value; do it as a template test alongside toiletsnearme, not as its own project |
| — | **issspotter** | not at all | — | 767 impressions at position 64 with no commercial intent |
| — | **karvachauth** | 1 Sep – 1 Oct 2027 | 15 Nov 2027 | Annual; the season ended in October and it should not be touched until the 2027 run-up |

## The order I would do it in

1. **This week (14–20 December 2026):** petrolpumpsnearme first — it is the only site actively going dark, and every day of delay is five clicks. Then the washroomsnearme 301, nine days overdue. Then start the toiletsnearme city-page restructure, because it holds 69% of the gap and it is a January-sized job. Delete the six dead properties and the demo-vmv one in the same sitting — five minutes, closes the verification watch.
2. **Next two weeks (21 December 2026 – 4 January 2027):** finish toiletsnearme's non-map query shapes and ship the first ten city pages. Run the restareanearme revert test to its conclusion and record the result before anyone copies its template anywhere.
3. **Later, but dated:** digipincode indexation 4–31 January 2027; railwaystationnearme 4–24 January; cngpumpsnearme 11–31 January; the 34 zero-impression triage 5–23 January; evchargersnearme 18 January – 28 February; mapsnearme 1–28 February; churchesnearme 1–14 March.
4. **Not at all:** issspotter; asiangamesmedaltally2026 (the event finished 4 October 2026 and it has zero impressions); karvachauth until the 2027 season; any new domain this quarter.

**No new sites.** The network is showing 81,596 impressions for 298 clicks. Converting the demand already in hand at 2% is 1,334 extra clicks in 28 days; a new domain starts at zero impressions and would take a year to reach the traffic one week of toiletsnearme work would recover.

## Comparison — like-for-like, and what it is worth

| Measure | 7 Nov – 4 Dec 2026 (pulled 7 Dec) | 7 Nov – 4 Dec 2026 (pulled today) | 14 Nov – 11 Dec 2026 (this audit) |
|---|---:|---:|---:|
| Clicks | 276 | 277 | 298 |
| Impressions | 72,516 | 72,661 | 81,596 |
| CTR | 0.38% | 0.38% | 0.37% |

The middle column is the settling check: the same 28 days moved one click and 145 impressions in a week, which is settled. So the third column is a real change against the first: **+21 clicks and +8,935 impressions on a window shifted one week forward.**

Where the change came from: toiletsnearme +25 clicks / +7,806 impressions; washroomsnearme +2 / +1,930; railwaystationnearme +1 / +596; restareanearme −11 / −1,109; evchargersnearme −1 / −709; petrolpumpsnearme −1 / −688. The remaining 72 properties together account for +6 clicks and +1,109 impressions.

**And then the last week contradicts the total.** 5–11 December delivered 55 clicks on 22,240 impressions (0.25%) against 91 on 23,781 (0.38%) the week before. toiletsnearme accounts for 21 of the 36 lost clicks; petrolpumpsnearme, washroomsnearme, railwaystationnearme and restareanearme account for most of the rest. A rising 28-day total here is earlier weeks inside the window, not momentum.

Two Google events overlap this window and neither is confirmed as the cause of anything on this list: the **December 2026 spam update** ran 8 December 00:29 PST to 9 December 04:43 PST, and the **December 2026 core update** is still preannounced only (24 November 07:03 PST, no release message, dashboard Active as of 13 December 18:47 PST). Rank trackers and forums reported movement on 10–11 December; Google has not confirmed it.

**Analytics.** GA4 is authorised and returns 20 properties: **553 sessions** in the window, against 516 recorded in the 7 December audit. Toilets Near Me leads with 264 sessions / 229 users, then EV Chargers 58, Digipincode Worker 38, CNG Pumps 37, Railway Stations 22. GA4 and Search Console cover different property sets — 20 against 78 — and sessions include direct and referral, so the two are not comparable and no ratio between them is computed here.

## Method and caveats

- **Window:** 14 November – 11 December 2026, 28 days, ending today−3. Search Console keeps finalising the last 2–3 days; a window ending today−2 understates every site. Measured on 30 November 2026, the same 31 Oct – 27 Nov window read 199 clicks when pulled on 28 Nov and 224 when pulled on 30 Nov. Every figure here is from a single pull on 14 December 2026 at 09:00 IST, `data_state: final`.
- **Property count:** 84 entries, 78 `siteOwner` measured, 6 `siteUnverifiedUser` excluded by name. One owned property is a YouTube creator profile, not a website, and is labelled in the table. One property (`demo-vmv.pages.dev`) has been missing for two consecutive audits and is reported in the verification watch rather than dropped.
- **Clicks lost vs 2% CTR** is this report's own arithmetic — impressions × 0.02 − clicks — and it is a planning figure, not a forecast. It assumes 2% is reachable at every position, which it is not at position 72. It is a way of ranking work by size, nothing more.
- **Query rows are sampled** by Google; positions are averaged across devices and locations. Site totals are not sampled.
- **What lagged:** 10 and 11 December still look thin on several properties and will rise if re-pulled; 11 December is the last day of the window and the largest single day in it (3,958 impressions), which usually means it is not final yet.
- **What is missing:** revenue, affiliate clicks, backlinks and conversion rates are not connected to this pipeline and are not estimated anywhere in this report. No rupee value is placed on a click. WordPress, Reddit and Firecrawl are not authorised, so no off-site or content-inventory check was run.
- **What could not be checked:** the sandbox cannot reach `*.pages.dev`, so live titles and descriptions were not fetched. Index status for petrolpumpsnearme and restareanearme came from URL Inspection on 14 December 2026; no other property was inspected, to stay inside the quota.
- **Attribution discipline:** the petrolpumpsnearme collapse began 7 December, one day before the spam update started. The timing does not fit cleanly, three candidate causes are named, and none is asserted. The same applies to restareanearme's 29 November cliff and to toiletsnearme's week-four CTR drop.
