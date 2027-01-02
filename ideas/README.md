# Parked idea library

<<<<<<< HEAD
Every concept the radar scored but did not build — the 2066 briefs in this library as of 3 January 2027, covering every live `PARK` and `WEAK` card. The point is that a discarded idea stays readable: what it was, where it would live, what it costs, what it earns, what is wrong with it, and the change that would make it worth building.
=======
>>>>>>> ffe98f4 (ideas: 10 new PARK/WEAK briefs from the 00:10 IST 3 Jan 2027 forward-calendar refresh (Kerala SET, KEA FDA/SDA, UPSSSC Lower PCS, Punjab Master Cadre, Western Railway apprentice, HPRCA, TAFS Show Jaipur, BMW iX3 LWB, Creta facelift, UPSC CAPF))

Live: <https://skm-lab.pages.dev/ideas/>

## Files

- `index.html` — filterable, sortable library (search, verdict filter, sort by revival / original score / hours).
- `<slug>.md` — one full brief per idea.
- `ideas.json` — the same records, machine-readable, so a future run can re-score them without retyping.

## The two scores

- **Original score (0–45)** — the concept score from the Notion card, unchanged. It answers "how good did this look when it was proposed".
- **Revival score (0–10)** — a later judgement, added 28 Nov 2026. It answers "how likely is this to become worth building with the fix applied". 0 means do not build it again; 10 means build it the moment its window opens.

The two disagree on purpose. A concept can score well and still be unbuildable — no host site, no audience, no buyer. A concept can score badly and still be the right page in six months.

## The four fates

| Fate | Meaning | Example in this library |
|---|---|---|
| **Build at the window** | Good idea, wrong date | Karva Chauth 2027 (revival 9) — a generator run, in September |
| **Build with a change** | The fix line is the real idea | DigiPIN vs PIN Code (8) — build the converter, not the essay |
| **Park behind a niche** | Needs a site that does not exist yet | GTA 6 India price (8) — the strongest case for a gaming domain |
| **Kill** | Do not build it again as a page, whatever the numbers say | Delimitation tracker (0) — political controversy, no buying intent |
| **Ship as a tool** | Not worth a page, worth a free utility | Repair-or-replace calculator (7) — earns the visit, not the article |

## Killed ideas are still assets

A revival score of 0 means "do not build this as a page for a site". It does not mean delete. Every record carries two more fields:

- **`reuse_as`** — what the idea becomes if it ships as a small free tool, a reference table or a checklist instead of a page. A repair-vs-replace calculator earns nothing as a blog post and earns visits as a tool.
- **`revisit_after`** — the date to look again, or `never` with the reason. A kill with no reason gets re-proposed every quarter.

The strategy behind it: a small free tool is a **lead magnet with a job**. Someone arrives for the one thing — a converter, a checker, a countdown — uses it, browses the rest of the library, and signs up for the alert or the update. That is a conversion path for ideas that have no money page of their own. Twenty small tools on one domain beat twenty thin pages spread across ten.

Kills that stay dead are the ones that cannot become a tool and cannot become a page: political controversy, no audience, or data that aggregates private individuals.

## Rules

1. **Never delete an idea.** Move it here instead. The library is the record.
2. **Re-score, do not re-argue.** When a parked idea comes back, check the fix line first. If the fix is now possible, build it. If not, raise the revisit date.
3. **Kill means kill.** A revival score of 0 is a decision, not a mood. It gets a one-line reason so nobody re-proposes it.
4. **Brand safety beats every number.** Several ideas here are good businesses and still off-limits. That is the list working, not the scoring failing.
5. **The library is not the pipeline.** A card in the Notion Pipeline is work in progress. This is the archive, with the reasoning attached.
