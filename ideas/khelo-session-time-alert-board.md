# Khelo India session-time alert board — the page that emails you when the gate opens

- **Verdict:** PARK · **Original score:** 34/45 · **Revival:** 7/10
- **Tier:** T2 (future-dated) · **Window:** 20 days · **Revisit:** 8 December 2026
- **Site:** hotelnearme
- **Notion:** https://app.notion.com/p/42bd732a925f81c7a199efe7c1faf569
- **Source trend:** New Indian Express, "Telangana takes Khelo India Youth Games beyond Hyderabad to five districts", 30 November 2026 — https://www.newindianexpress.com/states/telangana/2026/Nov/30/telangana-takes-khelo-india-youth-games-beyond-hyderabad-to-five-districts

## What it is

One row per venue per day for the five district venues: sport, date, session times, and a "tell me when timings publish" capture. It feeds the departure clock already built in `builds/tools/stadium-to-bed` — once the real session start is known, the board answers "leave at 04:14" instead of "leave before dawn".

## Where it would live

`hotelnearme` → `/khelo-india-2026/timings/`, with five town variants.

## How to build it

Reuse the stadium-to-bed page shell. Add a table of venue × date rows with a nullable start/end column, and a single email field. 4 hours on top of the existing build. No new library, no API.

## How it earns

The alert list is the owned asset: a family that asked to be emailed when the Khammam timings publish is a warm lead for the town hotel page, and the list survives the event for the next edition.

## Pros

- The only page in the set that converts before the user knows what they want to buy.
- Zero data work beyond copying the official timings table once it exists.
- Reusable for every future Khelo edition and every state games.

## Cons

- Session-level timings were not published on 3 December 2026 — only date ranges. Building today means inventing times.
- The email capture needs a working backend; hotelnearme is a static Pages site.

## The fix

Ship it as a static table with a `mailto:`-free form posting to the existing Cloudflare Worker once one is wired, and in the meantime publish the date-level table with a "check back on 8 December" line. Do not gate the table behind the email field.

## Reuse as

A **date-and-time board** template for any multi-venue event — state games, university sports meets, district melas.

## Keywords

khelo india 2026 session timings · khelo india khammam archery schedule · khelo india ticket price 2026 · khelo india live streaming schedule

## Data needed

Official session timings per venue per day (Khelo Telangana schedule, not published as of 3 Dec 2026); entry/ticket rules from SATS.

## Risk

Low. Never imply affiliation with Khelo India or SATS. No ticket price unless an official source states one.
