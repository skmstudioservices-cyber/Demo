# West Bengal Madhyamik and HS 2027 — Nabanna approved on 3 December: Madhyamik 2 to 16 March, HS 19 March to 12 April (WBBSE)

**Verdict:** PARK · **Original score:** 38/45 · **Revival:** 7/10 · **Tier:** T2 · **Window:** 90 days

**Notion card:** https://app.notion.com/p/428d732a925f81aab42beda92d5a1bc8

**Source trend:** https://indianexpress.com/article/education/west-bengal-madhyama-hs-board-exams-likely-to-be-deferred-by-2-weeks-10970934/ (2026-12-03)

## Where it would live

examcentrenearme, West Bengal district pages, feeding examstatus /wbbse/.

## What it is

The state government approved the 2027 dates on 3 December 2026: Madhyamik 2-16 March 2027 and HS fourth semester 19 March-12 April 2027, confirmed by School Education Minister Dipak Barman (Anandabazar, 3 Dec 2026 19:18 IST; Times of India Education, 4 Dec 2026 17:22 IST). The board notifications with subject-wise routines are still awaited. The asset is a dated clock per district: the routine as published, the centre, and the leave-by time.

## How to build it

5 hours: a date table, a countdown, and the district pages that already exist.

**Effort:** 5 hours

## How it earns

examcentrenearme West Bengal district pages (Kolkata, Howrah, North 24 Parganas, Darjeeling) feeding examstatus /wbbse/.

## Pros

A guaranteed annual event with a real audience of over a million candidates, and the district pages already exist. The date is confirmed by a minister on the record, so there is something to publish now.

## Cons

examcentrenearme is flagged in the portfolio with no measurable Search Console footprint and is not in the 83-property Search Console list at all. examstatus has zero query impressions in the 1 Nov - 2 Dec 2026 window. The routine — the thing candidates actually search for — is not published yet, so the page would be a countdown to an announcement that has not happened.

## The fix

Build it on 5 January 2027, when WBBSE publishes the routine, not now. Ship the routine page and the centre lookup together; a countdown with no routine is a placeholder.

## What it becomes

**reuse_as:** An annual date table: 'Madhyamik and HS 2027 dates, and the routine when it lands'. It becomes the permanent WBBSE page on examstatus and refreshes every December.

**Revisit after:** 2027-01-05

## Keywords

madhyamik 2027 exam date; wbbse madhyamik routine 2027; west bengal board exam date 2027; madhyamik exam centre near me; hs exam date 2027 west bengal — no Search Console pull; no third-party volume printed

## Data needed

Madhyamik 2-16 March 2027; HS fourth semester 19 March-12 April 2027. State government approval confirmed by Minister Dipak Barman, 3 Dec 2026. Board notifications with subject-wise routines still awaited — mark UNCONFIRMED until WBBSE and WBCHSE publish.

## Risk

The revised dates are a proposal until notified — label every mention. Do not attribute the delay to any minister's motive; report the Census directive from the Registrar General as the stated reason.

## Why this revival score

Right idea, wrong month. The routine is the query and it does not exist yet; build on 5 January 2027 when it does.

## 27 December 2026 — re-scored, skipped on the tie-break

38/45, due 27 February 2027, window 90 days. It lost on due date alone to the CUET PG 2027 document checker. The window is long; build it in January.

## 28 December 2026 — re-scored, skipped on the tie-break

38/45, Draft, due 27 February 2027, window 90 days. It lost to the golden-hour board (also 38/45, due 30 December 2026) on due date alone. The window is long; build it in January.

## 29 December 2026 — built

This card was the winner of the 29 December 2026 build run (Draft, 38/45, due 27 February 2027, window 90 days, BUILD NEXT). Both notifications have now published — WBBSE EMU/C/35 on 8 December 2026 and WBCHSE L/Secy/09/2026 on 9 December 2026 — so the "routine not published yet" blocker is gone.

Built as a checker, not a countdown: `builds/tools/wb-board-2027-date-checker/` (index.html, spec.md, draft.md, meta.json) at https://skm-lab.pages.dev/builds/tools/wb-board-2027-date-checker/ ; design kept at `designs/layouts/wb-board-2027-date-checker/`. It computes days left, weeks, study hours, the gap since the previous paper and the hours inside that gap, for both boards.
