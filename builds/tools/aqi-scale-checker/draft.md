# Why your phone says 464 and CPCB says 285

On the morning of 30 November 2026, three published numbers described Delhi's air within thirteen hours of each other. Times Now reported 287 at 6 am on the CPCB scale. Livemint reported 464 at 8:01 am on the US AQI scale, citing AQI.in. Swechha's 19:00 IST snapshot of the CPCB feed put the city mean at 285 and the worst reporting monitor at 389. [Sources: Times Now, 30 Nov 2026; Livemint, 30 Nov 2026; Swechha, CPCB snapshot 19:00 IST, 30 Nov 2026.]

None of those three is wrong. They are not the same measurement, and the gap between 285 and 464 is not a scandal — it is arithmetic that almost nobody publishes.

## Two scales, one sky

India's National Air Quality Index, run by the Central Pollution Control Board, and the US EPA's Air Quality Index both work the same way. Each pollutant gets a sub-index, computed by linear interpolation between published breakpoints, and the worst sub-index becomes the headline number. Only the breakpoints differ.

For PM2.5 over a 24-hour average, India's scale runs 0–30 µg/m³ as Good and 60–90 as Moderate. The US scale puts 12.1–35.4 µg/m³ at 51–100 and 35.5–55.4 at 101–150. A concentration of 60 µg/m³ reads 100 in India — "Satisfactory" — and 153 in the United States — "Unhealthy". Same air. One word that lets you forget about it, one that does not.

That single design choice is why a phone screenshot and a CPCB bulletin can differ by 179 points on the same morning, and why "AQI 285" travels through a WhatsApp group with nobody asking which scale it is on.

## What the number triggers

The scale is not academic, because Indian policy is keyed to the Indian number. The Commission for Air Quality Management's Graded Response Action Plan, in its revision of 21 November 2025, sets Stage I at NAQI 201, Stage II at 301, Stage III at 401 and Stage IV above 450. Delhi has been in Stage II since 2 November 2026, with Stage III revoked on 17 November 2026 when the 24-hour average sat at 204, per PIB's release of that date.

So a CPCB figure of 285 is not merely "Poor". It is 16 points below the threshold that brings construction bans and car restrictions back. A US-scale reading of 464 — "Hazardous" — would be a national emergency if it were a CPCB number. It is not, and reading it as one is how people conclude that official air quality data is broken.

## Why the winter matters more than the scale

Hindustan Times reported on 29 November 2026 that Delhi had its cleanest November in eleven years, with a monthly average AQI of 299 — still in the Poor band, with 13 Very Poor days and no Severe days. The India Meteorological Department forecast a minimum of 8–10°C between 1 and 5 December, per Times Now on 30 November 2026. Cold, still air traps what is already there. The numbers will move, and the scale question will come back with every cold snap.

## The tool

We built a converter, and it is deliberately small. You enter one number — PM2.5 as a 24-hour average in µg/m³, which is what every CPCB station card publishes — and it returns both indices, both bands, and the GRAP stage the Indian number triggers.

At 120 µg/m³, which is an ordinary December afternoon in north India, the Indian scale reads 300 — Very Poor, one point from Stage III. The US scale reads 184 — Unhealthy, but nowhere near Hazardous. The tool shows the 116-point gap in a sentence rather than leaving you to guess.

It also refuses three things, and the refusals are the point:

- It will not convert an AQI number back into a concentration. An index is a band; several concentrations share one value. Enter the measurement.
- It will not call a CPCB reading of 285 safe. On the US scale that concentration is already Very Unhealthy. If a page calls it merely Poor, the page is using the Indian scale, and that should be said out loud.
- It will not average your city into a single comfortable number. A mean of 40-plus monitors hides the one reading 389.

## What to do with it

If you are deciding whether to open a window, the answer is no — the outdoor-window tool on this site runs that calculation against ventilation and mixing depth. If you are deciding whether to buy a purifier, size it properly: a 12 m² room and a 40 m² room need different clean air delivery rates, and buying on the headline AQI rather than your room volume is the most common expensive mistake in this category.

If you are quoting an AQI number in public, do the one thing almost nobody does: say which scale it is on.

## FAQ

**Why does my phone show a much higher AQI than CPCB?**
Usually the US EPA scale, often a shorter averaging window, sometimes a single monitor rather than the city mean.

**Which AQI does Google show for Delhi?**
Google surfaces several providers. The scale is stated per card. Check it before you quote it.

**Is 285 a "Poor" AQI?**
On India's scale, yes — Poor runs 201 to 300. On the US scale the same concentration reads far worse.

**What is GRAP Stage II?**
The second of four CAQM stages, triggered at NAQI 301, carrying restrictions on coal, firewood and diesel generators, and higher parking charges.

**Can I convert an AQI number into PM2.5?**
Not reliably. An index is a band, not a measurement.

**Why does the city average differ from my locality?**
Because it is a mean across every reporting monitor, and the worst one is usually the one you are standing next to.

**Does the page store my input?**
No. It runs entirely in your browser, with no network calls.

---

*Breakpoints: CPCB National Air Quality Index technical document (PM2.5, 24-hour average); US EPA AQI technical assistance document (PM2.5, 24-hour average). GRAP thresholds: CAQM Graded Response Action Plan, revision 21.11.2025. Readings as published on 30 November 2026, each attributed in the text.*
