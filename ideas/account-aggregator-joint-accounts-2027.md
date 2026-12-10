# Your joint account joins the Account Aggregator from 1 January 2027 - the consent board (PARK)

**Verdict given:** PARK · **Notion score:** 27/45 · **Revival score:** 5/10
**Tier:** T2 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 22 days

## Where it would live

**banksnearme** - the only site in the portfolio whose audience already holds the account in question. It fits badly: banksnearme answers 'where is my branch', not 'who may read my statement'.

## What it is

The RBI's Statement on Developmental and Regulatory Policies of 4 December 2026 extended the Account Aggregator framework to deposit accounts held jointly by two or more individuals and to accounts held by legal entities. The asset would be a consent board: for each account type, whether it can be shared from 1 January 2027, who can request it, and what the consent looks like when it is revoked.

## How to build it

A four-row table (single deposit / joint deposit / proprietorship / company) with the rule and the date, plus one screenshot-level check of an AA app to see whether joint accounts actually appear. 4 hours, and the honest half of that is verifying the app behaviour rather than quoting the press release.

**Effort:** about 4 hours.

## How it makes money

banksnearme city pages. Weak: the reader arrives worried about privacy, not shopping for a bank, so the click path to a branch listing is a stretch.

## Pros

- A dated rule change with a fixed commencement, so the page has a natural publication date
- Almost nobody has written the joint-account version - the coverage stopped at 'AA is expanding'
- The four account types make a small, clean table that prints well

## Cons

- No measurable query demand: people search for AA consent after a problem, not before one
- Consent and liability language edges into financial advice, a flagged sensitive niche
- The commencement date for the joint-account measure is not stated in the policy statement itself
- banksnearme has no financial-privacy audience to convert

## The fix — what would make it worth building

Ship it as a four-row reference table inside an existing banksnearme bank page - 'which of my accounts can be shared from 1 Jan 2027' - and never as a page of its own. Add the app check before publishing; a table of rules with no evidence that any app implements them is a table nobody trusts.

## As a reusable asset

**Reusable as:** a four-row account-type reference table (single, joint, proprietorship, company) reusable in any page about consent, KYC or financial-data sharing.

**Revisit after:** 2027-01-20

**Why revival 5:** Revival 5: the rule is real and dated, but the demand is post-problem, the host converts badly, and the fix turns it into a four-row table rather than a page. Worth having, not worth a build slot.

## Carried from the Notion card

- **Compact keywords:** account aggregator joint account; RBI account aggregator new rules 2027; can my joint account be shared; AA consent India. Demand evidence: none obtained this run - no first-party rows and no third-party volume figure, so none printed.
- **Data needed:** 1) RBI Statement on Developmental and Regulatory Policies, 4 Dec 2026, item 2. 2) The commencement date for the joint-account and legal-entity measures. 3) Which AA apps show a joint account today - one app check, not a press release.
- **Risk line:** Money-advice adjacent: consent and liability. Publish the rule, never 'you should opt out'. Do not claim any specific AA app has implemented it until verified.
- **Source trend:** https://rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=64118 (2026-12-04)
- **Notion card:** https://app.notion.com/p/432d732a925f813bbea6d7c756c1cf41


---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
