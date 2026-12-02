# DIGIPIN is now a KYC field — the address code your broker may ask for

**Verdict given:** PARK · **Notion score:** 27/45 · **Revival score:** 5/10
**Tier:** T1 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 120 days

## Where it would live

digipincode-india — the only property in the portfolio that turns a coordinate into a DIGIPIN and back, which is exactly the tool someone needs when a form asks them for the code.

## What it is

SEBI's 25 November 2026 circular simplifying KYC and rationalising the KRA risk framework lists the Central KYC Identifier and 'Digital Postal Index Number (DIGIPIN), if available' among the fields an intermediary uploads to the KRA system. That is a soft trigger: no intermediary is obliged to ask, and there is no deadline. The asset is a two-way converter plus a plain answer to 'my broker is asking for a DIGIPIN, what do I give them'.

## How to build it

One page on digipincode-india: a converter (coordinates to DIGIPIN, DIGIPIN to a map pin), a three-step 'what to give your broker' block, and a dated note of the SEBI clause with the 'if available' wording quoted exactly. Wire the existing D1 tables; no new dataset.
**Effort:** about 6 hours.

## How it makes money

Converter page → DIGIPIN-change alert signup → broker account-opening affiliate if one exists. Weak: the visitor's question is answered in one screen and the affiliate does not exist yet.

## Pros

- The dataset already exists on the site — this is a wiring job, not a data job
- SEBI is a citable, stable source with a clause number, not a press report
- A converter is a linkable utility for logistics, fintech and property writers

## Cons

- Angle fit 3/5: the site is about addresses, not securities KYC, so the bridge is the code itself and nothing more
- No verified search demand for 'digipin for kyc' — the query may not exist yet
- SEBI's 'if available' means the whole premise can stay hypothetical for a year

## The fix — what would make it worth building

Wait for a form, not for a circular. The moment any large broker (Zerodha, Groww, HDFC Securities) shows a DIGIPIN field in its account-opening flow, this becomes a SHIP NOW page with a real query behind it. Until then the converter is worth building only as a free tool on the existing digipincode-india site, not as a KYC page.

## As a reusable asset

A two-way DIGIPIN converter — the same utility already parked under 'DigiPIN vs PIN Code', and the shape that survives even if the KYC angle dies.

**Reusable as:** A two-way DIGIPIN converter — the same utility already parked under 'DigiPIN vs PIN Code', and the shape that survives even if the KYC angle dies.
**Revisit after:** 2027-02-01

## Carried from the Notion card

- **Compact keywords:** digipin for kyc | digipin kaise nikale | digipin generator | digipin kyc broker | digipin vs pincode. Demand evidence: none verified for the KYC-specific phrases — check Search Console and Keyword Planner before quoting a volume. The generic DIGIPIN phrases carry a small real signal on digipincode-india per the 24 Nov 2026 Search Console pull.
- **Data needed:** SEBI circular of 25 Nov 2026 (clause number and exact 'if available' wording); the current KRA upload field list; whether Zerodha, Groww or HDFC Securities have added a DIGIPIN field to their account-opening form; the DIGIPIN technical document (Mar 2025, revised May 2026) for the conversion arithmetic.
- **Risk line:** Medium-low. SEBI's wording is 'if available' — never imply the code is mandatory or that a form will be rejected without it. Attribute the qualifier to SEBI every time. DIGIPIN is privacy-adjacent: quote India Post and IIT Hyderabad's own statements, do not editorialise about surveillance.
- **Source trend:** https://taxguru.in/sebi/sebi-simplifies-kyc-process-rationalises-risk-management-framework-kras.html
- **Notion card:** https://app.notion.com/42ad732a925f81dd9141d512b7842ce8

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
