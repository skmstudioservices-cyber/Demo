# Build spec — The golden hour: ₹92.5 crore gone, ₹2.5 crore back

**Concept:** The first-60-minutes board for an Indian cyber-fraud debit.
**Host:** policestationsnearme (cyber-cell layer) · **Tier:** T0 breaking, decaying into T4 · **Window:** 7 days
**Due date:** 30 December 2026 · **Assignee:** Big Boss · **Score:** 38/45
**Filed:** `builds/tools/golden-hour-2026/` · **Hub:** https://skm-lab.pages.dev/builds/tools/golden-hour-2026/ · **Design:** `designs/layouts/golden-hour-2026/`
**Source trend:** https://www.thehindu.com/news/top-news-of-the-day-december-20-2026/article71838097.ece (20 Dec 2026)

## The one-line pitch

Pune Police say ₹92.5 crore left Bank of Maharashtra accounts between 14 and 17 December; ₹9 crore was traced and frozen and ₹2.5 crore returned — a 2.7% recovery rate, and the only number on this story that tells a reader what the first hour is worth.

## Page structure

1. **H1 and the two numbers.** ₹92.5 crore siphoned, ₹2.5 crore returned. Both attributed to Pune Police, dated.
2. **The clock tool.** Reader enters the date and time of the debit and the amount. The page prints hours elapsed, which of three stages the case is in, and what the case arithmetic implies for that amount at the observed 2.7% return rate. No advice, no prediction.
3. **The case ledger.** One table: date, what happened, amount, who said it, source link.
   - 14–17 Dec 2026 — breach of the OTP system, ₹92.5 crore moved. Pune Police Commissioner Amitesh Kumar, 19 Dec 2026.
   - ₹3.5 crore of it from a BCCI account; ₹88 crore linked to the Mukhya Mantri Gram Sadak Yojana. Indian Express, 20 Dec 2026.
   - ₹9 crore traced and frozen; ₹2.5 crore returned to the original accounts. Pune Police, 20 Dec 2026.
   - 26–27 Dec 2026 — first arrests; police allege the money was routed through 1,113 transfers across 57 banks. Pune Police, via Indian Express and Economic Times, 27 Dec 2026 (police allegation).
4. **The three doors.** 1930 (national cyber-fraud helpline), cybercrime.gov.in (the National Cyber Crime Reporting Portal), and the bank's own written complaint with a reference number. Names and links only — no invented deadlines.
5. **The district layer.** Link to the cyber-cell finder: which district cyber cell takes the complaint, by pincode. This is the page that earns the click and the money page.
6. **FAQ block.** Five questions, each answered from the ledger, each dated.

## Data table

| Column | Source |
|---|---|
| Amount siphoned | Pune Police, 19 Dec 2026 (via The Hindu, 20 Dec 2026) |
| Amount traced and frozen | Pune Police, 20 Dec 2026 (via TOI live blog, 20 Dec 2026) |
| Amount returned | Pune Police, 20 Dec 2026 (via TOI live blog, 20 Dec 2026) |
| Account break-up | Indian Express, 20 Dec 2026 |
| First arrests; 1,113 transfers across 57 banks | Pune Police, via Indian Express and Economic Times, 27 Dec 2026 (police allegation) |
| Cyber-cell contact list | State police cyber-cell pages, one row per district, dated on the row |

## Copy blocks

- **Quotable line:** "₹9 crore of ₹92.5 crore was traced. ₹2.5 crore came back. That is 2.7% — the arithmetic the golden-hour advice never shows."
- **SEO title:** `Cyber crime police station near me | What the first hour actually recovers`
- **Meta description:** `₹92.5 crore was siphoned from Bank of Maharashtra accounts and ₹2.5 crore came back. Enter your debit time and amount to see where your case sits on the same arithmetic, then find your district cyber cell.`
- **CTA:** `Find the cyber cell that takes your complaint →`
- **Schema:** `FAQPage` plus `Dataset` for the ledger. No `HowTo` — the page is not advice.

## Internal links

- policestationsnearme district pages (money page, listing enquiries)
- The cyber cell finder build (BUILD NEXT, card 43dd732a925f8117a029ef40e74754b2)
- Caseclock — the cyber-fraud claim tracker (PARK, card 43dd732a925f813baec7e5a5d3067f32)

## Outreach list (named)

Each row is a named target and the one sentence it would take.

| Target | Why it would care | The sentence |
|---|---|---|
| The Hindu — the reporter on the 20 Dec top-news story | published the ₹92.5 crore and ₹9 crore figures first | "₹9 crore of ₹92.5 crore was traced and ₹2.5 crore returned — 2.7%; here is what that ratio means for a ₹50,000 debit." |
| Indian Express — Pune edition | published the account break-up (BCCI ₹3.5 crore, MMGSY ₹88 crore) on 20 Dec | "The account break-up you reported implies a 2.7% return rate; the board applies it to any amount." |
| Times of India — Pune | ran the live blog carrying the frozen and returned figures | "Your frozen-vs-returned numbers are the page's three-stage table." |
| Sakal (Marathi, Pune) | the affected accounts are in Pune; Marathi readers are the account holders | "पुण्यातील 92.5 कोटी रुपयांपैकी 2.5 कोटी परत — पहिल्या तासाचा हिशेब." |
| Lokmat (Marathi) | same reach, same city | same Marathi line |
| Maharashtra Times (Marathi, Pune) | same | same Marathi line |
| The Ken | writes consumer-facing explainers on money mechanics | "The three stages of a fraudulent debit — traced, frozen, returned — with this case's numbers." |
| Mint (LiveMint) personal finance | runs "money deducted from bank account" explainers | "The first hour is the only hour with a number attached: 2.7% returned in this case." |
| ETtech | covers cyber-fraud policy and 1930/cybercrime.gov.in process | "The board is the process page: 1930, the portal reference number, the written complaint." |
| r/pune and r/India (Reddit) | city subreddit where the case is being discussed | "Board: enter your debit time and amount; it prints the arithmetic, not advice." |
| r/personalfinanceindia | the "money deducted, what do I do" question set | same post, FAQ-first |
| One personal-finance YouTube channel per language (Hindi, Marathi, Tamil) | the Reels cut of the clock is a 30-second screen recording | "₹50,000 debited 6 hours ago → ₹4,865 traced at this case's rate." |
| District cyber-cell accounts (Pune city, Pimpri-Chinchwad) | they repost practical complaint boards | "Share the three doors and the clock." |

Not contacted: any outlet that would ask for the bank's internal details or a named individual's conduct — the page reports police figures only, attributed and dated.
