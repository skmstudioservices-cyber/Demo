# The fog timetable: 46 trains cut from 1 December, and the nine pairs that will catch you out

*Publish-ready draft for `railwaystationnearme` · target path `/fog-train-cancellation/` · every figure below carries its source and date · order snapshot 2 December 2026*

---

On 1 December 2026, Indian Railways began the winter fog schedule that will run until 2 March 2027. East Central Railway has cancelled 20 services outright and cut another 26 to fewer days a week, according to the list published by The Economic Times on 30 November 2026. Northeast Frontier Railway has separately cancelled 155 trips of eight express trains over the same window, as reported by Akashvani NewsOnAir on 30 November 2026.

That is 46 services and 155 trips — and almost every headline about it is a list you have to read line by line to find your own train.

There is a second problem, and it is the one nobody has written about. The cancellation is notified per direction. Of the ten fully cancelled pairs, **nine begin or end on a different date from their return service**. The Ambala–Barauni Harihar Express is cancelled from 1 December; the Barauni–Ambala return starts on 3 December. The Purnia Court–Amritsar Jansewa Express starts 3 December; the Amritsar–Purnia Court return starts 1 December. The Malda Town–New Delhi Express starts 5 December; the return starts 3 December. Only one pair, Prayagraj–Muzaffarpur, shares both dates.

A traveller who checks the number on their outward ticket, finds it, and books a return on the same assumption can be right going and stranded coming back.

## What the order actually says

The 20 cancellations, with each direction's own window, run from 1 December 2026 to 2 March 2027. The earliest to start is Ambala–Barauni, Purnia Court–Amritsar's return and Howrah–Dehradun Upasana, all from 1 December. The last to finish is Malda Town–New Delhi and Purnia Court–Amritsar, both to 2 March 2027. Everything in between is a different pair of dates.

The 26 reduced-frequency services are a different shape of problem. They still run — just not on one to four weekdays each. Kolkata–Amritsar loses Saturdays; Amritsar–Kolkata loses Mondays. Ajmer–Sealdah loses Tuesday, Thursday and Saturday, and its return loses Wednesday, Friday and Sunday. Kamakhya–Anand Vihar loses Sunday and Wednesday; Anand Vihar–Kamakhya loses Tuesday and Friday. If you read only the train name and not the direction, you can read the wrong row.

The weather behind it is real but narrower than the coverage suggests. The India Meteorological Department's all-India bulletin issued at 13:10 IST on 2 December 2026 puts dense fog over East Uttar Pradesh, West Uttar Pradesh and Punjab on 2–3 December, and over Odisha from 2 to 6 December. The same bulletin carries no warning at all for Haryana, Chandigarh and Delhi between 2 and 8 December; Delhi's forecast is mist and shallow fog, not dense fog, as Jagran Josh reported on 2 December 2026. The cancellations are a precaution for the season, not a reaction to a single foggy morning.

## Why a list is the wrong tool

A list answers "is this train cancelled" for one date. Your question is "is this train cancelled on my date, and how much time do I have left to do something about it".

Those are different questions, and the difference matters most in the last fortnight before travel, when the alternatives close. A train that is cancelled every day of its window and one that is cancelled only on Saturdays both appear in the same headline count. One of them needs a new ticket today. The other needs a calendar.

## The checker

The board below takes your train number and travel date and returns three things: whether the order covers that date, how many days of cover are left, and a 0–100 exposure score.

The score is deliberately simple, and it is printed on the page with its arithmetic so you can check it:

**Exposure = 0.55 × order cover + 0.25 × planning proximity + 0.20 × fog overlay**

- **Order cover, 55%.** 100 if your date sits inside the train's window and the train is cancelled that day. 70 if your date is inside the window but your weekday is not a cancelled one. 40 if the train is in the order but your date falls outside its window. 0 if the number is not in the order at all.
- **Planning proximity, 25%.** 100 × (1 − days to travel ÷ 14), floored at zero. Travel today scores 100; a fortnight out scores 0. It measures how little room you have to rebook.
- **Fog overlay, 20%.** 100 if your travel date is a published dense-fog day for the train's origin sub-division, 50 if the day either side is, 0 otherwise.

