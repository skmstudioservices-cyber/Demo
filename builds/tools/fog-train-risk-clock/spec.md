# Build spec — Fog Train Risk Clock

**Concept:** Fog-season train cancellation tracker (Newsjack Pipeline card, 41/45, T2, SHIP NOW, due 29 Nov 2026)
**Type:** tool — a checker that computes a risk score and a decision deadline
**Slug:** `fog-train-risk-clock`
**Target site:** railwaystationnearme
**Target path:** `/fog-train-cancellation-risk/`
**Built:** 2026-11-29 · **Publish by:** 2026-12-01 · **Hard stop:** 2027-02-28 (the declared fog window)

## Why this shape, not the card's literal shape

The card asked for a per-train cancellation list rebuilt daily. Railway cancellation notices are published zone by zone as PDFs and press notes, change weekly, and go stale in a day — the card's own body says so. A page that is wrong about a train is worse than no page.

So the build splits the problem:

- **The volatile part** (which train is cancelled today) is a dated table of the 25 Delhi division trains in the opening order, clearly stamped 28 Nov 2026 and clearly labelled as the opening position.
- **The stable part** (should I trust this train, and when must I decide) is a model computed from four published inputs that do not change hourly. That is what the page is for, and it is what earns the link.

## Page structure

1. **Masthead** — kicker `railwaystationnearme · fog season 2026–27`; H1 "Will your train run? Score it before you leave for the station."; a freshness stamp carrying both source dates (railway orders read 28 Nov 2026, IMD warning issued 28 Nov 2026, season 1 Dec 2026 → 28 Feb 2027). The stamp sits in the masthead, not the footer.
2. **Four stat tiles** — 25 Delhi division trains; 58 across five divisions; 2–8 h delay already being reported; live count of days left in the fog window.
3. **The calculator** — date, departure hour, IMD sub-division, list status → score /100, band, plain-English verdict, a four-row weight breakdown with bars, and the act-by time.
4. **The weights table** — every input, its maximum points, how points are earned, and its source. This is the section that makes the page quotable: a journalist can lift the model in one line.
5. **IMD warning table** — five sub-divisions × seven days, as issued 28 Nov 2026.
6. **The 25 cancelled trains** — two-column train-number table with the short-terminated 64481 called out.
7. **Band cards** — what to do at low / moderate / high / very high.
8. **Sources** — every figure, with publication and date.
9. **Footer** — "a model, not a railway notice", plus NTES and 139.

## The model (this is the asset)

| Input | Max points | Rule | Source |
|---|---|---|---|
| Season window | 35 | 35 inside 1 Dec 2026 – 28 Feb 2027; 18 in the 7 days either side; 0 otherwise | Northern Railway order, 27 Nov 2026 |
| IMD fog warning | 30 | 30 on a warned day for the sub-division; 15 the day either side; 0 with none | IMD sub-division warnings, 28 Nov 2026 |
| Departure hour | 20 | 20 for 04:00–08:59; 14 for 21:00–03:59; 7 for 09:00–13:59; 3 after 14:00 | IMD: fog in night and morning hours, 28 Nov 2026 |
| List status | 15 | 15 on a published list; 7 not checked; 0 checked and not listed | Zone notices, 26–28 Nov 2026 |

**Bands:** 0–24 low · 25–49 moderate · 50–74 high · 75–100 very high.
**Act-by rule:** score ≥ 50 → decide 24 h before departure; 25–49 → 12 h; < 25 → 3 h.

**Worked sample (the one in the reply):** 1 December 2026, 06:30 departure, Haryana/Chandigarh/Delhi, list not checked.
35 (season) + 30 (dense fog warned on 1 Dec) + 20 (06:30 is peak fog hour) + 7 (not checked) = **92 → very high**; decide by 30 Nov 2026, 06:30.

## Data table and sources

