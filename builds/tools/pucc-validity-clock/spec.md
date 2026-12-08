# Build spec — the PUCC validity clock

**Slug:** `pucc-validity-clock` · **Type:** tools (checker/calculator) · **Target:** petrolpumpsnearme → `/delhi/pucc/`
**Concept (Notion):** PUCC at the pump — the Delhi fuel-check checker · card `428d732a-925f-8106-9c21-cbffdc41cd70`
**Tier:** T2 · **Window:** 180 days · **Score:** 38/45 · **Verdict:** SHIP NOW
**Built:** 2026-12-08 · **Publish by:** 2026-12-10 · **Hard stop:** 2027-06-06

---

## 1. The one-line pitch

Delhi's pumps now sell fuel only to vehicles with a valid PUCC, and 500 of them read the number plate — this page tells a driver the exact date their certificate stops counting, from the rule rather than from memory.

## 2. Forced-connection sentence

This works because petrolpumpsnearme already lists the pumps where the enforcement happens, and this clock tells the driver whether that pump will sell them fuel — the map answers "where", the clock answers "will they".

## 3. Why this shape, not the status lookup

The card's original build blocked on "a confirmed no-captcha path to the PUCC status lookup". That path does not exist reliably, and a checker that scrapes a captcha-guarded portal breaks in a week. The date is the part a driver can compute without any portal: the rule fixes the window, the certificate fixes the start, so the expiry is arithmetic. The page ships today; the live lookup stays a Data Collector job and becomes an upgrade, not a dependency.

## 4. Page structure, section by section

| # | Section | Job | Element |
|---|---|---|---|
| 1 | Masthead | Put the rule, the city and the date above the fold | Kicker (PUCC · Delhi · checked 8 Dec 2026), H1, deck, meta strip (rule, enforcement, window, built) |
| 2 | Hero clock | Answer the question in one number | Status flag, days-left in display mono, expiry date, window applied, next test date |
| 3 | Inputs | Five fields, no login, no server | Registration date, emission norm (select), certificate issue date, days to next fuel stop, "as of" date |
| 4 | Result panel | The rule's answer plus the score | Expiry, days left, status, tests per year, weighted score /100 with a band and a one-line verdict that rewrites itself |
| 5 | Weighted bars | Make the score auditable | Four bars, each labelled with weight, raw factor and points contributed, plus the sentence that explains it |
| 6 | Rule table | Prove every number | Six rows: rule, value, source and date |
| 7 | Three moves | What to do today | Check the printed date / renew before the gap / keep the digital copy |
| 8 | Method | Make the instrument honest | The formula in a mono block, the weight split stated as ours not the law's, the exemption rule |
| 9 | FAQ | Long tail plus FAQPage schema | Six `<details>`, first open |
| 10 | CTA | Route to the money page | Dark band → `/delhi/` pump map |
| 11 | Footer | Attribution and limits | Full source list, "not affiliated", "no data leaves this page" |

**Design:** forecourt instrument. Cool grey-green paper `#eff1ec`, petrol blue `#1f4d78` as the single accent, green `#1d6b4a` for valid, amber `#8f6410` for expiring, red `#97281c` for expired. Heavy grotesque display (system sans, 800 weight, −0.035em tracking), mono for every number. Deliberately not the cream-and-terracotta editorial look used by `near-me-ai-proof` and `aadhaar-fee-clock`, and not the blueprint look of `ai-visibility-check`.

## 5. The data table

Columns: **rule · value · source and date**. Every row is a published, checkable statement.

| Rule | Value | Source and date |
|---|---|---|
| When a PUCC becomes compulsory | 1 year after date of first registration | CMVR 1989, Rule 115(7), reproduced in PIB release, 22 Jul 2021 |
| Validity, BS-IV / BS-VI vehicles | 12 months | Proviso to Rule 115(7), inserted by GSR 889(E) w.e.f. 16 Sep 2016; PIB, 22 Jul 2021 |
| Validity, BS-III and older | 6 months | Rule 115(7); upheld by Kerala High Court, 21 Nov 2023 (LiveLaw, 29 Nov 2023) |
| Portability | Valid throughout India while effective | Rule 115(8), CMVR 1989 |
| Delhi: fuel only to PUCC-valid vehicles | Year-round | Delhi govt announcement, Indian Express, 28 Sep 2026 (updated 29 Sep 2026) |
| Delhi: ANPR enforcement | 500 petrol pumps, from 1 Oct 2026 | Indian Express, 28 Sep 2026 |

