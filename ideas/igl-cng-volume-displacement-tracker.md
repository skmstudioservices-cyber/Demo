# IGL's shrinking CNG tank — the Delhi volume-displacement tracker

- **Verdict:** PARK · **Original score:** 30/45 · **Revival:** 6/10
- **Tier:** T4 · **Window:** 365 days · **Revisit:** 2027-02-15
- **Site:** cngpumpsnearme — /delhi/volumes/ as a quarterly table under the station map
- **Notion:** https://app.notion.com/p/42bd732a925f81ee9134d5b1e6d11423
- **Source trend:** https://economictimes.indiatimes.com/industry/renewables/ev-push-threatens-indias-cng-business-as-delhis-new-rules-put-200000-kg-daily-igl-sales-at-risk/articleshow/136274626.cms

## What it is

A four-row-a-year table: Indraprastha Gas' disclosed CNG volumes for Delhi against the count of L5 electric three-wheelers registered in the same quarter. The Economic Times reported on 29 November 2026 that Delhi's 2027 rule puts about 2,00,000 kg a day of IGL CNG sales at risk; this page is the running number behind that claim, refreshed each quarter instead of argued once. It is the only page in the portfolio where the CNG station map meets the electric switch.

## Where it would live

cngpumpsnearme — /delhi/volumes/ as a quarterly table under the station map

## How to build it

8 hours. IGL publishes volumes in its quarterly results deck (investor relations page, PDF). Delhi L5 registrations come from the Vahan dashboard, which has no clean export and needs manual capture. Two columns, four rows a year, one line chart. No API.

## How it earns

cngpumpsnearme station pages are the money pages and this is the authority page above them; the secondary audience is IGL shareholders searching for volume commentary, which sells nothing but earns links from energy and market desks.

## Pros

- The only portfolio site with standing on the CNG side of the story — cngpumpsnearme already holds the station dataset
- A running number nobody else maintains at city level; IGL reports company-wide, not Delhi-specific
- Survives the trend: it keeps earning for as long as the switch takes, which is years

## Cons

- Four data points a year means four reasons to visit, not a traffic page
- No purchase intent at all — nobody searches 'IGL CNG volume Delhi' on the way to buying something
- Vahan has no stable export for L5 by fuel, so the electric column is a manual weekly capture

## The fix

Do not build it as a live tracker. Build it as a four-row table that appends on each IGL result, and put it under the Delhi station page rather than on a URL of its own.

## Reuse as

A two-series 'market being displaced' table — one incumbent series, one replacement series, four rows a year — reusable for petrol vs EV two-wheelers or diesel vs CNG trucks

## Keywords

igl cng volume delhi · cng sales decline delhi · cng station closing delhi 2027 · igl q3 fy27 results

## Data needed

IGL quarterly CNG volumes (investor relations results deck); Delhi L5 electric three-wheeler registrations by quarter (Vahan dashboard, manual capture); the 2,00,000 kg/day exposure figure (Economic Times, 29 Nov 2026)

## Risk

Low. Quote IGL's own disclosed numbers and never infer a station closure from a volume fall — a station can close for a lease reason.
