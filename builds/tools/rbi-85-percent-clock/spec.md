# Build spec — The 85% clock

**Concept:** The 85% clock — what the RBI's new fraud-compensation rule pays you, and the five days you have to claim it (skmtools, SHIP NOW)
**Target site:** skmtools → `/rbi-85-percent-clock/` (secondary: banksnearme city pages)
**Type:** tools (calculator + countdown) · **Tier:** T0 (breaking) · **Score:** 38/45 · **Verdict:** SHIP NOW
**Built:** 29 December 2026 · **Publish by:** 31 December 2026 · **Hard stop:** none for the page (the rule is permanent); the news value peaks 1–15 January 2027

---

## 1. The one sentence

From 1 January 2027 the RBI pays 85% of your net loss, capped at ₹25,000, once in your lifetime, for a fraudulent electronic banking transaction of up to ₹50,000 — but only if you report it to your bank **and** on the NCRP or helpline 1930 within five calendar days of the debit.

That sentence is the page. Everything else exists so a reader can check whether their own case fits, and how many days are left.

## 2. Why this page and not an article

The searcher arrives mid-panic, holding a number (what left the account) and a date (when). Two questions follow in that order: *how much comes back* and *have I already run out of time*. A post answers the first in paragraph nine and never answers the second. A clock answers both on one screen and prints the arithmetic that produced the answer.

Why it is not a duplicate of the 19 December `rbi-fraud-compensation` build: that board answers *which of four routes you are on* (76L / 76M / 76N–76T) and who funds the payout. This page answers *the countdown* — day 0 to day 5, with the days used, days left and the deadline date printed against the transaction date — and it is the first page in the network to carry the 28–29 December SBI outage as the reason the question is being asked today. Keep them as two pages, cross-linked; do not merge them, and do not let either one re-publish the other's table.

## 3. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 1 | Masthead | Kicker ("one RBI paragraph, one clock"), H1 "The 85% clock — and the five days you have to start it", standfirst carrying 85% / ₹25,000 / ₹50,000 / five calendar days, datestamp "Rule live for transactions on or after 1 January 2027", four stamps (T0, RBI 24 Jun 2026, effective 1 Jan 2027, arithmetic not legal advice) | The rule is fully legible before the reader scrolls |
| 2 | Fact strip | Four cells: ₹25,000 cap · 85% of net loss · 5 calendar days · ₹50,000 ceiling | Four quotable numbers, one screen, no scrolling |
| 3 | The calculator | Inputs left: gross loss, amount already recovered, date of the transaction, date reported (defaults to today), NCRP/1930 checkbox, "already claimed" checkbox, four sample buttons. Outputs right: hero ₹ figure, the five-day strip, the deadline line, the verdict, the working, the gate list | The asset. Everything above the fold is the rule, everything below it is the answer |
| 4 | The five-day strip | Six cells — loss day, day 1 … day 5 — each dated; used days struck, the reporting day marked, remaining days in green | The clock made visible. This is the element a screenshot carries |
| 5 | Gate list | Five computable gates with ✓ / ✕, plus one row marked `?` for "bona fide and in a covered category — the bank decides" | The page never implies a claim is approved. The `?` row is deliberate |
| 6 | How the arithmetic works | The formula block, then a six-row weight table (input · weight · why · paragraph) | The citation surface: a journalist can copy the weights |
| 7 | Every number on this page, with its date | Eleven rows, each value with its paragraph and its publication date | The sourcing table, in the page, not in a footnote |
| 8 | The five dates that decide it | Timeline: day 0 · day 5 · up to day 45/60 · 5 days after the claim form · 1 Jan 2027 → 1 Jan 2028 | Answers "how long do I have" at every stage |
| 9 | FAQ | Six collapsible questions | Long-tail capture and the AI-answer surface |
| 10 | Caveat box + sources | "Read this before you rely on the number", then six dated sources | Keeps the page out of advice territory and gives the reader the primary document |

Nothing sits above the calculator except the rule itself. No modal, no cookie wall, no related-posts rail.

## 4. The data table, and where every number comes from

