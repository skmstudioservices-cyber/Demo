# Delhi now checks your number plate before it sells you fuel. Here is the date your certificate stops counting.

**Target:** petrolpumpsnearme `/delhi/pucc/` · **Published:** 8 December 2026 · **Every figure below carries its source and date.**

---

If you drive in Delhi, the last thing between you and a full tank is no longer the queue at the pump. It is a date printed on a small certificate.

On 28 September 2026 the Delhi government announced that petrol, diesel and CNG pumps would sell fuel **only to vehicles with a valid Pollution Under Control Certificate (PUCC), throughout the year**, and separately began an enforcement drive against invalid certificates **from 1 October 2026 across 500 petrol pumps equipped with Automatic Number Plate Recognition** systems (The Indian Express, 28 September 2026, updated 29 September 2026). The same announcement put a complete ban on construction and demolition from 10 December to 20 January, and required 50% work-from-home across offices in the capital for the winter window.

Most of that package is somebody else's problem. The PUCC line is yours, and it is the one part of the plan that touches every vehicle on the road, every month, all year.

## What the rule actually says, in dates

The requirement is not a Delhi invention. It comes from Rule 115(7) of the Central Motor Vehicles Rules, 1989, and it has three parts that most drivers have never read together:

- **The clock starts a year after registration.** The rule applies "after the expiry of a period of one year from the date on which the motor vehicle was first registered". A new car needs no certificate for its first twelve months — and the date that counts is the registration date on the RC, not the delivery date or the invoice.
- **Then the certificate lasts twelve months on a BS-IV or BS-VI vehicle.** The proviso granting a year was inserted by GSR 889(E), effective 16 September 2016, and restated by the Ministry of Road Transport and Highways in a PIB release of 22 July 2021.
- **And six months on anything older.** The Kerala High Court confirmed the split on 21 November 2023, quashing a state order that had imposed a flat six months on BS-IV and BS-VI vehicles as contrary to the rule (LiveLaw, 29 November 2023).

One certificate is valid across the country while it remains effective, under Rule 115(8). So a Haryana-issued certificate carries the same standing at a Delhi pump as one issued in Delhi — and the "validity upto" date on the paper is the only date that decides anything.

## The arithmetic nobody does

Here is the part that catches people. Two drivers, same certificate issue date, same pump, same morning. One is fine for a year; the other is out of cover in six months. The only difference is the emission norm printed on the certificate.

Take a BS-VI car first registered on 20 May 2021, whose latest certificate was issued on 15 January 2026. Twelve months from the issue date, minus the day, gives an expiry of **14 January 2027**. On 8 December 2026 that leaves **37 days**. Legal, comfortable, nothing to do this month.

Now take a BS-III vehicle whose certificate was issued on 1 May 2026. Six months gives an expiry of **31 October 2026**. On 8 December that is **38 days past**. The car is not illegal to own. It is a car that cannot buy fuel in Delhi without an argument, at a pump that may already have read the plate.

Same city, same rule, same date — and the second driver finds out at the nozzle, because nobody multiplies a window by a norm.

## Why the pump is the wrong place to find out

A lapsed certificate is not backdated. The new one runs from the day of the test, so every day between expiry and renewal is a day with no cover, and no amount of explaining at the counter converts it into one.

The 500-pump ANPR drive is the part that makes this different from previous winters. Earlier enforcement meant a traffic officer stopping you; that happened occasionally and unpredictably. A camera reading the plate at a forecourt is neither. It is a check that runs at the moment you were going to spend money anyway — which is why the useful thing to know is not "is my PUC valid" but "on what date does it stop".

## Check the date, not the memory

The free clock below does one job: it takes your registration date, your emission norm and the date your latest certificate was issued, and returns the expiry date, the days left and a weighted score of how exposed you are. Nothing is sent anywhere; the page has no server call at all.

It scores four things, out of 100:

- **Days of validity left, weight 45.** Full marks at 180 days or more — half the longest certificate a private car can hold.
- **Norm resilience, weight 20.** BS-VI scores 1.00, BS-IV 0.75, BS-III or older 0.35. That is the page's judgement about enforcement attention, not a legal penalty, and the page says so.
- **Cover for your next fuel stop, weight 20.** Whether the remaining days clear the days until you next buy fuel.
- **Renewal buffer, weight 15.** Whether there is at least a week to fix it without a special trip.

Run the BS-VI example above through it: 37 days left is 37 ÷ 180 = 0.2056, worth 9.25 points; the norm contributes the full 20; the next fuel stop is covered, another 20; the buffer is met, 15. Total **64.25, rounded to 64 out of 100** — "covered, thin, renew inside three weeks". The BS-III car scores 7, because seven of its twenty norm points survive and nothing else does.

The weights are the page's own, not the law's. The law sets the window and the dates; the split is how the page ranks the risk. Anywhere this number is quoted, the split should travel with it.

## Three things to do today

**Read the date on the certificate, not the sticker on the windscreen.** The "validity upto" line is the only date that matters, and it will tell you which of the two windows above you are on.

**Renew before the gap, not after.** A test booked on the way to work is a twenty-minute stop. A test discovered at the nozzle is a cancelled trip.

**Keep a legible copy on the phone.** Rule 115(7) requires the certificate to be carried and produced on demand. A photograph with the validity date readable is enough for a roadside check.

## The honest limits

This is not legal advice, and it is not a live status lookup. A verified check needs the certificate or registration number against the state transport portal, and this page deliberately collects neither. Fine amounts are set by the Motor Vehicles Act and by state enforcement practice, and are not quoted here because an unsourced fine is worse than no fine. No pump is named as having refused anyone fuel — that would be a claim about a business, and this page makes claims about rules.

The validity windows are the central rule. Delhi's enforcement practice is the one described, and it changed on 1 October 2026.

---

## FAQ

**How long is a PUCC valid in Delhi?**
Twelve months for a BS-IV or BS-VI vehicle, six months for anything older. The window is set by Rule 115(7) of the Central Motor Vehicles Rules, 1989; the twelve-month proviso took effect on 16 September 2016.

**Do I need a PUCC in the first year after buying the vehicle?**
No. The rule applies only after one year from the date of first registration. The clock starts on the RC date, not the delivery date.

**Is a PUCC from another state accepted in Delhi?**
Yes. Rule 115(8) makes a certificate valid throughout India while it remains effective.

**What changed in Delhi on 1 October 2026?**
Fuel is now sold only to PUCC-valid vehicles year-round, and enforcement moved to 500 ANPR-equipped pumps from 1 October 2026 (Indian Express, 28 September 2026).

**Does the checker read my certificate?**
No. It computes dates from three inputs you type, and nothing leaves the browser.

**What if I am caught with an expired certificate?**
That is a penalty question, not an arithmetic one. Ask the transport department or read the current Act schedule; this page does not quote a figure it cannot source.
