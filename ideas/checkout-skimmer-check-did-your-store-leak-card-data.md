# Checkout skimmer check — did your online store leak card data this Black Friday?

**Verdict given:** WEAK · **Notion score:** 26/45 · **Revival score:** 4/10
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 14 days

## Where it would live

skmtools — the business-visibility audit tool. It is the only property in the portfolio that already asks a business owner to type their URL and get a verdict.

## What it is

A free check that lists every third-party script loading on a store's checkout page, flags any that can read form fields, and tells the owner which to remove. It reports what is present, never that a site has been compromised.

## How to build it

Fetch the checkout URL server-side, parse the HTML, group scripts by origin, and match against a short list of known payment and analytics vendors. Everything else is "unknown third party — ask your developer". Ship the list, not a score.

**Effort:** about 10 hours.

## How it makes money

The audit is free; the paid step is a ₹1,499 one-off "store trust report" with screenshots and a removal checklist, then a monthly re-scan subscription.

## Pros

- The trigger is loud and dated: five stores found running card-skimming scripts in the week before Black Friday 2026
- A store owner who reads this has an urgent, specific reason to act today
- It reuses the skmtools front door that already exists

## Cons

- skmtools sells visibility, not security; a security verdict is a liability the portfolio has no cover for
- Only one of the five stores was verified with test-card data — the rest were flagged, not proven
- Every Indian checkout runs on Razorpay, PayU or Cashfree, which do the hard part; the remaining risk is marketing tags, which is a developer conversation
- No search demand evidence: GSC has no rows for skmtools

## The fix — what would make it worth building

Drop the word "security" entirely. Ship it as a *third-party tag inventory* — a page that says "these 14 scripts load on your checkout, here are the 9 your payment provider needs and the 5 that are marketing" — and let the owner draw the conclusion. Then it is a visibility tool again, which is what the site is.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from.

**Reusable as:** a third-party tag inventory checklist for Indian checkout stacks

**Revisit after:** 2027-11-01 (next Black Friday, when the same story repeats and the tag list is a year out of date)

## Carried from the Notion card

- **Compact keywords:** checkout page security check India · is my website leaking card data · third-party scripts on payment page · woocommerce card skimmer check · PCI compliance small business India (no third-party volume figure available this run)
- **Data needed:** InfoHawk report 27 Nov 2026 (five named stores; only Lascana verified); Indian checkout stacks and their normal third-party tags; a public HTML scan of script origins only
- **Risk line:** Named companies appear only as "reported by InfoHawk". Never state a site is compromised. No card data handled or stored.
- **Source trend:** https://www.infohawk.com/news/2026-11-27-black-friday-webrtc-skimmer
- **Notion card:** https://app.notion.com/426d732a925f81a0b9cbe07310a0486a

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
