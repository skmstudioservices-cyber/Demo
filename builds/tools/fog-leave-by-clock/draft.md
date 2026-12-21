# Google says 4 h 40 m. At 50 m visibility it does not.

**Publish-ready draft · restareanearme · `/fog-leave-by-clock/` · 22 December 2026**

---

On the morning of 17 December, visibility at Safdarjung fell from 600 m to 400 m by 08:30. By 11:00, 184 departing flights had been delayed and 33 cancelled at Delhi's Indira Gandhi International Airport, and more than 50 trains were running behind schedule (The Daily Jagran, 17 December 2026; CNBC TV18, 17 December 2026, which counted 42 trains late at 08:00).

Four mornings later it happened again. Visibility dropped to 400 m at 02:30 and was 500 m at Safdarjung by 05:30, with 1,200 m at Palam and 62 flights delayed (Hindustan Times, 21 December 2026). The India Meteorological Department's bulletin of 20 December put very dense fog over eastern Uttar Pradesh from 20 to 25 December, over Bihar until 25 December, and over sub-Himalayan West Bengal and Sikkim from 21 to 23 December, and warned of flight, rail and highway disruption (Business Today, 20 December 2026).

The airport numbers get counted every morning. The road numbers do not — and on a fog morning the road is where most people end up. IndiGo cancelled 287 of 2,253 flights on 14 December, affecting 51,264 passengers (PIB, 14 December 2026). A cancelled flight becomes a car, a bus or a train, each with a departure time set for clear weather.

## The number nobody publishes

Google Maps will tell you the Delhi–Jaipur run on NH-48 takes 4 h 40 m. It will not tell you what it takes at 50 m visibility, because its estimate assumes the road is behaving.

It is not. The IMD's own bands are the clue: below 50 m is very dense fog, 50–199 m is dense, 200–499 m is moderate, 500–999 m is shallow, and 1,000 m and above is no fog (Hindustan Times, 21 December 2026, citing IMD data). Those bands describe what a driver can see. They do not describe what a driver can do, and the gap between the two is where a journey stops being a plan.

So we built the conversion. It takes three things you already know — your corridor, the distance, and the visibility outside — and returns the time you have to leave.

## How the clock works

Your normal speed is not the speed limit. It is Google's own average, traffic included: 274 km in 4 h 40 m is 58.7 km/h.

Fog removes that average. Above 200 m, nothing changes, because the Transport and Road Research Laboratory's motorway study found traffic speeds substantially unaffected until visual range falls below about 200 m (TRL LR958). Below 200 m the cap falls linearly, reaching 40 km/h at 50 m and continuing down below that.

At 50 m, 274 km at 40 km/h takes 411 minutes instead of 280. The fog adds **131 minutes — 2 h 11 m** to a drive Google sells as 4 h 40 m. Your departure, which was a preference, becomes a calculation: to arrive by 12:30 with one 20-minute stop and a 15-minute buffer, you leave at **05:04**.

That is the whole asset. One corridor, one visibility, one departure time, and a number that did not exist before you typed.

## Why the stops matter more than the delay

A fog drive is not just a slower drive. It is a drive with more stops in it — a chai at Karnal, a toilet before the expressway, a tyre pressure check when the temperature has dropped to 6.6 °C, which Delhi recorded on 17 December (IMD via ETV Bharat, as logged on the radar card).

The clock counts them. Give it a deadline and it returns how many stops still fit. At 200 m visibility the same Delhi–Jaipur run fits eight 20-minute stops before 12:30. At 50 m it fits one. At 100 m it fits seven.

That is the sentence a highway rest-area page has never been able to say: **at this visibility you can afford this many stops, and here they are.** The second half of that sentence is the corridor table — every rest area, dhaba and fuel pump with distance, opening time, toilets and whether it is free — which comes from OpenStreetMap `opening_hours` data and lands in the next release. Until then the clock tells you how many stops fit, not which ones are open at 06:00.

## What this page does not do

It does not forecast. It takes the visibility you give it — from the IMD bulletin, the airport reading or your own eyes — and does arithmetic on it. When the number changes, the slider changes.

It does not tell you a road is safe. It never raises your speed above what you entered, and the 40 km/h cap at 50 m sits deliberately below the 64 km/h that a dry-road stopping-distance calculation would allow with a 1.5-second reaction time and a friction coefficient of 0.7. The tool is built to be more cautious than the physics, not less.

And it does not dress up a model as a measurement. The 200 m threshold is from published research. The 90 km/h ceiling and the 40 km/h floor are ours, and the page says so in the formula block, in the open.

## Why now, and not in January

The current warning window has a published end date: 25 December for eastern Uttar Pradesh and Bihar (Business Today, 20 December 2026), with a western disturbance from the night of 22 December bringing rain and snow to the hills from 23 to 25 December. That is a five-day window in which the question is asked every morning and answered by nobody.

The long-run case is stronger than the window. Between 2011 and 2016, IGI Airport logged 653 hours of dense fog, and the affected flights — 351 cancelled, 398 diverted, 567 delayed — cost the airlines roughly $3.9 million, about ₹24.8 crore at the rate used in the study (Kulkarni et al., *Atmosphere* 10(4):198, 12 April 2019). Every one of those passengers had a plan B. This page is the arithmetic for plan B.

---

## Frequently asked questions

**Is this a forecast?**
No. It takes the visibility you enter and returns arithmetic: a speed cap, a drive time, a leave-by time. The forecast comes from IMD; the conversion is ours.

**Why is 200 m free and 50 m so expensive?**
Because the cap is not linear in visibility. Between 200 m and 50 m it falls from 90 km/h to 40 km/h, and below 50 m it keeps falling. A drive that is barely slower at 200 m is more than double at 50 m: 280 minutes becomes 411 on the Delhi–Jaipur run.

**How much earlier should I leave in fog?**
On Delhi–Jaipur at 50 m visibility, 2 h 11 m earlier than Google's estimate — 05:04 instead of 07:15 for a 12:30 arrival with one 20-minute stop. At 100 m the same run needs 10 extra minutes. At 200 m it needs none.

**Does this tell me a road is safe?**
No, and it never will. If visibility is below 50 m, the honest answer is to delay the drive or take the train.

**Where do the rest stops come from?**
The corridor tables — distance, opening hours, toilets, free or paid — come from OpenStreetMap `opening_hours` extracts on NH-48 and the Yamuna Expressway, and are being built now. The clock already tells you how many stops fit.

---

*Distances: TravelAdda highway toll and fuel guide, 12 November 2026. Visibility bands: Hindustan Times quoting IMD, 21 December 2026. Disruption counts: CNBC TV18 and The Daily Jagran, 17 December 2026; Hindustan Times, 21 December 2026. Warning window: Business Today, 20 December 2026. Fog cost and airport volume: Kulkarni et al., Atmosphere 10(4):198, 12 April 2019. Speed–visibility relation: TRL LR958.*
