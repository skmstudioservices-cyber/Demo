# The s.425(4) relief checker — which advance-tax shortfalls are not charged at all

**Verdict:** PARK · **Score:** 34/45 (run-internal, no Notion card of its own) · **Revival:** 6 · **Tier:** T2 · **Type:** Portfolio asset
**Site:** skmtools
**Notion:** https://app.notion.com/p/42ed732a925f8144a376cd6cc2f3e1b0 (the parent card, now In build as the s.425 interest calculator)
**Source:** Income-tax Act 2025 s.425(4), read 13 December 2026 — https://bharattax.co/income-tax/act/2025/section/425

## What it is

A second calculator, not a second page: section 425(4) disapplies the instalment charge where the shortfall arises from under-estimating capital gains, winnings of the kind described in s.2(49)(n), business income arising for the first time, or dividend — provided the tax on that income is paid in full in a remaining instalment or by 31 March.

The tool would take four inputs: tax on the exempt-category income, when it landed, what was paid on it and when. It would then print which instalment shortfalls survive and which fall away. That is the case most likely to be over-charged by a plain s.425 computation, and the case the shipped calculator explicitly says it does not model.

## How to build it

5 hours as a second panel inside `builds/tools/advance-tax-425-interest/`, not as a separate URL. The relief is a per-instalment exclusion, so it belongs in the same ladder — a fourth column reading "relieved / charged", with the s.425(4) condition attached.

## How it earns

Same money page as the parent: skmtools audit enquiry, and the chartered-accountant handoff on mapsnearme. The relief case is the one where a professional's confirmation is worth most, so conversion should be higher than on the plain calculator.

## Pros

- Every input is statutory and public
- It closes the one hole the shipped calculator admits to
- The searcher who needs it is already looking for an accountant

## Cons

- The s.425(4) condition turns on a payment date, which makes the UX a date picker, not a number box
- Cases are contested in practice; the tool can print the statute's test but not settle it
- Window is the same deadline, so it cannot ship after 15 December 2026 without becoming a March-2027 asset

## The fix

Ship it as a toggle inside the parent calculator ("some of this shortfall was capital gains I could not estimate") that reveals two extra fields, rather than as its own page. One URL, one deadline, no split authority.

## reuse_as

A free "is this shortfall chargeable?" checker, reusable for s.424 (old 234B) as well, where the same four income categories reappear.

## Revisit after

2027-03-01 — before the 15 March instalment, when the relief matters most, and late enough to see whether the parent page earned any traffic at all.

## Keywords

advance tax on capital gains interest, section 425(4) relief, 234c exemption capital gains, advance tax shortfall capital gains, advance tax on dividend interest

## Data needed

s.425(4) text and its four categories; s.2(49)(n) definition of winnings; s.408(1) dates; the payment-date condition. All from the Act, read 13 December 2026.

## Risk

Arithmetic only, and it must not read as a promise that a relief applies — the condition is a payment made in full by a remaining instalment or 31 March, which is a fact about the taxpayer's own record. Say "the section does not charge this if…", never "you are exempt".