| Column | Value used | Source | Date |
|---|---|---|---|
| Delhi division trains cancelled | 25, 1 Dec 2026 – 28 Feb 2027 | Northern Railway order via Dainik Jagran | 28 Nov 2026 |
| Train numbers and pairs | 25 rows (54057/54058 … 64482) | Dainik Jagran, Amar Ujala, Udaipur Kiran | 28 Nov 2026 |
| Other divisions | Firozpur 12 (2 partial), Moradabad 10, Ambala 9, Jammu 2 | Dainik Jagran | 28 Nov 2026 |
| National cancellations | 20 fully cancelled, ~26 trips cut | News18 Hindi (ECR CPRO Saraswati Chandra) | 28 Nov 2026 |
| Chandigarh routes | 20 cancelled, 2 curtailed | The Times of India | 19 Nov 2026 |
| Observed delay | 2 to 8 hours | Dainik Jagran | 28 Nov 2026 |
| IMD fog days | Hry/Chd/Delhi and Punjab 28 Nov–1 Dec; East and West UP 28–29 Nov; HP 28 Nov–1 Dec; none 2–4 Dec | IMD sub-division warnings | 28 Nov 2026 |
| Fog timing | night and early morning | IMD impact note | 28 Nov 2026 |

## Copy blocks

- **Headline:** Will your train run? Score it before you leave for the station.
- **Subhead:** Northern Railway has cancelled 25 Delhi division trains from 1 December 2026 to 28 February 2027. Nationally, 20 trains are fully cancelled and about 26 have had trips cut. This clock scores your own train from the published orders, the IMD fog warning and your departure hour — then tells you the time by which you must decide.
- **Quotable line (the one a journalist lifts):** "Fog does not cancel trains at random: it cancels the ones that leave between 4 am and 9 am, on days IMD has warned, inside a window the railway has already declared. Score those three things and you know your odds before the platform board does."
- **CTA:** Check your train on NTES, then score it here. If the score is 50 or more, book the alternative today — not tomorrow.
- **Freshness line:** Railway orders read 28 November 2026 · IMD warning issued 28 November 2026.

## SEO

- **Title:** `Fog Train Cancellation Checker 2026–27 | Will Your Train Run?`
- **Meta description (154 chars):** `Northern Railway has cancelled 25 Delhi division trains from 1 Dec 2026. Score your train's fog risk from the IMD warning and your departure hour.`
- **H1:** Will your train run? Score it before you leave for the station.
- **Compact keywords:** train cancelled today · fog train cancellation list · is my train cancelled tomorrow · northern railway cancelled trains december · train running status near me · delhi division cancelled trains list · train cancelled due to fog 2026

## Schema

`WebApplication` (name, applicationCategory: UtilitiesApplication, operatingSystem: Any, offers: price 0 INR) + `FAQPage` with the six questions in the draft + `BreadcrumbList` (Home → Railway station near me → Fog risk). Add `dateModified` in the page's own JSON-LD and keep it in step with the freshness stamp.

## Internal links (railwaystationnearme is the host)

- Nearest-station pages (`/delhi/…`, `/ghaziabad/…`, `/meerut/…`) → this page, as "is your train running?".
- This page → nearest station pages for every cancelled train's origin.
- This page → **busstationnearme** city pages as the alternative when the score is 50+.
- This page → **hotelnearme** for the overnight rebooking case.
- This page → IRCTC/NTES and the 139 helpline (external, `rel="nofollow noopener"`).

## Named outreach list

| Who | Why they would care | Ask |
|---|---|---|
| Dainik Jagran, Delhi bureau | Broke the 25-train list on 28 Nov 2026 and has no interactive version | Embed or link the checker beside the list |
| Amar Ujala, Delhi-NCR | Same order, same day, text-only | Link as "check your train" |
| LiveHindustan (fog service stories) | Runs a fog-service story every December morning | Link from the daily fog piece |
| News18 Hindi | Ran the national 20 + 26 numbers | Link for the "is my train affected" follow-up |
| The Times of India, Chandigarh | Broke the 20-train Chandigarh list on 19 Nov 2026 | Link for the Punjab leg |
| RailPost India | Railway trade coverage, links to tools rarely but links to data | Pitch the model, not the page |
| Team-BHP | High-authority forum, travel-planning threads every December | Answer the "train cancelled, what now" threads |
| r/IndianRailways | Where cancellation questions are asked first | One helpful comment with the model, no spam |
| r/delhi and r/ghaziabad | Commuter audience for the 25 cancelled services | Same |
| Ghaziabad–Meerut passenger groups on X | Directly affected by 64553–64556 | Share the list table |

## Build notes

- Self-contained: no external requests, no fonts, no CDN. Opens from disk.
- `noindex, nofollow` on the staging copy. Remove only on the production copy.
- Rebuild cadence while live: refresh the IMD table and the list table every morning before 07:00 IST; the model itself needs no change.
- Never publish a list older than the same morning. If the table cannot be refreshed, the page says so in the stamp.
