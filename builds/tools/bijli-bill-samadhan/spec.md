# Build spec — the Bijli Bill Samadhan calculator

**Concept (Notion card):** The Bijli Bill Samadhan calculator — pay the principal in January and the interest and surcharge go to zero; 50% in February, 25% in March (skmtools)
**Build type:** tools (a calculator)
**Slug:** `bijli-bill-samadhan`
**Target site:** skmtools → `/bijli-bill-samadhan/`
**Tier:** T1 · **Score:** 38/45 · **Verdict:** SHIP NOW
**Source trend:** Times of India, Lucknow — "UP rolls out new OTS scheme covering 1.75 crore electricity consumers" — https://timesofindia.indiatimes.com/city/lucknow/up-rolls-out-new-ots-scheme-covering-1-75-crore-electricity-consumers-doubles-load-eligibility-limit-but-withdraws-rebate-on-principal-dues-surcharge-waiver-to-decline-from-100-in-january-to-25-in-march/articleshow/137018728.cms (24 December 2026, 19:53 IST)
**Window:** 97 days · **Publish by:** 31 December 2026 (the day before the 100% tier opens) · **Hard stop:** 2 April 2027

---

## 1. The forced-connection sentence

This works because **skmtools** can credibly claim the arithmetic of a state waiver scheme — a calculator that is nothing but the published conditions run against the reader's own bill — and the answer changes in a different way every month for three months.

---

## 2. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 1 | Masthead | Kicker "UPPCL · Bijli Bill Samadhan Yojana 2026–27 · announced 24 December 2026", H1, one-paragraph subhead, freshness stamp ("Conditions read 26 December 2026, 12:30 IST · UPPCL Letter 5521 dated 24 December 2026"), and a copper status bar: **Not open yet — opens 1 January 2027** | The scheme is announced and not open. The reader needs that before the arithmetic, and the "month in which the entire outstanding is cleared, not the month you register" condition belongs above the fold, because it is the most misread line in the whole scheme. |
| 2 | Four-cell fact strip | 1.75 crore consumers · ₹49,767 crore total arrears · 4 kW / 2 kW ceilings · ₹2,000 registration, adjusted | The scale of the scheme and the two numbers that decide eligibility, before the calculator. |
| 3 | The calculator | Left: principal, interest, surcharge, four sample chips. Right: hero January waiver, the waivable pot, a four-rung phase ladder, a four-row ledger (month · rate · waived · you pay), the printed workline, three "cost of waiting" tags | The answer is a rupee amount that depends on a month. The ladder shows the 100 → 50 → 25 → 0 collapse as a picture; the ledger gives the same thing as a table; the workline lets a reader check the arithmetic aloud. |
| 4 | The eligibility gate | Category select (LMV-1 / LMV-2 / other), sanctioned load in kW, connection issue date → Eligible / Not eligible with the reason | Three conditions decide whether the arithmetic applies at all. Printing the reason is the difference between a tool and a verdict. |
| 5 | What changed | Nine-row table: rule · 2025–26 scheme · 2026–27 scheme | The single most-shared fact about this scheme is that the principal rebate is gone. A before/after table is the linkable unit. |
| 6 | What this page deliberately does not do | Six bullets: does not read your bill, does not decide eligibility, does not advise, does not add post-registration monthly bills, does not claim the principal is waived, does not carry other states | The line between arithmetic and a promise. |
| 7 | Sources, dated | Seven dated links, each with its own date line | Every figure is someone else's published number. |
| 8 | FAQ | Six `<details>`, first one open | Feeds FAQPage schema and the AI answer. |
| 9 | Next step | One CTA to `electricityofficernearme.pages.dev` | The near-me cluster is the money page. |
| 10 | Self-check line | 5 arithmetic cases × 5 figures + 6 gate boundaries + 9 rule rows + 6 FAQs + 7 sources. Turns red on drift | Fails visibly rather than silently. |
| 11 | Footer | Staging prototype for skmtools, arithmetic only | No dead buttons. |

---

## 3. Data table

Nine rows. Columns: `rule`, `2025-26 scheme`, `2026-27 scheme`, `source`.

