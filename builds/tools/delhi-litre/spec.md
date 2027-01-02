# The Delhi litre — build spec

**Concept:** The Delhi litre — what ₹102.12 of petrol is made of, and the 27.9% that is tax (petrolpumpsnearme)
**Build type:** tools · **Tier:** T0 · **Score:** 39/45 · **Verdict:** SHIP NOW
**Built:** 3 January 2027 · **Publish by:** 4 January 2027 · **Hard stop:** 17 January 2027 (window 14 days)
**Target site:** petrolpumpsnearme · **Target URL path:** `/delhi-petrol-price-breakup/`
**Hub:** https://skm-lab.pages.dev/builds/tools/delhi-litre/
**Source trend:** https://www.marketcalls.in/personal-finance/what-sets-your-petrol-diesel-and-lpg-bill-after-the-iran-strikes.html (2 January 2027)

---

## 1. Why this page exists, in one paragraph

On 1 January 2027 the Centre cut the export duty on diesel to nil, so petrol, diesel and ATF exports now carry no windfall gains tax, while domestic excise duty was explicitly left unchanged. Every "will petrol get cheaper" search in India lands on that story. The reader's real question is not the policy; it is *where does my ₹102.12 go*. The answer is one published sheet — IndianOil's Delhi price build-up, effective 1 November 2026 — and nobody has put it on a page with a calculator that turns it into the reader's own monthly tax. That page is this build.

---

## 2. Page structure, section by section

| # | Section | What is in it | Why |
|---|---|---|---|
| 1 | Hero | H1 `₹102.12` at clamp(3rem, 13vw, 5.4rem), subhead inside the H1: "One litre of petrol in Delhi, from 6 am. ₹28.49 of it is tax — 27.9% of what you pay at the pump." One line beneath: tax in petrol ₹28.49, tax in diesel ₹21.71 | The number is the headline. A journalist can quote it in one sentence; an AI answer can lift it. |
| 2 | Fact strip | 4 cells, each with its own value, date and source line: retail ₹102.12 (PPAC, 1 Dec 2026); central excise ₹11.90 (PPAC tariff table, 27 Mar 2026); Delhi VAT 19.40% (PPAC state tax table, 12 Aug 2026); last price change 25 May 2026 (PPAC via HelloAccounting, 1 Dec 2026) | Kills "where is that from" before anyone asks. Every cell carries its own date. |
| 3 | The build-up (the receipt) | Petrol/diesel toggle. A till-roll slip: price charged to dealers ₹81.06 (includes central excise ₹11.90) → dealer commission ₹4.47 → Delhi VAT ₹16.59 → retail ₹102.12, with a dotted leader and a torn bottom edge. A four-segment split bar beside it (oil company 67.7% / excise 11.7% / VAT 16.2% / dealer 4.4%). The live substituted arithmetic block. | This is the asset. The sheet has three lines and a footnote; the page renders it as a receipt a reader can check line by line. |
| 4 | Caution note | "What this is not" — not a forecast, arithmetic only, no tax has been announced as changing | Sits *after* the number, not before. A reader who has just seen the figure is the one who needs the caveat. |
| 5 | Your own litres | Input: litres a month (default 45) + four preset chips (30 / 45 / 60 / 120). Output panel: tax a month (hero, tax-red), monthly spend, tax a year, tax per litre, tax share, oil company's share a month, dealer commission a month, litres that cover ₹1,000 of tax, one litre in every N is tax. Substituted arithmetic underneath. | Turns the sheet into the reader's own number — the shareable output that earns the link. |
| 6 | What moves the number | Eight-row ladder: today, excise ±₹1, dealer price ±₹1, VAT rate ±1 point, dealer commission +₹1. Each row shows the pump price it becomes and the change. | Shows the excise multiplier (₹1 of excise = ₹1.19 at the pump) without predicting anything. |
| 7 | FAQ | Six `<details>` questions, matching the FAQPage JSON-LD word for word | AI answer engines lift these. |
| 8 | Sources | Ten dated source lines with URLs | Every figure traceable. |
| 9 | Self-test | 16 assertions on load, PASS/FAIL printed with a count | The page proves its own arithmetic in the browser. |
| 10 | Footer | Build date, method line, the freshness warning | Tells the next editor the sheet must be re-checked. |

