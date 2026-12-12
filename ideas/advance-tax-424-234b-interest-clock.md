# The 234B clock — the interest that starts the day the tax year ends

**Verdict:** PARK · **Score:** 31/45 (run-internal, no Notion card of its own) · **Revival:** 5 · **Tier:** T2 · **Type:** Portfolio asset
**Site:** skmtools
**Notion:** https://app.notion.com/p/42ed732a925f8144a376cd6cc2f3e1b0 (the parent card, now In build as the s.425 interest calculator)
**Source:** Income-tax Act 2025 s.424 (old s.234B), read 13 December 2026 — https://bharattax.co/income-tax/act/2025/section/425

## What it is

Section 424 charges 1% a month or part month on the shortfall from 1 April after the tax year, running until the income is assessed, where advance tax paid is nil or less than 90% of the assessed tax. It is the charge that keeps running after 31 March, and it is the one a December-focused page cannot show.

The tool: enter tax paid through the year and the tax finally assessed, plus the filing date, and it prints the month count and the s.424 charge, beside the s.425 charge already computed.

## How to build it

4 hours as a second result block in the parent calculator. The hard part is the month counting — part months count as whole months — so it needs a date-difference function, not a percentage.

## How it earns

Same money page. It also keeps the parent page alive after 15 December: the s.424 charge is largest in the weeks before the return is filed, which is when the search intent peaks.

## Pros

- Extends the parent page's life from a two-day spike to a four-month window
- The 90% trigger is a single clean number
- No new sources needed — the same Act, the next section

## Cons

- Needs the assessed tax, which most searchers do not know until the return is processed
- The month counting invites disputes the page cannot resolve
- Two charges on one page risks the reader conflating them

## The fix

Ship it as a collapsed "after 31 March" block under the main answer, labelled with the section number, so the two charges never share a column.

## reuse_as

A standalone "what my late tax costs by the date I file" calculator, reusable for TDS default interest and for the GST late-fee clocks if the portfolio ever adds a GST tool.

## Revisit after

2027-04-15 — the first fortnight of the new tax year, when the s.424 clock starts for tax year 2026-27 and the parent page's traffic has died.

## Keywords

234b interest calculator, section 424 interest, interest on short payment of advance tax, advance tax less than 90 percent, interest till date of filing

## Data needed

s.424(1)-(2) text; the 90% trigger; the 1% per month or part month rate; the filing due date for the tax year. Act text read 13 December 2026.

## Risk

Arithmetic only, and it must not estimate an assessment date — that is the tax officer's, not the page's. Print the charge to a stated date the reader chooses, and say the clock stops when the income is determined or assessed.
