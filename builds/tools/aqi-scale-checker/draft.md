# Two readings, one air: why Delhi shows 489 on your phone and 307 on the CPCB bulletin

At 6:41 am on 3 December 2026, AQI.in reported Delhi's air quality index as **489**, and classified it as hazardous on the US scale. It also published the number behind that figure: PM2.5 at **320 micrograms per cubic metre** (Livemint, 3 December 2026).

At 6 am the same morning, the Central Pollution Control Board's rolling city figure was **307** — "very poor", not hazardous (Hindustan Times, 3 December 2026). By 8 am it was 308, with 37 of Delhi's monitoring stations in the very poor band and none in the severe band (Zee Business, 3 December 2026).

Two numbers, one city, one hour, 182 points apart. Neither is a mistake. Part of that gap is what each figure averages, and part of it is arithmetic that nobody explains on either dashboard.

## The scale question, in one line

Run that same 320 µg/m³ through both official tables and you get **489** on the US EPA scale and **428** on India's national AQI.

That is the clean version of the gap: 61 points, from the breakpoint table alone. The other 121 points between 489 and 307 are the difference between one dashboard's city reading and CPCB's rolling 24-hour average across its stations. Two different questions, two different numbers, and both get printed under the single word "AQI".

## Why the tables disagree

Both agencies use the identical formula. Each pollutant's concentration is mapped onto a 0–500 index by straight-line interpolation inside a band:

> I = I_lo + (C − C_lo) / (C_hi − C_lo) × (I_hi − I_lo)

India's CPCB publishes this in its own method note, with worked examples: a PM2.5 sub-index of 51 at 31 µg/m³, 75 at 45, and 100 at 60 (CPCB, *How is AQI Calculated?*). The US Environmental Protection Agency uses the same interpolation over a different table, revised on 6 May 2024 when the annual PM2.5 standard fell to 9 µg/m³ (US EPA final rule, 6 March 2024; AQI breakpoints table, current as of 2 December 2026).

The difference is where the band edges sit. India's table gives six bands across a range Indian cities actually reach: PM2.5 of 0–30 is Good, 31–60 Satisfactory, 61–90 Moderately polluted, 91–120 Poor, 121–250 Very poor, and 250+ Severe. The US table tops out at 325.4 µg/m³ for an index of 500, and its "good" band ends at 9 µg/m³ — a level Delhi has not seen in months.

## The part nobody publishes: the gap reverses

The obvious assumption is that the US index always reads higher. It does not. Plot both scales against concentration and they cross twice.

- Below about **81 µg/m³**, the US index reads higher.
- Between roughly **81 and 282 µg/m³**, India's index reads higher — because its middle band is steep. Between 61 and 90 µg/m³, thirty micrograms of extra PM2.5 buys a hundred index points.
- Above about **282 µg/m³**, the US index pulls ahead again, because its top band is capped at 500 for 325.4 µg/m³ while India's runs on to 500 µg/m³.

So at 120 µg/m³ — a level Delhi hit repeatedly in late November — India's index reads **300** (Poor) and the US index reads **196** (Unhealthy). India is the stricter of the two there, by 104 points. On 3 December, at 320 µg/m³, the direction flipped: 489 against 428.

That explains most of the confusion in a winter of screenshots: the two scales are not offset by a constant, and they disagree in both directions.

## What the number is keyed to

Delhi's Graded Response Action Plan has four stages, beginning at a city AQI of 201, 301, 401 and above 450, as revised by the Commission for Air Quality Management on 21 November 2025. A stage is in force only when CAQM's GRAP sub-committee orders it — sometimes ahead of a forecast — so a threshold is not a status.

On 3 December the AIRWISE-Delhi system run by IITM showed the city in the very poor band with GRAP Stage II in force at 11 am. At noon, Swechha's reading of the CPCB feed put Delhi's worst monitor, Sirifort, at **394**, with a city mean of **311** across 58 stations. Worst monitor and city mean are different questions, routinely reported as one.

## Why PM10 is the other half of the story

Livemint's 6:41 am dashboard also carried PM10 at **447 µg/m³** against PM2.5 at **320**. That 127-point gap is the dust signal: PM10 counts every particle up to ten micrometres, PM2.5 stops at two and a half. A large PM10-to-PM2.5 gap usually means construction dust and road dust are carrying a big share of the mass, rather than smoke alone.

