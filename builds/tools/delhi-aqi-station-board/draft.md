# Delhi's AQI was 311 on Sunday. Here is the arithmetic that produced it — and the 59 monitors behind the number.

*Published 30 November 2026 · Air Quality Near Me · Sources and dates at the foot of every section*

Delhi's 24-hour average air quality index was **311 on Sunday, 29 November 2026**, up from **293 on Saturday** — the move from "poor" into "very poor" in a single day (CPCB, reported by The Hindu, 30 Nov 2026). The Union Ministry of Earth Sciences expects "very poor" to hold through Monday and ease to "poor" on Tuesday (same report, 30 Nov 2026).

Almost every story carried those two numbers and stopped. Neither answers the question a reader actually has: *which pollution, where, and what do I do this evening?*

This page answers that. Below is the station-by-station board for Delhi-NCR, worst first, and a calculator that turns any set of pollutant readings into the CPCB index — so you can check the arithmetic instead of trusting the colour.

## The number in the news is not an average

The most common misreading of Delhi's AQI is that 311 is the average of 59 monitors. It is not.

CPCB's National Air Quality Index computes a **sub-index** for each of eight pollutants — PM10, PM2.5, NO2, SO2, CO, O3, NH3 and Pb — on a common 0–500 scale, using published breakpoint tables. The sub-index is a straight line between two breakpoints:

$$I_p = \frac{I_{Hi} - I_{Lo}}{BP_{Hi} - BP_{Lo}} \times (C_p - BP_{Lo}) + I_{Lo}$$

The AQI at a location is **the worst of those sub-indices**, and the pollutant holding it is called the dominant pollutant (CPCB, *How is AQI Calculated?*, read 30 Nov 2026).

Worked example. Take a monitor reading PM2.5 at 180 µg/m³ over 24 hours. That sits in the 121–250 band, which maps to AQI 301–400. The slope is (400−301)/(250−121) = 0.7674 AQI per µg/m³. So the sub-index is 301 + 0.7674 × (180 − 121) = **346**. Feed the same monitor PM10 at 320 µg/m³ and its sub-index is 270; NO2 at 95 gives 115; ozone at 120 gives 129; CO at 3.2 mg/m³ gives 115. The AQI is 346, and the dominant pollutant is PM2.5.

Change one reading and the answer moves. That is the whole point of publishing the calculator: the number is a formula, not a verdict, and anyone can check it.

## What the 59 monitors showed

Saturday's CPCB bulletin put **29 of Delhi's 59 stations in "very poor", 29 in "poor" and one in "moderate"** (CPCB daily bulletin, 29 Nov 2026). Chandni Chowk read highest at **388** — 12 points below the "severe" threshold. The dominant pollutant across the city that day was PM10, which surprises people who assume the winter story is always PM2.5.

It is not a contradiction. Dominance is arithmetic: whichever sub-index is highest names the day. Coarse dust — road dust, construction, the stuff that gets resuspended when the air is still — pushes PM10's sub-index up even on days when fine particles dominate the health conversation.

On Sunday the Ministry of Earth Sciences attributed **19.3% of the estimated PM2.5 load to vehicular emissions** (29 Nov 2026). That is roughly one-fifth from the traffic outside the window, and it is the share a reader can act on.

## Why a station board beats a city number

A single city number hides the thing that matters locally. Two addresses four kilometres apart can sit a band apart, and the reader's question — "is it worth walking to the market now?" — depends on the monitor nearest them.

The board on this page is sorted worst-first, filterable by band, searchable by station name, and every row carries the band advisory in CPCB's own words: what "very poor" says about prolonged exposure, what "poor" says about sensitive groups, what "severe" says about staying indoors. No invented health claims, no colony declared unsafe. A monitor reads a number; the page tells you what CPCB says that number means.

One caveat, stated plainly: the readings shipped in this prototype are **sample values**, generated so the table's band counts match the published bulletin. The live version pulls CPCB's continuous feed and stamps the pull time above the table. If a station board has no timestamp, it is not a data page — it is a screenshot.

## The indoor follow-on: sizing what you plug in

Most readers who land on a "very poor" day are not going to leave Delhi. They are going to close a window and consider a purifier. That is where the arithmetic gets useful again.

A purifier's clean-air delivery rate is quoted in cubic metres per hour. The room needs that rate multiplied by the number of air changes an hour you want. A 11 m² room with a 2.7 m ceiling holds 29.2 m³ of air; at four air changes an hour it needs a CADR of about **117 m³/h**. The time to halve the indoor particle concentration is ln(2) ÷ ACH — **10.4 minutes** at four air changes, and it does not depend on room size at all, only on how fast the room's air is turned over.

That last point is worth the price of the page. Buyers compare purifiers on price and on "coverage area" stickers. The number that decides whether the machine works is the air-change rate it can sustain in your room.

## FAQ

**Is AQI 311 dangerous?**
CPCB places 301–400 in "very poor" and describes it as respiratory illness on prolonged exposure, with advice to avoid outdoor exertion and keep windows shut. This page reports CPCB's category wording. It does not give medical advice — if you have a lung or heart condition, your doctor's guidance outranks any index.

**Why does the dominant pollutant say PM10 when everyone talks about PM2.5?**
Because dominance is set by whichever sub-index is highest, not by which pollutant is most harmful. On dust-heavy winter days PM10's sub-index often leads; PM2.5 usually leads on the smog-and-stubble days.

**How many monitors does Delhi have, and do they all report?**
Delhi's network is 59 continuous stations in the CPCB and DPCC system (CPCB bulletin, 29 Nov 2026). Individual stations drop out for maintenance, so a bulletin's count can differ.

**Does the calculator work offline?**
Yes. The breakpoint table is embedded in the page. Nothing is sent anywhere.

**Where can I check the live figure?**
CPCB's own portal publishes the running AQI and the station split. Use it for the current hour; use this page when you want to know how the number was built.

## What to do with this

If you are in Delhi this week, find your monitor on the board and read the band advisory rather than the number. If you are writing about the smog, use the calculator: it takes thirty seconds and it turns "Delhi's AQI is 311" into a sentence with a mechanism in it.

And if you only take one thing away, take the formula. Every AQI you read anywhere in India is the worst sub-index of eight pollutants at one location, computed by linear interpolation between two published breakpoints. Once you know that, a colour on a map stops being weather.

---

**Sources**

- CPCB, *How is AQI Calculated?*, National Air Quality Index — breakpoints and the sub-index formula, read 30 November 2026.
- CPCB daily bulletin, 29 November 2026 — 29 of 59 stations "very poor", 29 "poor", 1 "moderate"; Chandni Chowk 388; PM10 dominant.
- The Hindu, 30 November 2026, reporting CPCB and Ministry of Earth Sciences data — Delhi 24-hour AQI 311 on 29 November, 293 on 28 November; forecast "very poor" 30 November easing to "poor" 1 December; vehicular share 19.3% of the estimated PM2.5 load.

*Station readings shown in the prototype table are sample values and are labelled as such on the page.*
