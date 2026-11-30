# Is there still time to get it stitched? The seven dates left in 2026, and the last day to hand over the cloth

Seven wedding dates are left in 2026. India is holding about **52 lakh weddings between 21 November and 15 December**, worth an estimated **₹7.50 lakh crore**, per the Confederation of All India Traders' projection of 24 November 2026, carried the same week by India Today, Hindustan Times and The Economic Times. Delhi-NCR alone is put at five lakh weddings and ₹2.5 lakh crore.

In that fortnight one question decides whether the outfit happens: **is there still time for a tailor to make it?**

This page answers it with a number: enter your date and what has to be made, and it returns the last day the cloth can reach a tailor — and which of the seven dates each outfit can still make, because on most of them the door is already shut.

## Seven dates, then eleven weeks with none

The Drik Panchang list for New Delhi holds seven vivah muhurats for December 2026: **2, 3, 4, 5, 6, 11 and 12 December**, the last running from 7:04 am on the 12th into the early hours of the 13th. Four independent panchang publishers reproduce the list, and some flag dates they disagree on — regional lists differ.

After 12 December there is nothing. Kharmas, the solar month when the Sun is in Dhanu, opens at Dhanu Sankranti on 16 December 2026 and closes at Makar Sankranti on 14 January 2027. The next vivah muhurat is **Friday 15 January 2027**. Sources differ by a day on where Kharmas ends, not on the next wedding date.

The season is not a curve. It is a cliff, twelve days away.

## What that does to a tailor's order book

A bridal outfit is not one job: a muslin trial, a fitting in the real fabric, handwork that cannot be rushed, a final drape check. Boutiques publishing their own timelines in 2026 put a heavy bridal lehenga at **6 to 8 weeks**, custom embroidery alone at **8 to 12 weeks**, a semi-stitched lehenga at **3 to 6 weeks** with fittings, an aari blouse at **2 to 4 weeks** of handwork inside a **4 to 6 week** booking window, and a plain blouse at **10 to 12 days** — which the services say means giving it **3 to 4 weeks**. Those are quiet-season figures; in the peak fortnight they are optimistic.

Against 12 December the arithmetic is brutal. A heavy bridal lehenga needs 65 days on our model, so the cloth had to be in the tailor's hands by **8 October**. A semi-stitched lehenga by **28 October**. A plain blouse by **20 November** — ten days ago.

## What is still possible, and it is not nothing

Two routes survive, and both are the routes nobody plans for.

**Alteration.** Buy the outfit ready-made, or take the semi-stitched piece you own, and have it fitted: one to two days at a boutique, four days on our model once the collection buffer is counted. For a 12 December wedding the cloth can still be handed over on **8 December**. For 4 December, today is the last day.

**The 3-day express blouse.** Two doorstep services publish a 72-hour turnaround at **₹199 to ₹299 an outfit**, clock starting after pickup. That works from **4 December** onward, not for handwork: heavy hand work is turned down two weeks out.

Everything else — an embroidered lehenga, an aari blouse, a made-to-order suit — closed in November. For 2 or 3 December even the express route is gone.

## Why we built this on a tailor map

[tailorshopnearme](https://tailorshopnearme.pages.dev/) maps tailors city by city from OpenStreetMap. It answers "where is a tailor", not "can this one still take my order" — the only question that matters this fortnight.

## The formula, in full

```
lead_days = stitch_days + 5 × (fittings − 1) + buffer
hand_over = wedding_date − lead_days
slack     = hand_over − today
```

- **stitch_days** carries the model: 2 for alteration, 3 for an express blouse, 12 for a plain blouse, 21 for an aari blouse, 30 for a semi-stitched lehenga, 45 for a heavy bridal lehenga — each a peak-season floor from a published 2026 source, listed under the tables.
- **Fittings** add a flat 5 days each after the first, against bridal guidance of 2–3 weeks between trials.
- **buffer** is 2 days for alteration and express work, 5 for made-to-order: collect, try it on with the real shoes, one correction.
- **Courier** adds 5 days.

Verdict bands: seven days or more of slack is comfortable, one to six is tight, zero means today is the last day, and below zero is missed.

One worked example: Plain blouse, two fittings, wedding 12 December 2026: lead = 12 + 5 × (2 − 1) + 5 = **22 days**. Hand over by 12 December − 22 = **20 November 2026**. Slack = 20 November − 30 November = **−10 days**: missed. The page computes the fallback on the same arithmetic — alteration only, hand over by 8 December.

## For a January wedding, the clock is different — and one window closes now

Kharmas ends in mid-January and the first date after it is 15 January 2027. Against that date most outfits are comfortable — a plain blouse by 24 December, an aari blouse by 15 December — but two are not. A semi-stitched lehenga needs the cloth by **1 December 2026**, tomorrow. A heavy bridal lehenga needed it on **11 November**. January is already sold out for bridal work.

## Questions people ask in this fortnight

**Is 12 December 2026 really the last wedding date of the year?**
On the Drik Panchang list for New Delhi, yes. Kharmas runs from 16 December 2026 to 14 January 2027; the next date is 15 January 2027. A family that does not follow the solar month can choose any date — a panchang is a custom, not a law.

**Can a lehenga still be stitched for a 12 December wedding?**
Not from scratch: a heavy bridal lehenga needs 65 days on this model, a semi-stitched one 45, and both doors shut in October. Altering a ready-made or semi-stitched outfit is a four-day job and is still open.

**My tailor says two weeks is fine. Why does this say missed?**
A quiet workshop and the peak fortnight are different businesses. Every lead time here is the peak-season figure published in 2026, not the best case. If your tailor has given you a date in writing, that beats this model — take the slip, collect two days before the function.

**Does the muhurat change the tailoring deadline?**
No — the deadline depends on the wedding date, not on why it was chosen. The muhurat list only compresses demand: seven dates in eleven days.

**What if my date is not on the list?**
The calculator still returns a deadline; it only warns that the date is not a Drik Panchang vivah muhurat for New Delhi.

## Confirm two things before you act

Panchang dates differ by region and family custom: confirm the date and lagna with your family purohit. Every shop's turnaround differs too: confirm the delivery date with the shop and get it on a slip. This page promises no shop has capacity, only what the calendar allows.

---

*Internal notes, remove before publishing: keep the `noindex` meta only on the staging build; add the WebApplication and FAQPage JSON-LD from spec.md; link the result card to /delhi/tailors, /mumbai/tailors, /lucknow/tailors and /bengaluru/tailors once those pages exist; refresh the whole page on 15 January 2027 with the next season's muhurat list.*
