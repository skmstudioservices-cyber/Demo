# e-Way bill numbers go 12 to 14 digits on 1 January 2027 — and no GST surface in the portfolio

**Verdict given:** WEAK · **Notion score:** 27/45 · **Revival score:** 3/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 24 days

## Where it would live

NO FIT as a page. There is no GST, tax or compliance property anywhere in the portfolio. digipincode answers paperwork but its audience arrives with a pincode, not a return. skmtools audits business visibility, so a GST field-length checker would sit on a site whose visitors did not come for it. The only honest home is the hub's free-tool library.

## What it is

GSTN's advisory of 4 November 2026 changes the e-way bill numbering format from 1 January 2027: the e-way bill number moves from 12 digits to 14, and the consolidated e-way bill from 10 digits to 11. The reason is capacity, not policy — the old numbering was running out. The practical failure is mechanical: any ERP field, Tally or Busy validation rule, transporter portal paste field, Excel macro or WhatsApp template that hard-codes 12 digits either truncates a valid number or throws a validation error, and the bill cannot be produced at the counter while a driver waits. Same date, separate change: e-invoicing becomes mandatory for reverse-charge self-invoices (RCMDOM) and import of services (RCMIMP), which already has its own card.

## How to build it

Four hours. One format table (old vs new, both documents, with the exact field length and a worked example of each); the four break points a business actually hits (ERP field length, Tally/Busy custom validation, the transporter portal paste field, any macro or template that reformats the number); a one-page readiness checklist saying who to ask and when to test; and an FAQ that answers 'will my old bills become invalid' (no) and 'what if the portal rejects a 14-digit number' (escalate, never truncate).

**Effort:** about 4 hours.

## How it makes money

None directly. No GST filing product, no CA referral deal signed, no affiliate route. The asset earns the visit and the email signup at best, which is why it belongs in the tool library rather than on a site.

## Pros

- The change is dated, precise and published: GSTN advisory, 4 November 2026, effective 1 January 2027, with both digit counts stated exactly
- The failure mode is mechanical and searchable — 'e-way bill number not accepted' is a person stuck at a counter, not a reader browsing policy
- The numbering change never expires, so the page keeps earning after the 1 January urgency fades

## Cons

- No GST or compliance site in the portfolio, so the page would earn no authority for the query
- Monetisation is close to zero without a signed CA or filing-platform referral
- The urgency window is short: most of the search volume lands in the last ten days of December and the first week of January
- A dozen CA and tax-publisher sites will publish the same advisory, so the link magnet is weak

## The fix — what would make it worth building

Ship it as a free field-length checker in the hub's tool library rather than as a page: paste an e-way bill number, get back whether it is a valid 12-digit legacy or 14-digit new-format number, with the GSTN advisory quoted underneath. Four hours, no host site needed, and it is the only form this idea earns in. A signed referral to a filing platform or a CA network would make it a page and move it to BUILD NEXT.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. A free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** A standalone free tool in the hub library: 'e-way bill number checker'. One paste field, one format verdict, the GSTN advisory quoted below, and a link to the readiness checklist. This is the version worth building.

**Revisit after:** 2026-12-28 — build it in the last week of December so it is live before the first 14-digit bill is rejected. If the tool has not shipped by 15 January 2027, re-score to 1 and treat the numbering change as background.

## Carried from the Notion card

- **Compact keywords:** eway bill 14 digit number | e way bill format change 2027 | e-way bill number not accepted | consolidated eway bill 11 digit | eway bill 12 digit error | GST eway bill new format — no volume figure sourced this run; the portfolio has no Search Console footprint for any GST query
- **Data needed:** GSTN advisory of 4 November 2026 on the revision in e-way bill and consolidated e-way bill numbering formats, effective 1 January 2027: e-way bill 12 digits to 14, consolidated e-way bill 10 digits to 11. For the checklist: field-length settings in the common ERP, Tally and Busy invoice modules, and the transporter portal's paste field. Every digit count comes from the advisory, not from a secondary summary.
- **Risk line:** Not tax advice. Quote the GSTN advisory as the authority and say 'confirm with your CA'. Never tell a reader what to do about a rejected bill beyond 'do not truncate the number — escalate to the portal helpdesk'.
- **Source trend:** https://validraft.in/regulatory-updates/
- **Notion card:** https://app.notion.com/p/42fd732a925f8160aa07e4f59d919691

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