**Not collected, on purpose:** PUCC fee per class (the Delhi Transport Department fee schedule was not read this run — no fee is printed anywhere on the page), fine amounts (not sourced), enforcement rates (never published by anyone), pump-level refusal data (would defame a named business).

**Still missing, and who gets it:** a no-captcha route to the certificate status lookup — Data Collector, target 15 Jan 2027. If it lands, the page gains a second input ("certificate number") and a verified status line.

## 6. Copy blocks

**H1:** Does your PUCC still work at the pump?

**Deck:** Delhi's pumps now sell fuel only to vehicles with a valid Pollution Under Control Certificate, and 500 of them read your number plate to check. This clock works out the date yours stops counting — from the rule, not from a guess.

**The quotable line** (for a journalist or an AI answer to lift):
> A PUCC lasts twelve months on a BS-IV or BS-VI vehicle and six months on anything older — and Delhi has required a valid one at the pump, year-round, since 1 October 2026.

**Secondary quotable:** "Rule 115(7) gives you twelve months of grace from the day the vehicle is first registered; the certificate only becomes compulsory on the first anniversary."

**CTA:** Find the pump that can test it → `/delhi/`

**Score bands:** 80–100 Covered, comfortable margin · 60–79 Covered, thin — renew inside three weeks · 30–59 Renew this week · 0–29 Stop at a centre today.

## 7. SEO

**Target keyword:** `pucc validity check` (with `pucc check delhi` and `pollution certificate validity` as the city and generic variants).

**Title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`PUCC Validity Check Delhi | The Exact Date Your Certificate Expires`

**Meta description (154 chars):**
`Work out the date your Pollution Under Control certificate stops counting. 12 months on BS-IV or BS-VI, 6 months older, plus Delhi's 500-pump ANPR rule.`

**H1 vs title:** the H1 asks the question, the title carries the keyword and the outcome. They are deliberately not identical.

**Keyword set and its demand evidence:**

| Phrase | Demand evidence | Source and date |
|---|---|---|
| pucc check online by vehicle number | no first-party or third-party volume obtained this run — not printed | card `428d732a…`, 30 Nov 2026 |
| pucc status check delhi | as above | as above |
| pollution certificate validity check | as above | as above |
| pucc near me | as above | as above |
| petrol pump pucc check | as above | as above |
| pucc charges delhi | as above | as above |

**Honest position:** no volume figure exists for this page. The demand signal is the dated rule change (Indian Express, 28 Sep 2026) and the fact that the requirement now applies to every vehicle that buys fuel in Delhi. The first Search Console pull after promotion is the measurement, not this table.

**Schema (three blocks, JSON-LD in `<head>`):**

1. `WebApplication` — name, applicationCategory `UtilityApplication`, operatingSystem `Any`, offers price `0`, `isAccessibleForFree: true`.
2. `FAQPage` — the six questions in section 9, answers verbatim from the page.
3. `BreadcrumbList` — Home → Delhi → PUCC validity clock.

**Internal links out (all on petrolpumpsnearme):**

| Link | Anchor | Why |
|---|---|---|
| `/delhi/` | "the Delhi pump map" | Money page — the city page |
| `/delhi/petrol/` (if it exists) | "petrol pumps in Delhi" | Same intent, one step wider |
| `/delhi/cng/` | "CNG pumps in Delhi" | CNG vehicles need the same certificate |
| `/delhi/ev/` | "EV charging points" | EVs are outside Rule 115 — a useful contrast |

**Links in:** from every Delhi pump page above the fold ("Will this pump sell you fuel? Check your PUCC date first"), and from the Delhi city page's utility band.

## 8. Outreach list — named, with the reason each would care

