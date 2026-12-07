# Build spec — Geminids 2026: your city's best 90 minutes

- **Slug:** `geminids-90-minute-window`
- **Build type:** `tools` (a calculator — it takes three inputs and returns one number)
- **Target site:** issspotter (`issspotter.pages.dev`)
- **Target path:** `/sky/geminids-2026/` (then `/sky/geminids/` as the annual evergreen page from 2027)
- **Notion card:** Geminids 2026 — your city's best 90 minutes (issspotter), score 38/45, tier T2
- **Window:** 12 days. Peak night 14 December 2026. Publish by 13 December 2026, hard stop 20 December 2026 (IMO active window closes).
- **Built:** 7 December 2026

## The forced connection, in one sentence

This works because issspotter already computes an ISS-pass table for Indian cities from orbital elements, and the same city-by-city engine answers the Geminids question: *when, in my city, is the radiant highest and the Moon out of the way?*

## The trend

| Fact | Value | Source | Date |
|---|---|---|---|
| Maximum | 14 December 2026, 14:00 UT (19:30 IST) | IMO 2026 Meteor Shower Calendar (J. Rendtel) | calendar published 2025, current |
| Zenithal hourly rate | 150 | IMO 2026 calendar | as above |
| Active window | 4–20 December 2026 | IMO 2026 calendar | as above |
| Radiant | α = 112°, δ = +33°, V∞ = 35 km/s, r = 2.6 | IMO 2026 calendar | as above |
| Moon at peak | 25% waxing crescent | IMO/USNO via littleastronomy.com; Moneycontrol gives 27% on 14 Dec | 15 Nov 2026 / 2 Dec 2026 |
| Delhi at the peak instant | radiant ≈6° up, Moon still up | CosmosLens, "Geminids 2026 in India" | 8 Nov 2026 |
| Best Indian window | after moonset, ~22:00 to 01:30 IST | CosmosLens; Moneycontrol | 8 Nov / 2 Dec 2026 |
| Search demand | "geminids meteor showers" in Google Trends India's 10K+ band, +500%, first seen 3 Dec 2026 | tallyrake.com/trending (third-party trend mirror), read 4 Dec 2026 | 4 Dec 2026 |

## Why this and not the obvious page

Four sites already publish a per-city Geminids table (satellitestonight.com, aryabhat.org, cosmoslens.com, divinenakshatra.com). A fifth identical table is not linkable. The differentiator is the **input the reader actually has**: not "what is the best hour" but "I can leave at 21:00 and I have ninety minutes — where does that put me?" No competitor asks for the reader's constraint. The output is one block of clock time, plus the arithmetic that produced it, printed on the page.

## Page structure, section by section

1. **Kicker + H1 + lede.** Kicker: `issspotter · sky almanac`. H1: *The Geminids peak at 7:30 pm. Over India, that is the worst minute to go out.* Lede carries the IMO peak instant, the 6° radiant at Delhi, and the instruction to enter a city. This is the paragraph a journalist quotes.
2. **Four-fact strip.** Peak instant 19:30 IST · ZHR 150 · Moon 25% · active 4–20 December. Answers "is this real" before the reader touches an input.
3. **The planner.** Four controls — city (26 Indian cities), night (13→14 or 14→15 December), earliest departure time, sky quality (LM 6.0 / 5.0 / 4.0). Output: the best ninety-minute block, the meteors expected in it, the hourly rate at mid-window, the radiant altitude, and the Moon's state.
4. **Hourly chart.** 48 fifteen-minute buckets from 18:00 to 06:00 IST, bar height = modelled rate, brass bars = the chosen window, teal base = Moon above the horizon. This is the visual that gets screenshotted.
5. **Live method panel.** The formula with the reader's own numbers substituted, five numbered lines, ending in the meteors-per-hour figure. Nothing on this page is a claim the reader cannot re-do on a calculator.
6. **City table, 26 rows.** Best ninety minutes, radiant altitude at mid-window, moonset, meteors per hour, meteors in the window. Recomputed in the browser on every load, so it cannot go stale and needs no refresh job.
7. **"Three numbers decide your night"** — radiant height (sin h), sky darkness (2.6 per magnitude), the Moon (up to −1.3 mag), distance from peak (±6 h plateau). The explainer block that earns the citation.
8. **Method and caveats.** What the page cannot know: cloud, haze, streetlights, tree lines. Explicitly no promise of a count, and the published range (40–120 an hour) stated so the model's own number is checkable.
9. **Sources** (collapsed `<details>`): IMO calendar, CosmosLens, Moneycontrol, Aryabhat Foundation, Little Astronomy — each with date.
10. **Footer.** "Computed in your browser · no network requests".

## Data table — columns and where each number comes from

| Column | Source |
|---|---|
| City, latitude, longitude | City coordinates, rounded to four decimals, embedded in the page (26 cities) |
| Best ninety minutes (IST) | Computed: max mean hourly rate over all fully-dark 90-minute blocks between the reader's start time and 06:00 IST |
| Radiant altitude at mid-window | Computed: `sin h = sin φ sin δ + cos φ cos δ cos H`, δ = +33°, α = 112° |
| Moonset (IST) | Computed: truncated Meeus lunar theory, altitude crossing zero after 18:00 IST |
| Meteors per hour | Computed: `ZHR × sin h × 2.6^(LM_eff − 6.5)` |
| Meteors in the window | Computed: mean hourly rate × 1.5 |
| Peak instant, ZHR, radiant, active dates | IMO 2026 Meteor Shower Calendar |
| Moon illuminated fraction | Computed from elongation; 25.2% at peak, matching the published 25% |

