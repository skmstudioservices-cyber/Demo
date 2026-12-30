# The Indian bank cyber-incident ledger, 2026 — every lender that disclosed an incident, the date, and what it suspended (NEW NICHE, PARK)

**Verdict:** PARK · **Original score:** 35/45 · **Revival:** 8/10 · **Tier:** T4 · **Window:** 180 days
**Notion card:** https://app.notion.com/p/441d732a925f81b093fdcabac4a78f45
**Source trend:** https://www.business-standard.com/industry/banking/csb-bank-detects-unauthorised-transactions-in-suspected-cyber-incident-126122401112_1.html

## Where it would live

NEW NICHE — bank service status. Name candidates (check availability at a registrar; never assume any is free): bankincident.in, indianbankwatch.in, bankstatus.in.

## What it is

One row per disclosed incident: lender, date of the exchange filing, what the filing says happened, which services were suspended, whether they were restored, and the filing link. No estimates, no aggregation beyond what the filing states.

## How to build it

Data Collector first: pull each lender's BSE/NSE filing and date it. Then Design: a single filterable table page. 6 hours for the first version, seeded with the December 2026 rows.

**Effort:** 6 hours.

## How it earns

No portfolio site has standing. On a new market-security site the honest routes are a cyber-insurance or security-vendor sponsorship and display ads. Do not build this as affiliate content.

## Pros

['A dated, source-linked table no outlet maintains — the cleanest link magnet in the run', 'T4 structural: Indian bank cyber disclosures are rising, not falling', 'Every row is checkable against an exchange filing']

## Cons

['No portfolio site has standing on banking security', "Defamation exposure if any row drifts from the filing's own words", 'No monetisation until a domain exists']

## The fix

Build it as a public reference table on a new banking-status domain, with every row quoting the filing verbatim and linking to it — never summarising beyond it.

## Reuse as

A running 'which bank disclosed what, when' reference table that doubles as a free status checker on the same domain.

## Revisit after

2027-03-31

## Keywords

banking cyber attacks | bank of india internet banking down | which bank had a cyber incident | bank of maharashtra 92 crore fraud | indian bank cyber incident list 2026

## Data needed

One row per disclosed incident: lender, date of the exchange filing, what the filing says happened, which services were suspended, whether restored, filing link. Refresh 27 Dec 2026: Livemint 26 Dec 19:49 IST names eight banks under scrutiny since October (BoI, BoM, BoB, SBI, Kotak Mahindra, Indian Bank, Punjab & Sind Bank, CSB Bank) and says trackers found no evidence of one coordinated attack; Bank of Maharashtra Rs 92.54 crore across 1,113 transactions; BoI filing 24 Dec 2026 (attempted incident in the UA transaction flow, fund transfer and beneficiary addition suspended, QR suspended, credentials of a few customers suspected compromised); CSB Bank filing 24 Dec 2026 (unauthorised transactions, services suspended then restored, no count or value); SBI Life suspected incident (Business Standard 24 Dec 2026).

## Risk

Attributed fact only. Every row says 'per the lender's exchange filing dated X'. Never state that core banking was breached, never state a number of affected customers — neither Bank of India nor CSB disclosed one — and never use 'hack' where the filing says 'attempted' or 'suspected'.

## Update 30 December 2026 — nine lenders, and Bandhan closed the list on 28 December

Hindustan Times (29 December 2026) names nine banks that disclosed a cybersecurity incident in December: Kotak Mahindra Bank (suspicious cloud activity, 14 Dec), Bank of Maharashtra (₹92.54 crore across 1,113 unauthorised transactions through 57 banks, 14–17 Dec), Punjab & Sind Bank (attempted, 22 Dec), Bank of India (suspected credential compromise, 24 Dec), CSB Bank (unauthorised transactions, 24 Dec), Karur Vysya Bank (KVB DLite, 26 Dec), Saraswat Co-operative Bank (27 Dec), Axis Bank (27 Dec) and Bandhan Bank (28 Dec, SEBI LODR filing). The government told the Lok Sabha on 28 December that SBI records exposed on the dark web in October 2026 affected 4,280 customers (Financial Express, 29 Dec 2026). Gujarati 'બેંક' trending at 100+ searches (Trends24, 30 Dec 2026, 06:40 IST). Revival held at 8 — the ledger is still the right shape, still has no host site.
