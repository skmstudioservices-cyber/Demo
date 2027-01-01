# Can your flight land at 75 metres? The DGCA fog window, airport by airport

*Draft for `/delhi-airport-fog-delay-today/`. Trend first, tool second. Every figure carries its source and its date.*

---

On the morning of 23 December 2026, visibility at Palam fell from 600 metres the previous morning to 50 metres between 08:00 and 08:30. Noida airport read 50 metres at the same hour. Safdarjung, a few kilometres away, held 300 metres. Runway visual range — the distance a pilot can pick out the runway markings and lights — was between 75 and 150 metres at Palam and 75 metres at Noida at 08:30 (Hindustan Times, 23 December 2026, 09:38 IST).

That is the whole fog story in one morning — and it is a table.

The Directorate General of Civil Aviation calls 15 December 2026 to 15 February 2027 the official fog window (DGCA, as quoted by Air India's newsroom, 11 December 2026; IMD gave the same dates at the Ministry of Civil Aviation's fog preparedness meeting, PIB, 27 October 2026). Twenty-two airports are on Air India Express's fog-response list for the season (New Indian Express, 12 December 2026) — the full table is on the board below.

## What the reading actually allows

The DGCA's Civil Aviation Requirements on low-visibility operations fix the bands, and they have not changed: a Category I approach needs 550 metres of runway visual range or better; Category II, 300 metres; Category III A, 175 metres; Category III B, anything from 50 to 174 metres with a decision height under 50 feet or none at all (DGCA, Civil Aviation Requirements, Section 8, Series C, Part I, Issue II, 28 October 2022, paragraph 11.5.1 and Table 8). Below 50 metres there is no published Category III B minimum to fly.

Take-off is a separate ladder. The take-off minima run from 500 metres with adequate visual reference in daylight, down through 400, 300, 200, 150 and 125 metres, to 75 metres — and the 75-metre row needs an approved lateral guidance system on top of high-intensity edge lights, centreline lights spaced 15 metres or less, and RVR information (same regulation, Table 10). No low-visibility take-off below 400 metres is permitted without DGCA approval, and no take-off at all below 550 metres of RVR unless low-visibility procedures are in force (paragraphs 5.2 and 5.3).

So a reading of 75 metres does not mean the airport is shut. On 23 December, arrivals at Delhi were handled under Category III procedures while departures were restricted to a single runway, with visibility fluctuating between 75 and 175 metres (India Today, 23 December 2026, 09:33 IST).

## The count is the unstable part

The detail nobody prints: the delay count moved through the morning.

Flightradar24's snapshot showed 132 flights delayed at Indira Gandhi International with an average delay of 12 minutes (Hindustan Times, 23 December 2026). By 11:21 IST the same tracker was showing more than 150 delayed and over 20 cancelled, with an average delay of around 32 minutes (PTI via Telegraph India, 23 December 2026). Airport sources confirmed 11 cancellations that morning — six IndiGo, four Air India and one Air India Express — and at least 140 delays (The Hindu, 23 December 2026). By the end of the day, Flightradar24 showed more than 562 flights delayed and over 42 cancelled (The Hindu, 23 December 2026, 20:01 IST).

Four numbers, four timestamps, one morning. The reading — 75 metres — is the part that held still.

## The board

We built the table the coverage did not print. It takes one input: the runway visual range at your airport. It returns the approach category that reading allows, the take-off facility row it clears, and how far you are from the next band up.

It also counts the season. The fog window is 62 days long, and on 1 January 2027 there are 45 of them left — day 18 of 62. That clock is computed from your own date, not typed in.

Alongside it sits one number: a fog exposure index from 0 to 100, built from two inputs with their weights printed on the page — 0.60 for the runway visual range, scored as 100 × clamp((550 − RVR) ÷ 500, 0, 1), and 0.40 for the share of the fog season still ahead. On 1 January 2027 a 75-metre reading at Delhi scores 0.60 × 95.0 + 0.40 × 72.6 = 86, which the page labels severe. The weights are an editorial choice, not a published model, and the page says so rather than dressing it up as a forecast.

The board also carries the 22 airports as a filterable table, the regulation that defines Category III B, and the 23 December ledger with every count and its timestamp.

**Open the fog window board →** `/delhi-airport-fog-delay-today/`

## If your flight is cancelled

A fog cancellation is a cancellation, and the DGCA's refund and compensation rules apply to it exactly as they apply to a mechanical one. The arithmetic — the refund deadline by payment channel, the compensation band by block time, the cap at basic fare plus fuel charge — is already built on this hub as its own calculator: **open the cancelled-flight refund calculator →** `/builds/tools/dgca-cancelled-flight-refund/`

## Frequently asked questions

**What is the DGCA fog window?**
15 December 2026 to 15 February 2027. DGCA announced it and Air India quoted it on 11 December 2026; IMD gave the same dates at the Ministry of Civil Aviation's fog preparedness meeting on 27 October 2026.

**What runway visual range does a Category III B approach need?**
A runway visual range lower than 175 metres but not less than 50 metres, with a decision height under 50 feet or no decision height (DGCA CAR Section 8, Series C, Part I, Issue II, 28 October 2022, Table 8).

**What is the minimum RVR for take-off in fog?**
The take-off table runs from 500 metres with adequate visual reference in daylight down to 75 metres with an approved lateral guidance system. No low-visibility take-off below 400 metres is allowed without DGCA approval.

**Does a 75-metre reading mean the airport is closed?**
No. It means low-visibility procedures are in force. On 23 December 2026 Delhi was landing aircraft under Category III procedures while restricting departures to one runway (India Today, 23 December 2026).

**Which airports are on the fog plan?**
Twenty-two, on Air India Express's fog-response list published 12 December 2026: Agartala, Amritsar, Bagdogra, Bengaluru, Bhubaneswar, Chandigarh, Dehradun, Delhi, Dibrugarh, Guwahati, Gwalior, Imphal, Jaipur, Jammu, Kolkata, Lucknow, Mangaluru, Patna, Ranchi, Srinagar, Surat and Varanasi. 

**Can this page tell me whether my flight will go?**
No. It classifies a weather reading against the published minima. Whether a particular aircraft, crew or airline is approved to fly them is the operator's call.

---

*Sources: DGCA CAR Section 8, Series C, Part I, Issue II, 28 October 2022 · Air India newsroom, 11 December 2026 · PIB, 27 October 2026 · New Indian Express, 12 December 2026 · Hindustan Times, 23 December 2026 · India Today, 23 December 2026 · PTI via Telegraph India, 23 December 2026 · The Hindu, 23 December 2026.*
