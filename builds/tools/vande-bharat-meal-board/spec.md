# Build spec — The 39-train Vande Bharat meal charge board

**Concept:** which Vande Bharat trains now bill every passenger for food, and what the published tariff adds up to.
**Site:** railwaystationnearme.pages.dev (portfolio asset).
**Tier:** T1, reported 6 Dec 2026. **Window:** 7 days of news value, then evergreen as a reference table.
**Score:** 34/45. **Due live:** 8 December 2026.
**Source:** Indian Express, 6 Dec 2026 — https://indianexpress.com/article/india/indian-railways-irctc-vande-bharat-catering-rules-10993683/

## The one-sentence pitch a journalist can quote

"Thirty-nine Vande Bharat trains now charge every passenger for food, whether or not they eat — here is the train-by-train list and the tariff that applies."

## Why it works here (the forced connection)

railwaystationnearme is the portfolio's only rail surface, and this is a rail query a static table can answer completely.

## Page structure, section by section

1. **H1 + standfirst.** Answer the question in the first forty words, then the table. Copy the restareanearme template (1.53% CTR vs 0.39% network, 30 Nov 2026 audit).
2. **The 39-train table.** Columns: train number · service name · origin · destination · whether on the trial list. Every row is on the list by definition, so add a column that earns the scroll: **the class a passenger is most likely to book** and the full-service ceiling for that class.
3. **The tariff table.** Five rows, CC and EC side by side, GST-inclusive, with a computed difference column. The difference column is the part nobody else publishes.
4. **The duration caveat.** A boxed note: the circular says "depending upon journey time" and publishes no mapping. Do not invent one.
5. **What changed, and when.** Circular 20/2026 dated 3 Dec 2026 → IRCTC disclosure 4 Dec 2026 → press 6 Dec 2026. Three dated lines, each with a link.
6. **The two-year trial boundary.** Which trains are covered now, and that new Vande Bharat CC trains added in the next two years are also covered.
7. **FAQ block.** Eight questions, below.
8. **Internal links.** "Trains from your nearest station" module → station pages (money pages). "Nearest railway station to me" → the site's core page.

## The data table, and where each number comes from

| Column | Source |
|---|---|
| Train number, name, origin, destination (39 rows) | Railway Board Commercial Circular 20/2026, Annexure-II, dated 3 Dec 2026, reproduced in full by Indian Express 6 Dec 2026 |
| Morning tea ₹15 / ₹15 (CC/EC) | Same circular, tariff table, GST inclusive |
| Breakfast ₹104 / ₹139 | Same |
| Lunch or dinner ₹240 / ₹260 | Same |
| Hi-tea ₹48 / ₹89 | Same |
| Trial period 2 years from 3 Dec 2026 | IRCTC SEBI LODR Reg 30 disclosure, 4 Dec 2026 |
| Refunds "wherever applicable" | Same IRCTC disclosure |
| Full-service day ₹407 CC / ₹503 EC | Computed: the four lines added, GST inclusive. Show the arithmetic on the page. |

## Copy blocks

- **SEO title (58 chars):** `Vande Bharat Meal Charges | 39 Trains That Now Bill You`
- **Meta description (152 chars):** `Thirty-nine Vande Bharat trains now charge every passenger for food, eat or not. Check your train and the published meal tariff — tea ₹15 to lunch ₹240, GST included.`
- **Quotable line:** "A full service day on one of the 39 trains costs ₹407 in Chair Car and ₹503 in Executive Chair Car, GST included — and the Railway Board has published no rule saying which journeys carry which meals."
- **CTA:** "Find the station nearest you" → station page.

## Schema

`FAQPage` on the eight questions, `Table` markup is not a schema type — use `ItemList` for the 39 services so each train number is a named entity. Add `BreadcrumbList`. No `Product` markup: there is no purchasable item.

## Internal links to money pages

- railwaystationnearme station pages (the money page): 39 deep links, one per origin station where a page exists.
- "Railway station near me" core page.
- The fog timetable page (46 trains cut from 1 December) — same audience, same week.

## Outreach list, and why each would care

| Who | Why |
|---|---|
| Indian Express transport desk | They broke the circular; a searchable list is the follow-up their readers asked for in comments |
| Mint and NDTV Profit personal-finance desks | Both ran the tariff table; neither built a lookup |
| Mathrubhumi (Kerala) | Ran the Kerala-routes angle; three of the 39 are Kerala services |
| Rail enthusiast forums and r/IndianRailways | The train-number list is the artefact they will link to from a pinned post |
| Local news desks in Patna, Gaya, Rourkela, Khajuraho | Their city is on the list and no local outlet has the table |

## Known defect in the prototype, and the fix before publishing

The 39 rows render in JavaScript, so a crawler that does not execute JS sees an empty table body — confirmed by extracting the live page on 6 December 2026. Server-render the rows (Astro, at build time) and keep the JS only for the search filter and the tariff calculator. The table is the whole asset; it cannot depend on hydration.

## Build effort

4 hours: 1 hour to key and verify the 39 rows against the circular, 1.5 hours on the template and calculator, 1 hour on copy and FAQ, 0.5 hours on schema and internal links.
