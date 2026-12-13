# The ration card camp is on the second Saturday. Here is the date for every month, and the number nobody printed.

*Publish-ready draft. Target: rationcardofficernearme, path `/ration-card-camp-second-saturday/`. Every figure below carries its source and date.*

---

On 12 December 2026, family-card holders across Tamil Nadu queued at taluk offices and at 19 zonal offices in Chennai for a service window that opens once a month and closes after three hours. The Tamil phrase for it — குடும்ப அட்டை முகாம் — carried more than 20,000 searches on Google Trends India on 13 December (third-party estimate, tallyrake.com/trending), which is what happens when a monthly service behaves like a deadline: everyone remembers it on the day.

They will queue again on 9 January 2027, then 13 February, then 13 March. None of those dates is announced in advance, because the camp is not a calendar — it is a rule: the **second Saturday of every month**, 10:00 to 13:00. That rule is enough to print the next twelve.

This page runs the rule, then does the arithmetic nobody has published: how much one camp desk actually has to carry.

## What the camp is for

The Food and Consumer Protection Department holds a special grievance camp for family-card holders on the second Saturday of every month, at every taluk office in the state and, in Chennai, at the 19 zonal Assistant Commissioner offices (Government of Tamil Nadu DIPR, press release 1199, 8 December 2026; Coimbatore district administration, 10 December 2026). It runs 10:00 to 13:00 and there is no fee (News18 Tamil, 11 December 2026).

What you can get done there: a new card application; adding or deleting a name; correcting a name or address; registering or changing the mobile number; a duplicate card; an authorisation certificate so someone else can collect rations for a housebound senior; and complaints against a fair price shop (Asianet News Tamil, 12 December 2026).

One detail sends more people home than any other. Card services at the camp are processed **only through an OTP sent to the registered mobile number**, so the cardholder must attend with that phone in hand (DIPR, 8 December 2026; LiveChennai, 10 December 2026). Of the state's 7,01,29,127 beneficiaries, 99.99% have a number linked (Policy Note 2026–27, 31 July 2026) — but it is often a son's or daughter's number, and they are at work.

## The arithmetic: 1,19,813 cards per Chennai zone, per camp

Here is the number that is not in the announcement.

Tamil Nadu has **2,28,83,336** family cards covering **7,01,29,127** people, as on 31 July 2026 (Food and Consumer Protection Department, Policy Note 2026–27, table 1.1). Chennai is two supply districts: North Chennai holds 10,95,507 cards and South Chennai 11,80,936 — together **22,76,443**, or 9.95% of the state.

Between them they have **19** zonal camp desks (DIPR, 8 December 2026).

$$
22,76,443 \div 19 = 1,19,813
$$

That is **1,19,813 family cards per desk, per camp**. The state average, dividing all 2,28,83,336 cards across 318 taluks, is **71,960** per taluk desk. A Chennai zone therefore carries **1.66 times** the load of an average taluk desk — and it has **180 minutes** to do it in.

If every cardholder in one zone turned up once, the camp would have **0.09 seconds** per card:

$$
180 \div 1,19,813 = 0.0015 \text{ minutes} = 0.09 \text{ seconds}
$$

Read that as arithmetic, not a forecast: most cards need nothing on a given Saturday. But the ratio is why the queue is what it is, and it is the number to ask a district office about.

## The rule, so you never have to guess again

The camp is not "the 12th". It is the second Saturday, which moves between the 8th and the 14th. Derive it for any month:

```
firstSat(y, m) = 1 + ((6 − dow(1st of month)) mod 7)      Sunday = 0 … Saturday = 6
camp(y, m)     = firstSat(y, m) + 7
```

For January 2027: 1 January is a Friday (5), so the first Saturday is 1 + ((6 − 5) mod 7) = 2 January, and the camp is **9 January 2027**. Run the same three lines forward and you get the rest of the year — 13 February, 13 March, 10 April, and on to 11 December 2027. If today is after this month's camp, the next one is next month's.

## Use the board

The board at the top of this page runs that engine against your device clock and your district: next camp date, days left, the district's card count, cards per desk, minutes per card. The table below lists all 39 districts, and the rows sum exactly to the department's published 2,28,83,336 — which is how you know the table has not drifted.

Two caveats, both on the page: the dates are **computed from the rule, not announced**, so confirm with your taluk office before you travel; and the card counts are the **31 July 2026** position, not live.

## What to carry

1. The family card or smart card itself.
2. Aadhaar of every member being added or changed.
3. Address proof, if the address is changing.
4. A birth certificate or equivalent, for a name addition.
5. **The phone holding the registered mobile number.** Without it, the OTP step cannot complete.

The camp is held at every taluk, so your taluk is your location — outside Chennai the taluk supply office, inside Chennai the Assistant Commissioner office for your zone. If you have never been to yours, search your pincode and take the address from there.

## Frequently asked questions

**Is the camp on the 12th of every month?**
No. It is the second Saturday. December 2026 was the 12th; January 2027 is the 9th; February 2027 is the 13th.

**Is there a fee?**
No. News18 Tamil (11 December 2026) reports that camp services are free. A new card application is accepted at the camp; approval is a separate decision by the department.

**I missed this month's camp. Do I wait a month?**
For a camp correction, yes. Routine work such as a duplicate card can also be started at your taluk supply office or on the TNPDS portal on a working day.

**Do I need my Aadhaar?**
Yes, for any member being added or changed, and the service is completed through an OTP to the registered mobile (DIPR, 8 December 2026).

**Does a correct card affect anything else?**
News18 Tamil (11 December 2026) links card corrections to the Pongal gift hamper and the Kalaignar Magalir Urimai Thogai. That is a report, not a rule this page can verify for your case.

**Why divide cards by desks?**
It is the only public arithmetic that says what the announcement does not: how thin the camp is. 1,19,813 cards per Chennai zone desk against a 71,960 state average.

---

*Sources: DIPR Tamil Nadu press release 1199 (8 Dec 2026); Coimbatore district administration (10 Dec 2026); Asianet News Tamil (12 Dec 2026); News18 Tamil (11 Dec 2026); LiveChennai (10 Dec 2026); Policy Note 2026–27, table 1.1, position 31 Jul 2026; TNPDS portal figures for 39 supply districts and 318 taluks, read 14 Dec 2026. The 20,000+ search figure is a third-party estimate from tallyrake.com/trending, 13 Dec 2026.*
