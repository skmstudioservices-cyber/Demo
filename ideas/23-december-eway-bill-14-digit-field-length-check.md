# The 14-digit e-way bill from 1 January 2027 - the field-length check before your billing software rejects a number (skmtools, PARK)

- **Slug:** `23-december-eway-bill-14-digit-field-length-check`
- **Verdict:** PARK
- **Original score:** 26/45
- **Revival score:** 5/10
- **Tier:** T2 | **Type:** Portfolio asset | **Window:** 40 days
- **Where it would live:** skmtools, as a free validator. No dedicated money page exists behind it.
- **Notion card:** https://app.notion.com/p/43fd732a925f81638cadfa32a0cf7967
- **Source trend:** https://taxguru.in/goods-and-service-tax/gst-1st-january-2027-rcm-invoicing-longer-bill-numbers.html (2026-12-19)

## Why the revival score

5 - the change is real, dated and compulsory from 1 January 2027 (GSTN advisory 4 November 2026: e-way bill numbers go from 12 to 14 digits, consolidated from 10 to 11), and a validator is a two-hour build. It stays at 5 because the audience is a GST-registered business above the Rs 5 crore e-invoicing threshold and nothing in the portfolio serves that size of business: skmtools is a small-business visibility surface, and a free field-length checker has no buyer behind it. Re-score to 7 if a billing-software or CA audience surface is ever added.

## What it is

One input, one answer: paste an e-way bill number and get a pass or fail against the 14-digit format (11 digits for a consolidated e-way bill), plus the date the rule applies from. A second tab lists which documents need an IRN from 1 January 2027 under reverse charge. No login, no storage of the number.

## How to build it

One self-contained HTML page: a length-and-charset check, a format table and a printable one-pager for the accounts desk. 3 hours, most of it copy about the Rs 5 crore threshold. Source: GSTN advisories of 4 November 2026 and 17 November 2026; Notification No. 04/2026-Central Tax and 05/2026-Central Tax, both 26 October 2026.

**Effort:** 3 hours.

## How it earns

A lead magnet to the skmtools business visibility audit, which is the wrong buyer for a GST compliance tool. Effectively no money.

## Pros

Dated, compulsory and boring in the way that makes people search; a validator is the cheapest possible artefact; the same page survives for years as a reference table.

## Cons

Angle fit 2/5 - no portfolio site serves businesses above the Rs 5 crore e-invoicing threshold. The pipeline already holds a PARK card on reverse-charge e-invoicing, so this would be the third GST card in a row that nobody can host.

## The fix

Build it for the people who will field the phone calls - billing-software support desks and CA firms - and host it where they already look, not on skmtools. Without that audience, publish the format table only and skip the validator.

## Reuse as

A reference table: document type, old number length, new number length, effective date - the row a support desk pastes into a reply.

**Revisit after:** 2027-01-15

## Keywords

eway bill 14 digit from 1 january 2027 | eway bill number format change | gst e invoice rcm self invoice | eway bill excel template update. No volume source obtained 23 Dec 2026; no figure printed.

## Data needed

GSTN advisory, 4 November 2026: e-way bill number 12 to 14 digits, consolidated e-way bill 10 to 11 digits, from 1 January 2027. Notification No. 04/2026-Central Tax (26 October 2026) and No. 05/2026-Central Tax (26 October 2026): reverse-charge self-invoices under e-invoicing from 1 January 2027, GST INV-01 version 1.2. GSTN advisory, 17 November 2026: voluntary trial window from 15 December 2026.

## Risk

Not tax advice. Say plainly that this is a reporting and format change that creates no new tax, and that it applies only above the Rs 5 crore e-invoicing threshold. Every threshold names its notification and date.