| # | Rule | 2025–26 | 2026–27 | Source |
|---|---|---|---|---|
| 1 | Interest + surcharge waiver, phase 1 (1–31 Jan) | 100% | 100% | Times of India, Lucknow, 24 Dec 2026; PTI, 24 Dec 2026 |
| 2 | Phase 2 (1–28 Feb) | 100% | 50% | Times of India, 24 Dec 2026; News Lane, 24 Dec 2026 |
| 3 | Phase 3 (1–31 Mar) | 100% | 25% | Times of India, 25 Dec 2026 (how-to-avail box); Dainik Bhaskar, 26 Dec 2026 |
| 4 | Rebate on the principal | Up to 25% | None | Times of India, 24 Dec 2026 |
| 5 | Domestic load ceiling | 2 kW | 4 kW | Times of India, 24 Dec 2026; Dainik Bhaskar, 26 Dec 2026 |
| 6 | Commercial load ceiling | 1 kW | 2 kW | Times of India, 24 Dec 2026 |
| 7 | Consumers in scope | 1.45 crore | 1.75 crore (≈21% more) | Times of India, 24 Dec 2026 |
| 8 | Instalments | ₹500 or ₹750 a month | Any amounts, but the whole balance by 31 Mar 2027 | Times of India, 24 Dec 2026 |
| 9 | Registration deposit | ₹2,000, adjusted against dues | ₹2,000, adjusted against dues | Times of India, 25 Dec 2026; Bijlibabu, 25 Dec 2026 (citing UPPCL Letter 5521 dated 24 Dec 2026) |

**Scale and eligibility columns the calculator reads:** `principal` (₹), `interest` (₹), `surcharge` (₹), `category` (LMV-1 / LMV-2 / other), `load_kw` (kW), `issued_on` (date).

| Figure | Value | Source and date |
|---|---|---|
| Consumers in scope | 1,75,33,872 — 1,70,68,843 domestic + 4,65,029 commercial | WowNews24x7, 24 Dec 2026, citing UPPCL data; News Lane, 24 Dec 2026 ("about 1.75 crore") |
| Outstanding principal | ₹27,931 crore | News Lane, 24 Dec 2026; WowNews24x7, 24 Dec 2026 |
| Outstanding interest | ₹21,836 crore | News Lane, 24 Dec 2026; WowNews24x7, 24 Dec 2026 |
| Total arrears | ₹49,767 crore | WowNews24x7, 24 Dec 2026 |
| Connection cut-off | issued on or before 30 November 2026 | Times of India, 25 Dec 2026 |
| Waiver is set by | the month the ENTIRE outstanding is cleared, irrespective of registration date | Times of India, 24 Dec 2026 |
| Registration channels | departmental offices, UPPCL consumer app and website, Jan Seva Kendras, meter readers, fair price shop dealers, Vidyut Sakhis | Times of India, 25 Dec 2026; Dainik Bhaskar, 26 Dec 2026 |
| Scheme dates | 1 January 2027 to 31 March 2027 | Times of India, 24 Dec 2026 |
| Launch | CM Yogi Adityanath, Lucknow, 24 December 2026 | PTI, 24 Dec 2026 |

### The formula, with the weight of each input

```
P = outstanding principal (₹)      I = outstanding interest (₹)      S = outstanding surcharge (₹)
W = I + S                          the waivable pot; the scheme touches nothing else

rate(January)  = 1.00      rate(February) = 0.50      rate(March) = 0.25      rate(after 31 March) = 0.00

waiver(m)  = W × rate(m)
payable(m) = P + W × (1 − rate(m))

cost_of_waiting(Jan → Feb) = payable(Feb) − payable(Jan) = 0.50 × W
cost_of_waiting(Jan → Mar) = payable(Mar) − payable(Jan) = 0.75 × W
```

**Weight of each input:**

| Input | Weight in `payable(January)` | `payable(February)` | `payable(March)` | `payable(after 31 March)` |
|---|---|---|---|---|
| Principal P | **1.00** | 1.00 | 1.00 | 1.00 |
| Interest I | **0.00** | 0.50 | 0.75 | 1.00 |
| Surcharge S | **0.00** | 0.50 | 0.75 | 1.00 |

