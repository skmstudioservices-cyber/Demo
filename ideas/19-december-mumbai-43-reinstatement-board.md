# Which of Mumbai's 43 shut eateries are back open - the FDA reinstatement board (restaurantsnearme)

**Verdict:** PARK · **Original score:** 30/45 · **Revival:** 5/10 · **Tier:** T0 · **Window:** 30 days

**Notion card:** https://app.notion.com/p/43bd732a925f81a6ab13f8e873082dfe

**Source trend:** https://www.thehindu.com/news/cities/mumbai/over-40-mumbai-eateries-lose-licences-as-maharashtra-fda-intensifies-crackdown/article71834110.ece (2026-12-19)

## Where it would live

restaurantsnearme, on the Mumbai city pages. Not a new page - a status column added to the city template.

## What it is

Maharashtra's FDA suspended 43 Mumbai licences with immediate effect on 18 December 2026 after inspecting 112 establishments between 11 and 16 December; statewide 234 inspections produced 86 suspensions (Mumbai 43, Pune 24, Nashik 12). The named list includes Bagdadi in Colaba (set up in 1936), Crystal in Fort, Noor Mohammadi in Mumbai Central, Lucky in Dadar and Modern Cafe in Fort. Every affected outlet must fix the cited issues and be approved by the FDA before reopening. Within a week the search flips from 'why is it shut' to 'is it open again', and no outlet publishes a dated answer. The board publishes the reinstatement, sourced to the FDA's own release, with the suspension date kept beside it.

## How to build it

Two columns on the existing city template plus a hand-checked table. The build is four hours; the discipline is a twice-weekly look at the Maharashtra FDA release index and the Mumbai division's press notes. Each row: outlet, area, FSSAI licence number, suspension date, status, reinstatement date, release link.

**Effort:** 4 hours

## How it earns

restaurantsnearme Mumbai city pages - listing enquiry and dining affiliate. Path: reinstatement row -> area page -> nearest restaurants. The page also gives the city template a second reason to be linked, which is the network's real problem.

## Pros

Safe in direction: every row is either a regulator's suspension or a regulator's reinstatement, and the business is the subject of a favourable fact. Names that carry a century of recognition - Bagdadi, Crystal - which is what makes a journalist link to it. Cheap: four hours, no new surface, no new data pipeline. Reuses the restareanearme 1.53% CTR template (30 Nov 2026 audit).

## Cons

The FDA publishes reinstatements irregularly and with no machine-readable index, so freshness depends on a human. Stale rows are the real risk: telling a reader a shut restaurant is open. No measured search demand - no volume figure obtained, only the directional signal that 'bagdadi restaurant' entered India's Google Trends list at 200+ searches on 19 Dec 2026. restaurantsnearme has no measurable Search Console footprint in the 1 Nov - 2 Dec 2026 window.

## The fix

Write the FDA release check as a cron job against the department's press-note index before the page ships. If that cannot be automated within the window, publish the board as a one-off dated snapshot with an 'as of' line and do not call it live.

## What it becomes

**reuse_as:** A 'regulator action tracker' pattern: one dated table per regulator per city, reused for Pune (24 suspensions) and Nashik (12), and later for FSSAI state drives. It is a template, not a story.

**Revisit after:** 2027-01-31

## Keywords

is bagdadi restaurant open | bagdadi colaba open today | restaurants near me mumbai | which restaurants are open in colaba | fda licence reinstated restaurant | restaurant sealed in mumbai reopened. Demand: no volume figure obtained; directional only - 'bagdadi restaurant' 200+ searches on India's Google Trends list, 19 Dec 2026 (gtrends.iamrohit.in, third-party reading of Google Trends).

## Data needed

FDA press note 18 Dec 2026 (43 Mumbai names and areas, 112 inspections, 37 improvement notices); each later FDA release carrying a reinstatement; each outlet's FSSAI licence number from its own display board or the FoSCoS listing so a row matches the right business. Statewide context: 234 inspections, 86 suspensions, stock worth Rs 11.75 lakh and 3 vehicles worth Rs 7.70 lakh seized, 4 FIRs, 5 arrests.

## Risk

Medium. Direction is safe but staleness is not. Print the FDA release date beside every status and an 'as of' line at the top of the table. Never infer a reinstatement from a listing site, a delivery app or a phone call. No characterisation of the food beyond what the FDA published.

## Why this revival score

5 - the asset is safe, dated and cheap, and the only thing missing is a data habit rather than a data source. It scores 5 and not higher because the FDA publishes reinstatements irregularly and without a feed, so the page's freshness depends on a human opening a state site twice a week. It goes to 8 the day that check is written as a cron job against the FDA's release index.
