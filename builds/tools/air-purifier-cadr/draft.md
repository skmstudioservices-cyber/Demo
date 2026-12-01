# How much purifier your room actually needs, in m³/h

*Publish-ready landing page copy. Every figure carries its source and date. Affiliate block is marked and must carry a disclosure before it goes live.*

---

## Delhi spent the last week of November at AQI 311. Your purifier was chosen on a square-footage claim.

On 29 November 2026 Delhi's 24-hour average air quality index was 311 — "very poor". By 4 pm on 30 November it had eased to 285, still "poor", with Siri Fort at 388 by late evening (CPCB readings via The Times of India, 1 December 2026). The India Meteorological Department's early-warning bulletin for the same period put the city in the poor band through 3 December, with a ventilation index of 2,500 m²/s — below the 6,000 m²/s it treats as the threshold for dispersion (IMD/IITM Air Quality Early Warning System bulletin, issued 30 November 2026).

Households responded the way they have all season. Air purifier sales on Amazon.in doubled in a single week; Croma's volumes more than doubled across 2026; Xiaomi reported roughly 4× year-on-year growth and Qubo 150% (The Hindu, 15 and 17 November 2026 — all retailer- or brand-reported, none audited). Quick-commerce daily sales of purifiers rose 3.7× month on month to ₹9.6 lakh in October, the sharpest jump of any winter appliance (1DigitalStack data via Times of India, cited by Livemint, 7 November 2026).

Most of those buyers walked into the same trap. A listing says a purifier "covers 462 sq ft". It does not say what that means, how it was derived, or whether it survives a 2.75-metre ceiling and an AQI of 285.

## The number on the box is not the number that matters

