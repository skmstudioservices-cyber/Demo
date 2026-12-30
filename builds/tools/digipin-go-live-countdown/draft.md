# 92 days to DigiPIN

**India Post's DigiPIN is scheduled to go live as a finished product in April 2027. As of 30 December 2026 that is 92 days away. It is not running at any major Indian marketplace's checkout, and the largest verified deployment so far is a power utility in central Odisha.**

India Post's DigiPIN has had a date attached to it since August. P Guruprasad, assistant director of India Post's Bengaluru HQ Region, told the New Indian Express on 8 August 2026 that the Bengaluru pilot would roll out first, that "in two months" test deliveries would start in Bengaluru along with other metropolitan cities, that rural districts in Karnataka would follow as a third phase, and that after that "the service as a finished product should start to go live in April 2027."

Treat that as a target, not a confirmed launch. It is one official, in one interview, and it has not been re-confirmed since. But it is the only date anyone at India Post has put on the record.

## What is actually live today

The honest answer is: less than the headlines suggest.

The Department of Posts published the final DIGIPIN technical document in March 2025 — a 10-character alphanumeric code derived from latitude and longitude, dividing India into 4-metre by 4-metre cells, developed with IIT Hyderabad and NRSC-ISRO. The system was launched on 7 March 2025 and the source code released to the public domain (PIB, 19 December 2025).

The Know Your DIGIPIN portal opened in May 2025. MapmyIndia signed an MoU in August 2025 to supply base maps, and Esri India followed in September 2025 to add DIGIPIN to its GIS portal. Pilots across public services began in January 2026 (Clickpost, 17 November 2026).

In April 2026 a central Odisha power distribution utility, TPCODL, mapped its assets across 29,354 square kilometres — more than 93,000 transformers and 19 lakh poles, each tagged with a DIGIPIN. That is the largest verified deployment on record.

In May 2026 the Department of Posts completed a first digital-ID pilot across five states with 30 users. Parcels moved by Speed Post carrying nothing but a recipient's name and an address like `MY@Dhruva-462003` (Onmanorama, 9 May 2026).

And that is roughly where it stands. As of 17 November 2026 there was no public confirmation of DIGIPIN running at checkout for a major Indian marketplace or a national courier, and no record of the DHRUVA Post Office Act amendment being enacted (Clickpost, 17 November 2026).

## The arithmetic: one PIN code becomes 11.9 million addresses

The part of this that rarely gets explained is the scale.

India has about 19,101 PIN codes. India's total area is 3,287,263 square kilometres. Divide one by the other and an average PIN code covers about 172 square kilometres.

The Department of Posts' technical document gives the level-10 DIGIPIN cell as approximately 3.8 metres by 3.8 metres — 14.44 square metres. That is 69,252 cells to a square kilometre.

So one average PIN code, 172 square kilometres, holds roughly **11.9 million DIGIPINs**. And the whole country, at that cell size, uses about **20.7%** of the 16¹⁰ = 1,099,511,627,776 cells the grid provides.

At the 29,354 square kilometres TPCODL has already mapped in Odisha, the arithmetic gives 2,032,825,485 DIGIPINs — and one tagged asset for every 1,020 of them.

[Calculator: enter your area →]

## The grid in ten steps

| Code length | Grid width | Approx. distance |
|---|---|---|
| 1 | 9° | 1,000 km |
| 2 | 2.25° | 250 km |
| 3 | 33.75′ | 62.5 km |
| 4 | 8.44′ | 15.6 km |
| 5 | 2.11′ | 3.9 km |
| 6 | 0.53′ | 1 km |
| 7 | 0.13′ | 250 m |
| 8 | 0.03′ | 60 m |
| 9 | 0.5″ | 15 m |
| 10 | 0.12″ | 3.8 m |

Source: Department of Posts, DIGIPIN technical document, final version, March 2025, Table 1. The bounding box is 63.5–99.5°E and 2.5–38.5°N; the 16 symbols are 2, 3, 4, 5, 6, 7, 8, 9, C, F, J, K, L, M, P, T.

## Three things the headlines get wrong

**PIN codes are not being abolished.** The Department of Posts describes DIGIPIN as an additional attribute alongside the existing addressing system. The "death knell for pin codes … phased out and made functionally obsolete" line is P Guruprasad's quoted view from the 8 August 2026 interview, not a policy announcement.

**The cell size is disputed.** The technical document says 4 m × 4 m (approx.), with level-10 cells of about 3.8 m × 3.8 m. The New Indian Express report of 8 August 2026 describes a delivery destination as an area of 100 square metres. Those are 14.44 m² and 100 m² — a factor of 6.9. Report both; the Department's document is the specification.

**Nothing is live at checkout.** A grid that is stable enough to store today is not the same thing as a consumer habit of sharing a DIGIPIN at checkout. The habit does not exist yet (Clickpost, 17 November 2026).

## What to do about it

If you want to look up your own DigiPIN, the Know Your DIGIPIN portal is the official route. If you want to see what a code actually encodes, [the DigiPIN converter →] decodes the ten characters back to a 3.8-metre cell and prints the arithmetic. And if you are checking what your PIN code covers today, [look it up here →].

## FAQ

**When will DigiPIN go live?**
India Post's assistant director for the Bengaluru HQ Region said on 8 August 2026 that the service, as a finished product, should start to go live in April 2027 — after the Bengaluru pilot, metro test deliveries and the rural Karnataka phase. That is a target, not a confirmed launch date.

**Is DigiPIN live now?**
Not at checkout. As of 17 November 2026 there was no public confirmation of DIGIPIN running at checkout for a major Indian marketplace or a national courier. The largest verified deployment is a central Odisha power utility that tagged 93,000-plus transformers and 19 lakh poles (Clickpost, 17 November 2026).

**Will DigiPIN replace PIN codes?**
The Department of Posts describes DIGIPIN as an additional addressing layer alongside the existing system. The statement that PIN codes will be phased out was made by an India Post official in an interview on 8 August 2026 and is not a policy announcement.

**How big is one DigiPIN?**
About 3.8 m by 3.8 m at level 10, per the Department of Posts technical document of March 2025. A New Indian Express report of 8 August 2026 described a delivery destination as 100 square metres. The two differ by a factor of about 6.9.

**How many DigiPINs are in one PIN code?**
On average, about 11.9 million. India's 19,101 PIN codes spread across 3,287,263 square kilometres give 172 square kilometres per PIN code; at 69,252 DIGIPINs per square kilometre that is 11.9 million.

**How many DigiPINs exist in total?**
16¹⁰ = 1,099,511,627,776 cells. India at the 3.8 m cell size uses about 20.7% of them.

---

*Sources: Department of Posts, DIGIPIN technical document, final version, March 2025; New Indian Express, 8 August 2026; Onmanorama, 9 May 2026; Clickpost, 17 November 2026; PIB, 19 December 2025; area 3,287,263 km² (Survey of India) and 19,101 PIN codes (India Post). This page reports published figures and does not claim any affiliation with India Post.*
