# How many Lok Sabha seats your state gets under the 50% rule — the state-by-state table

**Verdict given:** WEAK · **Notion score:** 36/45 · **Revival score:** 0/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Killed · **Window when proposed:** 6 days

## Where it would live

NEW NICHE — an elections and representation site. No portfolio site has standing here, and examstatus would look opportunistic.

## What it is

A state-by-state table of Lok Sabha seats under a 50% seat-cap rule, with the current 543-seat baseline beside the projected number and the change per state.

## How to build it

Pull the 2011 and projected 2026 population series from the Census and UN sources; compute seats per state on a fixed national total; render as a sortable table with a per-state permalink; add a method paragraph.

**Effort:** about 10 hours.

## How it makes money

Ads plus a paid CSV download for researchers and journalism students. Weak because the audience is political junkies, not buyers.

## Pros

- Every number is public and checkable, so the table is defensible
- Journalists covering delimitation would cite a clean per-state table

## Cons

- Delimitation is politically explosive — the brand-safety list rules out political controversy
- The premise depends on a 50% cap that is not law, so the page argues a hypothetical

## The fix — what would make it worth building

Kill. It was killed for brand safety and that call is right: the 50% rule is a political proposal, not a dated fact, and the page would take a side by modelling it.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. That is worth more than a dead card: a free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** a one-off reference table for a civics explainer

**Revisit after:** never — do not revisit without a new reason

## Carried from the Notion card

- **Compact keywords:** UNVERIFIED (no Search Console data for digipincode on this cluster; no paid keyword tool connected) — 'delimitation lok sabha seats by state', 'how many lok sabha seats will tamil nadu get', '850 lok sabha seats state wise list', 'delimitation 2026 state wise seats', '50% seat increase which states', 'new lok sabha seats calculator'. Evidence: news-spike intent only — HT, India Today, ET and NDTV all ran state-share explainers on 27 Nov 2026 with no interactive table.
- **Data needed:** Current Lok Sabha seats per state and UT (543 total; 2024 ECI results pages). The 50% rule: 815 state seats + 35 UT seats = 850 ceiling, each state's existing share frozen to 2051. Sources: HT 27 Nov 2026 (bill text: 550 to 850, 815 states + 35 UTs); India Today 27 Nov 2026 (uniform 50%, freeze to 2051); ET 27 Nov 2026 (three-bill package). One arithmetic column only: seats x 1.5, rounded by the stated rule.
- **Risk line:** BRAND-SAFETY KILL (reverted by the 18:06 IST run). Delimitation and the women's reservation bill are a live political controversy, which is on the config/brand-safety.md list. Two earlier runs today killed this on the same ground. Created in error before the kill list was re-read; retained as Killed so the reasoning is not lost. Do not rebuild.
- **Source trend:** https://www.hindustantimes.com/india-news/delimitation-bill-proposes-rise-in-lok-sabha-seats-by-50-state-share-frozen-till-2051-101795770664586-amp.html
- **Notion card:** https://app.notion.com/425d732a925f816187d1ee329b6bf662

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
