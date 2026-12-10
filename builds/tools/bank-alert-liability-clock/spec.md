# Build spec — The ₹500 silence: will your bank text you, and how many days you have left to claim

**Slug:** `bank-alert-liability-clock` · **Host:** banksnearme · **Tier:** T2 · **Score:** 32/45 · **Verdict:** BUILD NEXT
**Publish by:** 29 December 2026 (three days before the first rule bites) · **Hard stop:** none — the page is evergreen after 7 January 2027, it just stops being news.

## The one-line pitch

From 1 January 2027 HDFC Bank stops sending an SMS for UPI payments of ₹500 or less, ICICI from 7 January, and Canara Bank keeps texting debits above ₹200 but credits only above ₹500 — this page tells you whether a given payment will be silent, and prints the five-day clock you have to report a fraud before the zero-liability rule stops applying.

## Page structure, section by section

1. **Above the fold — the question and the answer.** H1: `Will your bank text you about a ₹500 UPI payment from January 2027?` One sentence of answer, then the tool. The rule reference (RBI para 76D) sits under the first paragraph, not in a footnote.
2. **The tool (the reason the page exists).** Five inputs: bank, amount, debit or credit, transaction date, today's date. Five outputs: SMS arrives or not (with the date it changes), whether an SMS was ever mandatory, email status, the zero-liability deadline, and days left. Nothing is stored; everything computes in the browser.
3. **The bank table.** Four named banks with their published thresholds and effective dates, plus a fifth row for "any other bank — ask your branch" and the RBI floor that applies to all of them. Every row carries its source and date.
4. **The five-day clock explained.** Paragraph 76M (zero liability for a third-party breach reported within five calendar days) and 76T (small-value compensation, also five days, to the bank *and* 1930/NCRP). The clock runs from the transaction, not from the alert.
5. **What the rule does not say.** The directions never name UPI; HDFC and the press apply the ₹500 line to UPI, which is consistent with the Payment and Settlement Systems Act definition of an electronic funds transfer. Say so plainly.
6. **FAQ block** — 6 questions, marked up as FAQPage.
7. **Internal links** — the 1 January 2027 rule-change index, the ₹25,000 compensation board, the bank-holiday checker, the December bank strike page.

## The data table (columns and sources)

| Column | Source |
|---|---|
| Bank | Bank's own customer communication, as reported 7–9 Dec 2026 |
| Threshold (₹) | Same |
| Applies to (UPI / all EBT / debit-credit split) | Same |
| Effective date | Same |
| Email still sent? | RBI Third Amendment Directions, para 76E |
| Source URL + date | Per row |

Rows: HDFC (₹500, UPI only, 1 Jan 2027), ICICI (₹500, all electronic banking, 7 Jan 2027), Canara (debit ₹200 / credit ₹500, 1 Jan 2027), IndusInd (₹500, email only, date not published), RBI floor (>₹500 mandatory SMS, para 76D, 24 Jun 2026 circular, effective 1 Jan 2027).

## Copy blocks

- **SEO title:** `Bank SMS alerts from January 2027: will you be told about a ₹500 payment? | banksnearme`
- **Meta description:** `HDFC stops SMS for UPI payments of ₹500 or less on 1 January 2027, ICICI on 7 January. Check any amount, any bank — and see the five-day fraud-reporting clock that runs from the transaction, not the alert.`
- **Quotable line:** "From 1 January 2027 the smallest payments in India become the quietest, and the five-day clock to claim them back starts at the transaction, not at an alert you never got."
- **CTA:** `Check a payment you already made →`

## Schema markup

`WebApplication` (the tool) + `FAQPage` (the six questions) + `Dataset` is not appropriate here — the table is four rows of policy, not a dataset. Add `BreadcrumbList`.

## Outreach list

- **Business Standard and Mint personal-finance desks** — they wrote the 9 December pieces and neither has a bank-by-bank checker.
- **The India Fintech blog** — covered the HDFC change on 29 November; a checker is the missing half.
- **Safemode.in** — published the closest legal reading of para 76M/76T; cite them, do not compete with them.
- **r/IndiaInvestments and r/personalfinanceindia** — a "which banks still text you" answer is a recurring question.
- **Consumer-rights newsletters** (Consumer VOICE) — the compensation angle is their beat.

## Prototype note

The prototype prints its own arithmetic: the SMS decision, the mandatory-SMS test, and `deadline = txn_date + 5 days`, `days_left = deadline − today`, all shown as working, not as a result.
