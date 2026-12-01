# ₹25,000 for a scam you reported within five days — the RBI compensation board from 1 January 2027

**Verdict given:** BUILD NEXT · **Notion score:** 33/45 · **Revival score:** 7/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 30 days

## Where it would live

banksnearme — a calculator page at /bank-fraud-compensation/, sitting above the branch and ATM pages.

## What it is

One screen. Enter the gross loss, any recoveries, and the date of the fraudulent transaction. It returns the compensation you can claim (85% of the net loss, capped at ₹25,000, only where the loss is under ₹50,000), the last date you can report it (five calendar days from the transaction), and the date the bank must answer by (45 days domestic, 60 cross-border). No article, no advice — the arithmetic and the clock.

## How to build it

Read the RBI directions for the exact caps and timelines, write the three-input calculator in one HTML file, and add a one-line method note naming the directions and their date. The hard part is not code, it is resisting the urge to add a blog post around it.

**Effort:** about 5 hours.

## How it makes money

banksnearme city page → the calculator → the branch and ATM pages for the 'where do I file it' step → a lead form for a paid complaint-drafting service. The searcher is mid-loss, which is the strongest intent the site will ever see.

## Pros

- The rule is dated, numeric and published: applies to transactions on or after 1 January 2027 (RBI directions, 24 June 2026)
- Nobody publishes the arithmetic as a calculator — every outlet has written the explainer instead
- banksnearme already holds the branch and ATM pages the claim step needs

## Cons

- It is a one-rule page: if the RBI changes the caps the calculator is wrong, and a wrong calculator is worse than none
- The audience arrives in a panic, so any error gets complained about loudly
- The page competes with bank help pages and with the RBI's own FAQ for the same query

## The fix — what would make it worth building

Ship it as a calculator with the rule text quoted underneath and a 'last verified' date, never as an explainer. If the caps change, the page changes the same day or it comes down.

## As a reusable asset

**Reusable as:** A three-input calculator block that can sit inside any money page: loss, recoveries, date → claim amount and two deadlines. The same shape works for any regulator-set compensation scheme.

**Revisit after:** 2027-04-01 — check whether the calculator earned impressions and whether the RBI has changed the caps

## Carried from the Notion card

- **Compact keywords:** bank fraud complaint compensation; how much do I get back after UPI fraud; 1930 cyber fraud helpline complaint; report fraud within 5 days bank; RBI 25000 fraud compensation rules. Demand evidence: none measured this run — no Search Console rows exist for a fraud query on banksnearme and no third-party volume was obtained, so no figure is printed.
- **Data needed:** 1) RBI (Payments Banks — Responsible Business Conduct) Second Amendment Directions, 2026, para 33T: 85% of net loss, ₹25,000 cap, ₹50,000 gross-loss ceiling, five-day reporting to the bank and to 1930, once per lifetime, compensation available for losses up to one year from the effective date (rbidocs.rbi.org.in PDF, 24 June 2026). 2) Resolution timelines: 45 calendar days domestic, 60 cross-border (same). 3) The change from 90 to 45 days (Mint, 25 November 2026).
- **Risk line:** Do not present the compensation as automatic or guaranteed. The bank decides whether the loss is bona fide, the benefit is once per lifetime, and only losses up to ₹50,000 qualify. Attribute every figure to the RBI directions and their date. Never name a bank as refusing claims.
- **Source trend:** https://rbidocs.rbi.org.in/rdocs/Notification/PDFs/NOTI169043F03F8D9074E56A2ADBD9C350E7B13.PDF
- **Notion card:** https://app.notion.com/p/429d732a925f8184b2e3f8e7719ab7b2

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
