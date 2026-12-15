# The auto-filed appeal — a one-page drafter for the Citizen Grievance Redressal Authority

**Verdict:** PARK · **Original score:** 31/45 · **Revival:** 7/10
**Tier:** T0 · **Window:** 180 days · **Type:** Portfolio asset
**Notion card:** https://app.notion.com/p/437d732a925f81ff9cded855b7b6d2ab
**Source trend:** [The Delhi (Right of Citizen to Time Bound and Ease of Delivery of Services) Act, 2026 — Delhi Act No. 10 of 2026, 27 Aug 2026](https://sws.delhi.gov.in/static/media/E-SLA.3e06acaf9e7df687ec00.pdf)

## Where it would live

`rationcardofficernearme`, at `/delhi/service-deadline/appeal/` — a second step off the deadline clock.

## What it is

Section 7(1) and 7(2) say the appeal is filed for you: on breach, an appeal lies automatically before the Citizen Grievance Redressal Authority and the original application is deemed to be the appeal. So the citizen does not need to draft an appeal. What they need is the covering representation that puts the dates, the section numbers and the service on one page — the thing you hand over or upload when you chase the file.

## How to build it

1. Take the three inputs from the deadline clock (limit, receipt date, check date) and compute the four dates.
2. Print a one-page representation: applicant, service, designated officer, receipt date, statutory deadline, days over, the deemed-appeal date, and the sections relied on (5(5), 7(1)–(2), 7(7), 8(i)).
3. Print to A4 and to PDF from the same page. No server, no upload, no data leaves the browser.
4. A "what to attach" checklist: acknowledgement slip, application number, any rejection order with reasons under section 5(4).

**Effort:** 6 hours, most of it getting the wording right.

## How it earns

- Lead gen: a document-preparation step is the natural paid tier for a site whose audience files paperwork.
- Capture: "email me a copy of the representation" is a high-intent capture.
- Internal: doubles the page's utility without doubling the build, and makes the clock the funnel rather than the destination.

## Pros

- The Act does the hard part — the appeal already exists, so the tool only has to evidence the date.
- Six hours, and it reuses the clock's arithmetic exactly.
- High purchase intent: someone drafting a representation is about to act.

## Cons

- **The Authority's prescribed format and filing channel are not public yet.** A drafter built against a guessed format produces a document that gets returned.
- It edges from arithmetic into legal drafting, which needs a clear "this is a format, not legal advice" line and a promise of no outcome.
- If the Authority's own portal ships a form, the tool is redundant for filing (still useful as evidence).

## The fix

Wait for the Authority's rules or its first published order, then build against the real format. Meanwhile the deadline clock already prints every date the representation needs — so the fix is a template, not a new tool.

## Reuse as

A free one-page representation generator, with a paid "review my documents" step. Also a printable checklist for NGO service centres that file on behalf of citizens.

## Keywords

`delhi right to service appeal format` · `citizen grievance redressal authority delhi` · `delhi service delay complaint online` · `appeal against designated officer delhi`

## Data needed

The Authority's prescribed format, filing channel and any fee; the appellate authority named per service; the text of sections 5, 7 and 8 (available). The format is not available as of 15 December 2026.

## Risk

Medium. Producing a legal document template must not become legal advice. Attribute every section reference to the Act, carry the disclaimer, and never promise an outcome or a penalty payment to the applicant — section 8(iii) sends the money to the treasury.

## Revisit after

**15 February 2027**, or the day the Authority publishes its first order or form.

**Revival reason (7):** the strongest follow-up in this cluster and cheap to build, but blocked on a format that does not exist yet. Seven because the trigger is likely within two months and the build reuses work already done.
