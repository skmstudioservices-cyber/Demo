# Which app pays at the charger you are standing at

*Publish-ready landing-page copy for EVchargersnearme · `/ev-charging-cost/` · built 14 December 2026*

---

## Fourteen networks, fourteen apps, one question

You are at a plug, your battery is at 20%, and the charger belongs to one of fourteen networks that publish a DC price in India. There is a good chance you do not have its app.

Here is what that costs. Across 5,776 public DC fast chargers in India that list a price, the median is **₹17.99 per kWh** (ChargeDekho, 18 Sep 2026). But the median is not the price you will pay, because the spread between networks is enormous: in the same city, the dearest network charges **2.05 times** what the cheapest does for the same unit of electricity. In Delhi NCR that range runs from ₹13.20 at an EESL point to ₹27.00 at a Kia point (ChargeDekho, 18 Sep 2026).

For a 45 kWh Tata Nexon EV going 20% to 80%, you buy 27 kWh. At ₹14.00 a unit that is ₹378; at ₹24.58 it is ₹663.66. Same car, same 27 units, **₹285.66 apart**, and the only thing separating them is which app you have installed.

Enter your battery, your state of charge and your city, and the board below prices your exact charge at every network that publishes a tariff there, ranks them in rupees, and tells you which app you need to pay at each one.

**[Price my charge →]**

---

## Why the same electron has fourteen prices

Three things set what a public charger charges you, and none is the electricity itself. The first is the **commercial tariff** the state levies on the station: Karnataka set ₹4.50/kWh through FY2027-28 (KERC order, 27 Mar 2025), Maharashtra's LT-EV category totals ₹9.26 variable (MERC, effective 1 Apr 2026), Delhi sets ₹4.50/kWh at LT (DERC). That is the operator's cost, not your price, but it explains why a Pune session starts higher than a Bengaluru one. The second is **site rent** — a highway plaza and a mall basement do not pay the same for the square metres a charger takes. The third is **whether the operator is buying volume**: ChargeZone's median runs ₹22.00 a unit all-India and ₹24.50 in Pune, while BPCL's runs ₹16.99 all-India and ₹14.00 in Bengaluru and Chennai (ChargeDekho, 18 Sep 2026).

On top sits **18% GST** — public charging is a service taxed at 18%, though the vehicles attract 5% (Saurenergy, 1 Apr 2025). Some networks quote it included, some before tax: BPCL lists ₹14/kWh plus GST, landing at ₹16.52, while Statiq's app price is what you pay. Hence the GST switch rather than a quiet convention.

---

## The part nobody publishes: which app you actually need

A price is useless if you cannot pay it. Six of the fourteen priced networks have a payment app confirmed in a dated source:

- **BPCL HelloBPCL** — paid in the helloBPCL app, chargers aggregated through IONAGE (IONAGE customer story; BPCL, 20 Sep 2024).
- **Tata Power EZ Charge** — prepaid wallet, RFID card, UPI (EV Auto India, 9 Sep 2026).
- **Statiq** — wallet with UPI top-up; its app also lists partner networks, making it the closest thing India has to a single map (same source).
- **ChargeZone** — in-app wallet, per-kWh billing (same source).
- **Jio-bp pulse** — wallet plus subscription tiers; ₹24 a unit standard, ₹18.25–20.25 on a plan (same source).
- **GLIDA** — discovery and session management in-app, formerly Fortum Charge & Drive in India (NextCharge, 24 Jul 2026).

The other eight priced networks — GMR, GoEgo, BLT, REIL, EESL, chargeMOD, ePlug, YoCharge, TCZ, Kia — do not have a payment method we could confirm in a dated source. They are marked **unverified** on the board rather than guessed at. There is no single app that covers every network in India; most drivers run two or three (ChargeBuddy). Knowing which two or three is the difference between a five-minute stop and a hunt through a forecourt at night.

---

## Two numbers that disagree, and why we show both

Jio-bp pulse tells the market it operates **7,000-plus charging points** for cars, fleets and buses (EV Auto India, 9 Sep 2026). The public register can see **495 Jio-bp stations, 491 of them car chargers**, across 91 cities (ChargeDekho register, read 14 Dec 2026).

Neither is wrong; they are not counting the same thing. Much of the 7,000 is fleet and bus infrastructure a private car cannot use, and a register only counts stations it can see listed. This page will not average them. If you quote a network size in a report, say which kind of number it is.

---

## How the arithmetic works

1. **Energy bought.** `E = battery kWh × (charge-to % − charge-from %) ÷ 100`.
2. **Price per network.** `cost = E × that network's median DC price in your city`.
3. **Fallback.** If a network lists fewer than three prices in your city, its row uses the all-India median and says so.
4. **Tax.** × 1.18 when you tick GST.
5. **Time.** `minutes = 60 × E ÷ charger kW` — the floor, not the promise, because real charging tapers hard above 80%.
6. **Spread.** Each row shows its rupee gap to the cheapest one.

Home charging runs ₹6–₹8/kWh (ChargeDekho, 18 Sep 2026): the same 27 kWh costs ₹162–₹216 against ₹378–₹663.66 at a public DC point. Public charging is a convenience purchase, and it is priced like one.

---

## Frequently asked

**Why is my network missing from the price board?**
Because fewer than three of its stations in that city publish a price. The board will not build a city figure on one station. The network still appears in the app table, because knowing which app to install is useful even when its tariff is unknown.

**Do these prices include GST?**
It depends on the operator, and that is the honest answer. BPCL lists ₹14/kWh plus GST, landing at ₹16.52; Statiq's station price is the amount its app charges. Use the GST switch for a like-for-like comparison, but read your network's own listing before you budget.

**Why does the time column say 27 minutes when my car takes an hour?**
27 minutes is arithmetic — 27 kWh at 60 kW. Your car is not a resistor. Charging tapers sharply as the battery fills, so a real 20–80% session on a 60 kW charger usually runs longer, and a 10–100% session can take three times as long.

**Is the cheapest network always the cheapest charge?**
No. A cheap unit rate at a 20 kW station costs you an hour, and a session fee or parking charge can wipe out a ₹3/kWh advantage. This board prices energy only, because energy is the one figure every network publishes on the same terms.

**How old is this data?**
The price table is a dated snapshot: network medians as listed on 18 September 2026. The register counts were read on 14 December 2026. Both dates are printed so you can judge the staleness before you rely on it.

**Which app should I install first?**
The one for the network with the most chargers where you actually drive: Tata Power EZ Charge for coverage, plus Statiq or ChargeZone for highway runs (EV Auto India, 9 Sep 2026). Add the cheap network's app for your own city once you have seen its number.

---

**[Find the nearest charger →]** · **[EV chargers in your city →]**

*Prices are published station tariffs on the dates named. They are not offers, and this page is not a charging service. Verify the tariff in the app before you plug in.*
