# Which instrument actually clears 8.81% — the post-tax comparison the board cannot yet make (skmtools)

**Verdict:** PARK · **Original score:** 34/45 · **Revival:** 6/10 · **Tier:** T3 · **Window:** 120 days
**Notion card:** https://app.notion.com/p/436d732a925f81e88a45df6ee2f92ec5
**Source trend:** https://www.rbi.org.in/SCRIPTs/BS_PressReleaseDisplay.aspx?prid=64116

## Where it would live

skmtools, at `/real-rate-board/clears-the-line/`, as the purchase-intent layer under the board. This is the page that turns a ratio into a decision, and the only one of the three follow-ups with real commercial intent.

## What it is

The board prints one number: 8.81% is the nominal a 30%-slab depositor needs at 6.17% inflation. The obvious next question is "which instrument pays that after tax". Answering it needs a table of instrument types — savings account, one-year deposit, five-year deposit, small-savings schemes, debt fund, gold, equity — each with a nominal rate, a tax treatment and a lock-in, and each rendered as a post-tax real return on the same basis. It is the board's own arithmetic applied across a taxonomy instead of across rates.

## How to build it

1) Collect nominal rates per instrument from the issuing body's own page — RBI for the repo and SDF, the Department of Economic Affairs for small-savings rates, and each bank's published card for deposits. Never aggregate a "best rate" from a comparison site. 2) Record the tax treatment per instrument: slab, 30% plus surcharge, LTCG with indexation, exempt. 3) Compute post-tax nominal, then real, on the board's exact Fisher form. 4) Add a lock-in column and a "rate last verified" date per row. 5) Do not add a recommendation column.

**Effort:** 12 hours, of which 8 are collection and verification. This is the blocker: it needs the Data Collector before it needs a designer.

## How it earns

Affiliate and lead-gen become possible here in a way they are not on the board — but only if the owner is willing to place them, and the page must survive without them. The honest path is a lead-gen block for deposit and debt-fund comparison partners, placed below the table and labelled.

## Pros

This is the only one of the three follow-ups with purchase intent — a reader asking "what pays 8.81% after tax" is minutes from acting; the arithmetic already exists and is proven; the taxonomy is stable, so the table refreshes quarterly rather than monthly.

## Cons

Rate collection is the whole job and it is a recurring cost, not a one-off; small-savings rates are notified quarterly and go stale fast; a comparison table on a tools site invites the affiliate pressure that would destroy the neutrality the board just earned; and the portfolio has no comparison-site experience to draw on.

## The fix

Do not build it until the rate table exists as a maintained dataset with a verified date per row. The page is the presentation layer of that dataset; without the dataset it is a list of rates copied from other people's comparison sites, which is both stale and legally exposed.

## Reuse as

A free "what clears the line" lookup: pick your slab, see which instrument types clear the break-even and which do not, with the rate and the date it was verified. No products, no names of funds.

## Revisit after

2027-02-01 (after the February 2027 MPC and the next small-savings rate notification)

## Keywords

which fd beats inflation · best deposit rate after tax india · 8.81 percent fd rate · debt fund vs fd after tax · small savings rate 2027 · post tax return comparison india. Demand evidence: none obtained this run; no Search Console property covers deposit-comparison queries, and no third-party volume figure was retrievable.

## Data needed

Nominal rates per instrument from each issuer's own page with a verified date; tax treatment per instrument; lock-in and liquidity notes; the break-even rate from the board. Data Collector owns this, and the table is the deliverable.

## Risk

Financial information, not advice. No product names in the default view, no "best" column, no ranking without a stated method. Every rate carries a verified date, and a row that cannot be verified is published as a blank with the reason.
