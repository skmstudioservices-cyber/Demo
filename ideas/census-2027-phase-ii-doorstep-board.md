# Census 2027 Phase II reaches doorsteps — the state-wise calendar (digipincode)

**Verdict given:** PARK · **Original score:** 36/45 · **Revival:** 6/10
**Tier:** T2 · **Window:** 34 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/427d732a925f81498682f816dcbe1f23
**Parked on:** 2026-12-01, in the run that built the AI Search Visibility Check. The card's publish-by date was 30 November 2026 and the house-to-house round began 1 December, so the card is one day past its window and was skipped on that basis.

## Where it would live

digipincode → district pages, as a dated calendar block; the address-validation API on the same domain is the second path.

## What it is

Per PIB PRID 2337054 (16 November 2026): Goa, Punjab, Uttar Pradesh and non-snow-bound Uttarakhand ran self-enumeration 16–30 November 2026, house-to-house enumeration 1 December 2026 to 4 January 2027, revision 5–9 January, reference date 5 January 2027. Everywhere else: self-enumeration 10–24 January 2027, house-to-house 25 January to 28 February, revision 1–5 March, reference date 1 March 2027. The board is one row per state with the round dates, a countdown and a "what to have ready" line.

## How to build it

One dated table from the single PIB release, a countdown per state, and a short "what the enumerator will ask" block. **Effort: 5 hours**, most of it transcription and checking, not code.

## How it earns

digipincode district pages (display) → pincode and address lookup → the address-validation API. The click path is "when do they come" → "is my address written the way it should be".

## Pros

- One authoritative source, one table, no aggregation guesswork
- The two-wave structure (four states early, the rest in January) is genuinely useful and hard to find in one place
- Sits naturally on digipincode, which already owns address strings

## Cons

- The four-state wave has already begun, so the live window is the January wave
- No purchase intent in the query set — this is traffic, not revenue
- Census is politically loaded and needs strict discipline

## The fix

Do not publish a December page. Re-cut the same table for the 10–24 January self-enumeration window, where the majority of states sit, and publish by 5 January 2027 with the reference dates printed beside each row.

**reuse_as:** A reusable "government doorstep visit" calendar — the same table serves Aadhaar updation drives, ration card eKYC camps and voter-roll revision rounds.

**revisit_after:** 2027-01-05 — publish the January-wave cut, not the December one.

## Keywords

census 2027 date; census enumerator visit date; census 2027 self enumeration; census 2027 phase 2 schedule; census 2027 my district. Demand evidence: no named keyword source was queried for this card — no number is printed.

## Data needed

PIB PRID 2337054, 16 Nov 2026 — the full Phase II calendar for both waves, the revision rounds and both reference dates. Phase I house-listing is complete in 35 states and UTs except Manipur (same release). **MISSING:** nothing for the schedule; a per-state confirmation of the January dates is worth checking nearer the time.

## Risk

Census is politically loaded. Publish the notified schedule only, attributed to PIB and the Registrar General of India. No commentary on delimitation, NPR or NRC framing, citizenship, or what the questionnaire should ask. No population projections before release.

## Source trend

https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2337054&lang=1&reg=1
