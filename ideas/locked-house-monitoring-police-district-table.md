# Locked house monitoring — which police districts watch your flat while you are away (policestationsnearme)

**Verdict:** PARK · **Original score:** 25/45 · **Revival:** 6/10 · **Tier:** T1 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/435d732a925f81728d67c66e2dc76370
**Source trend:** https://www.thehindu.com/news/the-hindu-morning-digest-december-13-2026/article71809011.ece

## Where it would live

policestationsnearme, as a scheme table on the district pages. The site already answers 'where is my police station'; this answers 'what will that station do for me', which is the only civic-service question the template cannot currently hold.

## What it is

Bengaluru South police launched a Locked House Monitoring System on 11 December 2026, offering free CCTV cameras to residents who are out of station (The Hindu morning digest, 13 December 2026). Every other city's residents will ask the same question within the week. The asset is a district-level table: scheme name, free or paid, what the resident must provide, the application channel, and a source URL with its date.

## How to build it

1) Confirm the Bengaluru South scheme from the police note. 2) For each of the ten cities the cluster already covers, check the police department's citizen-services page for an equivalent. 3) One row per district with source and date. 4) Blank is a published answer ('no scheme found as of <date>'), not a gap to fill by guessing. 6 hours, of which 4 are verification calls.

**Effort:** 6 hours.

## How it earns

policestationsnearme district pages. Monetisation is weak - the value is civic authority and the habit of returning, not revenue.

## Pros

- The template and the district pages already exist, so this is a data job
- A single dated row is more useful than the news story, which names one city
- It gives the site a reason to be visited that is not an address lookup

## Cons

- Only one city is documented, so the first version is one row and nine honest blanks
- policestationsnearme has no measurable Search Console footprint on file
- Police schemes change quietly and a stale 'free CCTV' row is a real harm

## The fix

Ship it as a dated register, not a directory: every row carries 'verified on <date>', and a row that cannot be verified says so. One city is enough to start; the value is the method and the date stamp.

## Reuse as

A free 'is my district covered' lookup: pick your city, see the scheme, the documents and the application link. Small, always-on, no trend needed.

## Revisit after

2027-03-01

## Keywords

locked house monitoring police (no measured volume obtained) | police station near me (no volume obtained; policestationsnearme has no Search Console footprint on file) | house watch police while on vacation (none obtained) | CCTV for locked house police (none obtained). No third-party volume figure obtained.

## Data needed

Bengaluru South LHMS launch note (11 Dec 2026, The Hindu); each city police department's citizen-services page for an equivalent scheme; application channel and documents per district; source URL and date per row.

## Risk

Low-medium. Do not describe any police district as failing to offer a scheme. Do not publish CCTV coverage maps or anything that tells a burglar which houses are monitored.

## Revival score

6/10 — 6 - the shape is right for the site and the data cost is six hours, held back only by having one confirmed city. It becomes an 8 when three districts are verified.
