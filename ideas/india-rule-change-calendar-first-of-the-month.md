# The first of the month is the deadline — India's rule-change calendar for 1 January 2027

**Verdict given:** PARK · **Notion score:** 30/45 · **Revival score:** 7/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 27 days

## Where it would live

NEW NICHE — a rule-change calendar. Nothing in the portfolio tracks regulation: digipincode tracks addresses, examstatus tracks exams, skmtools tracks visibility. A page that answers 'what changes on 1 January and what do I have to do' has no host today.

## What it is

Five separate rulebooks change on the same date, and no Indian publisher keeps them in one table. On 1 January 2027: the Consumer Protection (E-Commerce) Amendment Rules, 2026 take effect (sponsored listings must be disclosed, a 'prior price' must be the lowest price in the preceding 30 days, dark-pattern self-audit certificate on display); e-invoicing extends to reverse-charge self-invoices and imported services; three TRAI interconnection regulations take effect, cutting the domestic carriage ceiling from 35 paise to 6 paise a minute; the Bharatiya Vayuyan Niyam, 2026 replace the Aircraft Rules, 1937 (220 rules, eight chapters, six schedules); and the RBI's revised fraud-liability and recovery-agent rules apply to banks and NBFCs. The asset is one table — date | what changes | who it hits | the one action — with a per-row source and a permanent URL per date.

## How to build it

A static generator over a JSON file of rule changes: one row per rule, columns date, instrument, who it hits, what to do, source URL, gazette reference. Build the 1 January 2027 set first (about 12 rows), then add February and April. 8 hours for the generator and the first date; two hours per new month after that.

**Effort:** about 8 hours.

## How it makes money

Three plausible paths and none of them exists yet: a compliance-software affiliate (ClearTax, Zoho Books), a CA lead form, and a sponsorship from a payroll or GST platform. The page is also the natural top of a paid alert ('what changes next month, for your business type').

## Pros

- A permanent, recurring asset: the first of every month has new rules, and the archive compounds
- Every row is an official gazette notification with a date — the cleanest data spine available in India
- Search intent is 'what changes on 1 January 2027', which is asked every December and again every March and April

## Cons

- No existing site can host it; this is a new domain, a new brand and a new audience in one step
- Compliance content carries real liability if a row is wrong or a date slips
- The work is continuous — a monthly sweep of the gazette, not a one-off build

## The fix — what would make it worth building

Register the property before the window, not during it. The cheapest first version is 12 rows for 1 January 2027 on a static page with a plain name, no CMS and no email capture — prove the query exists, then add the generator and the alert.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. That is worth more than a dead card: a free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** A 'what changes on the 1st' reference table and a free monthly alert — the same JSON driving a page, an email and a small 'does this apply to me' filter.

**Revisit after:** 2027-03-01 — revisit before the 1 April 2027 cluster (new financial year), which is the second-biggest date in the Indian compliance calendar

## Carried from the Notion card

- **Compact keywords:** what changes from 1 january 2027 · new rules india january 2027 · e-commerce rules 2027 sellers · trai new rules 1 january 2027 · new rules from april 2027. Demand evidence: none from a named source — this is a new niche with no property, so there is no Search Console data and no volume figure is printed.
- **Data needed:** One row per instrument, each with the gazette or PIB link and date: Consumer Protection (E-Commerce) (Amendment) Rules, 2026 — PIB, 10 Sep 2026, in force 1 Jan 2027. E-invoicing RCMDOM/RCMIMP — Notification 04/2026-Central Tax, 26 Oct 2026, GSTN advisory 17 Nov 2026. TRAI interconnection amendments (17th Amendment to IUC Regulations and two others) — notified 1 Dec 2026, effective 1 Jan 2027. Bharatiya Vayuyan Niyam, 2026 — PIB factsheet, 4 Nov 2026, in force 1 Jan 2027. RBI fraud-liability and recovery-agent directions — secondary source only in this run (Paisavy guide), primary circular not located; verify before publishing that row.
- **Risk:** Medium-high. Compliance content. Every row carries the instrument number, the notification date and the source link; never state a penalty or a threshold without the clause. Where the primary circular has not been read, the row is omitted rather than summarised from a secondary source.
- **Source trend:** https://gazettetracker.com/commencements
- **Notion card:** https://app.notion.com/p/42cd732a925f81379d85e4dace8353d5
