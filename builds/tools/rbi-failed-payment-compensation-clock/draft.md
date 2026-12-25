# ₹100 a day: RBI has put a price on "your money is being processed"

**Published:** 25 December 2026
**Target keyword:** rbi failed transaction compensation
**Reading time:** about 5 minutes

---

On 24 December 2026 the Reserve Bank of India published three sets of payment directions. The one that touches every UPI user is the **Reserve Bank of India (Digital Payments – Customer Protection) Directions, 2026**, issued that day and effective immediately from the date of issuance (para 1.1). [RBI, 24 Dec 2026]

Inside it, para 4 and its Table 1 do something the old framework never did so plainly: they give every kind of failed payment a date by which the money must be back, and a price for missing it. The price is **₹100 for every day of delay** beyond that date. [RBI, 24 Dec 2026]

## The two deadlines, and which one is yours

Table 1 splits the incidents into two speeds.

**T+1 day** — the money must be reversed by the next calendar day. That covers an IMPS transfer where the beneficiary account was not credited, a UPI transfer of funds, a card-to-card transfer, an APBS credit that did not land, a NACH credit or reversal, and an on-us prepaid wallet transaction. [RBI, 24 Dec 2026]

**T+5 days** — five days. That covers an ATM where the account was debited and cash was not dispensed, a PoS transaction where the charge-slip was not generated, a UPI payment to a merchant where the confirmation never arrived, and an Aadhaar Enabled Payment System transaction with the same failure. [RBI, 24 Dec 2026]

Card-not-present e-commerce sits at T+5 as well. That row is a merged cell in the published table; the T+5 reading is the one Business Standard and India Today both reported on 25 December 2026. [Business Standard, 25 Dec 2026; India Today, 25 Dec 2026]

Para 4.5 settles the counting rule: **"T is the day of transaction and refers to the calendar date."** Weekends do not pause it. A UPI transfer that fails on Sunday 20 December has a T+1 deadline of Monday 21 December.

And para 4.6 settles the other end: **R is the day the reversal is concluded** and the funds reach the issuer or originator. The clock runs from T to R, not from T to the day you noticed.

## You do not have to ask for it

This is the part that changes behaviour. Para 4.8 says compensation **"shall be effected to the customer's account suo moto, without waiting for a complaint or claim from the customer."** [RBI, 24 Dec 2026]

No form. No ticket number. No follow-up call to the branch. Moneycontrol reported the same reading on 24 December 2026, and Business Standard repeated it on 25 December 2026. [Moneycontrol, 24 Dec 2026; Business Standard, 25 Dec 2026]

What is *not* in the text is a ceiling. The Directions set a daily rate and state no cap. Para 4.7 calls the prescribed TAT the outer limit for resolution and asks banks to resolve faster where they can — but a reversal that simply never arrives has no ceiling printed against it.

## What the arithmetic looks like

Take a UPI transfer to a person that fails on 20 December 2026. The account is debited, the beneficiary is not credited.

- **T** = 20 December 2026
- **TAT** = T+1 day → **deadline** = 21 December 2026
- Money returns on 24 December 2026 → **R** = 24 December 2026
- **Days beyond** = 24 December − 21 December = **3**
- **Compensation** = ₹100 × 3 = **₹300**

Written as one line: compensation = ₹100 × max(0, R − (T + TAT)).

Each input has a weight of exactly one day. Move R one day later and the figure rises ₹100. Move T one day later and the deadline moves with it, and the figure falls ₹100. Change the incident from a UPI transfer (T+1) to an ATM cash-not-dispensed (T+5) and you lose four days of accrual — the same dates give ₹0 instead of ₹300.

An ATM failure on 18 December, not yet reversed on 25 December, has a T+5 deadline of 23 December and is accruing ₹200 so far — and ₹100 more for every day it stays out.

## Where the tool comes in

That arithmetic is the whole asset, and it is two date fields wide. We have built it as a free page: **the failed-payment compensation calculator** on SKM Tools. Pick the incident from Table 1, enter the date your account was debited, enter the date the money came back — or tick "not reversed yet" and it counts to today.

It prints the deadline, the days beyond, the rupees, and the substituted line so you can check it: `₹100 × max(0, 24 Dec − (20 Dec + 1d)) = ₹100 × 3 = ₹300`. Below the answer it shows the day-by-day accrual as one cell per day, and below that, the full Table 1 so the reader can see the row the calculator used. It runs in the browser, needs no login, and works offline.

The page carries one honest limit on its face: it is arithmetic, not a decision. Para 3.2 defines a failed transaction as one not fully completed for a reason not attributable to the customer — a communication-link failure, no cash in the ATM, a session time-out. A payment you cancelled yourself is outside the table.

## If the money still does not come

Para 4.9 gives the next step: a customer who does not get the benefit of redress as defined in the TAT can register a complaint with the **Reserve Bank – Integrated Ombudsman Scheme, 2026**. Chapter II also requires payment system operators to run an Online Dispute Resolution system for failed-transaction disputes, reachable through the app, the website, SMS, IVR or the branch. [RBI, 24 Dec 2026]

## FAQ

**Does the bank pay only if I complain?**
No. Para 4.8 makes the compensation suo moto — credited without a complaint or a claim. [RBI, 24 Dec 2026]

**Which day counts as T?**
The day of the transaction, by calendar date (para 4.5). Weekends and holidays do not extend it. [RBI, 24 Dec 2026]

**Is there a maximum?**
The Directions set ₹100 per day and state no cap. [RBI, 24 Dec 2026]

**Does this cover an international transaction?**
No. Para 4.3 limits the framework to domestic transactions, where both the originator and the beneficiary are in India. [RBI, 24 Dec 2026]

**My failed payment was a wallet top-up to another wallet. Which TAT?**
If the transaction stayed on-us — the same prepaid issuer on both sides — the TAT is T+1. If it was off-us and rode on UPI, a card network or IMPS, the TAT and compensation of that underlying system apply. [RBI, 24 Dec 2026]

**The reversal is late and no ₹100 has appeared. What now?**
Para 4.9: the Reserve Bank – Integrated Ombudsman Scheme, 2026. [RBI, 24 Dec 2026]

---

**Check your own dates:** the calculator is at `/failed-payment-compensation-calculator/` on SKM Tools.

**Sources**

1. Reserve Bank of India (Digital Payments – Customer Protection) Directions, 2026, 24 December 2026 — https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13807
2. RBI notification, 24 December 2026 — https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13808&Mode=0
3. Business Standard, 25 December 2026 — https://www.business-standard.com/finance/news/new-rbi-rules-100-daily-compensation-delayed-digital-payment-reversals-126122500111_1.html
4. India Today, 25 December 2026 — https://www.indiatoday.in/business/story/rbi-digital-payment-rules-new-upi-refunds-fastag-qr-codes-infrastructure-3068603-2026-12-25
5. The Hindu BusinessLine, 24 December 2026 — https://www.thehindubusinessline.com/money-and-banking/rbi-asks-banks-non-banks-to-resolve-failed-digital-transactions-within-prescribedturn-around-time-sets-compensation-at-100-day-to-customers-for-delay/article71853159.ece
6. Moneycontrol, 24 December 2026 — https://www.moneycontrol.com/news/business/banks/rbi-consolidates-digital-payment-customer-protection-rules-sets-timelines-for-failed-transactions-14111074.html

*Arithmetic only. Not financial or legal advice.*