---

## 3. The data table and its sources

### 3.1 Delhi price build-up, IndianOil, effective 1 November 2026 (₹ per litre)

| Line | Petrol | Diesel | Source |
|---|---|---|---|
| Price charged to dealers (excluding VAT) | 81.06 | 78.24 | IndianOil, *Price Buildup of Petrol / Diesel at Delhi effective 01-Nov-26* (PDF), iocl.com — verified 3 Jan 2027 |
| — of which central excise duty | 11.90 | 7.80 | PPAC central excise and customs tariff table, 27 March 2026 (petrol: basic 1.40 + SAED 3.00 + AIDC 2.50 + RIC 5.00; diesel: basic 1.80 + AIDC 4.00 + RIC 2.00) |
| — oil company's own price (dealer price − excise) | 69.16 | 70.44 | **This page's arithmetic**, not a published line |
| Dealer commission (average) | 4.47 | 3.05 | IndianOil build-up sheet, 1 Nov 2026 |
| Delhi VAT, including VAT on dealer commission | 16.59 | 13.91 | IndianOil build-up sheet, 1 Nov 2026 |
| **Retail selling price, Delhi (rounded)** | **102.12** | **95.20** | IndianOil build-up sheet; PPAC daily RSP page, last updated 1 January 2027 |
| Tax per litre (excise + VAT) | 28.49 | 21.71 | **This page's arithmetic** |
| Tax share of the retail price | 27.90% | 22.80% | **This page's arithmetic** |

### 3.2 Supporting facts

| Fact | Value | Source | Date |
|---|---|---|---|
| Delhi petrol VAT rate | 19.40% (charged on dealer price + commission) | PPAC state tax table, 12 Aug 2026; Razorpay Learn, "GST on Petrol and Diesel" | 17 Dec 2026 |
| Delhi diesel VAT | ₹250/kL air ambience charge + 16.75% VAT | PPAC state tax table, 12 Aug 2026, via HelloAccounting | 20 Nov 2026 |
| Last retail price change | 25 May 2026, up ₹2.61 from ₹99.51 | PPAC daily price, via HelloAccounting, "Petrol price in Delhi today" | 1 Dec 2026 |
| March 2026 sheet for comparison | dealer 74.97 · commission 4.40 · VAT 15.40 · retail 94.77 | BytePost, "Petrol Price Breakup in Delhi" | updated 24 Dec 2026 |
| Export duty on diesel cut to nil from 1 Jan 2027; petrol and ATF already nil | ₹0.50/litre → nil | Livemint; Business Standard; The Hindu BusinessLine | 1–2 Jan 2027 |
| Domestic excise duty unchanged | "no change in the existing excise duty rates on petrol and diesel cleared for domestic consumption" | Business Today; PTI via ETCFO | 1–2 Jan 2027 |
| Excise duty cut of ₹10/litre on petrol and diesel | 27 March 2026 | Razorpay Learn summary of the PPAC sheet | 17 Dec 2026 |

### 3.3 Data policy

- No search-volume figure was obtained for this page as of 3 January 2027. Nothing is printed as a volume claim; the keyword demand note in the Notion card cites the network's own non-map query CTR (highway-toilets-near-me, 6.11% CTR, 28 Dec 2026 audit) as the only demand evidence held. **Unverified demand — label it so in any deck.**
- The 69.16 / 70.44 oil-company lines and every derived percentage are this page's own arithmetic and are flagged amber on the page.
- The IndianOil sheet is monthly. **Re-check it against PPAC on the morning of publish.** A stale build-up is the page's own error.

---

## 4. Copy blocks

**H1 (the number is the headline):** ₹102.12

**Subhead (inside the H1):** One litre of petrol in Delhi, from 6 am. ₹28.49 of it is tax — 27.9% of what you pay at the pump. Every line is the oil company's own published build-up.

**Kicker:** Delhi · 3 January 2027