The standard that governs portable air cleaners measures **CADR** — clean air delivery rate, in cubic metres of filtered air per hour. AHAM, the body whose AC-1 test method the US FTC recognises, derives a suggested room size directly from it: room area in square feet = smoke CADR × 1.55, at an 8-foot ceiling and 4.8 air changes per hour (AHAM AC-1, 2013, Annex E; restated in AHAM's January 2026 white paper on equivalent air changes).

Run that backwards and the arithmetic is unforgiving. A 300 sq ft room with a 2.75 m ceiling holds 76.6 m³ of air. At the 4.8 air changes an hour AHAM uses for its standard row, it needs **367.9 m³/h** of clean air. The Xiaomi Smart Air Purifier 4 Lite, sold in India at ₹10,990 and badged as covering 462 sq ft, publishes a CADR of 360 m³/h (Amazon.in listing, 11 November 2026). It is 2% short of the target before the outdoor air gets worse.

And it does get worse. AHAM's own table raises the requirement when the outdoor load is heavy: for wildfire smoke it drops the room-size multiplier from 1.55 to 1.0, which lifts the same air cleaner's target from 4.8 to 7.5 air changes an hour and the removal share from 80% to 86% (AHAM white paper, January 2026, Table 2). Delhi in December is not a clean-air case. At Siri Fort's 255 µg/m³ PM2.5 on 1 December, a 300 sq ft room needs 575 m³/h — and almost nothing on an Indian shelf delivers that in one box.

## Put your room in, take the number out

The calculator below asks three things: floor area, ceiling height, and today's outdoor air (as a CPCB AQI, or as PM2.5 directly). It returns the CADR your room needs in m³/h, the air-change rate that requirement is based on, and then measures every purifier on sale against it.

Three things it does that a shop page will not:

1. **It converts AQI to PM2.5 on CPCB's own breakpoints.** An AQI of 285 is 115.5 µg/m³ of PM2.5 on the 24-hour scale, interpolated inside CPCB's 201–300 band. Every other scale — the US EPA's, the one in your phone's weather app — will give a different number for the same air, which is why the input asks you which one you are reading.
2. **It asks for ceiling height.** The square-footage claim on a box assumes 8 feet. Indian flats routinely run 2.7 to 3 metres; that alone moves the requirement by 10–20%.
3. **It shows the steady state, not just a pass mark.** Using the mass-balance equation in GB/T 18801 Annex E (penetration 0.8, infiltration 0.8 h⁻¹, deposition 0.2 h⁻¹), it estimates the indoor PM2.5 a given model settles at, and how long it takes to get 63% of the way there.

## What the answer looks like

For a 300 sq ft room with a 2.75 m ceiling, on a day when Delhi's AQI is 285:

| | |
|---|---|
| Room volume | 76.6 m³ |
| Target air changes | 4.8 an hour (AHAM AC-1 row) |
| Required CADR | **367.9 m³/h = 216.5 CFM** |
| Mijia Air Purifier 4 Compact, ₹6,990, 230 m³/h | 3.00 eACH — 37.5% short |
| Philips AC1215/20, ₹8,999, 270 m³/h | 3.52 eACH — 26.6% short |
| Qubo Q400, ₹9,990, 330 m³/h | 4.31 eACH — 10.3% short |
| Xiaomi Smart Air Purifier 4 Lite, ₹10,990, 360 m³/h | 4.70 eACH — 2.1% short |
| Cuckoo Respure, ₹12,990, 408 m³/h | 5.32 eACH — 10.9% clear |
| Mijia Smart Air Purifier 6, ₹17,999, 443 m³/h | 5.78 eACH — 20.4% clear |
| Philips AC3220/60, ₹21,300, 520 m³/h | 6.78 eACH — 41.3% clear |

Prices and CADR are the published figures on each listing, read between 3 and 28 November 2026 (shoppers.town 3 Nov; Cashify 12 Nov; thenextgadgets 11 Nov; Smartprix 28 Nov). Prices move weekly; treat the numbers as of those dates.

Two models sold widely in India — the Coway Airmega 150 at ₹14,999 and the Levoit Core Mini at ₹4,799 — publish no CADR figure on their Indian listings (shoppers.town, 3 November 2026). Neither this page nor the shop can tell you what room they suit. That is worth knowing before you pay ₹15,000 for a brand name.

## What this page will not tell you

It will not tell you any air is safe. It compares a room to an air-change target set by a filtration standard; it does not make a health claim, and the band names it uses (Good, Satisfactory, Moderate, Poor, Very Poor, Severe) are CPCB's, not a verdict on your bedroom.

It also assumes the door is shut and the machine is on high. CADR is measured at maximum fan speed; most people run a purifier on low, where the delivered clean air is a fraction of the badge. And CADR is a particle figure — for formaldehyde and VOCs you need carbon mass, which almost no listing quantifies.

## Frequently asked

**Why does a 300 sq ft room need 368 m³/h when the box says 462 sq ft?**
Because the box uses a 2.44 m ceiling and a sealed room. AHAM's 1.55 multiplier is derived at 8 feet; at 2.75 m the same floor area holds 13% more air, and the requirement rises with it.

**Why does the target change with the AQI?**
AHAM publishes a higher air-change row for heavy outdoor smoke — 7.5 eACH against the standard 4.8 — because the machine is fighting a bigger load. This page walks up that ladder as PM2.5 rises rather than applying one number all winter.

**Is a higher CADR always better?**
For particles, yes at the same noise level. In practice the bigger unit is louder and its filters cost more, so the right question is the smallest CADR that clears your room at the fan speed you will actually leave it on.

**What if a purifier does not publish a CADR?**
Then nobody can size it for you. Ask the brand for the CADR in m³/h before you buy; a number you can check is worth paying for.

**Is this an affiliate page?**
Not yet — this build carries no buy links. When it does, the disclosure goes above the table, and no recommendation changes because of it.

---

*Method and sources: AHAM AC-1 (2013) Annex E and AHAM's January 2026 white paper on equivalent air changes per hour; GB/T 18801 Annex E for the mass-balance constants; US EPA's Guide to Air Cleaners in the Home for the two-thirds CADR rule; CPCB's How is AQI Calculated? for the PM2.5 breakpoints; CPCB readings via The Times of India, 1 December 2026; IMD/IITM Air Quality Early Warning System bulletin, 30 November 2026; The Hindu, 15 and 17 November 2026; Livemint, 7 November 2026.*
