# What the genuine part costs a shop - the trade-margin calculator for Genuine Parts Distributor (mobilerepairnearme)

**Verdict given:** PARK · **Original score:** 29/45 · **Revival:** 6/10
**Tier:** T0 · **Window:** 45 days · **Type:** Portfolio asset · **Notion:** https://app.notion.com/p/43ad732a925f81f59755eaf1bd60b2ff

## Where it would live

mobilerepairnearme city pages, then the mapsnearme listing upsell. A shop owner reading a margin calculator is a shop that will pay for a directory listing - which makes this the most commercially interesting idea in the run, and the one with the worst data.

## What it is

Apple's 17 December 2026 launch had two halves and the coverage only priced one (Apple Newsroom India, 17 Dec 2026). Self Service Repair is for individuals; Genuine Parts Distributor is for repair businesses outside Apple's authorised network, who can now set up a Servify business account with bulk ordering and GST billing (Geekman, 17 Dec 2026). A shop owner's question is not 'is DIY cheaper than Apple' - it is 'what does the genuine part cost me, and what can I charge for fitting it'. That is a margin calculator.

## How to build it

1) Inputs: trade part price, the shop's fitting charge, its hourly labour cost, expected jobs per month. 2) Output: gross margin per repair, the monthly contribution, and the volume at which a trade account beats buying retail. 3) The arithmetic is the same shape as the shipped DIY calculator, so the code exists. 4) 3-4 hours once the trade price is in hand.

## Effort

4 hours, of which 3 are waiting for a trade price.

## How it earns

mobilerepairnearme city pages to mapsnearme listing enquiries. A repair business is a paying directory customer, not an ad impression - the highest-value conversion path in the whole portfolio.

## Pros

- The only idea in the run that targets a buyer with a budget rather than a consumer
- Reuses the shipped calculator's arithmetic almost entirely
- Directory listing upsell is a real revenue line, unlike affiliate on parts

## Cons

- The trade price is not published. Geekman describes the business store but prints no trade figure, and Servify's business store is not readable without an account
- A margin calculator with a guessed trade price is worse than no calculator
- mobilerepairnearme has no measurable Search Console footprint, so there is no traffic to convert

## The fix

Ask Servify for the business-store price list - a legitimate request from a directory that lists repair shops. If a trade figure arrives, build it in four hours. If it does not arrive by the revisit date, kill it: the consumer calculator already answers the version of this question that has public data.

## Keywords

genuine parts distributor india (no figure obtained) | apple parts wholesale india (no figure obtained) | servify business store apple parts (no figure obtained) | mobile repair shop genuine parts margin (no figure obtained) - no demand evidence from a named source. Do not state a volume.

## Data needed

Trade price per part from Servify's business store (account required); the shop's own fitting labour rate; local market quote range for the same repair. Blocker is access, not effort.

## Risk

Brand safety 5/5. Never state a shop's margin as a fact - it is the shop's own input. Never imply Servify's trade terms are published when they are not.

## Reuse as

a two-mode calculator: consumer mode (already shipped as `builds/tools/apple-self-repair-cost/`) and trade mode, sharing one arithmetic core and one design.

## Revisit after

2027-01-20 - when either Servify publishes a trade list or the launch coverage has died and the idea is no longer newsjacked.

## Source trend

Apple Newsroom India, *Apple launches new repair options in India*, 17 December 2026 - https://www.apple.com/in/newsroom/2026/12/apple-launches-new-repair-options-in-india/