Worked example, and the one to check the build against: train 14618, Amritsar–Purnia Court Jansewa Express, travelling 10 December 2026, scored on 2 December. It is inside its window and fully cancelled, so cover is 100. Eight days to travel gives 100 × (1 − 8/14) = 42.857. Punjab's dense-fog days are 2–3 December, not 10 December, so the overlay is 0. That is 0.55×100 + 0.25×42.857 + 0.20×0 = 55 + 10.714 + 0 = **65.714, which rounds to 66 — high**. Rebook now.

Bands: 0–24 low, 25–49 moderate, 50–74 high, 75–100 act now.

## What to do with the answer

**Confirm on the railway's own system.** Every list, including this one, is a snapshot of an order that changes. The National Train Enquiry System, the RailOne app, the IRCTC site and the helpline 139 are the record that binds — a point the railway's own advisory made when the NFR cancellations were announced, as NKTV reported on 30 November 2026.

**Move to a service that is not in either table.** The fastest fix is a train on the same corridor that no zone has cut. On the Bihar–Delhi run that usually means a different zone's service, and it is rarely full three weeks out.

**Price the alternative before you cancel.** If the train is gone, the decision is a bus or a night near the station. Compare both before you surrender the ticket, because a refund plus a last-minute hotel is usually dearer than a planned one — and the station you were leaving from is the one you need to look up.

**Check the return, separately.** Nine of ten pairs disagree. This is the one mistake the list format makes easy.

## The numbers, dated

| Fact | Number | Source | Date |
|---|---|---|---|
| Services fully cancelled | 20 | Economic Times | 30 Nov 2026 |
| Services cut to fewer days | 26 | Economic Times | 30 Nov 2026 |
| Order window | 1 Dec 2026 – 2 Mar 2027 | Patna Press | 27 Nov 2026 |
| NFR trips cancelled | 155, across 8 express trains | Akashvani NewsOnAir | 30 Nov 2026 |
| Dense fog, East UP / West UP / Punjab | 2–3 Dec 2026 | IMD all-India bulletin, 13:10 IST | 2 Dec 2026 |
| Dense fog, Odisha | 2–6 Dec 2026 | IMD all-India bulletin | 2 Dec 2026 |
| Haryana, Chandigarh, Delhi | No warning, 2–8 Dec 2026 | IMD sub-division warnings | 2 Dec 2026 |
| Pairs whose dates diverge by direction | 9 of 10 | Counted from the Economic Times table | 30 Nov 2026 |

## Frequently asked questions

**Is my train cancelled due to fog in December 2026?**
Twenty East Central Railway services are cancelled outright between 1 December 2026 and 2 March 2027, and 26 more run on fewer days. Enter your train number and travel date in the checker above. If the number is not listed, check NTES or call 139 — Northern Railway, NFR and North Eastern Railway keep separate lists.

**How many trains has Indian Railways cancelled for fog in 2026-27?**
East Central Railway has cancelled 20 services outright and trimmed 26 from 1 December 2026. Separately, Northeast Frontier Railway cancelled 155 trips of eight express trains between 1 December 2026 and 2 March 2027, reported by Akashvani NewsOnAir on 30 November 2026.

**Why does the return train have different dates?**
Each direction is notified separately. Of the 20 fully cancelled services, nine of the ten pairs start or end on a different date from their return direction, so checking only your outward number can leave you stranded on the way back.

**Where do I confirm a cancellation?**
The National Train Enquiry System, the RailOne app, the IRCTC site, or the railway helpline 139. A published list is a snapshot; the railway notice is the record that binds.

**Do I get a refund if the train is cancelled?**
Indian Railways refunds the fare for a cancelled train without deducting cancellation charges, and e-tickets are refunded automatically to the booking account. Confirm the current rule on IRCTC before acting on it, because the terms are revised from time to time.

**What does the 0–100 score mean?**
It is a disruption exposure index: 55% for whether the order covers your date, 25% for how little time is left before you travel, and 20% for a published dense-fog forecast. 0–24 is low, 25–49 moderate, 50–74 high, and 75–100 means act now.

---

*The checker covers the 46 East Central Railway services in the order of 2 December 2026. It does not cover Northern Railway's Ambala division suspensions, the 155 NFR trips, or North Eastern Railway's Varanasi–Nepalganj Road cancellations, each of which is notified separately. Confirm on NTES or 139 before you travel. Not affiliated with Indian Railways.*