**The quotable line (for a journalist to lift whole):**
> Delhi petrol is ₹102.12 a litre and ₹28.49 of it — 27.9% — is tax: ₹11.90 of central excise and ₹16.59 of Delhi VAT. The oil company keeps ₹69.16 and the dealer ₹4.47. (IndianOil Delhi price build-up, effective 1 November 2026.)

**Section lede, build-up:** IndianOil publishes a price build-up sheet for Delhi every month. It has three lines plus the total. The central excise duty sits inside the first line, which is why the sheet has to say so in a footnote.

**Section lede, calculator:** Enter how many litres you buy in a month. The page multiplies it by the Delhi retail price and by the tax inside each litre.

**Caution block:** What this is not. Not a forecast. The page does arithmetic on the published build-up and nothing else. No pump has to change its price because of anything shown here, and no tax has been announced as changing.

**Primary CTA:** Find the pump nearest you — Delhi price list and pump finder → *(petrolpumpsnearme Delhi city page)*

**Secondary CTA:** Tell me when the Delhi price changes *(email capture, one field)*

**Microcopy under the calculator:** The fuel toggle above decides whether the litre is petrol or diesel. Price shown is IndianOil's Delhi retail selling price for 1 November 2026 onward.

---

## 5. SEO

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`Petrol Price in Delhi Today — What the ₹102.12 Litre Is Made Of`

**Meta description (156 characters):**
`Delhi petrol is ₹102.12 a litre and ₹28.49 of it is tax. The IndianOil price build-up itemised line by line, plus a calculator for your own monthly litres.`

**Primary keyword:** petrol price in Delhi today
**Secondary:** petrol price breakup · petrol me kitna tax hai · diesel price in Delhi today · petrol price calculator · why is petrol price not falling · Delhi VAT on petrol · central excise duty on petrol

**Heading plan:** one H1 (the number), then H2s: The build-up · Your own litres · What moves the number · Questions · Sources · Self-test.

---

## 6. Schema markup

Emitted in the prototype as a single JSON-LD `@graph`:

1. **WebApplication** — name "The Delhi litre — petrol price build-up and tax calculator", `applicationCategory: FinanceApplication`, `operatingSystem: Any`, free offer.
2. **FAQPage** — six questions, matching the visible FAQ word for word.
3. **Dataset** — name "Delhi petrol and diesel price build-up, effective 1 November 2026", `datePublished: 2027-01-03`, `variableMeasured` = the four sheet columns, CC-BY licence, `citation` = the IndianOil PDFs and the PPAC page.
4. **BreadcrumbList** — SKM Lab → Builds → The Delhi litre.

On promotion to petrolpumpsnearme, replace the breadcrumb trail with the site's own and add `datePublished` + `dateModified` to the WebApplication node. Keep the Dataset node: it is the one that gets the page cited.

---

## 7. Internal links and the money page

| Link text | Target | Place |
|---|---|---|
| Delhi petrol pump price list and pump finder | `/delhi/` (petrolpumpsnearme Delhi city page) | primary CTA, under the calculator and again after the FAQ |
| Petrol pump near me | `/petrolpumpsnearme/` | footer link |
| What a ₹1 excise cut would do to the pump price | `/petrol-price-cut-threshold/` | the ladder section, one line below the table |
| What crude puts into one litre | `/crude-per-litre/` | "What is inside the ₹81.06" FAQ answer |
| Diesel price in Delhi today | `/delhi/diesel-price/` (build it if it does not exist) | diesel toggle note |

**Money page:** the petrolpumpsnearme Delhi city page and the pump finder. **Click path:** this page → Delhi city page → "pumps near me" → local pump listing → fuel-card affiliate. No checkout today.

**Gating:** free, no email wall on the calculator. One email capture *below* the result: "Tell me when the Delhi price changes". The number must stay free — it is the link bait.

---

## 8. Named outreach list

