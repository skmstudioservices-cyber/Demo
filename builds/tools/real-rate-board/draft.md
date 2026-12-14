# The real-rate board: what a 7% deposit actually earns when CPI is 6.17%

*Publish-ready draft. Every figure carries a publisher and a date. Trend first, arithmetic second, the tool as the payoff.*

---

India's retail inflation was **6.17%** in November 2026, the National Statistical Office reported on 14 December 2026. That is the second consecutive month above the RBI's 6% upper tolerance limit, up from 6.09% in October, and food inflation rose to **9.04%** from 8.94% in the same period. Ten days earlier, on 4 December 2026, the Monetary Policy Committee had raised the repo rate by 50 basis points to **6.00%**, with the standing deposit facility at 5.75% and the marginal standing facility and Bank Rate at 6.25%.

Put those two releases next to each other and a quiet arithmetic problem appears for anyone holding a deposit. The policy rate went up. The rate on the deposit went up a little. Inflation went up too — and it is inflation, not the bank, that decides whether the money in the account is gaining or losing.

## The number almost nobody prints

Take a deposit paying 7% a year. Interest is taxed at your marginal slab, so at the 30% slab the money that actually reaches you is 4.90%. Measured against 6.17% inflation, the exact real return is:

$$
\frac{1 + 0.0490}{1 + 0.0617} - 1 = -1.1962\%
$$

Minus 1.20% a year, after tax and after inflation. On ₹5,00,000 held for one year, the maturity value is ₹5,24,500 — but the basket that costs ₹5,00,000 today costs ₹5,30,850 a year from now at 6.17% inflation. In today's rupees the deposit is worth **₹4,94,019**, a shortfall of **₹5,981**.

Change one input and the sign flips. The same 7% deposit at a 0% slab returns **+0.78%** real. Nothing about the bank changed; only the tax bracket did. That is the sentence worth remembering: at this level of inflation, the slab is a bigger variable than the rate.

## The break-even rate

The nominal rate at which a deposit exactly keeps pace with inflation is $$n^* = \frac{i}{1-t}$$, where $$i$$ is inflation and $$t$$ the tax rate.

At 6.17% inflation the break-even is **6.17%** at a 0% slab, **6.49%** at 5%, **7.71%** at 20% and **8.81%** at 30%. Below those numbers the deposit loses purchasing power, however healthy the advertised rate looks.

Two details matter here. First, use the exact Fisher form rather than the familiar subtraction: 4.90% minus 6.17% reads −1.27%, while the exact figure is −1.20%. The shortcut overstates the loss, and a page that uses it will be corrected by the first reader who checks. Second, inflation is not one number for one household. A family spending most of its income on food is living at 9.04%, not 6.17%, and at 9.04% even a 0% slab needs a 9.04% nominal rate to stand still. The RBI's own December projections put CPI at 6.3% for Q3 2026-27, 6.1% for Q4, 5.8% for Q1 2027-28 and 5.3% for the year — projections, not outcomes, and labelled as such wherever they appear on the board.

## What the board shows

Run the arithmetic across 13 nominal rates from 3.0% to 9.0% in half-point steps and four tax slabs, holding inflation at 6.17%, and the shape is blunt. At a 0% slab, the break-even sits at 6.17%, so anything above 6.5% is positive. At a 30% slab, nothing below 9.0% clears the line, and the top row clears it by 0.12 percentage points.

The most useful cell on the board is not the lowest one. It is the middle: a 7.0% deposit returns −1.20% at 30%, −0.54% at 20%, +0.45% at 5% and +0.78% at 0%. Four different households, one product, two signs.

Sensitivity, computed at those same settings: a one-percentage-point rise in the nominal rate is worth **+0.66 percentage points** of real return; a one-point rise in inflation costs **−0.93**; a one-point rise in the tax slab costs **−0.07**. Inflation moves the answer hardest, and it is the input the depositor has no control over.

## How to use it on your own numbers

The board is free, needs no sign-up and holds no bank's rate. Type the rate on your own statement, pick your slab, and it prints the real return, the break-even rate you would need, the rupees of purchasing power at stake and the working, line by line, so you can check one row by hand.

Three things it deliberately does not do. It does not recommend a product or name a bank. It does not predict inflation — it lets you choose which official number to measure against, including the food index and the RBI's projections. And it does not model TDS, cess or product-specific terms; add cess to your slab if you want the exact figure, and treat every output as an estimate before those terms.

## The bigger point

A 50 basis point repo hike is presented as good news for savers. At 6.17% inflation it is a partial repair, not a gain, and only for depositors whose post-tax rate clears the break-even line. That is worth knowing before the next rate story, and before the next CPI print on **12 January 2027**.

---

## FAQ

**Is my fixed deposit beating inflation?**
Only if its post-tax rate is above the break-even for your slab — 6.17% at a 0% slab, 6.49% at 5%, 7.71% at 20%, 8.81% at 30%, at November 2026's 6.17% inflation. A 7% deposit clears none of those above the 0% slab.

**What is a real interest rate?**
The return left after inflation is taken out. The exact form is $$(1+n')/(1+i)-1$$, where $$n'$$ is the post-tax nominal rate and $$i$$ is inflation. It is not simply the nominal rate minus inflation.

**Why does tax change the sign of the answer?**
Interest is taxed on the nominal amount, so a 30% slab removes 30% of the 7% before inflation is measured. At 7% the post-tax rate is 4.90%, which is below 6.17%; at a 0% slab it is 7%, which is above it.

**Which inflation number should I use — 6.17% or 9.04%?**
6.17% is headline CPI for November 2026 (NSO, 14 December 2026) and is the standard measure. 9.04% is food inflation from the same release, and is the closer measure for a household that spends most of its income on food. The board lets you switch between them, and also to the RBI's projections.

**Does the repo rate decide my deposit rate?**
It influences it, and it moved to 6.00% on 4 December 2026 (RBI), but each bank sets its own deposit rates. The board therefore never pre-fills a bank's rate.

**How often does this need updating?**
Every month, on the CPI print — the next is 12 January 2027 (NSO) — and after each MPC meeting. The formula does not change; only the four official inputs do.

---

*Sources: NSO/MoSPI CPI press release, 14 December 2026 (CPI 6.17%, rural 6.74%, urban 5.46%, October final 6.09%, food 9.04%, next release 12 January 2027, base 2024=100, provisional); Reserve Bank of India Monetary Policy Statement 2026-27, 4 December 2026 (repo 6.00%, SDF 5.75%, MSF and Bank Rate 6.25%, CPI projections 5.3% for 2026-27, 6.3% Q3, 6.1% Q4, 5.8% Q1 2027-28, 5.3% Q2 2027-28, core 4.3%). All real returns, break-even rates and rupee figures are computed from those inputs. Arithmetic only, not financial advice.*
