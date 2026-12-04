# FASTag Local Pass goes live on Rajmargyatra — window closed before the build

**Slug:** `fastag-local-pass-rajmargyatra-launch`
**Verdict:** WEAK · **Original score:** 39/45 · **Revival:** 3
**Tier:** T2 · **Window:** 5 days · **Type:** Portfolio asset · **Status:** Draft
**Due date was:** 30 November 2026 · **Killed as a page:** 4 December 2026

## What it was

A page naming the 20 km plazas that qualify for the new FASTag Local Pass, and what a commuter pays with and without it. The pass launched on the Rajmargyatra app; the card's whole value was being the first page that listed the qualifying plazas before the launch traffic arrived.

## Why it is parked rather than built

- The window was five days and closed on 30 November 2026. A page published on 4 December is a page about last week's launch.
- The qualifying-plaza list is maintained inside the Rajmargyatra app, which is the only authoritative source and updates without a public changelog. A static page would go stale silently and stay wrong.
- A sibling already exists in this library — `fastag-e-notice-72-hour-explainer.md` — covering the adjacent FASTag question with the same audience and no host site.

## The fix, if it comes back

Do not rebuild the list. Build the **arithmetic**: a local-pass-vs-pay-per-trip calculator that takes the commuter's daily crossings and returns break-even trips per month. That number does not go stale when NHAI adds a plaza.

## Reuse

`reuse_as`: a "pass vs pay-per-trip" break-even calculator that ports to any toll product — monthly pass, season ticket, local pass — and sits naturally on `tollplazanearme`.

## Revisit

**2027-01-15**, and only if a toll or highway property exists by then. If none does, this rolls into `never` — the launch moment has passed and the calculator idea is already carried by the toll-plaza build.
