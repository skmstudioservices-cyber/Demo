# Is my branch open today — the 3 December IDBI strike and the December holiday board

**Verdict given:** WEAK · **Original score:** 24/45 · **Revival:** 3/10
**Tier:** T0 · **Window:** 3 days · **Type:** Internal fix · **Notion:** https://app.notion.com/p/42bd732a925f81ec9abbfad6cc86a4fb

## Where it would live

banksnearme — as a branch-level open/closed column, not a calendar page

## What it is

Three bank unions (AIBEA, AIBOA, BEFI) called a strike for 3 December 2026 against the proposed sale of a 60% stake in IDBI Bank to Canada's Fairfax, covering about 2.5 lakh employees and officers. The reusable asset is not a strike page: it is a per-branch open/closed column on banksnearme, fed by the strike feed and the RBI holiday list.

## How to build it

A build already exists at builds/tools/bank-holiday-checker. This is a wiring job: add a strike override table and surface the result on the branch page beside the phone number. 3 hours.

## Effort

3 hours.

## How it earns

banksnearme and atmsnearme city pages feed mapsnearme listings; the branch phone number is the conversion.

## Pros

- banksnearme already holds every branch's location, which is the hard part
- A per-branch answer is defensible in a way a calendar page is not
- The strike and holiday feeds are both official and dated

## Cons

- A bank-holiday calendar is a commodity that Google answers directly
- The NACH auto-debit angle is already archived separately
- The strike is one day; the evergreen version is a calendar nobody needs a site for

## The fix

Only build the branch-level version: 'is the branch on this street open today', with its phone number. Anything coarser loses to the answer box.

## Keywords

bank strike today · is bank open tomorrow · bank holiday december 2026 · idbi bank strike · bank holiday list 2026 · are banks closed on 3 december. Demand evidence: no third-party volume figure sourced this run; none is printed.

## Data needed

The AIBEA/AIBOA/BEFI strike call and its scope; RBI and IBA holiday lists by state for December 2026; branch coordinates and phone numbers already in banksnearme.

## Risk

The IDBI sale is a contested privatisation. Report the strike as the unions' action, attributed to them, with their stated reason. No commentary on whether the sale is right, and no claim that a specific branch will be shut.

## Reuse as

The open/closed column generalises to every civic counter in the network — ration office, RTO, Aadhaar centre, passport office — all of which close on state-specific days

## Revisit after

never as a page — the branch-level column is worth adding to banksnearme during the next rebuild, not as its own URL

## Revival score

3/10 — 3 — the only worthwhile version is a branch-level column inside an existing site, which is a rebuild task rather than a page. It should never be proposed again as a standalone URL.

## Source trend

https://www.thehindu.com/newsletter/the-morning-brew/
