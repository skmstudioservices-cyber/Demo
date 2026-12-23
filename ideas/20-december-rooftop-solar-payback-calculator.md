# Rooftop solar subsidy and payback calculator — the arithmetic asset the archive clock should hand off to

**Verdict:** PARK · **Original score:** 32/45 · **Revival:** 6/10 · **Tier:** T4 · **Window:** no expiry
**Notion card:** https://app.notion.com/p/43fd732a925f8161aff3df579a38a095 (created 23 December 2026, 34/45, BUILD NEXT)
**Source trend:** https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351419 (MNRE press release, 18 December 2026)

## Where it would live

skmtools, at `/tools/rooftop-solar-payback/`, as the second tab of the same tool the archive clock starts. Not a solar domain — there is no solar domain, and buying one to host a calculator is the wrong order of operations.

## What it is

A household enters a quoted system size in kW, a quoted per-kW price, its state, and its monthly electricity bill. The page returns the central subsidy for that size, the net cost after subsidy, the annual saving implied by the bill, and the payback in years. Pure arithmetic against published slabs, no scheme status, no eligibility opinion.

It is the asset the killed status-page card asked for in its own fix line: *"start with the subsidy-slab and payback calculator, which is arithmetic and does not expire, and never with the scheme status, which does."*

## How to build it

1) Load the central subsidy slabs from the MNRE scheme guidelines, with the guideline date printed beside them — one row per capacity band, and the band boundaries matter more than the amounts.
2) Load state top-up slabs only for the states where a dated state notification exists; leave the rest as "no state top-up found as of [date]" rather than showing zero, because zero and unknown are different answers.
3) Compute: net_cost = size × price_per_kW − subsidy(size) − state_topup(size); annual_saving = min(monthly_bill × 12, size × yield × tariff) — the `min` matters, because a 3 kW system does not save more than the bill it replaces; payback_years = net_cost ÷ annual_saving.
4) Print every input and every intermediate line, the way the archive clock prints its weights.

**Effort:** 6 hours, of which 3 are sourcing slabs rather than code.

## How it earns

Affiliate and lead-gen both work here and neither is available yet: no installer relationship, no verification of a lead, no way to be paid for one. What it earns today is the thing the archive clock earns — a link, an email address, and the reason a household stays on the site for a second page.

## Pros

The audience is already assembled and already anxious: 93 lakh applications against 62.9 lakh installations (The Hindu, 18 December 2026) means a large number of households who have paid a vendor and are waiting. It never expires, so it survives the archiving story entirely. It is the natural internal link from the archive clock, which makes both pages stronger than either alone.

## Cons

Subsidy slabs are the one number on this page that a wrong answer actually costs a household money, so every slab needs a dated source and a visible date. State top-ups change without notice and are the highest-liability part of the page. And the same absence that weakens the archive clock weakens this: no solar audience, so the page earns links before it earns anything else. Angle fit 3/5.

## The fix

Ship it as **central slabs only, dated, with state top-ups as an explicitly empty column** — "not sourced for your state as of 20 December 2026" — rather than a half-sourced table that looks complete. A calculator that admits one gap is trustworthy; one that fills the gap with zero is not. Re-score to 8 the moment the Data Collector lands a dated state-notification set.

## Reuse as

The same page is the reference table for **"what does 1 kW actually cost in 2026"** — a citable, dated table that needs no calculator at all, and which is the row a journalist lifts when a subsidy figure is in the news.

## Revisit after

2027-01-05 (the archive clock's own revisit date — check whether the clock earned links first; if it did not, this page inherits the same problem).

## Keywords

rooftop solar subsidy calculator | pm surya ghar subsidy kitna milega | 3 kw solar system price with subsidy | solar panel payback period india | 1 kw solar subsidy amount. No volume figure is claimed for any of these: no named volume source was obtained on 20 December 2026.

## Data needed

MNRE scheme guidelines — central subsidy per kW band, with the guideline date. State renewable-energy agency notifications for state top-ups, each with its own date. A per-kW installed-cost range from a dated market report, not from an installer quote. A state-wise tariff per unit from the tariff order in force. Yield per kW per year for the state, from a dated source such as NISE or MNRE.

## Risk

This is the highest-liability page in the niche: a wrong subsidy number is money out of a household's pocket. Print the slab's source date beside every slab. Never state an amount the guidelines do not state. No eligibility opinion, no "you qualify" language, no claim about a vendor's price being fair. Say plainly that a quoted price is the household's to check.