Both scales treat PM10 differently again, so the converter switches pollutants using the same formula and the two published tables.

## Use the converter

Enter any PM2.5 or PM10 concentration and the tool returns both indices, both bands, the signed gap, each scale's arithmetic and the GRAP stage. It runs offline and needs no account.

One worked example, so you can check it before you trust it: 320 µg/m³ of PM2.5.

- **CPCB:** 320 falls in the 251–500 band, which maps to 401–500. So 401 + (320 − 251) / (500 − 251) × (500 − 401) = 401 + 27.4 = **428**.
- **US EPA:** 320 falls in the 225.4–325.4 band, which maps to 301–500. So 301 + (320 − 225.4) / (325.4 − 225.4) × (500 − 301) = 301 + 188.2 = **489**.
- Gap: **61 points**, and the 489 reproduces AQI.in's own published figure from its own published concentration.

## Frequently asked

**Why does my phone show a much higher AQI than the CPCB bulletin?**
Most phone weather apps and several Indian air-quality sites report the US EPA index, not India's national AQI. If the app says "hazardous", it is almost certainly the US scale, because CPCB has no hazardous band at all. At 320 µg/m³ the two read 489 and 428.

**Is the US AQI wrong for India?**
Not wrong, just built for a different range. Its breakpoints were set against American concentrations and revised in May 2024. India's table was set in 2014 for Indian conditions, with a severe band that only opens at 250 µg/m³. Both are linear interpolations of a concentration; neither measures the dose a particular person receives.

**Which number should I quote?**
The one whose scale you name. "Delhi's AQI is 307" is ambiguous; "Delhi's CPCB AQI is 307" and "Delhi's US AQI is 489" are both checkable. For an Indian audience, the CPCB figure is the one the government publishes and the one GRAP is keyed to.

**Does a GRAP stage start automatically at 301?**
No. The stages begin at 201, 301, 401 and above 450, but a stage is in force only when CAQM's sub-committee orders it.

**Why is my PM10 number so much higher than my PM2.5?**
They measure different size fractions. PM10 includes dust up to ten micrometres; PM2.5 stops at 2.5. On 3 December at 6:41 am Delhi read 320 and 447 — a gap that usually points to dust rather than smoke.

---

*This page describes air quality. It does not give medical advice, and no band on either scale should be read as a statement that the air is safe for a particular person.*

### Sources

1. CPCB, *How is AQI Calculated?* — https://app.cpcbccr.com/ccr_docs/How_AQI_Calculated.pdf
2. US EPA, *AQI Breakpoints* reference table, dated 2 December 2026 — https://aqs.epa.gov/aqsweb/documents/codetables/aqi_breakpoints.html
3. US EPA, final PM NAAQS rule, published 6 March 2024, effective 6 May 2024 — https://www.federalregister.gov/documents/2024/03/06/2024-02637/reconsideration-of-the-national-ambient-air-quality-standards-for-particulate-matter
4. Livemint, 3 December 2026, 7:17 am IST — https://www.livemint.com/news/india/delhi-aqi-today-capital-wakes-up-to-hazardous-air-as-pollution-index-hits-489-most-polluted-indian-city-hits-824-11796262118961.html
5. Hindustan Times, 3 December 2026, 7:30 am IST — https://www.hindustantimes.com/india-news/shallow-fog-engulfs-delhi-as-aqi-deteriorates-to-very-poor-101796263181426.html
6. Zee Business, 3 December 2026, 11:28 am IST — https://www.zeebiz.com/india/news-delhi-ncr-continues-to-battle-pollution-as-air-quality-deteriorates-check-area-wise-aqi-mundka-chhawla-wazirpur-igi-airport-tikri-village-alipur-kartavya-path-nangloi-gurugram-noida-406366
7. Swechha, CPCB feed read at 12:00 IST, 3 December 2026 — https://swechha.in/now/air
8. IITM AIRWISE-Delhi, 3 December 2026, 11:00 IST — https://ews.tropmet.res.in/
9. CAQM GRAP schedule as revised 21 November 2025 — https://caqm.nic.in/
