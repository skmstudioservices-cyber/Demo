# How long the queue actually is — a live wait-time board for Aadhaar Seva Kendras (WEAK: no data, no feed, no way to keep it true)

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 3/10 · **Tier:** T4 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/433d732a925f8199a28dd72f121c922b
**Source trend:** https://www.bhaskarenglish.in/local/gujarat/news/uidai-aadhaar-enrolment-update-rules-marriage-certificate-norms-139931558.html

## Where it would live

aadhaarcenternearme — the city pages already list the centres, so a wait time is the one field they lack.

## What it is

Aadhaar Seva Kendras run on appointments, and the appointment slots are visible on the UIDAI portal. The obvious page is 'how busy is the centre near me today' — a running number, refreshed, city by city.

## How to build it

Scrape appointment availability per centre per day from the UIDAI appointment flow, aggregate to a busy/quiet score, and show it on the city page. 20 hours, and the scraping is the whole job.

**Effort:** 20 hours.

## How it earns

Weak. aadhaarcenternearme has no measurable Search Console footprint in the portfolio's demand file (portfolio.md, 5 Dec 2026), so there is no traffic to convert.

## Pros

A running number on a page that currently has none; the underlying data is public; it would be the only wait-time board for Aadhaar in the country.

## Cons

The UIDAI appointment flow is session-based and rate-limited; a scrape would break weekly and need a maintained worker. No Search Console evidence that anyone searches for it. And a wrong wait time sends someone on a two-hour trip — the failure mode is worse than having no page.

## The fix

If it is ever built, do not publish a predicted wait. Publish only what is observed: 'the next slot at this centre is on 17 December' — a fact from the portal, not an estimate. That reframes it from a guess to a lookup, and a lookup is defensible.

## Reuse as

A 'next available appointment' field on each centre card, refreshed once a day. Not a board, not a tracker — one date per centre.

## Revisit after

2027-06-01

## Keywords

aadhaar centre waiting time | aadhaar seva kendra queue | aadhaar appointment availability today | aadhaar centre near me — the last has qualitative standing only; the first three have no evidence at all

## Data needed

Per-centre appointment availability from the UIDAI portal, refreshed daily, plus a worker to keep it fresh. Neither exists today.

## Risk

Medium. A stale or wrong wait time is a wasted trip for a reader who trusted it. No brand-safety issue.

## Why this revival score

3 — the data has to be scraped from a session-based portal and maintained forever, and the host site has no measured demand. Revisit only if a public appointment feed appears, or if aadhaarcenternearme starts showing impressions.
