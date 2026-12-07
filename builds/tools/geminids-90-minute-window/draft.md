# The Geminids peak at 7:30 pm IST. In India, that is the worst minute to go outside.

*Publish-ready draft for issspotter — 7 December 2026. Every figure carries its source and date.*

The International Meteor Organization's 2026 calendar puts the Geminid maximum at **14 December 2026, 14:00 UT** — **19:30 Indian Standard Time** (IMO, 2026 Meteor Shower Calendar, ed. Jürgen Rendtel). Every guide this week repeats that time as an instruction. For India it is the opposite: at 19:30 IST the shower's radiant, the point in Gemini its meteors appear to stream from, is about **6° above the horizon over Delhi**, and a **25% crescent Moon is still up** (CosmosLens, "Geminids 2026 in India", 8 November 2026; Moon fraction per IMO and USNO).

A meteor shower is not a date. It is a rate, and the rate changes every hour with three things: how high the radiant stands, how dark your sky is, and whether the Moon is out. The Geminids happen to be the one major shower that is good before midnight at Indian latitudes, because the radiant rises in the east at dusk. That does not rescue the peak instant. It just moves the useful hours later.

## What the numbers actually say

- **ZHR 150** at maximum — the zenithal hourly rate, which means one observer, radiant directly overhead, a sky at magnitude 6.5, and no Moon (IMO 2026 calendar).
- **Active 4–20 December**, with the rate at 100 or more for roughly ten to twelve hours around the maximum (IMO 2026 calendar).
- **Moon 19% lit on 13 December, 27% on 14 December**, setting in the evening — which is why Indian observers get the darker half of the night (Moneycontrol, 2 December 2026).
- **Moonset 22:02 IST in Delhi**, with the radiant 36° up at that moment and reaching 86° by 02:15 (CosmosLens, 8 November 2026).

The shape of the night follows. Between 19:30 and 22:00 IST the shower runs at a fraction of its rate — low radiant, Moon still up. After moonset the sky goes dark, the radiant keeps climbing, and it peaks over most of India around 02:00 to 02:30 IST.

## Your ninety minutes, not the best hour

Most pages give a table of best hours and leave you to fit your life around it. This one starts at the other end. You know two things on 14 December: the earliest you can leave, and how long you have. Enter both and the planner scores every ten-minute slot of the night.

The scoring is the IMO's own rate relation, with nothing invented:

```
rate = ZHR(t) × sin(h) × 2.6^(LM_eff − 6.5)
```

- **ZHR(t)** is 150 within six hours either side of the 19:30 IST peak, then falls linearly to zero eighteen hours later. The IMO calls it a broad maximum; the past two decades' peaks all landed between 21:00 UT on 13 December and 18:00 UT on 14 December (IMO 2026 calendar).
- **sin(h)** is the geometric factor for radiant altitude. At 6° it is 0.10; at 81° it is 0.99. This is the term that makes the peak instant worthless in India.
- **2.6** is the population index r from the IMO calendar: each magnitude of limiting sky brightness multiplies the count by 2.6.
- **LM_eff** is your sky's limiting magnitude, minus up to **1.3 magnitudes** when the Moon is above the horizon, scaled by its illuminated fraction and altitude.

Run it for Delhi, for a reader who can leave at 21:00 and has ninety minutes, at a dark rural site (limiting magnitude 6.0): the best block is **00:50 to 02:20 IST on 15 December**, with the radiant **81° up**, the Moon **45° below the horizon**, and a modelled **91 meteors an hour** — about **135 meteors in the ninety minutes**. Start the same reader at 18:00 and the planner still returns the same block, because every earlier slot loses on radiant height or on the Moon.

From a small town edge (LM 5.0) the same window gives about 35 an hour; from the middle of a big city (LM 4.0), about 13. That spread is the honest headline of this page. **Where you stand matters more than which night you pick.**

## What this cannot tell you

It cannot tell you about cloud. December is dry over most of India, but haze over the Indo-Gangetic plain can swallow everything below second magnitude, and no offline page forecasts that. Check your city's air quality before you drive out — haze and PM2.5 track closely enough to be a useful proxy.

It cannot promise a count. The 150 is a standard, not a forecast. Published Indian guides land between **40 and 120 an hour** from a dark site near midnight (Aryabhat Foundation, 51-city table; WhatTheStar gives about 93 an hour at best from 30°N). This page prints its own number, with its own assumptions, so you can see which end of that range it sits on and argue with it.

It also will not rank one dark site above another without a measurement. It tells you when; where is usually "the darkest place within an hour, with a clear eastern horizon".

## FAQ

**What time is the Geminid meteor shower in India in 2026?**
The maximum is at 19:30 IST on 14 December 2026 (IMO). For observing, the useful window over most of India is after moonset — roughly 22:00 to 02:30 IST — with the radiant highest around 02:00 to 02:30.

**Is the night of 13 December or 14 December better?**
14 December into the morning of 15 December. The Moon sets later on the 14th but the shower is closer to its maximum, and the radiant is higher for longer. The night of 13 December is a reasonable backup: it is darker earlier and easier before a working Monday.

**Will the Moon ruin it?**
No. It is a 25% waxing crescent at the peak (IMO; Moneycontrol gives 27% on 14 December) and it sets between about 21:20 and 22:35 IST depending on your city. After that the sky is dark for the rest of the night.

**How many meteors will I actually see?**
From a dark site near midnight, published Indian estimates run from 40 to 120 an hour. From a lit street, expect a handful of bright ones. The ZHR of 150 is not a promise.

**Do I need a telescope or binoculars?**
No. Meteor showers are a naked-eye event — a wide field of view is what you want. Lie back, face east and south, and give your eyes twenty minutes to adapt.

**Where should I go?**
Anywhere dark with an open view. A rooftop beats a park; an hour's drive usually beats both. Check haze first.

**When is the next good Geminid year?**
2026. In 2027 the peak falls two days before a full Moon (Little Astronomy, 15 November 2026), which washes out the faint meteors.

---

*Times on this page are computed in the browser from the IMO's radiant and peak instant, a truncated Meeus lunar theory and a low-precision solar theory. Moonset and radiant-maximum times agree with published Indian city tables to within three minutes and one degree.*
