# Six times the toll — the MLFF penalty calculator and the nine live plazas

**Verdict given:** PARK (queue position, not a rejection) · **Original score:** 40/45 · **Revival:** 8/10
**Tier:** T0 · **Window:** 12 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/426d732a925f8115ad3de63e9ade33ad

## Where it would live

tollplazanearme — a page per plaza that carries both the user fee and the evasion penalty, starting with the nine plazas where MLFF is live: Choryasi (Gujarat), Mundka (Delhi), Daulatpura, Manoharpura and Shahjahanpura (Rajasthan), Gharaunda (Haryana), Paranur, Nemili/Sri Perumbudur and Chenasamudram (Tamil Nadu). Secondary: mapsnearme listings and rest-stop sponsorship on the same highway.

## What it is

A penalty calculator and a plaza list in one page. Pick a plaza, see the user fee, and see what a masked or unreadable number plate costs there: five times the user fee as a penalty, charged on top of the fee itself, so six times in total. It is the only page that turns a ministry decision into a number a driver can check.

## How to build it

1. One row per live plaza: name, state, highway, the user fee for each vehicle class, and the source for that fee.
2. The calculator: penalty = 5 × fee; total exposure = 6 × fee. Show the two lines separately so the arithmetic is visible.
3. A short block on what the ministry actually decided — five times the fee, on top of the fee, only where intent to evade is established, and also where a FASTag could not be read (The Hindu and Indian Express, 27 Nov 2026).
4. The revenue evidence as context, not as a headline: net revenue at the seven plazas live before November rose 19.84% against the pre-MLFF baseline to 31 Oct 2026, and about 60% of e-notice value has been realised (PIB, 23 Nov 2026).

## Effort

6 hours, of which 3 are collecting and dating a user fee for each of the nine plazas and each vehicle class.

## How it earns

Search "toll plaza on NH48" → plaza page → what this plaza charges and what evasion now costs → nearest fuel or rest listing (mapsnearme). Second route: a plaza-adjacent rest-stop sponsorship while the story is hot.

## Pros

- A formal ministry decision, not a proposal, refreshed on 28 November 2026 — the trend is real and the numbers are published.
- tollplazanearme is the exact site for the query, so the forced connection needs no clause of justification.
- The arithmetic is trivially checkable, which is what makes a calculator quotable.

## Cons

- The user fee per plaza per vehicle class is the whole product, and NHAI publishes it plaza by plaza, not as a table. Three hours of verification for nine plazas, and the fee changes with each annual revision.
- The penalty only applies where intent is established, so the page has to be careful not to read as "you will be fined 5x" for everyone.
- It lost a tie this run: the fog card scored the same 41 and ranked above it on window length.

## The fix

Build it after the fog build ships, with the fee table collected first and dated per row. If the fee cannot be verified for a plaza, publish the page for the plazas that can be verified and say plainly which ones are missing — a nine-row table with six verified rows is a better asset than nine rows with three guesses.

## Keywords

mlff toll plaza list · toll plaza near me · fastag penalty 5 times · toll evasion penalty india · barrier less toll plaza · toll plaza on [highway]. Demand evidence: no GSC rows on tollplazanearme for this cluster; no third-party volume figure sourced this session.

## Data needed

MoRTH decision of 27 Nov 2026 (five times the user fee, plus the fee, where intent is established, also for unreadable plates) — The Hindu and Indian Express, 27 Nov 2026. The nine live plazas — Indian Express, 27 Nov 2026. Net revenue up 19.84% at the seven pre-November plazas to 31 Oct 2026, about 60% of e-notice value realised — PIB, 23 Nov 2026. User fee per plaza per vehicle class — NHAI fee notifications, collected per plaza.

## Risk

Attribute the penalty and the revenue figure to MoRTH and PIB respectively. Never call a driver an evader — the ministry's own wording is "established intent". No plate-level or personal data anywhere on the page.

## Reuse as

A per-plaza "what this toll costs and what evasion costs" reference table — the kind of page that stays useful after the news cycle, and that a highway-travel site can keep current with one annual fee update.

## Revisit after

2026-12-02 — build it once the fog build is live. If the fee table cannot be verified by then, revisit on 2027-04-01 with the next annual fee revision.

## Update — 29 November 2026

Built. The top-scored Draft card this run, so it shipped as `builds/tools/mlff-penalty-calculator/` — calculator, spec, draft and the nine-plaza table with dated fees. Hub: https://skm-lab.pages.dev/builds/tools/mlff-penalty-calculator/. Design kept at `designs/layouts/mlff-penalty-calculator/`. Status in the Notion Pipeline: In build, awaiting the owner.
