# What does AQI 708 mean? The Srinagar reading, decoded

On 1 December 2026, weather apps showed Srinagar at an AQI of 708. A National Conference legislator quoted 1,014. The Jammu and Kashmir Pollution Control Board published figures that were lower than both. All three numbers can be right at the same time, and the reason is arithmetic, not politics.

Here is the sum behind 708.

## The scale ends at 500, and the apps do not

Every AQI figure you have ever seen is a pollutant concentration pushed through a breakpoint table. The table most weather apps use is the US Environmental Protection Agency's. For PM2.5 — the fine particles that reach deep into the lungs — the last published band runs from 225.5 to 325.4 micrograms per cubic metre and maps to an index of 301 to 500.

Above 325.4 µg/m³, the published table has no entry. The index has no official value. What apps do instead is extend the last segment: they keep the slope of that final band, which is 199 index points spread over 99.9 µg/m³, or 1.99 points per microgram.

Srinagar's PM2.5 on 1 December was 430 µg/m³. Run it through the extended slope:

> AQI = 500 + (430 − 325.4) × 1.992 = 500 + 208.4 = **708.4**

That is where 708 comes from. Not a different scale, not a coding error — the last published breakpoint, continued.

The same slope reproduces the other figures from that day. At PM2.5 of 404 µg/m³, a reading of 658 was published in one report; the formula returns 656.6. At 584 µg/m³, the figure the legislator quoted, the formula returns 1,015 against his 1,014. Three published numbers, one line.

## Why two screens show two different numbers

There are two honest reasons, and neither is a conspiracy.

The first is the scale itself. India's Central Pollution Control Board runs its own national index with different, generally lower banding. A CPCB figure of 275 and a US-EPA-style figure of 275 describe different concentrations. Delhi's Anand Vihar was at 275 on the CPCB index on the morning of 2 December 2026; on the EPA curve, PM2.5 of 275 µg/m³ is closer to 400.

The second is the reading. Station-level monitors, satellite-derived estimates and app-averaged city figures disagree even on the same hour. The J&K Pollution Control Board's Srinagar numbers were lower than the private trackers' on 1 December. Both are published. This page explains how a tracker gets to 708 from a stated PM2.5; it does not tell you which source to trust, because that depends on what you are using the number for.

## The part that actually stopped the flights

An AQI does not ground an aircraft. Visibility does.

On 1 December, Srinagar airport had 60 flight movements scheduled. Thirty-nine operated — 19 arrivals and 20 departures. Twenty-two were cancelled, eleven each way, and five services were diverted to alternate airports after their landing attempts failed. IndiGo cancelled seven flights, Air India three and Air India Express one. Operations were hit from about 11:30 am as visibility fell below the prescribed landing minima.

The minima are the number worth watching:

| Landing aid | Runway visibility required |
|---|---|
| Instrument Landing System serviceable | 1,000 m |
| ILS not serviceable | 1,600–1,700 m |

Srinagar's ILS had been out of service since April 2026 during runway repair work. It was restored on 1 December — the same day 22 flights were cancelled anyway, because the fog put visibility below even the 1,000-metre threshold. By the morning of 2 December, three flights had landed safely and operations had resumed, with the airport advising passengers to check status before leaving for the terminal.

## Why the Valley's air got this bad

Kashmir's winter pollution is an inversion problem. Cold, still air sits in a bowl of mountains and nothing disperses. Into that layer go vehicle exhaust, smoke from firewood-fed hamams, and the burning of pruned wood and leaves in the orchards around the city. Earth scientist Shakil Ahmad Romshoo, quoted in the reporting, points at orchard pruning waste as a driver of black carbon and fine particulate spikes.

The forecast is the whole story. The Meteorological Centre in Srinagar has light to moderate snow over the higher reaches for 4–5 December and again for 7–8 December 2026. Precipitation scrubs particulates out within a day, the way it does in Delhi after a western disturbance. If you are reading this after 6 December, check the board before you trust this page's headline number — that is the point of a live board rather than an article.

## What to do with a number above 500

- **Treat anything over 300 as an emergency band, not a score.** The health advice does not change between 400 and 700; the exposure does.
- **Check which scale you are reading.** CPCB and EPA-style indices are not interchangeable, and a city page that mixes them is worse than no page.
- **Watch visibility, not AQI, if you are flying.** A 400 AQI with 2,000 metres of visibility is a normal flight day.
- **Watch the forecast, not the trend.** In an inversion, the number resets when the weather changes, not when the traffic does.

## Frequently asked questions

**What does AQI 708 mean?**
It means PM2.5 of roughly 430 µg/m³ on the US EPA curve, extended past the table's ceiling of 500. The index has no published value above 500; 708 is the last segment's slope continued.

**Is an AQI of 708 even possible?**
On the published EPA table, no — the table stops at 500. Apps and trackers extrapolate, which is why winter readings of 600, 700 and 1,000 appear in Indian cities.

**Why does my app show 708 when CPCB shows a much lower number?**
Two reasons: CPCB uses its own banding, which is lower for the same concentration, and the two sources are reading different monitors.

**Can AQI cancel flights?**
Not directly. Reduced visibility cancels flights. AQI and visibility usually rise together in an inversion, which is why they get reported as one story.

**When will Srinagar's air clear?**
The Met Centre in Srinagar has snow over the higher reaches for 4–5 December and 7–8 December 2026. Air quality typically improves within a day of precipitation.

**What is the highest AQI reading in India?**
This page does not claim a record. Record claims need a single, named monitoring station and a stated scale, and no such claim was verified for this piece.

---

*Sources: The Hindu, 1 December 2026 (flight counts, PM2.5 430, PM10 559, AQI 708 on private trackers, the legislator's 1,014 at PM2.5 584, snow dates); Greater Kashmir, 2 December 2026 (ILS restoration, 1,000 m versus 1,600–1,700 m minima, airline split); News9live, 1 December 2026; Kashmir News Observer, 1 December 2026 (five diversions); US EPA AQI technical assistance document, 2018 PM2.5 and PM10 breakpoint tables. The extrapolation above 325.4 µg/m³ is this page's arithmetic, offered as a reproduction test against three published figures, not as an official formula.*
