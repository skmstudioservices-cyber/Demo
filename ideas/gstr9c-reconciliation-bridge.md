# The GSTR-9C reconciliation bridge - turnover and ITC, five tables, and no public number to compute (skmtools)

**Verdict:** PARK · **Original score:** 30/45 · **Revival:** 5/10 · **Tier:** T2 · **Window:** 14 days
**Notion card:** https://app.notion.com/p/439d732a925f81a29f40e0fd52daffd0
**Source trend:** https://www.taxmann.com/post/blog/gstr-9-applicability (2026-12-06)

## Where it would live

skmtools, beside /tools/gstr-9-late-fee-clock/. Not a near-me site: nothing in this story ends in a place.

## What it is

Where aggregate turnover exceeds Rs 5 crore, rule 80(3) requires a self-certified GSTR-9C reconciliation alongside GSTR-9, both due 31 December 2026 (Taxmann, 6 Dec 2026). GSTR-9C is a bridge: books turnover to GSTR-9 turnover in Table 5, GSTR-2B against GSTR-3B against books in the ITC tables, expense heads in Table 14. Notification 05/2026-Central Tax (26 Oct 2026) makes several of those tables optional for FY 2025-26, which changes which gaps still matter.

## How to build it

1) Five sheets: turnover bridge, ITC bridge, expense-head split, difference column, DRC-03 flag. 2) One worked example with real-looking numbers, every cell a visible formula. 3) A one-page explainer of which tables are now optional. 4) Download as XLSX, not a web form. 6 hours.

**Effort:** 6 hours.

## How it earns

skmtools audit enquiry plus a CA-filing lead-gen block. Weaker than the late-fee clock because the page cannot show a number before the download.

## Pros

The reconciliation is the part of annual-return season that actually takes the hours, and every existing guide is a wall of prose. A spreadsheet that mirrors the form is a linkable download.

## Cons

No public data. The page cannot compute anything without the user's books, so it earns no featured snippet, no AI quote and no self-test block. It is a lead magnet with no hook.

## The fix

Ship it as an XLSX template with a worked example, gated behind an email, not as a calculator. Revisit for the FY 2026-27 season in December 2027.

## If it ships as a tool

A downloadable XLSX bridge template plus a one-page explainer of the tables that Notification 05/2026-CT made optional.

## Revisit

2027-12-01

## Keywords

gstr-9c reconciliation format | gstr-9c table 5 turnover reconciliation | gstr-9c itc reconciliation 2b vs 3b | gstr-9c difference drc-03. Demand: unmeasured - no Search Console property in the portfolio carries a GST query set and no third-party volume was obtained.

## Data needed

GSTR-9C tables 5B-5O and Table 14 (Notification 05/2026-CT, 26 Oct 2026); rule 80(3) threshold above Rs 5 crore (Taxmann, 6 Dec 2026); Circular 246/03/2025-GST, 30 Jan 2025, on 9 and 9C being one return.

## Risk

Arithmetic only. A reconciliation template that looks authoritative and is wrong is worse than no template; every cell needs a visible formula and the page must say it is not advice.

## Revival score

**5/10** — 5/10 - the demand is real and dated, but every input is the filer's private books, so the asset can only ever be a template. It becomes buildable the moment it is shipped as a downloadable XLSX bridge instead of a web calculator.
