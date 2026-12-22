# Bank of Maharashtra recovery board — the 'money has left my account' page, parked as an event and worth building as a utility

- **Notion card:** [Bank of Maharashtra: ₹92.54 crore left through a broken maker-checker](https://app.notion.com/p/43cd732a925f81c48ff5c0fd9f892b00) · Score 38/45 · SHIP NOW as proposed · T0 · window 7 days · due 2026-12-23
- **Verdict this run:** PARK. Skipped on 22 December 2026 in favour of the gold chain true-cost calculator (40/45, window 365).
- **Why parked:** the event page asks the owner to publish a named bank's alleged security failure while two national papers are still printing different recovery figures (Indian Express, 21 December 2026: over ₹17.5 crore frozen or recovered; The Hindu, 21 December 2026: ₹9 crore traced and frozen, ₹2.5 crore back in original accounts). That is a page the owner would have to defend line by line, on a seven-day window, against a news cycle that is already three days old. The **utility underneath it** is evergreen and has none of that exposure.

## What it is

A walkthrough for the first 72 hours after money leaves a bank account without the holder's action: what to freeze, what to file, where, in what order, and what each step returns. The Bank of Maharashtra event is the news hook that makes people search for it; it is not the page.

## Where it would live

`banksnearme` — as `/money-debited-without-otp/`, linked from every branch page in the recovery block. Not a new URL per event.

## How to build it

1. Five steps, each with its own timestamp: call the bank's hotline and get a complaint reference; file on cybercrime.gov.in or dial 1930 within the golden hour; submit the written complaint at the branch and get a stamped acknowledgement; file the RBI Ombudsman complaint if the bank does not respond in 30 days; follow the transaction trace.
2. A printable checklist with a blank for each reference number.
3. A "what each step returns" table — reference number, freeze request, chargeback eligibility, ombudsman route.
4. No event-specific numbers on the page at all. The news hook lives in the intro paragraph and nowhere else.

**Effort:** 4 hours (the step order and the ombudsman timeline are published; nothing needs collecting).

## How it earns

Branch pages on `banksnearme` are the money pages. The walkthrough is the retention asset: it is the one page on the site a person in distress will bookmark and send to someone else. No affiliate, no lead-gen — the return is the session and the return visit.

## Pros

- Evergreen: UPI and card fraud do not have a season.
- Every step is a published government or RBI procedure, so nothing needs verifying against a moving story.
- It converts a 7-day news spike into a page that works for years.
- The brand-safety exposure drops to near zero once the bank's name leaves the page.

## Cons

- The keywords are distress searches, not purchase-intent searches. Money per visit is close to nil.
- Two national papers disagree on the recovery figures today; anyone publishing the event numbers inherits that argument.
- The generic walkthrough competes with the banks' own pages and with cybercrime.gov.in itself.

## The fix

Build the utility, not the event. If the event is mentioned at all, one attributed sentence with both recovery figures and both publications named, and a link out.

## reuse_as

A standalone free tool on `banksnearme`: **"Money left my account — the 72-hour checklist"**, with a printable step list and a reference-number log the reader fills in. It also works as the reference table behind every branch page's "if something goes wrong" block.

## Keywords

`money deducted from account without otp` · `how to file cyber complaint 1930` · `bank fraud complaint status check` · `money debited without otp how to get refund` · `rbi ombudsman complaint bank fraud`.

Demand evidence: no Search Console footprint on file for any of these on `banksnearme`; the only measured demand is the news spike the card records — "bank of maharashtra share" at 5,000+ searches in one hour, Google Trends India RSS via Trends24 and GlyphSignal, both 21 December 2026. That is event demand, not utility demand, and it decays in a week.

## Data needed

Nothing event-specific. The procedural spine: RBI's Integrated Ombudsman Scheme timelines, the cybercrime.gov.in / 1930 route, and each bank's own hotline number for the branch pages.

## Risk

LOW once the event is off the page. While the event is on it: report as police-stated fact, attribute every figure, print both conflicting recovery numbers with their publications, allege nothing against any named employee, and never imply the reader's own account is affected.

## Scores

| Axis | Score | Note |
|---|---|---|
| Heat | 5 | front page of two national papers on 21 December |
| Window | 1 | 7 days |
| Angle fit | 3 | banksnearme has branch pages, not a fraud desk |
| Data availability | 2 | two sources, two different recovery figures |
| Build speed | 4 | four hours as a utility |
| Link magnet | 2 | a journalist will cite the bank, not the page |
| Purchase intent | 1 | distress, not purchase |
| Monetisation | 2 | session value only |
| Risk | 2 | named bank, live police case, contested numbers |

**Revival score: 5/10.** Half the card is a page the owner should not publish this week and the other half is a utility worth four hours. Build the utility; drop the event. Revisit on **2027-01-15**, by which time the police case has either produced a charge sheet or gone quiet — and build it as the generic 72-hour checklist either way.

- **Source trend:** https://indianexpress.com/article/india/today-india-breaking-news-live-updates-21-december-2026-punjab-cop-double-murder-pm-modi-bank-of-maharashtra-cyberattack-jaipur-hotel-death-tamil-nadu-telangana-11014468/ (21 December 2026)
- **Status:** Parked, not killed. Card stays in Draft in the pipeline; nothing changed on it by this run.