| Field | Value used | Source | Date |
|---|---|---|---|
| Share of net loss | 85% | RBI (Commercial Banks – Responsible Business Conduct) Third Amendment Directions, 2026, RBI/2026-27/167, para 76T(1) — https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13543 | 24 Jun 2026 |
| Cap | ₹25,000, whichever is lower | Same, para 76T(1) | 24 Jun 2026 |
| Ceiling on gross loss | ₹50,000 | Same, para 76T(1) | 24 Jun 2026 |
| Reporting deadline | 5 calendar days from occurrence, to the bank **and** to NCRP or 1930 | Same, para 76T(1)(b) | 24 Jun 2026 |
| Cap-binding net loss | ₹29,411.77 (₹25,000 ÷ 0.85); the directions use the ₹29,412 boundary | Same, para 76T(2)(b) | 24 Jun 2026 |
| RBI's worked illustration | Net loss ₹25,000 → ₹21,250 paid | RBI illustration 1, accompanying the directions | 24 Jun 2026 |
| Bank's outer reply limit | 45 calendar days domestic, 60 cross-border | Same, para 76Q | 24 Jun 2026 |
| Bank's payout window | 5 calendar days from the claim application | Same, para 76T(5) | 24 Jun 2026 |
| Effective date | Transactions undertaken on or after 1 Jan 2027 | Same, para 3(2); RBI press release | 24 Jun 2026 |
| Cover window | Losses on fraudulent EBTs occurring up to one year from the effective date | Same, para 76U | 24 Jun 2026 |
| Parallel amendments | Same 85% / ₹25,000 formula for SFBs (para 76T), payments banks (para 33T), RRBs (para 128T) | RBI notifications of the same date | 24 Jun 2026 |
| Zero-liability override | Bank negligence (76L) or third-party breach reported within 5 days (76M) → full reversal, not 85% | Same, paras 76L, 76M | 24 Jun 2026 |
| The hook | SBI digital banking (YONO, UPI) outage 28 Dec, restored 3:01 am 29 Dec; SBI called it a technical issue | India Today, 29 Dec 2026 08:35 IST; Mint, 29 Dec 2026; The Hindu, 29 Dec 2026 | 29 Dec 2026 |

**The formula, in the page's own words**

```
net loss      = max(0, gross loss − recoveries)
raw           = 0.85 × net loss
compensation  = min(raw, ₹25,000)   — only if all four computable gates pass, else 0
days used     = report date − transaction date   (whole calendar days)
days left     = 5 − days used
```

**Weights:** gross loss +₹0.85 per ₹1 · recoveries −₹0.85 per ₹1 · cap binds at a net loss of ₹29,411.77 · the report date is a gate (0 or 1), not a weight.

