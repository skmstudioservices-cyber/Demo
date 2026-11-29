# Checkout skimmer check — did your online store leak card data this Black Friday?

**Verdict given:** WEAK · **Notion score:** 27/45 · **Revival score:** 5/10  
**Tier:** T0 · **Type:** Portfolio asset · **Pipeline status:** Draft · **Window when proposed:** 7 days

## Where it would live

skmtools — the only property in the portfolio that already asks a business owner to type a URL and get a verdict.

## What it is

Lists every third-party script loading on a store's checkout page, flags the ones that can read form fields, and tells the owner which are needed by the payment provider and which are marketing. Reports what is present, never that a site is compromised.

## How to build it

Fetch the checkout URL server-side, parse the HTML, group scripts by origin, match against a short vendor list, and print the remainder as 'unknown third party — ask your developer'. Ship a list, not a score.

**Effort:** about 10 hours.

## How it makes money

Free check; paid ₹1,499 one-off store trust report with screenshots and a removal checklist; then a monthly re-scan subscription.

## Pros

- Loud dated trigger: five stores found running card-skimming scripts in the week before Black Friday 2026 (InfoHawk, 27 Nov 2026)
- The reader has an urgent, specific reason to act today
- Reuses the skmtools front door that already exists

## Cons

- skmtools sells visibility, not security; a security verdict is a liability the portfolio has no cover for
- Only one of the five stores was verified with test-card data — the rest were flagged, not proven
- Indian checkouts run on Razorpay, PayU or Cashfree, so the residual risk is marketing tags — a developer conversation
- No search demand evidence: GSC has no rows for skmtools

## The fix — what would make it worth building

Drop the word security. Ship it as a third-party tag inventory: these 14 scripts load on your checkout, 9 are needed by your payment provider, 5 are marketing. The owner draws the conclusion, and it is a visibility tool again.

## As a reusable asset

a third-party tag inventory checklist for Indian checkout stacks

## Keywords

checkout page security check India | is my website leaking card data | third-party scripts on payment page | woocommerce card skimmer check — no volume figure this run: no third-party keyword tool was queried and GSC has no rows for skmtools

## Data needed

Script inventory on the checkout page, third-party tags, CSP headers, whether WebRTC is enabled and blocked, whether card fields ever touch the store's own page, and which PSP hosts the checkout. Add 29 Nov 2026: WebRTC-based skimming scripts found on popular shopping sites (Hacker News front page, 28 Nov 2026, 615 points).

## Risk

Named companies appear only as reported by InfoHawk. Never state a site is compromised. No card data handled or stored.

## Source trend

https://www.infohawk.com/news/2026-11-27-black-friday-webrtc-skimmer · logged 29 November 2026

## Revisit after

2026-12-20 — after the Black Friday card-data stories settle

## Notion

https://app.notion.com/p/426d732a925f81a0b9cbe07310a0486a
