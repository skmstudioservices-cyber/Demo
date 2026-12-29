# The 85% clock: what the RBI pays for a small fraudulent debit, and the five days you have to start it

*Publish-ready draft. Every figure carries a paragraph number or a dated publication. Target: skmtools, `/rbi-85-percent-clock/`.*

---

SBI's digital banking services came back at 3:01 am on 29 December 2026, after an outage that began late on the 28th and left customers unable to reach YONO or complete some UPI payments. SBI called it a technical issue and has not linked it to a cyberattack. [India Today, 29 December 2026, 08:35 IST; Mint, 29 December 2026]

That is the moment to read a paragraph most people have never opened. From **1 January 2027** — three days after that outage — the Reserve Bank pays **85% of your net loss, capped at ₹25,000, once in your lifetime**, when a fraudulent electronic banking transaction of up to ₹50,000 hits you. The catch is a clock: you must report the loss to your bank **and** on the National Cyber Crime Reporting Portal or helpline 1930 **within five calendar days of the transaction**. [RBI (Commercial Banks – Responsible Business Conduct) Third Amendment Directions, 2026, RBI/2026-27/167, para 76T(1), 24 June 2026]

Miss day five and the compensation is gone. The direction is not vague about it: the victim must have reported the fraudulent transaction on the NCRP or 1930 *and* to the bank "within five calendar days from its occurrence". [same, para 76T(1)(b)]

## The arithmetic, in one line

Compensation = **85% of the net loss, or ₹25,000, whichever is less** — where the net loss is the gross loss minus anything already recovered, before or after the payout. [para 76T(1)]

Worked the way the RBI itself works it: a gross loss of ₹40,000 with ₹15,000 already recovered leaves a net loss of ₹25,000. 85% of ₹25,000 is **₹21,250**, and that is the illustration the RBI prints alongside the directions. [RBI illustration 1, 24 June 2026]

The cap changes the shape of the answer. 85% of ₹29,412 is ₹25,000.20, so from a net loss of ₹29,411.77 upward the payout is a flat ₹25,000 however large the loss — up to the ₹50,000 ceiling. A ₹30,000 loss and a ₹50,000 loss pay the same amount. Above ₹50,000 gross, this scheme does not apply at all. [paras 76T(1) and 76T(2)(b)]

## Five dates, and what each one costs

**Day 0** — the fraudulent debit. The clock starts here, not the day you notice.

**Day 5** — the reporting window closes. Report to the bank and to 1930 or the NCRP by the fifth calendar day.

**Up to day 45** — the bank must examine the complaint and respond. 45 calendar days for a domestic transaction, 60 for a cross-border one. If it is satisfied the loss is bona fide, it gives you the claim form. [para 76Q]

**Five days after that form** — the bank must pay. [para 76T(5)]

**1 January 2027 to 1 January 2028** — the losses this covers. The directions apply to transactions undertaken on or after 1 January 2027, and compensation is payable for losses on fraudulent transactions occurring up to one year from that date. [paras 3(2) and 76U]

One more thing the page makes plain: the 85% is not the best outcome, it is the fallback. Where the bank was negligent, or a third-party breach was reported within five days, your liability is **zero** and the transaction is reversed in full. [paras 76L, 76M] The 85% applies where the loss arose from customer negligence and is not eligible for that full reversal. [para 76N]

## What the calculator does

We built the clock as a page you can use in ninety seconds: enter the gross loss, anything already recovered, the date of the transaction and the date you reported it. It prints the compensation, the deadline date, how many of the five days you have used and how many are left, and a gate list showing exactly which condition fails if the answer is ₹0.

It runs entirely in your browser. Nothing is sent anywhere.

The gate list is the honest part. The page checks five things it can compute — loss at or under ₹50,000; reported within five calendar days; reported on the NCRP or 1930 as well as to the bank; the once-in-a-lifetime compensation not already used; transaction on or after 1 January 2027 and within a year of it. A sixth row stays marked with a question mark, because the page cannot answer it: whether the bank establishes the loss as **bona fide** and within a covered category is the bank's decision under its own process. [para 76T(1)(a)]

Try it with the default: ₹40,000 lost, ₹15,000 recovered, transaction on 12 January 2027, reported on 14 January. The page returns **₹21,250**, a deadline of **17 January 2027**, two days used and three days left.

## Frequently asked questions

**Is the ₹25,000 a refund?** No. It is compensation for part of a loss the bank has established as bona fide, where the loss arose from customer negligence. Where the bank was negligent or a third-party breach was reported in time, the transaction is reversed and your liability is zero. [paras 76L, 76M, 76N]

**Does every fraud under ₹50,000 get 85% back?** No. The loss must be established as bona fide, fall in a covered category, and have been reported to the bank and on the NCRP or 1930 within five calendar days. [para 76T(1)]

**What happens on day 6?** The compensation in para 76T is not available. In a third-party breach reported after five calendar days, the customer's liability is decided by the bank's policy. [para 76M]

**Why does a ₹60,000 loss return ₹0?** Because the scheme stops at a gross loss of ₹50,000. The complaint still runs under the rest of the directions — the burden of proving your liability in a fraudulent transaction lies on the bank. [para 76K]

**Does it cover UPI, cards and net banking?** The directions govern electronic banking transactions, and the same paragraph applies across the covered channels. Separate amendments issued the same day apply the identical 85% / ₹25,000 formula to small finance banks, payments banks and regional rural banks. [RBI notifications, 24 June 2026]

**Is this legal advice?** No. It is arithmetic on a published rule. Whether your loss qualifies is your bank's decision, and a disputed claim belongs with a consumer or legal adviser. If the bank rejects a complaint it must give you the reason and supporting details [para 76S], and a customer who gets no resolution can go to the RBI's Integrated Ombudsman.

## Before you rely on the number

The page computes para 76T. It cannot tell you whether your bank will accept your loss as bona fide, or whether your account is affected. Do not read the output as an approved claim.

And do not read the 28 December outage as a fraud. SBI described it as a technical issue, and the reports do not establish a cyberattack. [Mint, 29 December 2026] The reason to read the paragraph today is not that the outage was a fraud — it is that the rule covering the next one starts on 1 January, and the clock it runs on is five days long.

**Check your own dates:** the calculator is at the top of this page. It opens offline and sends nothing.

---

*Sources: RBI (Commercial Banks – Responsible Business Conduct) Third Amendment Directions, 2026, RBI/2026-27/167, 24 June 2026, paras 76K–76U, rbi.org.in; RBI press release, 24 June 2026; RBI (Small Finance Banks) and (Payments Banks) Responsible Business Conduct Second Amendment Directions, 2026, 24 June 2026; India Today, 29 December 2026; Mint, 29 December 2026; The Hindu, 29 December 2026.*