| Who | Why they would care | The one line to send them |
|---|---|---|
| **BytePost** (bytepost.co.in, Delhi fuel-price explainer, updated 24 Dec 2026) | Already publishes the build-up as a table; has no calculator and no diesel toggle | "We turned the IndianOil build-up into a calculator that tells a reader their monthly tax — yours is the only other page that prints the sheet's three lines." |
| **HelloAccounting** (helloaccounting.in/petrol-price-today/delhi) | Daily Delhi price page, ranks on the "today" query, has no build-up depth | "Your daily Delhi page can link the build-up and the calculator instead of re-typing the three lines." |
| **News Lane India** (newslane.in) | Ran the 21-city price explainer on 13 Dec 2026 with the same sheet | "Your 21-city piece says the first line includes the Centre's duty. This page shows the reader what that costs them a month." |
| **Marketcalls** (the source trend post) | Published the LPG/petrol/diesel bill explainer on 2 Jan 2027 | "Your 2 January piece is the source for this; here is the Delhi calculator built on the same sheet." |
| **Business Today** / **Livemint** (1–2 Jan 2027 export-duty stories) | Running "is there room for a price cut" — this page answers "what is in the price today" | Not a pitch for a link; a one-line data point they can cite: "₹28.49 of Delhi's ₹102.12 is tax, 27.9%." |
| **r/india, r/delhi, r/india_news** | The "why isn't petrol cheaper" thread recurs every time crude moves | Post the number, not the site: "Delhi petrol is ₹102.12; ₹28.49 of it is tax. Breakdown + calculator." |
| **Petrol price Twitter/X and Instagram fuel-price accounts** (Delhi pump price daily posters) | Post the daily price; have no breakdown graphic | Offer the split bar as an image credit: "oil co 67.7% · excise 11.7% · VAT 16.2% · dealer 4.4%". |
| **Consumer VOICE / CUTS International** (consumer-policy bodies) | Write on fuel taxation | The tax-share line and the Dataset node, offered as a citable table. |
| **Small Delhi motoring YouTubers and bloggers** (mileage and running-cost channels) | Their audience asks "petrol me kitna tax hai" | The 45-litre worked example: ₹4,595.40 a month, ₹1,282.05 of it tax. |

Send to five of these on publish day, not all nine. BytePost and HelloAccounting first — both already print the sheet and neither has the calculator.

---

## 9. AI visibility plan

- **The one quotable statistic:** "27.9% of Delhi's ₹102.12 petrol price is tax — ₹11.90 central excise and ₹16.59 VAT." It appears in the H1 subhead, the quotable line, the FAQ and the Dataset node.
- **The method paragraph:** the section 3 note above, stated in three lines on the page.
- **The table:** a real HTML `<table>` for the ladder and the sources; the build-up is a semantic list of lines, not an image.
- **Schema:** FAQPage + Dataset + WebApplication + BreadcrumbList, as section 6.
- **Structure:** no external requests, no web fonts, no JS framework. Everything the answer engine needs is in the HTML.
- **Add to `llms.txt`** on promotion: one line — "Delhi petrol price build-up and tax calculator: /delhi-petrol-price-breakup/ — ₹102.12 a litre, ₹28.49 tax (27.9%), IndianOil sheet effective 1 Nov 2026."

---

## 10. Risk line

**Low.** Arithmetic on published prices. Never predict a hike or a cut and never say a price "should" fall. Attribute the build-up to IndianOil with its effective date and re-check it before publishing — a stale build-up is the page's own error. The export-duty story is reported as attributed fact (Finance Ministry notification, via Livemint and Business Standard); no claim is made about what the government will do next. Overlaps the 23 December fuel-excise ledger card (WEAK 31): this is the retail build-up and a calculator, not the aggregate ledger.

---

## 11. Build and promote notes

- **Prototype:** `index.html` in this folder. Self-contained, opens offline, zero external requests, `noindex, nofollow` on the staging copy.
- **Self-test:** 16 assertions run on load; reproduced in Node with a stubbed DOM on 3 January 2027 — 16 of 16 pass.
- **Promote:** Dev lifts `index.html` into petrolpumpsnearme at `/delhi-petrol-price-breakup/`, drops the noindex meta, keeps the JSON-LD graph, adds the site breadcrumb, adds the URL to `sitemap.xml` and `llms.txt`, and puts a one-line "what is in your litre" strip on every Delhi pump listing linking here.
- **Freshness:** Data Collector re-checks the IndianOil sheet against PPAC on the morning of publish and on the first of every month after that.
- **Design:** frozen in `designs/layouts/delhi-litre/`.