So +₹1 of principal adds ₹1 in every month and is never waived; +₹1 of interest or surcharge adds ₹0 in January, ₹0.50 in February, ₹0.75 in March and ₹1.00 after the scheme closes. Interest and surcharge carry identical weights — the scheme waives them as one pot — which is why the page sums them into `W`.

**Gate rule (no arithmetic, three booleans):**

```
eligible = category ∈ {LMV-1 domestic, LMV-2 commercial}
        AND load_kw ≤ 4 (domestic) or ≤ 2 (commercial)
        AND issued_on ≤ 2026-11-30
```

**The ₹2,000 registration deposit** is adjusted against the dues, so it is part of `payable(m)`, not an addition to it. The page says so twice.

### Sample run

Input: **P = ₹20,000, I = ₹5,000, S = ₹3,000** → W = ₹8,000.

- January: pay 20,000 + 8,000 × 0.00 = **₹20,000**; waived ₹8,000.
- February: pay 20,000 + 8,000 × 0.50 = 20,000 + 4,000 = **₹24,000**; waived ₹4,000.
- March: pay 20,000 + 8,000 × 0.75 = 20,000 + 6,000 = **₹26,000**; waived ₹2,000.
- After 31 March: pay 20,000 + 8,000 × 1.00 = **₹28,000**; waived ₹0.
- Cost of waiting one month = ₹4,000; two months = ₹6,000.

Second case, the published worked example (News Lane, 24 Dec 2026): ₹20,000 bill + ₹8,000 interest → January ₹20,000, February ₹24,000, March ₹26,000. The calculator returns the same three numbers.

---

## 4. Copy blocks

**H1 / headline**
> What your old UP electricity bill costs in January, February and March

**Subhead**
> Uttar Pradesh will waive 100% of the interest and surcharge on an old electricity bill cleared between 1 and 31 January 2027. Clear the same bill in February and it waives half. In March, a quarter. Enter what you owe: this page prints the three numbers and what waiting costs you.

**The quotable line** (the one a journalist lifts)
> On a ₹20,000 principal with ₹8,000 of interest, clearing it in January costs ₹20,000; in February, ₹24,000; in March, ₹26,000. Waiting one month costs ₹4,000.

**Status bar**
> Not open yet — the scheme opens on 1 January 2027 and closes on 31 March 2027. The waiver is set by the month in which the *entire* outstanding is cleared, not the month you register.

**Call to action**
> Find the electricity office near you → electricityofficernearme.pages.dev

**Secondary CTA (money page, below the tool)**
> Run the free business-visibility audit → skmtools audit enquiry

**The "not" line, repeated near the calculator**
> The principal is not waived. It is not waived in any month.

---

## 5. SEO

**SEO title** (`Target Keyword | Benefit or Searcher's Outcome`):
`Bijli Bill Samadhan Yojana Calculator | What Your Old UP Bill Costs in Jan, Feb and Mar`

**Meta description** (156 characters):
`UPPCL waives 100% of interest and surcharge on an old UP electricity bill cleared in January 2027, 50% in February, 25% in March. Enter your dues and see all three.`

**Compact keywords** (from the card; no volume figure is claimed — no keyword tool is connected and no Search Console rows were pulled for these phrases):

| Phrase | Demand evidence |
|---|---|
| bijli bill samadhan yojana 2026-27 | Coverage signal only: Times of India Lucknow, PTI and AajTak all carried the launch 24–25 Dec 2026. No volume figure printed. |
| UP electricity bill settlement scheme | Same coverage signal. |
| bijli bill maafi yojana 2027 | Same; the colloquial name used in the Hindi coverage (Dainik Bhaskar, 26 Dec 2026). |
| UPPCL OTS scheme last date | Same. |
| 100% surcharge waiver January 2027 | Same. |
| बिजली बिल समाधान योजना | Dainik Bhaskar, 26 Dec 2026. |

**Schema:** `WebApplication` + `FAQPage` (6 questions) + `BreadcrumbList`, as a single `@graph` in JSON-LD. Both are already in `index.html`.

**Internal links:**

