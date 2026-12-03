# Five stadiums, five towns, and no bed booked

**A family travelling to the Khelo India Youth Games in Telangana has one question before any other: do we sleep in Khammam, or drive home at midnight?**

The eighth Khelo India Youth Games run in Telangana from 11 to 22 December 2026 — the first time the state has hosted them, with 27 medal sports and sailing as a demonstration event (TeluguScope, 9 November 2026). Most of it happens in and around Hyderabad. But the state government has deliberately pushed national-level competition out to the districts, and that decision creates a travel problem nobody has solved yet.

Sixty events are held across five district headquarters: athletics in Hanumakonda, archery in Khammam, judo in Karimnagar, kabaddi in Mahabubnagar and table tennis in Nizamabad (New Indian Express, 30 November 2026). Each of those towns is between 90 and 180 kilometres from Hyderabad, per the Sports Authority of Telangana venue list published on the official Khelo Telangana schedule page.

## The distances are the story

| Town | Venue | Sport | Dates | From Hyderabad |
|---|---|---|---|---|
| Mahabubnagar | District Indoor Stadium | Kabaddi | 17–20 Dec | 90 km |
| Hanumakonda | JN Stadium | Athletics | 18–21 Dec | 135 km |
| Karimnagar | Ambedkar Indoor Stadium | Judo | 17–20 Dec | 150 km |
| Nizamabad | Navya Bharati Global School | Table tennis | 13–17 Dec | 150 km |
| Khammam | Sardar Patel Stadium | Archery | 17–20 Dec | 180 km |

Only one of those five is a comfortable day trip. At a 55 km/h average — realistic for a district highway with a town at the end of it — Khammam is a three-hour-sixteen-minute drive each way. A session that starts at 09:00 means leaving Hyderabad at 04:14 once you allow ninety minutes for parking, security and the walk to a seat.

That is the number worth quoting. Not the medal table, not the athlete count: **04:14**.

## What the arithmetic says

We built a small calculator to answer the question properly, because the honest answer changes with the town, the session time, how many of you are travelling and what you are quoted for a room. It uses seven lines:

- **Drive time** = distance ÷ your average speed.
- **Departure** = session start − (drive time + 1.5 hours of gate buffer).
- **Home time** = session end + drive time + 30 minutes to get out of the stand.
- **Night flag** = 1 if you would leave before 05:00 or arrive home after 22:30.
- **Fuel** = 2 × distance × (fuel price ÷ your mileage).
- **Stay** = fuel + room + (people × 2 meals).
- **Score** = 40 × night flag + 25 × (hours door to door ÷ 14, capped) + 20 if the bed is cheaper per head + 15 × (party size ÷ 4, capped at four people).

Run Khammam at a 09:00–17:00 session with three people, ₹107 a litre and 15 km to the litre. Drive time 3.27 hours; departure 04:14, so the night flag fires and scores 40. Door to door is 16.5 hours, over the 14-hour line, so the second term caps at 25. Fuel is 360 km × ₹7.13 = ₹2,568, or ₹856 a head; a ₹1,800 room and two ₹250 meals a head come to ₹5,868, or ₹1,956 a head, so the cost term stays at zero. Three travellers add 11.25. **Total 76.25 out of 100: book the bed.**

Mahabubnagar inverts it. Ninety kilometres is 1 hour 38 minutes of driving; departure for a 09:00 session is 05:51, home by 19:08, 13 hours 17 minutes door to door, and fuel of ₹1,284 for three people against ₹2,784 for a night in town. **Total 34.95: drive it.**

## The part that is genuinely hard

The calculator can tell you whether a bed makes sense. It cannot tell you whether a bed exists.

Khammam, Karimnagar, Nizamabad and Mahabubnagar are district headquarters, not hotel markets. Each has a cluster of lodges around the bus stand and a handful of newer hotels, and none of them were built for a national games. Add 7,000-plus athletes, their families and the officials, and the constraint stops being price and becomes the date. The practical instruction is unglamorous: the moment your event date is confirmed, book a refundable rate, and cancel it if the session timings turn out to be kind.

One more thing to check before you book anything — the schedule is still moving. The New Indian Express report of 30 November puts kabaddi at 17–20 December in Mahabubnagar; at least one published schedule graphic runs it to 21 December. The Sports Authority's own venue list carries the line "dates and venues can change". Treat every date here as provisional until the official session timings publish.

## How to use the board

Enter the venue, the session start and end, how many of you are travelling, and what you have actually been quoted for a room. The page returns three things: the hour to leave, the hour you get home, and a stay score with each of its four weights shown separately, so you can see which part of the argument is doing the work.

If the bars say stay, go to the host town's hotel page. If they say drive, leave at the hour the board gives you, not twenty minutes later — the buffer is the whole point.

---

### FAQ

**Do the five district venues really need an overnight stay?**
Four of the five do, on a 09:00 start, at three or more travellers. Mahabubnagar at 90 km is the exception and stays a day trip.

**How far are the venues from Hyderabad?**
Mahabubnagar 90 km, Hanumakonda 135 km, Karimnagar 150 km, Nizamabad 150 km, Khammam 180 km — Sports Authority of Telangana venue list, accessed 3 December 2026.

**When is each district competition?**
Table tennis in Nizamabad from 13 December; archery, judo and kabaddi from 17 December; athletics in Hanumakonda from 18 December (New Indian Express, 30 November 2026). All five finish by 21 December.

**Can I do Khammam as a day trip?**
Only with a late session. A 09:00 start means a 04:14 departure and a 20:46 return — 16.5 hours door to door.

**Is there a train or a bus?**
Yes, and for a single-day trip it may beat the car. TSRTC runs district services from Hyderabad, and Khammam and Nizamabad both sit on the rail network. The board models a private car; the night flag and hours-awake terms still apply if you enter the real times.

---

*Sources: Sports Authority of Telangana venue list (kheloquiz.telangana.gov.in/schedule, accessed 3 December 2026); New Indian Express, "Telangana takes Khelo India Youth Games beyond Hyderabad to five districts", 30 November 2026; TeluguScope, "Khelo India Youth Games 2026: Telangana venues and dates", 9 November 2026; The Hindu, "Vakiti Srihari releases brochure on Khelo India Youth Games", 18 November 2026. Fuel price, mileage, room rate and meal cost are user inputs, not sourced rates.*