**Stated sample run (the page's default state):** gross loss ₹40,000, ₹15,000 already recovered, transaction 12 Jan 2027, reported 14 Jan 2027. net = 40,000 − 15,000 = ₹25,000. raw = 0.85 × 25,000 = ₹21,250. capped = min(21,250, 25,000) = ₹21,250. days used = 2, days left = 3, deadline 17 Jan 2027. Output: **₹21,250** — the same figure RBI prints in its own illustration 1.

**Four further checks the page runs on load:** gross ₹30,000, no recovery → 85% = ₹25,500 → capped **₹25,000**; reported on day 6 → **₹0**; gross ₹60,000 → **₹0** (above the ceiling); net ₹29,412 → 85% = ₹25,000.20 → capped **₹25,000**.

## 5. Copy blocks

**Headline (H1):** The 85% clock — and the five days you have to start it

**Subhead:** From 1 January 2027, the Reserve Bank pays 85% of your net loss, capped at ₹25,000, once in your lifetime, when a fraudulent electronic banking transaction of up to ₹50,000 hits you — but only if you report it to your bank and on the National Cyber Crime Reporting Portal or helpline 1930 within five calendar days. Type the amount and the two dates. The page does the arithmetic and counts the days.

**The quotable line:** *85% of the net loss, capped at ₹25,000, once in a lifetime — and the clock starts the day the money leaves, not the day you notice.*

**The second quotable line:** *The ₹25,000 cap starts biting at a net loss of ₹29,411.77. Above that, a ₹50,000 loss and a ₹30,000 loss pay the same ₹25,000.*

**Call to action (in-page):** "Check your own dates → the calculator is at the top of this page. It runs in your browser and sends nothing."

**Call to action (footer, skmtools money page):** "Want the same arithmetic run on your business's payment stack? The SKM Studio visibility audit is free and takes four minutes."

**Caveat line:** "The page computes the formula in para 76T. It cannot tell you whether your bank will establish your loss as bona fide, whether the transaction falls in a covered category, or whether your account is affected. Never treat the figure as an approved claim."

## 6. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome):**
`RBI fraud compensation 2027: 85% back, capped at ₹25,000 | 5-day clock` (71 chars — trim to `RBI fraud compensation 2027: 85% back, capped at ₹25,000` for the ≤60-char SERP slot; keep the clock phrase in the H1)

**Meta description (155 chars):**
`From 1 Jan 2027 the RBI pays 85% of your net loss, capped at ₹25,000, once in a lifetime — if you report it within 5 days. Enter the dates.` (145 chars)

**URL:** `/rbi-85-percent-clock/`

**Compact keywords (purchase-intent, in the searcher's own words):**
| Keyword | Demand evidence | Source |
|---|---|---|
| rbi digital fraud compensation 25000 | No search-volume figure obtained this run. Nearest portfolio evidence: banksnearme "banks nearby" 144 impressions | Search Console, 1 Nov – 2 Dec 2026 (portfolio note, 5 Dec 2026) |
| upi fraud compensation 85 percent | No volume source obtained | — |
| report cyber fraud within 5 days | No volume source obtained | — |
| money debited but not credited refund | No volume source obtained | — |
| failed upi transaction reversal time | No volume source obtained | — |
| how to complain upi fraud 1930 | No volume source obtained | — |

No third-party volume estimate is claimed on this page. If Data Collector pulls one, label it a third-party estimate with the tool and the date.

**Heading map:** H1 once; H2 for "The calculator", "How the arithmetic works", "Every number on this page, with its date", "The five dates that decide it", "Questions people ask". No H2 without a number or a date in it.

## 7. Schema markup (JSON-LD, drop the noindex and add on promote)

```json
[
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "The 85% clock — RBI fraud compensation calculator",
    "url": "https://skmtools.pages.dev/rbi-85-percent-clock/",
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "Any browser",
    "isAccessibleForFree": true,
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
    "description": "Computes the compensation under para 76T of RBI's Third Amendment Directions, 2026: 85% of the net loss, capped at ₹25,000, for a fraudulent electronic banking transaction of up to ₹50,000, and the days left in the five-calendar-day reporting window.",
    "citation": "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13543"
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Is the ₹25,000 a refund?", "acceptedAnswer": { "@type": "Answer", "text": "No. It is compensation for part of a loss the bank has established as bona fide under para 76N. Where the bank was negligent (76L) or a third-party breach was reported within five days (76M), liability is zero and the transaction is reversed instead." } },
      { "@type": "Question", "name": "What happens on day 6?", "acceptedAnswer": { "@type": "Answer", "text": "The compensation in para 76T is not available. In a third-party breach reported after five calendar days, the customer's liability is decided by the bank's policy (76M)." } },
      { "@type": "Question", "name": "Why is a ₹60,000 loss not in the calculator?", "acceptedAnswer": { "@type": "Answer", "text": "Because the scheme covers a gross loss of up to ₹50,000 (para 76T(1)). Above that ceiling this compensation does not apply, though the rest of the directions still govern the complaint." } },
      { "@type": "Question", "name": "From when does the rule apply?", "acceptedAnswer": { "@type": "Answer", "text": "Electronic banking transactions undertaken on or after 1 January 2027, with compensation payable for losses occurring up to one year from that date (paras 3(2) and 76U)." } }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "SKM Tools", "item": "https://skmtools.pages.dev/" },
      { "@type": "ListItem", "position": 2, "name": "RBI 85% clock", "item": "https://skmtools.pages.dev/rbi-85-percent-clock/" }
    ]
  }
]
```

## 8. Internal links (in the body, not a footer rail)

| Link to | Anchor text | Where it sits |
|---|---|---|
| skmtools business-visibility audit lead form | "the free four-minute visibility audit" | Caveat box + footer CTA (the money page) |
| `rbi-fraud-compensation` (19 Dec build) | "which of the four routes you are on, and who funds the payout" | "Why this page and not an article" block |
| `rbi-failed-payment-compensation-clock` | "₹100 a day when a failed payment is reversed late" | FAQ, under the day-6 answer |
| `bank-alert-liability-clock` | "the liability clock on a bank SMS alert" | FAQ, under "what happens on day 6" |
| banksnearme city pages | "the branch you will file the complaint at" | Verdict panel, after the ₹ figure |
| NCRP / helpline 1930 reference | "the National Cyber Crime Reporting Portal" | Gate 3 of the gate list |

## 9. Named outreach list

| Who | Why they would care | What to send |
|---|---|---|
| **Mint Money** (personal finance desk) | Reported the RBI directions on 31 Oct 2026 and the SBI outage on 29 Dec 2026; the desk covers implementation, not announcements | The five-day strip as an image, plus the ₹29,411.77 cap threshold — the one number nobody has printed |
| **CNBC-TV18 personal finance** | Ran the compensation explainer on 17 Dec 2026 | The calculator as the tool the article links to |
| **Medianama** | Covered the final amendment directions on 25 Jun 2026 with the paragraphs quoted | The weight table; they will check the paragraph numbers |
| **Moneycontrol** | Strongest distribution for a calculator-shaped story in this niche | The default sample run (₹40,000 → ₹21,250) as a graphic |
| **The Hindu business desk** | Broke the SBI restoration story on 29 Dec 2026 | The "day 6 pays nothing" gate, as a one-line fact |
| **ET Wealth** | Runs the January "new rules" round-up every year; the directions start 1 Jan 2027 | The five-date timeline |
| **r/IndiaInvestments, r/personalfinanceindia** | Where "bank refused my claim" threads live through January | The gate list as a comment, not a link drop |
| **Consumer VOICE / Mumbai Grahak Panchayat newsletters** | Consumer-body newsletters that quote a rule and a date | The caveat box wording, so they can reprint it safely |
| **District cyber-cell handles on X** | Several run January awareness threads | The five-day strip, as a card |
| **IIBF (banker-facing)** | Their audience answers these claims at the counter | The self-check line — a banker can verify the arithmetic |

No outlet is offered an exclusive. The page is free, un-gated and quotable — that is the link condition.

## 10. The money layer

- **Primary money page:** the skmtools business-visibility audit lead form (skmtools is the portfolio's calculator host). Click path: hero figure → verdict panel → "the free four-minute visibility audit".
- **Secondary:** banksnearme city pages — "the branch you will file the complaint at".
- **Gating:** none. A gated calculator earns nothing on a page whose value is being citable. Email capture sits after the result, optional.
- **Two adjacent paid products:** a ₹499 "fraud claim pack" (the Annex II(1) application pre-filled, the escalation letter to the RBI Integrated Ombudsman, a dated checklist), and a quarterly "who actually pays under 76T" table sold to the same outlets.
- **Three follow-ups that keep the page alive:** (1) a first-30-days tracker — claims filed and paid, from RBI and press reports, refreshed monthly through 2027; (2) an annual refresh when RBI amends; (3) a comparison page against the pre-2027 zero-liability framework, which is what most people still believe applies.

## 11. Risk line

Arithmetic on a published RBI rule, never legal advice. The page must state that the bank has to establish the loss is bona fide and within the covered categories, and that it is not an automatic refund. Never write "you will get ₹25,000". Attribute the framework to RBI with the date. Do not describe the SBI outage as a cyberattack — SBI called it a technical issue (Mint, 29 Dec 2026); the reports do not establish a cyber cause. No figure on the page without a paragraph or a dated publication.

## 12. Handoff

- **Data Collector:** nothing blocking — the rule is public and complete. Optional: the first-month claim numbers when RBI publishes them, for the tracker follow-up; and one search-volume estimate, labelled third-party, for the six compact keywords.
- **Design:** the prototype's look is copied to `designs/layouts/rbi-85-percent-clock/`. The visual is done; what is left is the skmtools shell around it.
- **Dev:** publish at `/rbi-85-percent-clock/` on skmtools, drop the noindex meta, add the three JSON-LD blocks above, put the URL in the sitemap and llms.txt, wire the six internal links, and set a cron for 1 January 2027 to flip the copy from future tense to present.
- **Order:** Dev (publish) → Design (shell) → Data Collector (optional numbers). Nothing is blocked on Data Collector.
