# Free ATM transactions left this month — the RBI 27 November slip checker

**Verdict given:** PARK · **Notion score:** 27/45 · **Revival score:** 5/10
**Tier:** T4 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 365 days

## Where it would live

NEW NICHE — a personal-finance site. atmsnearme finds the machine; it has no standing on your account's free-withdrawal count.

## What it is

Three fields — bank, account type, withdrawals already made this month — and the tool returns how many free ATM withdrawals are left and what the next one costs. The rule table is the product; the counter is the hook.

## How to build it

Build the bank x account-type table from each bank's published schedule of charges, with the circular date on every row. Then a counter that subtracts from the free count. Static page plus a JSON table; no login, no account access.

**Effort:** about 8 hours.

## How it makes money

Ads only on a near-me property. On a finance site it becomes a bank-account or salary-account affiliate comparison, which is where the money actually is.

## Pros

- The RBI Master Direction took effect 27 November 2026, so the question is in people's heads right now
- A rule table plus a counter is a small, honest free tool with almost no maintenance
- Every figure is published by the banks themselves, so the data is defensible

## Cons

- No portfolio site has personal-banking standing — the concept fails the forced-connection test today
- Banks change their free-transaction counts quietly, so the table rots
- Thin monetisation without a finance niche

## The fix — what would make it worth building

Do not build it on a near-me site. Park it as the first free tool of a personal-finance niche: 'how many free ATM withdrawals do I have left' is a question with a one-screen answer and a bank-affiliate exit.

## As a reusable asset

**Reusable as:** a free 'free withdrawals left' counter — the lead magnet for a personal-finance niche

**Revisit after:** 2027-04-01 (only if a personal-finance niche is registered; the rule is structural, so the idea does not expire)

## Carried from the Notion card

- **Compact keywords:** how many free atm transactions per month · atm charges after free limit · sbi free atm transactions 2026 · rbi atm rules 27 november 2026. Demand evidence: none from a named source this run — no Search Console property covers banking queries and no keyword tool was queried.
- **Data needed:** RBI Master Direction on ATM and PoS cash withdrawal, effective 27 November 2026 (rbi.org.in), which requires banks to alert customers on free-transaction usage. Per bank: free count by account type, metro vs non-metro, charge per extra transaction, and the circular date — from the bank's own schedule of charges. MISSING: the per-bank table has not been collected; that is the blocker.
- **Risk line:** Money advice. Publish the rule and the bank's own published charge, never a recommendation to switch banks or a claim that a charge is unlawful. Every figure carries the bank circular date.
- **Source trend:** https://catalystfinedge.com/news/
- **Notion card:** https://app.notion.com/p/427d732a925f8166ac44f8dc8a1edfac

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
