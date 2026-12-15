# The 16 December UP roll deadline — a final-roll date board the portfolio should not own

**Verdict:** PARK · **Original score:** 38/45 · **Revival:** 2/10 · **Tier:** T0 · **Window:** 20 days
**Notion card:** https://app.notion.com/p/437d732a925f81c784d2dc00103e7355
**Source trend:** https://ceodelhi.gov.in/PDFFolders/2026/Press_Note_SIR_02_12_2026.pdf (2026-12-02)

## Where it would live

digipincode-india state and district pincode hubs, routing to post office and Aadhaar centre lookups

## What it is

Claims and objections on the draft roll close on 16 December 2026, with the final roll due 4 January 2027 and three further state dates after it (CEO Delhi press note, 2 December 2026). The asset would be a dated board: state, claim window, disposal window, final-roll date, and a 'where to file' link per district.

## How to build it

5 hours. Four columns of dates, six states, one 'file it at this office' link per district. The arithmetic is trivial; the sourcing is the work.

**Effort:** 5 hours.

## How it earns

Weak. The traffic is enormous for three weeks and then zero, and the pincode hub CTA (find your post office) is a poor fit for a person filing an electoral claim.

## Pros

- Real, published dates with a citable government PDF behind every row
- The queries are exact-match and deadline-driven, which is the portfolio's best shape
- digipincode already owns the district-level page structure

## Cons

- Electoral roll revision is a contested political subject in India in 2026, and config/brand-safety.md puts political controversy off-limits
- The site has no standing on election administration; a wrong date is a civic harm, not a traffic miss
- The window is 20 days and the audience does not return
- A date board built from press notes will be quoted by partisans on both sides within hours

## The fix

If the owner ever wants this traffic, build it as a neutral 'which office do I file this at' lookup with no dates at all, and let the election commission's own site carry the calendar. The date board itself should not ship.

## Reuse

**reuse_as:** A generic government-deadline lookup on digipincode: 'which office handles this form', never 'when is this deadline'.

**revisit_after:** never

## Keywords

voter list 2027 up | voter list check by name | electoral roll claim objection last date | voter list 4 january 2027 | ASDD list check | epic card download

## Data needed

State-wise claim windows and final-roll dates from the CEO/ECI press notes (CEO Delhi press note, 2 December 2026). Every date from the commission's own PDF, never from a news report.

## Risk

Political controversy. Brand-safety list, off-limits topic. Even a neutral board will be read as taking a side on the roll revision.

## Revival score

**2/10** — 2/10 — the dates are clean and the demand is real, but config/brand-safety.md rules out political controversy and an electoral roll revision is exactly that in 2026. Revisit only as an office-lookup with no calendar.
