# The Fed is at 4.00-4.25% with two more hikes pencilled for 2027 - and your Indian home-loan EMI still does not move (WEAK)

**Verdict given:** WEAK · **Notion score:** 26/45 · **Revival score:** 4/10
**Tier:** T0 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 3 days

## Where it would live

NO FIT. The EMI arithmetic belongs on skmtools, but skmtools audits business visibility, not household credit. The 5 December EMI delta table was built off the RBI repo, which is the only rate that moves an Indian EMI.

## What it is

The US Federal Reserve raised rates 25 basis points to a 4.00%-4.25% range and signalled two more hikes in 2027; the Sensex fell 672.68 points to 83,839.77, the Nifty 243.90 points to 25,719.45, and the rupee slipped to about 92.77 (The Hindu and CNBC-TV18, 10 December 2026). The asset would be a transmission table: which Indian loan rates are actually tied to the Fed (almost none), which are tied to the RBI repo (most floating home loans), and which are tied to nothing at all (fixed-rate personal loans).

## How to build it

One table with three columns - Fed-linked, repo-linked, unlinked - plus the December repo rate for contrast. 3 hours, because the arithmetic already exists in the 5 December EMI card.

**Effort:** about 3 hours.

## How it makes money

None directly. It would feed the existing EMI delta table on skmtools, which has no confirmed money page.

## Pros

- It kills a very common wrong belief, which is the most linkable kind of page
- The arithmetic is already built and verified in the 5 December card
- Every Fed meeting re-triggers the query

## Cons

- The belief it corrects is not a purchase query - nobody buys anything after reading it
- No host site with a household-credit audience
- Three-day window; the story is already a day old

## The fix — what would make it worth building

Fold it into the skmtools EMI tool as a one-paragraph 'why the Fed does not move your EMI' note under the calculator, instead of a page of its own.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. That is worth more than a dead card: a free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** a three-column rate-transmission note reusable as the explainer block under any EMI or loan calculator

**Revisit after:** never - it belongs as a paragraph inside the EMI tool, not as a page

## Why this score

Revival 4: the correction is genuinely useful and the arithmetic already exists, but it is a paragraph under a calculator, not a page, and no site owns household credit.

## Carried from the Notion card

- **Compact keywords:** does fed rate hike affect home loan emi india; fed rate hike emi impact; rbi repo vs fed rate home loan; will my emi increase 2027. Demand evidence: no first-party rows - no portfolio property serves household credit queries - and no third-party volume figure was obtained this run, so none is printed. The demand signal is editorial: the Fed decision was the lead business story in every Indian outlet on 10 December 2026.
- **Data needed:** 1) Fed decision and range: 25 bps to 4.00%-4.25%, 9-10 December 2026 (The Hindu, 10 December 2026). 2) Two further hikes signalled for 2027 (same). 3) Sensex 83,839.77, Nifty 25,719.45, rupee about 92.77 (The Hindu and CNBC-TV18, 10 December 2026). 4) RBI repo rate for the contrast column - carry the figure already sourced in the 5 December EMI card, do not restate from memory.
- **Risk line:** Low on safety, medium on advice. Never say a borrower's EMI will or will not change for their specific loan; publish the mechanism and let the calculator do the arithmetic. Attribute the 2027 hike signal to the Fed's own guidance.
- **Source trend:** https://www.thehindu.com/business/markets/sensex-tumbles-673-points-nifty-snaps-4-day-rally-as-feds-hawkish-stance-weighs/article71799382.ece (2026-12-10)
- **Notion card:** https://app.notion.com/p/432d732a925f8112b5dcd83a0cf420ed

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
