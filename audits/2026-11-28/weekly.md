# Weekly site audit — 28 November 2026

**Data window:** 31 October – 27 November 2026 (28 days, final data). **Source:** Google Search Console, 78 owned properties. **Pulled:** 28 November 2026, 02:55 IST.

## The headline

**199 clicks from 50,753 impressions across the network — a 0.39% click-through rate.**

The portfolio has demand. It is not converting demand into visits. At a 2% CTR the same impressions would be **1,015 clicks**, roughly 5× what we get today. Nothing else on this list is worth as much as fixing titles and descriptions.

## The table

| Site | Clicks | Impressions | CTR | Avg pos | Clicks lost vs 2% CTR |
|---|---:|---:|---:|---:|---:|
| toiletsnearme | 68 | 28,852 | 0.24% | 7.9 | 509 |
| evchargersnearme | 6 | 7,580 | 0.08% | 78.4 | 145 |
| petrolpumpsnearme | 13 | 3,739 | 0.35% | 16.8 | 61 |
| restareanearme | 55 | 3,637 | 1.51% | 5.8 | 17 |
| cngpumpsnearme | 22 | 2,710 | 0.81% | 10.0 | 32 |
| washroomsnearme | 1 | 1,589 | 0.06% | 8.3 | 30 |
| railwaystationnearme | 10 | 566 | 1.77% | 24.5 | 1 |
| floodsnearme | 4 | 374 | 1.07% | 8.7 | 3 |
| karvachauth | 4 | 333 | 1.20% | 26.3 | 2 |
| issspotter | 0 | 317 | 0.00% | 59.2 | 6 |
| digipincode | 5 | 185 | 2.70% | 6.8 | -1 |
| banksnearme | 1 | 160 | 0.62% | 11.1 | 2 |
| atmsnearme | 0 | 130 | 0.00% | 75.5 | 2 |
| churchesnearme | 1 | 118 | 0.85% | 10.4 | 1 |
| mapsnearme | 1 | 90 | 1.11% | 10.5 | 0 |

## What is actually wrong, site by site

### 1. toiletsnearme — the single biggest win in the portfolio
28,852 impressions at average position 7.9, and 0.24% CTR. Position 7.9 means the page is on page one for a lot of queries; 0.24% means almost nobody clicks it. This is a title-and-description problem, not a ranking problem. Fixing it to a 2% CTR is worth roughly **509 extra clicks a month** from traffic that already exists.

**Do:** rewrite the title pattern to lead with the city and the answer ("Public toilets near me in <city> — free, open now, mapped"), add the count of mapped toilets to the description, and ship a `dateModified` that actually changes.

### 2. evchargersnearme — a ranking problem, not a CTR problem
7,580 impressions at average position **78.4**. Being on page eight means the query set is broad and the pages are thin. No title fix helps here.

**Do:** cut the city page count down to the 15 cities with real charger density, add operator names, connector types and tariffs per city, and let the rest 404 into a state hub. Depth beats breadth at position 78.

### 3. washroomsnearme — best position, worst CTR
1,589 impressions at position 8.3 with a **0.06% CTR** — one click. At position 8 a well-titled page earns 1.5–3%. This is a pure snippet failure.

**Do:** same fix as toilets, plus schema (`LocalBusiness`/`Place`) so the result shows more than a blue link.

### 4. restareanearme — the template to copy
3,637 impressions at position 5.8 with **1.51% CTR**, the best in the network. Whatever title and description pattern this site uses is the pattern the other 77 should copy.

**Do:** extract this title format and apply it to toilets, washrooms and petrol pumps this week. This is a copy job, not a build.

### 5. petrolpumpsnearme — good position, weak click
3,739 impressions at 16.8 and 0.35% CTR. Fuel price queries are the highest-intent traffic in the portfolio and they are being wasted.

**Do:** ship "Petrol price in <city> today — <₹ figure>, <date>" as the title, refreshed daily. The number in the title is the whole click.

### 6. digipincode — 155,000 pages earning 185 impressions
5 clicks from 185 impressions on a site with 155,000 generated pages. That is an indexation failure, not a content one.

**Do:** audit indexed share in Search Console, kill the thinnest 80% of pages, and consolidate onto district-level pages. This is a December project, not a weekly fix.

### 7. cngpumpsnearme and railwaystationnearme — keep doing what you are doing
2,710 impressions at 10.0 and 0.81% CTR; 566 at 24.5 and 1.77%. Both are small, clean and improving. No intervention this week.

### 8. The long tail is dead weight
Of 78 properties, 64 have under 100 impressions in 28 days. They are not broken, they are just not found. Do not spend build time on them; spend it on the six above.

## Monetisation calendar — when to build, when to cash out

Each row has a build window and a cash-out window. A page built after its window is worth building for next year instead; a page not monetised by its cash-out date earned nothing.

| Priority | What | Build window | Cash-out until | How it earns |
|---|---|---|---|---|
| 1 | Title/description rewrite: toilets, washrooms, petrol pumps, rest areas | 29 Nov – 3 Dec 2026 | 30 Jun 2027 | Local listing sponsorship on mapsnearme once CTR is up; the traffic is the product |
| 2 | EV city-page rebuild (15 cities, depth not breadth) | 4 – 18 Dec 2026 | 31 Mar 2027 | Charger-installer lead gen, Rs 500–2,000 a lead |
| 3 | Petrol price page daily-refresh template | 29 Nov – 6 Dec 2026 | 31 Mar 2027 | Fuel-card affiliate; the highest-intent query set in the network |
| 4 | digipincode indexation cut and consolidation | 1 – 20 Dec 2026 | 30 Sep 2027 | Bulk pincode lookup API for logistics firms; needs a clean index first |
| 5 | restareanearme title pattern rolled out network-wide | 29 Nov – 3 Dec 2026 | ongoing | Indirect: lifts every site's click base at once |
| 6 | Deals niche seed (Black Friday price post-mortem) | Jan – Nov 2027, collect from now | Nov 2027 | Affiliate; needs 12 months of price history before the first post |

## The order I would do it in

1. **This week:** the title rewrite on four sites. No build, no deploy risk, biggest single return.
2. **Next two weeks:** the petrol price daily template and the EV city cut.
3. **December:** the digipincode consolidation, because it is the only structural fix that changes the ceiling.
4. **Never this month:** new site builds for the long tail. Fix the demand already in hand.

## Method and caveats

- Data is Search Console's 28-day window ending 27 November 2026, all 78 owned properties, `dimensions: []` totals per property.
- "Clicks lost vs 2% CTR" is this report's own arithmetic — impressions × 0.02 minus actual clicks. It is a planning figure, not a forecast.
- Search Console lags 2–3 days and its query set is sampled. Treat position as directional.
- Analytics, revenue and link data are not in this report. Engagement and revenue columns stay empty until GA4 is joined to this table in a later run.