| Outlet or person | Why they would care | The ask |
|---|---|---|
| **The Indian Express, Delhi desk** (Anish Mondal wrote the 28 Sep 2026 pollution-plan story) | They own the 500-pump ANPR story; this page is the reader-facing tool that story never had | A one-line link from any follow-up on pump enforcement |
| **LiveLaw** | They reported the Kerala High Court's PUCC validity ruling on 29 Nov 2023; this page applies that ruling to a daily decision | Link from the ruling's explainer, or a correction if a state deviates |
| **Down To Earth** | Environment desk that covers Delhi air policy with numbers | Story pitch: "what the PUCC rule actually requires, in dates" |
| **Autocar India** (news desk) | Owner-facing utility content, BS-IV/BS-VI literacy | Link in a Delhi winter-driving piece |
| **Team-BHP** (forum, Delhi/NCR threads) | Owners argue about PUCC validity constantly; the rule text settles it | A single factual post with the Rule 115(7) extract, not a link drop |
| **r/delhi** and **r/CarsIndia** | The exact audience, mid-argument, every December | Answer the recurring "is my PUC valid" thread with the table |
| **CarDekho / Zigwheels** (utility pages) | Both maintain "PUC certificate" explainers that are thin on the Delhi change | Correction request: add the 1 Oct 2026 enforcement date |
| **Nico Digital** (published the 2 Dec 2026 Delhi NCR lead-cost study) | Adjacent data publisher, already cites Delhi-specific rules | Reciprocal citation; they are the nearest thing to a data peer in this niche |

**What not to do:** no mass mail, no link exchange, no paid placement. One email per outlet, the number in the first line, the source in the second.

## 9. FAQ block (six questions, verbatim as shipped)

1. How long is a PUCC valid in Delhi? — 12 months for BS-IV/BS-VI, 6 months older, per Rule 115(7) CMVR 1989.
2. Do I need a PUCC in the first year after buying the vehicle? — No, the rule starts one year after first registration.
3. Is a PUCC from another state accepted in Delhi? — Yes, Rule 115(8), valid throughout India while effective.
4. What changed in Delhi on 1 October 2026? — Year-round fuel rule plus 500-pump ANPR enforcement, announced 28 Sep 2026.
5. Does this page check my certificate for me? — No. It computes dates and sends nothing anywhere.
6. What happens if I am caught with an expired certificate? — A penalty question, deliberately not answered with an unsourced number.

## 10. The computation, stated for audit

```
window    = 12 months if norm ∈ {BS-IV, BS-VI}, else 6 months
expiry    = issue_date + window − 1 day
days_left = expiry − as_of

score = 100 × [ 0.45 × clamp(days_left / 180, 0, 1)
              + 0.20 × norm_score        (BS-VI 1.00 · BS-IV 0.75 · BS-III+ 0.35)
              + 0.20 × cover             (1 if days_left ≥ trip_days,
                                          else max(0, 1 − (trip_days − days_left)/30))
              + 0.15 × clamp(days_left / 7, 0, 1) ]
```

Weights: **45 / 20 / 20 / 15**. They are the page's judgement, not the law's; the law sets only the window and the dates.

**Worked sample (as shipped in `meta.json`):** BS-VI car, first registered 2021-05-20, certificate issued 2026-01-15, next fuel stop in 3 days, as of 2026-12-08.
`expiry = 2026-01-15 + 12 months − 1 day = 2027-01-14`; `days_left = 37`.
`45 × (37/180 = 0.2056) = 9.25` · `20 × 1.00 = 20` · `20 × 1 = 20` · `15 × 1 = 15` → **64.25 → 64/100**, band "Covered, thin".

**Expired sample:** BS-III, issued 2026-05-01, as of 2026-12-08 → `expiry = 2026-10-31`, `days_left = −38`, score `0 + 7 + 0 + 0 = 7/100`.

## 11. Promote

1. Rebuild as `/delhi/pucc/` in petrolpumpsnearme's Astro stack with the site's own shell and map panel.
2. Drop `<meta name="robots" content="noindex, nofollow">`.
3. Add the three JSON-LD blocks; validate in Rich Results Test.
4. Add to `sitemap.xml`; add the URL to `llms.txt` if the site has one.
5. Place the "will this pump sell you fuel" link on all Delhi pump pages.
6. Set `status: "promoted"` in `meta.json` and record the live URL on the Notion card.

## 12. What this is not

Not legal advice. Not a live VAHAN lookup. Not a claim that any named pump refused fuel. Not a fine calculator. The page says all four out loud in the footer.