| From | To | Anchor |
|---|---|---|
| this page, "Next step" | electricityofficernearme → nearest sub-division office / Jan Seva Kendra | "Find the electricity office near you" |
| this page, footer strip | skmtools → business-visibility audit enquiry | "free business-visibility audit" |
| this page, in the FAQ | electricityofficernearme city page for the reader's city | "UPPCL sub-division office in {city}" |
| electricityofficernearme city pages | back to this calculator | "What the OTS waiver saves you" |
| skmtools /tools/ index | this page | "Bijli Bill Samadhan calculator" |

---

## 6. Named outreach list

| Who | Why they would care | The one line to send |
|---|---|---|
| **Times of India, Lucknow bureau** (the outlet that broke the numbers, 24 Dec 2026) | They published the scheme conditions; the calculator is the missing reader tool and would sit under their own story. | "Your 24 Dec OTS story has the three phases; here is the arithmetic on a reader's own bill." |
| **PTI** (carried the launch, 24 Dec 2026) | A wire-ready utility is an easy follow-up. | "The scheme has a ₹2,000 deposit and a phase clock — this prints both." |
| **AajTak / NDTV India** (Hindi, 24–25 Dec 2026) | Hindi coverage of the scheme is heavy; the page names the Hindi query. | "बिजली बिल समाधान योजना — enter your dues, see January, February, March." |
| **Dainik Bhaskar, UP district editions** (Ambedkarnagar, Prayagraj, 25–26 Dec 2026) | They are running district-officer explainers; the district superintending engineers are already quoted restating the phases. | "A tool your readers can check before they go to the sub-division office." |
| **Bijlibabu** (UPPCL scheme explainer site, 25 Dec 2026) | Cites UPPCL Letter 5521 dated 24 Dec 2026 — the primary document. | "Your Letter 5521 piece is the source; here is the calculator that runs on it." |
| **News Lane India** (24 Dec 2026) | Their own worked example (₹20,000 + ₹8,000) matches this calculator exactly. | "Your example is the sample case; it is now interactive." |
| **thediscombill.com** (UP tariff pages) | A tariff explainer site with the same reader. | "Free tool for your UP tariff readers — link or embed." |
| **r/uttarpradesh, r/india, r/IndiaSpeaks** | Consumer-scheme threads will ask "how much will I actually pay". | Post the sample arithmetic, not the link, then the link in the comments. |
| **UPPCL consumer app / uppcl.org** | Not outreach — the verify link on the page. | "Verify at uppcl.org before paying." |

---

## 7. Money layer

- **Primary money page:** `electricityofficernearme` — the nearest UPPCL sub-division office / Jan Seva Kendra. Click path: calculator → "Find the electricity office near you" → city page → listing enquiry.
- **Secondary:** skmtools business-visibility audit enquiry, from the footer strip.
- **Gating:** free, no gate. An email capture ("tell me when the 2027-28 OTS opens") belongs on the *next* refresh, not on a page that has to answer in one screen.
- **Affiliate:** none exists in this niche. Do not invent one.
- **Two adjacent paid ideas:** (1) a paid ₹499 "old dues audit" service where the owner's team reads the bill and prints the settlement letter; (2) a paid yearly UP utility-scheme tracker for trade bodies and collection agents — UPPCL is paying collection agencies an extra 0.5% commission capped at ₹1,000 (WowNews24x7, 24 Dec 2026), so the collector audience already has money in the flow.
- **Follow-ups that keep the page alive:** flip the status bar on 1 January 2027; on 1 February change the hero to "the 100% tier has closed"; after 31 March freeze the page as a 2026-27 record and start the 2027-28 refresh; add a second state's OTS when one is notified.

---

## 8. Risk line

Low-medium. Quote the scheme's own conditions and date-stamp them. **Never say the principal is waived** — it is not. Say the waiver depends on the month in which the *entire* outstanding amount is cleared, not the registration month. Say "as announced by UPPCL on 24 December 2026; verify at uppcl.org". Do not give eligibility advice; print the load limits as the state published them. The scheme was launched by a named Chief Minister — report the launch as a dated fact, no commentary. Every figure is attributed to a dated publication; no search-volume figure is claimed.
