# The 50-km promise, priced in minutes

*What 271 airport-like charging hubs across 5,500 km of Indian highway will change — and what a stop costs you until they open.*

On 1 December 2026, Ease of Doing Business Services (EoDB) appointed the property consultancy JLL as real-estate adviser to its National Highways for Electric Vehicles programme. The numbers in the announcement were large: **271 third-generation energy stations across a 5,500-km E-Highway network, connecting 27 cities in 14 states, at a project cost of about ₹12,900 crore (≈ $1.381 billion)**, with one hub every 50 km along the Golden Quadrilateral routes (The Hindu BusinessLine, 4 December 2026; Hindustan Times, 4 December 2026; NamasteCar, 1 December 2026).

Each hub is meant to work like an airport for road travellers: EV charging, hydrogen, food and banking, round the clock (BusinessLine, 4 December 2026). Each is expected to draw ₹28 crore to ₹66 crore of green infrastructure investment under a public-private partnership (BW Auto World, 1 December 2026).

The story every outlet told was about distance. The story that matters to a driver is about time.

## The number nobody put next to the 50 km

Two pieces of arithmetic fall straight out of the announcement.

**₹12,900 crore divided by 271 hubs is ₹47.6 crore a hub** — inside the ₹28–66 crore per-asset range EoDB quoted.

**5,500 km divided by 271 hubs is one every 20.3 km** — not every 50 km. Both numbers are in the same announcement, and they are not in conflict: the 50-km figure is the spacing rule on the Golden Quadrilateral, so the remaining hubs have to sit on branches off it. NHEV has not published the route sheet, so which branches is unknown.

Then there is the base the hubs are being added to. As of 21 July 2026, India had **52,718 public charging stations** on the BHEL portal, of which **16,561 — 31.4% — had a fast charger for a car** (PIB, Ministry of Heavy Industries, 21 July 2026). A separate count on 7 August 2026 found **66,518 non-battery-swap chargers, of which 48,709 — 73.2% — were rated under 30 kW**, and only **2,056, or 3.1%, above 60 kW** (Rubix Sectoral Insights, Vayana, August 2026, a third-party compilation of BHEL and ministry figures).

That last number is the one that decides whether a highway charging stop costs you half an hour or two hours.

## One trip, three chargers

Take the Delhi–Jaipur corridor, 272 km, one of the three routes NHEV ran its own technology trials on — 225 km to Agra in 2020, 272 km to Jaipur in 2022, 332 km to Trichy in 2024, 829 km in total (NamasteCar, 1 December 2026).

Drive a car with 300 km of real highway range and a 40 kWh usable battery. Start full, refuse to go below 15%, charge to 80%. You will stop once, at about 255 km, and you will add **26 kWh**.

- On a **120 kW** DC unit sitting on the carriageway, those 26 kWh take **14.4 minutes**.
- On a **60 kW** unit — the 30–60 kW band holds 15,753 chargers, 23.7% of the base — they take **28.9 minutes**.
- On a **15 kW** point — the band that holds 73.2% of India's chargers — they take **115.6 minutes**.

Add the fixed cost of stopping: six minutes to plug in, pay, unplug and walk back, and twelve minutes for an 8-km round trip off the highway to reach the charger. The stop becomes **20.4, 46.9 or 133.6 minutes**.

The spread between the best and the worst case on a single stop is **113.1 minutes**. On this trip, the difference between the charger you find and the charger you want is bigger than the difference between a 40 kWh battery and a 100 kWh battery would buy you.

That is the actual argument for airport-like hubs, and it is not about lounges. A hub on the corridor removes the detour; a hub built to a 3G standard is meant to remove the 15 kW point.

## What the page does

We built a calculator for exactly this. You enter the trip, the car's real range, the battery, your reserve, your charge target, the charger power you expect, the detour and the fixed overhead. It returns the minutes the stop adds, the stop count, the minutes added per 100 km, and a step-by-step ledger so you can audit every line without trusting us. It runs in the browser, offline, with no account.

The two inputs that move the answer most are the ones drivers know least: the power of the charger they will actually meet, and how far off the corridor it sits. Everything else — battery size, range, reserve — changes how *often* you stop, not how long each stop takes.

## What it deliberately does not say

NHEV has published no hub power rating, no opening date and no tariff. The 120 kW figure above is our assumption, labelled as one, because "airport-like" implies a proper DC unit and nothing more.

No hub is built. The plan builds on three completed trials and 16 highway sites named for feasibility assessment (NamasteCar, 1 December 2026). Every date in this piece is the date of a published announcement, not a date on which something opens.

The 66,518-charger breakdown is a third-party compilation. The official figure from the ministry is the 52,718 stations on the BHEL portal. Both are dated, and neither is a forecast.

One caution: the widely quoted claim that about 91% of national highway length has a charger every 50 km (MeraEV, 31 July 2026) is contested by the outlet that published it — "a charger" can mean a 60 kW DC unit or a single 15 kW point behind a locked gate. We have not used it.

## FAQ

**How long does an EV charging stop take on an Indian highway?**
On a 272-km Delhi–Jaipur run with a 40 kWh battery charged from 15% to 80%, the 26 kWh added takes 28.9 minutes on a 60 kW charger, 115.6 minutes on a 15 kW charger and 14.4 minutes on a 120 kW charger. With a 6-minute overhead and an 8-km detour, the stop costs 46.9, 133.6 and 20.4 minutes respectively.

**How many public EV chargers does India have?**
52,718 public charging stations on the BHEL portal as of 21 July 2026, of which 16,561 have a fast charger for cars (PIB, Ministry of Heavy Industries). A separate count on 7 August 2026 found 66,518 non-battery-swap chargers, 73.2% of them under 30 kW.

**How far apart will the 271 new hubs be?**
The plan states one hub every 50 km on the Golden Quadrilateral. Across the whole 5,500-km network, 271 hubs averages one every 20.3 km, which implies the rest sit on branches. NHEV has not published the route sheet.

**When will they open?**
No date has been published. EoDB appointed JLL as adviser on 1 December 2026 for the design, build, operate and transfer stages. No hub is built.

**Does charger power really matter more than battery size?**
For the length of a stop, yes. Charge time is the energy added divided by the charger's power and the cable's efficiency. A bigger battery adds more energy per stop; a faster charger removes minutes from every stop you make.

**Where can I find chargers on my route today?**
That is what EVchargersnearme is for — city by city, with connector type and hours, built from open map data.

---

*Every figure above carries its publisher and its date. The calculator is at evchargersnearme.pages.dev/highway-charge-stop/. Sources: The Hindu BusinessLine (4 December 2026), Hindustan Times (4 December 2026), NamasteCar (1 December 2026), BW Auto World (1 December 2026), PIB Ministry of Heavy Industries (21 July 2026), Lok Sabha Unstarred Question 1956 (30 July 2026), Rubix Sectoral Insights via Vayana (August 2026), MeraEV (31 July 2026).*
