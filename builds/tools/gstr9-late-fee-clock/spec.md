# Build spec — The GSTR-9 late-fee clock

**Slug:** `gstr9-late-fee-clock` · **Type:** tools (calculator) · **Site:** skmtools
**Target path:** `/tools/gstr-9-late-fee-clock/` · **Tier:** T2 upcoming (dated deadline)
**Score:** 38/45 · **Verdict:** SHIP NOW · **Window:** 14 days to 31 Dec 2026, then a hard drop
**Built:** 17 December 2026 · **Publish by:** 28 December 2026

## The one sentence

The GST annual return for FY 2025-26 is due on 31 December 2026, the fee for missing it is ₹50, ₹100 or ₹200 a day depending on turnover, and the page that turns those three slabs into the number a business actually owes does not exist in the portfolio — or, in one clean table, anywhere else.

## Why this page exists

- **A dated cliff, 14 days out.** Rule 80(1) and 80(3) of the CGST Rules fix 31 December 2026 as the due date for GSTR-9 and GSTR-9C for FY 2025-26 (A2Z Taxcorp, 17 Dec 2026). No extension had been notified as on 16 December 2026 (Taxguru, 17 Dec 2026).
- **The fee is not one number.** Notification 07/2023-Central Tax (31 Mar 2023, amended retrospectively by 25/2023-CT from 30 Jun 2023) sets ₹50 a day up to ₹5 crore, ₹100 a day from ₹5–20 crore and ₹200 a day above ₹20 crore, with caps of 0.04%, 0.04% and 0.50% of **State** turnover (Taxmann, 6 Dec 2026). Almost every explainer prints the table; none computes the cap crossover date.
- **Two turnover measures in one calculation.** The daily rate uses all-India aggregate turnover under s.2(6); the cap uses turnover in the State or UT of that GSTIN. That mismatch is the thing a multi-state filer gets wrong (Taxmann, 6 Dec 2026).
- **The portfolio has the standing.** skmtools is "free browser tools that answer one question and print their own arithmetic" — a compliance clock is on-brand, and the money page is already the audit enquiry.

## Page structure, section by section

1. **H1 + standfirst.** "The GSTR-9 late-fee clock — what one late day costs, by slab." The claim in the first 40 words: due 31 Dec 2026, ₹50/₹100/₹200 a day, capped at 0.04% of State turnover.
2. **Stamp line.** "Law as on 17 December 2026. No extension notified (Taxguru, 17 Dec 2026). Arithmetic only." This line is dated because the answer changes the day CBIC notifies.
3. **Clock strip, four cells.** Days to 31 Dec 2026 (live from the device clock), the lowest daily rate, the cap, and days to the s.44(2) outer limit of 31 Dec 2029 (A2Z Taxcorp, 17 Dec 2026).
4. **Self-test strip (green).** Three published examples run on page load through the same function the calculator uses, and each prints expected vs got vs match. This is the block an AI answer or a journalist quotes.
5. **The calculator.** Four inputs: aggregate turnover (₹ crore), State/UT turnover (₹ crore), filing date, and whether GSTR-9C is pending. Outputs: applicability verdict, daily rate, days late, fee before the cap, the cap, the day the cap bites, payable fee, CGST/SGST split, and the arithmetic spelled out in one line.
6. **The three-slab table.** Rate, cap, and whether 9C applies. The reader's own band is highlighted live.
7. **Who this applies to.** The ₹2 crore exemption (Notification 15/2025-CT, 17 Sep 2025), the ₹5 crore 9C line (Rule 80(3)), the five classes that never file, portal enablement on 8 Oct 2026, and the 31 Dec 2029 outer limit.
8. **Worked example, printed in full.** ₹3 crore, filed 4 February 2027 → 35 days × ₹50 = ₹1,750 against a ₹12,000 cap. Then the same ₹3 crore filed 4 February 2028 → 400 days × ₹50 = ₹20,000, capped to ₹12,000.
9. **FAQ, five questions.** Extension status; ₹50 or ₹200; which turnover sets slab vs cap; whether filing 9 alone stops the fee (Circular 246/03/2025-GST); and what the page is not.
10. **Sources table with dates.** Seven rows, one per figure.
11. **Footer.** Arithmetic-only disclaimer, the state-notification caveat, the build date.

## The data table

| Column | Value used | Source | Date |
|---|---|---|---|
| Due date, GSTR-9 and GSTR-9C | 31 Dec 2026 (s.44, Rule 80(1), 80(3)) | A2Z Taxcorp, *Practical Guide to Filing GST Annual Return for FY 2025-26* | 17 Dec 2026 |
| Exemption threshold | Aggregate turnover up to ₹2 crore; Notification 15/2025-CT (17 Sep 2025) | Taxmann, *GSTR-9 Applicability FY 2025-26* | 6 Dec 2026 |
| GSTR-9C threshold | Aggregate turnover above ₹5 crore, self-certified | Taxmann, *GSTR-9 Applicability FY 2025-26* | 6 Dec 2026 |
| Daily fee, band 1 | ₹25 + ₹25 = ₹50; up to ₹5 crore | Taxmann, *GSTR-9 Late Fee* | 6 Dec 2026 |
| Daily fee, band 2 | ₹50 + ₹50 = ₹100; above ₹5 cr to ₹20 cr | Taxmann, *GSTR-9 Late Fee* | 6 Dec 2026 |
| Daily fee, band 3 | ₹100 + ₹100 = ₹200; above ₹20 crore | Taxmann, *GSTR-9 Late Fee* | 6 Dec 2026 |
| Caps | 0.04% / 0.04% / 0.50% of State or UT turnover | Taxmann, *GSTR-9 Late Fee* | 6 Dec 2026 |
| Statutory base rate | s.47(2): ₹200 a day, 0.5% cap, before the waiver | Taxmann, *GSTR-9 Late Fee* | 6 Dec 2026 |
| Day counting | From the day after the due date, i.e. 1 Jan 2027 | Taxmann, *GSTR-9 Late Fee* | 6 Dec 2026 |
| Fee runs until 9 and 9C both filed | Circular 246/03/2025-GST, 30 Jan 2025 | A2Z Taxcorp | 17 Dec 2026 |
| Extension status | None notified as on 16 Dec 2026 | Taxguru, CA Pradeep Rawani | 17 Dec 2026 |
| Portal enabled | GSTR-9/9C for FY 2025-26 from 8 Oct 2026 | GSTN advisory, via TaxPower GST | 13 Oct 2026 |
| Outer limit | 31 Dec 2029 (s.44(2), three years from due date) | A2Z Taxcorp | 17 Dec 2026 |

