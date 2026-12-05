# Build spec — Cancelled flight, what are you owed (DGCA refund and compensation calculator)

Status: staging · Type: tool · Tier T0 · Score 35/45 · Verdict BUILD NEXT
Source trend: Indian Express, 5 December 2026 — https://indianexpress.com/article/cities/mumbai/spicejet-flight-cancellations-refund-delays-up-to-61-days-dgca-rules-10992733/
Related: BSE filing, SpiceJet, 4 December 2026 — https://www.bseindia.com/xml-data/corpfiling/AttachLive/fc36f0f3-a849-4e65-84a0-68c9d5b51ed9.pdf

## Why this exists

SpiceJet paused all scheduled flights from 5 to 10 December 2026 and passengers are being quoted refund waits of 45 and 61 days. The DGCA rulebook says 7 days on a card booking, 14 days through an agent, immediate for cash. The gap between the rule and the wait is the search: *what am I owed, by when, and who do I complain to.* No site in the portfolio owns consumer aviation rights, so this tool is the first page of a niche rather than a page on an existing site.

## Page structure

1. **Headline block.** "Your flight was cancelled. What are you actually owed?" Sub: the rule gives a refund on a fixed clock, plus cash if you were told late.
2. **Input card** — payment channel, date the refund was requested, when you were told, block time, basic fare + fuel charge, amount paid.
3. **Rule card** — the two DGCA tables (what must be offered, and the cash bands) with the 7/14-day refund clocks, cited to dgca.gov.in.
4. **Verdict block** — refund due, deadline date, status (inside / due soon / overdue), compensation, total claim.
5. **The arithmetic** — every input restated with the number it produced. This is the part that makes the page quotable.
6. **What to do, in order** — five steps: do not self-cancel, refuse the credit shell, request in writing, escalate to nodal officer → AirSewa → National Consumer Helpline, keep the fare-difference receipts.
7. **FAQ block** — eight questions, below.
8. **Footer** — arithmetic, not legal advice; the airline decides each case.

## The data table

| Column | Where it comes from |
|---|---|
| Refund window by channel (7 / 14 / 0 days) | DGCA CAR Section 3, Series M, Part IV; airline passenger-rights pages |
| Cash compensation band (₹5,000 / ₹7,500 / ₹10,000) | Same CAR; SpiceJet passenger-rights page |
| Cap = one-way basic fare + fuel charge | Same CAR |
| Block time of the booked flight | The ticket |
| Observed refund waits (45 days, 61 days) | Named passengers in Indian Express, 5 December 2026 — quoted as their experience, never as the rule |

## Formula (as shipped in the prototype)

```
refund_deadline   = request_date + window(channel)        // card 7, agent 14, cash 0
compensation_band = 5000 if block<=1 else 7500 if block<=2 else 10000
compensation      = min(band, basic_fare + fuel_charge)   if told <24h or not told
                  = 0                                     otherwise
total_claim       = amount_paid + compensation
```

## Sample run

Block time 2.25 h, basic fare + fuel ₹6,400, paid ₹7,920, told under 24 hours before departure, card booking, refund requested 5 December 2026:

- band = ₹10,000 (over 2 hours), cap = ₹6,400, so compensation = **₹6,400**
- deadline = 5 Dec + 7 days = **12 December 2026**
- total claim = 7,920 + 6,400 = **₹14,320**

## SEO

- Title: `Flight Cancelled? What the DGCA Rules Say You Are Owed | Refund Deadline Calculator`
- Meta: `Enter your booking and see the refund deadline and the cash compensation the DGCA cancellation rules provide — 7 days on a card, 14 through an agent, ₹5,000–₹10,000 if you were told late.`
- Schema: `FAQPage` on the eight questions, `HowTo` on the five steps, `WebApplication` for the calculator.
- Internal links: the escalation checklist, the AirSewa walkthrough, the credit-shell explainer, and (once it exists) the airline-insolvency page.

## Outreach list

- Consumer-news desks that ran the refund story on 5 December 2026: Indian Express Mumbai, Mint, News18 Travel, Goodreturns — each has a story with no calculator attached.
- Personal-finance newsletters that cover passenger rights: ET Wealth, Mint Money, Moneycontrol Personal Finance.
- Travel communities where the question is already being asked: r/india, r/IndianAviation, the AirSewa complaint threads.
- One-line pitch for a journalist: "The rule says 7 days; passengers are being quoted 61. We built the calculator that shows which one applies to your booking."

## FAQ block

1. My flight was cancelled six days before departure — am I owed cash?
2. Is a credit shell the same as a refund?
3. The portal says 45 days. Is that allowed?
4. Who pays the difference on the replacement ticket?
5. What if the airline does not answer?
6. Does this apply to a charter or a codeshare flight?
7. Can I claim for a hotel I had to book?
8. What does AirSewa actually do?

## Risks carried into the build

- Never promise an outcome, and never state a compensation figure as guaranteed — the band is a ceiling, capped by the fare.
- Attribute the 45-day and 61-day waits to the passengers who reported them.
- No claim that SpiceJet is insolvent; that is not established and would be defamatory.
- The DGCA bands must be read from the CAR text before publishing, not from a news summary.