**Validation.** The engine reproduces published Indian city tables: Delhi moonset 22:04 vs 22:02–22:04 published, radiant maximum 86° at 02:16 vs 86° at 02:14–02:15; Mumbai 22:34 vs 22:31–22:36, 76° at 02:32 vs 76° at 02:32–02:36; Chennai 22:10 vs 22:05–22:10, 70° at 02:02; Kolkata 21:26 vs 21:23, 80° at 01:30. Within three minutes and one degree on all four.

## Copy blocks

- **H1:** The Geminids peak at 7:30 pm. Over India, that is the *worst* minute to go out.
- **Subhead / lede:** "The International Meteor Organization puts the 2026 maximum at 14 December, 14:00 UT — 19:30 IST. At that instant the radiant is about 6° above the horizon in Delhi and a quarter-lit Moon is still up. Enter your city, the earliest you can leave, and how long you have."
- **Quotable line (for a journalist):** "India gets the Geminid maximum at 19:30 IST on 14 December, when the radiant is 6° up in Delhi — the usable part of the shower starts about four hours later, when the Moon sets."
- **Second quotable line:** "From a dark site in Delhi, the best ninety minutes of the 2026 Geminids are 00:50 to 02:20 IST on 15 December: radiant 81° up, Moon 45° below the horizon, about 91 meteors an hour."
- **CTA (above the fold and after the table):** "Set an alert for the next sky event" → issspotter alert signup.
- **Secondary CTA:** "Find a dark spot within an hour of you" → mapsnearme dark-sky viewpoint listings.

## SEO

- **Title (formula: Target Keyword | Benefit or Searcher's Outcome):** `Geminids 2026 India Time | Your City's Best 90 Minutes`
- **Meta description (154 chars):** `The Geminids peak at 19:30 IST on 14 December 2026, when the radiant is still low over India. Enter your city and get the exact 90 minutes to go out.`
- **H1** as above; **H2s** carry the second-layer queries: "Your 90 minutes, chosen for you", "The same 90 minutes, city by city", "Why the peak is not the time".
- **Compact keywords and their evidence:**

| Keyword | Demand evidence | Source, date |
|---|---|---|
| geminids 2026 india time | Google Trends India 10K+ band, +500%, first seen 3 Dec 2026 | tallyrake.com/trending, read 4 Dec 2026 (third-party trend mirror, not a keyword volume) |
| best time to see geminids in india | direction only — no keyword tool run this session | — |
| geminid meteor shower delhi time | direction only | — |
| meteor shower near me tonight | direction only; the near-me shape the portfolio already owns | — |
| where to watch geminids in mumbai | direction only; routes to mapsnearme dark-sky listings | — |

Every figure above that is not computed is attributed to a named publisher with a date. No volume number is printed because no keyword tool was run.

## Schema markup

Two blocks, JSON-LD, in the head:

1. `FAQPage` with the five questions from the draft's FAQ block.
2. `WebApplication` — `name`, `applicationCategory: "UtilitiesApplication"`, `operatingSystem: "Any"`, `offers: {price: "0", priceCurrency: "INR"}`, and `about` pointing at the Geminids.

Do **not** mark up the computed times as `Event` with a `startDate` — the peak is a prediction from a published calendar, not an announced event, and an `Event` block invites a rich result that can be wrong.

## Internal links (money pages)

| Link | Anchor | Why |
|---|---|---|
| `issspotter.pages.dev` home | "tonight's ISS passes for your city" | same engine, same audience |
| issspotter alert signup | "set an alert for the next sky event" | the email capture |
| `mapsnearme` dark-sky viewpoints | "a dark spot within an hour of you" | listing inventory, the only local purchase in the path |
| `airqualitynearme` city page | "check tonight's haze before you drive out" | cross-cluster, honest use: haze is the main Indian spoiler |
| Night-sky gear shelf (affiliate) | "what to take outside" | binoculars, red torch; low value, keep below the fold |

## Named outreach list

| Who | Why they would care | Angle to send |
|---|---|---|
| **Aryabhat Foundation** (aryabhat.org) | publishes the same 51-city computation for India; a peer, not a competitor to beat | "we get the same moonset times to three minutes — here is the constraint-based version, credit if useful" |
| **Chennai Astronomy Club** (chennaiastronomyclub.org) | runs public Geminids viewing nights; needs a per-city time to put on a poster | the ninety-minute block for Chennai, plus the moonset time |
| **CosmosLens** (cosmoslens.com) | published the India moonset table on 8 Nov; their article ends at "best time", ours starts there | "your table, our planner — link swap or a mention" |
| **Space.com India desk / Space Daily** | annual Geminids piece needs a local angle | the 19:30 IST peak-is-the-worst-minute fact |
| **The Hindu science page** | Indian-city-specific sky facts, cites computed tables | Delhi and Chennai numbers with the method |
| **Astronomy clubs in Bengaluru, Pune, Kolkata** | star-party organisers setting a start time | the city table, free to embed |
| **Reddit r/india, r/IndianAstronomy** | the "I have 90 minutes, where do I go" question gets asked every December | post the planner, not the article |
| **ISRO-adjacent newsletters (Space India, Astro Beat)** | fill December copy | the peak-instant-is-wrong-for-India line |

## Build effort and window

- Effort: 6 hours (engine 2h, page 2h, spec and draft 2h).
- Window: 12 days. Publish by **13 December 2026**; the traffic peak is the evening of 14 December. After 20 December the page decays into an annual refresh — retitle to `Geminids 2027` in November 2027, when the peak falls two days before a full Moon and the answer changes completely.

## Risk line

Low. No promise of a sighting; cloud and haze are explicitly not modelled. No city is called "best" without a stated measurement. No astrology framing. Every published figure is attributed with a date; the computed figures print their own formula so a reader can check them. The one thing to watch: four sites already publish a per-city table, so any claim of being first would be false — the copy claims only the constraint-based planner, which none of them have.