**Demand evidence:** no volume figure was obtained for this build. The evidence is procedural and dated — the portal opened on 8 October 2026 and the deadline is fixed by rule, so the query set ("gstr-9 late fee calculator", "gstr-9 due date 31 december 2026") is guaranteed to exist in the last fortnight of December. No Search Console property in the portfolio carries a GST query set, so no impression base is claimed.

## Copy blocks

- **H1:** The GSTR-9 late-fee clock — what one late day costs, by slab
- **Subhead:** The annual return for FY 2025-26 is due on 31 December 2026. Miss it and the fee is ₹50, ₹100 or ₹200 a day depending on aggregate turnover — capped, at the two lower slabs, at 0.04% of your State turnover.
- **Quotable line:** "A ₹3 crore trader filing 400 days late owes ₹12,000, not ₹20,000. The daily fee stops at 0.04% of the State's turnover."
- **The stat an AI will lift:** ₹50 a day up to ₹5 crore, ₹100 a day to ₹20 crore, ₹200 a day above it; caps 0.04% / 0.04% / 0.50% of State turnover (Notification 07/2023-CT, via Taxmann, 6 Dec 2026).
- **CTA:** "Check your band, then talk to a CA before 31 December" → audit enquiry + CA-filing lead-gen block.

## SEO

- **Title (58 chars):** GSTR-9 Late Fee Calculator | What 1 Late Day Costs
- **Meta description (152 chars):** Enter your turnover and filing date. See the GSTR-9 late fee per day, the 0.04% or 0.50% cap, and the day the cap bites. Law as on 17 Dec 2026.
- **H1 keyword:** gstr-9 late fee calculator
- **Secondary:** gstr-9 due date 31 december 2026 · gstr-9 late fee per day · gstr-9c turnover 5 crore · gstr-9 not filed penalty · gstr-9 extension news

## Schema markup

`WebApplication` for the calculator (name, applicationCategory `FinanceApplication`, offers price 0, `datePublished` 2026-12-17) plus `FAQPage` with the five questions, and `BreadcrumbList` skmtools → tools → this page. Do **not** mark up a rate that changes on notification as `Dataset`; the date stamp belongs in the page copy, not in schema.

## Internal links

- → skmtools business-visibility audit enquiry (the money page, primary CTA)
- → `/tools/advance-tax-425-interest/` and `/tools/advance-tax-75-board/` (the other two December compliance clocks)
- → `/tools/gold-loan-ltv-rescue/` (same audience: a small business with a cash-flow question)
- ← from skmtools tools index, and from the existing 31 December compliance-cliff card if it ships

## Named outreach list

| Who | Why they would cite it |
|---|---|
| **Taxguru** (taxguru.in) | Publishes CA-written procedural explainers daily; the cap-crossover date is a one-line addition to their annual-return pieces. |
| **CAclubindia** | Their 15 Dec 2026 news piece covers the deadline but not the arithmetic; a calculator link answers the comments. |
| **Taxmann blog** | Already the source of the slab table; a working calculator is the natural "try it" link under it. |
| **Tax scan / Taxscan.in** | Deadline-day traffic posts; links a calculator rather than repeating a table. |
| **A2Z Taxcorp** | Published the ICAI WIRC guide summary on 17 Dec 2026; links to tools for clients. |
| **CA in your city — 10 named practitioners on LinkedIn** | Each runs a December-filing practice; the page is a free client-facing link they can share. |
| **r/IndiaTax, r/CharteredAccountants** | Deadline-week threads ask "how much is the late fee"; one comment with the calculator answers it. |
| **Small-business WhatsApp/Telegram CA groups** | The forwardable asset is the ₹12,000-vs-₹20,000 line, not the page. |

## Money layer

Traffic feeds the skmtools audit enquiry and a CA-filing lead-gen block: turnover slab → daily fee and cap → "file before 31 December" → enquiry. Free, no gate — the tool is the lead magnet. Two follow-ups keep the page alive: flip the stamp to the notified date if CBIC extends, then re-point the same calculator at FY 2026-27 on 1 April 2027.

## Risks and the line to hold

Arithmetic only, never advice. Never tell a reader whether they must file. Never print a fee without saying which notification sets it. The extension answer must carry its check date, because it changes the day CBIC notifies. State-side waivers were not checked one by one — the page says so.
