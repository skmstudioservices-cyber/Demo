# The Indian-language voice stack - a TTS and STT price-and-latency table nobody publishes (PARK, new niche)

**Verdict given:** PARK · **Original score:** 30/45 · **Revival:** 6/10
**Tier:** T1 · **Window:** 90 days · **Type:** New niche · **Notion:** https://app.notion.com/p/433d732a925f8194b34fc94507366a45

## Where it would live

NEW NICHE - a developer-tools site. skmtools is the nearest property but its buyer is a shop owner asking 'am I in the AI answer', not a developer choosing a speech vendor. The nearest existing card, 'Gemini 4 Live speaks Marathi', is a visibility test for a shop, not a price table for a builder.

## What it is

Three Indian-language speech products shipped inside 48 hours: Gemini Transcribe 1 and Gemini Transcribe Live 1 from Google (blog.google, 10 Dec 2026, 531 points on HN), Fish Audio Transcribe Stream 2, and Koyal TTS by Plivo claiming 14+ languages under 200ms (Product Hunt, 11 Dec 2026). The asset is a table: vendor, languages covered, price per minute of audio or per million characters, stated latency, whether the model streams, and the date each price was read. Then one worked example - the monthly bill for 10,000 minutes of Hindi IVR.

## How to build it

1) Pull published pricing for six vendors from their own pricing pages. 2) Record language coverage per vendor. 3) Run one 60-second Hindi and one Tamil clip through each free tier and time it yourself, so the latency column is measured rather than claimed. 4) Build the table and the IVR bill calculator. 8 hours, of which 3 are the measurement.

## Effort

8 hours.

## How it earns

Vendor referral or affiliate on inference minutes, a paid 'which stack for my IVR' consult, and later sponsorship from the vendors themselves. No portfolio money page routes here today.

## Pros

- Every vendor publishes a price and none publishes a comparison in Indian languages
- The buyers are Indian SaaS and BPO builders with real budgets - purchase intent is high even though volume is unmeasured
- The table compounds: prices change monthly, which gives a natural refresh rhythm and a reason to be linked again

## Cons

- No site in the portfolio serves developers, so this is a domain and a build from zero
- Vendor latency figures are marketing claims and must be measured, which adds work
- Prices change often enough that a stale table is worse than no table

## The fix

Ship it only as a measured table, never as a vendor-claim roundup. The measurement is the moat: 'we ran the same Hindi clip through six APIs' is a sentence nobody else can write. Start with six vendors and a single page, not a site.

## Reuse

a free 'cost per 10,000 minutes' voice-agent calculator that prints the monthly bill across vendors for one language pair - the lead magnet that makes the table worth visiting twice

## Revisit after

2027-02-15

## Keywords

hindi tts pricing per million characters · indian language speech to text api price · gemini transcribe 1 pricing · plivo koyal tts languages · best tts for hindi voice agent · voice agent latency india. Demand evidence: none measured this run - attention only, via the Hacker News front page of 10-11 Dec 2026 and the Product Hunt leaderboard of 11 Dec 2026.

## Data needed

Published per-minute and per-million-character prices and stated latency for Gemini Transcribe 1, Fish Audio Transcribe Stream 2, Koyal TTS (Plivo) and three incumbents; language coverage per vendor; your own measured round-trip latency on a fixed 60-second Hindi and Tamil clip; the date each figure was read.

## Risk

Vendor benchmark claims are marketing - label every latency figure as vendor-stated unless you measured it yourself. Prices change monthly. Do not publish a 'best' verdict without a stated method, and do not imply any vendor endorsed the test.

## Source trend

https://www.producthunt.com/leaderboard/daily/2026/12/11 (2026-12-11)

## Revival note

6 - the demand is unmeasured but the buyers have budgets and nobody has published the table; it becomes a 9 the moment a developer-facing site exists to host it, because the measurement work is cheap and repeatable.
