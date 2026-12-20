# Build spec — CM-KAMAL step checker

**Slug:** `cm-kamal-step-checker` · **Type:** tools · **Tier:** T0 (breaking, 20 Dec 2026) · **Score:** 38/45 · **Verdict:** SHIP NOW
**Target site:** digipincode-india · **Target path:** `/cm-kamal-yojana/step-checker/`
**Publish by:** 2026-12-21 · **Hard stop:** 2027-01-15 (after the second instalment window the page becomes a reference, not a clock)
**Source trend:** [Hindi Webdunia, 19 Dec 2026 — CM-KAMAL portal warnings and CSC centres](https://hindi.webdunia.com/regional-hindi-news/cm-kamal-yojana-cm-yogi-warning-action-csc-centers-sealed-up-126121900057_1.html) · refreshed 20 Dec 2026 by [Moneycontrol Hindi on the moved instalment date](https://hindi.moneycontrol.com/india/cm-kamal-yojana-first-instalment-10000-pm-modi-varanasi-22-december-know-how-to-apply-article-2489693.html)

## The one-line pitch

A woman has filled the UP CM-KAMAL form and does not know whether it went through. This page takes six ticks and tells her which of the five gates is holding it, what clears that gate, and how many days are left before the first instalment moves.

## Why it is a linkable asset

Every competitor page is a "how to apply" walkthrough written before 15 December. None of them answers the question people actually type after they have applied — *why has my form not gone through*. The asset is a diagnostic, not a guide, and it prints its own weights so a reader can audit it.

## Page structure

| # | Section | Job |
|---|---|---|
| 1 | Header with kicker (`CM-KAMAL · step checker · date · 5 gates`) and H1 | Says the date and the question in one screen |
| 2 | Two-column instrument: 360px form left, result panel right | The tool. Inputs: age on 1 Jan 2027, six gate checkboxes, six hard-stop checkboxes |
| 3 | Result panel: readiness score /100, six-segment weighted bar, status badge, hard-stop box, verdict headline, "do this next" | The answer, in that order, so a phone reader sees the number before the explanation |
| 4 | Three KPI cells: days to 22 Dec, application window, money at stake | Keeps the clock visible while the reader fixes the form |
| 5 | Five-gate table with weights | Makes the model auditable; this is the table a journalist quotes |
| 6 | Dated-facts table (7 rows) | The evidence spine. Each row: date, what happened, publication and date |
| 7 | Method block with the formula in mono | The AI-quotable paragraph |
| 8 | Sources list, six entries, each linked | Trust and E-E-A-T |
| 9 | Warning box: lookalike portals, never enter Aadhaar/OTP elsewhere | Brand safety, and the one genuinely protective line on the page |
| 10 | Self-test block: eight checks recomputed on load, PASS/FAIL | Lets a reader audit the page instead of trusting it |

## The computation

```
readiness  = 25·s1 + 10·s2 + 20·s3 + 15·s4 + 15·s5 + 15·s6      (max 100)
hard_stop  = any(b1..b6) OR age < 18 OR age > 60
status     = BLOCKED if hard_stop, else SUBMITTED at 100, NOT STARTED at 0, IN PROGRESS otherwise
stuck      = lowest-numbered gate with s = 0
days       = 22 Dec 2026 − today
```

Weights, and why: **s1 Aadhaar eKYC 25** — nothing downstream opens without it; **s2 Family ID 10** — auto-fills, so it should never be the blocker; **s3 Voter ID/EPIC 20** — the field that needs a document in hand; **s4 address and work details 15**; **s5 eight self-declarations 15** — blocks on a partial set; **s6 OTP and submit 15** — the only gate that produces an application number. Total 100.

Hard stops are not weighted. They are eligibility, so they override the total rather than subtract from it. The page states this in one sentence so nobody reads a 100/100 BLOCKED result as a bug.

## Data table

| Column | Values used | Source | Date |
|---|---|---|---|
| Age band | 18–60 as on 1 Jan 2027 | Indian Express | 16 Dec 2026 |
| Application window | 14–15 Dec to 21–22 Dec | Indian Express | 16 Dec 2026 |
| Day-1 volume | 1.27 lakh applications, ~64,000 approved | Indian Express | 16 Dec 2026 |
| Three-day volume | 23.8 lakh applications | Mint | 18 Dec 2026 |
| First instalment | Rs 10,000, target 25 Dec, reported moved to 22 Dec at Varanasi, ~1.25 crore women | Mint (18 Dec), Moneycontrol Hindi (20 Dec) | 18–20 Dec 2026 |
| Second instalment | Rs 10,000, linked to loan approval and self-employment plan | Mint, Moneycontrol | 14–18 Dec 2026 |
| Loan | Rs 5–10 lakh, collateral-free, interest-free | Mint | 14 Dec 2026 |
| Five steps | Aadhaar eKYC → Family ID → Voter ID/EPIC → address and work → 8 declarations → OTP | Portal; Mint | 14 Dec 2026 |
| Verification path | BDO (rural), SDM (urban), district committee, DM approval | India TV | 15 Dec 2026 |
| Helper incentive | Rs 25 per form filled | Mint | 14 Dec 2026 |

## Copy blocks

**SEO title (58 chars):** `CM Kamal Yojana status check | Which step your form is stuck at`

**H1:** Which step is your CM-KAMAL form stuck at?

**Subhead:** The UP government opened registration on 15 December and took 23.8 lakh applications in three days (Mint, 18 December 2026). The first Rs 10,000 was due before 25 December; on 20 December, reports said the transfer is now planned for 22 December (Moneycontrol Hindi, 20 December 2026). Tick what you have cleared and this page names the gate holding your form.

**Meta description (152 chars):** First instalment reported moved to 22 December. Tick the five CM-KAMAL steps you have cleared and see which gate is holding your form, the fix, and the days left.

**The quotable line (for journalists and AI answers):**
> The CM-KAMAL form has five gates and only six fields decide whether it moves: Aadhaar eKYC, Family ID, voter ID, address and work details, the eight self-declarations, and the final OTP. On this page they are weighted 25, 10, 20, 15, 15 and 15 out of 100.

**CTA (above the tool):** Tick what you have cleared. Nothing is sent anywhere — the arithmetic runs in your browser.

**CTA (below the result):** Stuck at a gate you cannot clear yourself? The nearest Aadhaar centre or Jan Seva Kendra is usually the fix, not a re-typed form.

## Schema

`WebApplication` (name, applicationCategory `UtilityApplication`, offers price 0) + `HowTo` with five `HowToStep` entries mirroring the gates + `FAQPage` with the six Q&A below + `BreadcrumbList` (digipincode → CM-KAMAL → step checker). No `HowTo` rich result is expected any more; it is kept because AI answer engines read the step array cleanly.

## Internal links

1. `/cm-kamal-yojana/` hub on digipincode (parent)
2. Aadhaar centre near me — `aadhaarcenternearme` — for the Aadhaar-linked mobile fix, which is the single most common hard stop
3. Pincode page for the reader's district — digipincode, `/{pincode}/` — carries the block and tehsil names they need for step 3
4. Ration card officer near me — only if the Family ID route fails; the Family ID is a state record, not a ration card
5. The 1 January 2027 rule-change index on bharatlive — one row, for the DBT and bank-account requirements

## Named outreach list

| Who | Why they would cite it |
|---|---|
| Mint money desk | Wrote the 18 Dec volume story; this page turns their number into a diagnostic |
| Indian Express Lucknow bureau | Wrote the 16 Dec step-by-step; this is the missing "after you applied" half |
| Moneycontrol Hindi | Broke the 22 Dec move on 20 Dec; a checker is the natural follow-up asset |
| Amar Ujala and Hindustan, UP editions | District-level readership, highest concentration of applicants, will embed a free tool |
| Livehindustan | Same audience, faster to pick up a tool than a feature |
| OnlyIAS / StudyIQ current-affairs newsletters | Cover state schemes weekly; a one-line calculator link fits their format |
| r/UttarPradesh and r/india scheme threads | Where the "form rejected" questions actually get asked |
| UP district Telegram and WhatsApp scheme groups | The distribution channel the applicant actually uses; share the URL, never the OTP advice |

## Money layer

Click path: search "cm kamal yojana status" → this page → result panel → "nearest Aadhaar centre" link → aadhaarcenternearme city page (listing enquiry / lead) → digipincode pincode page for the district. Free, no gate: a form behind an email wall on a government-scheme deadline loses the link and the trust. Email capture is offered after the result, for a one-line alert when the second instalment date is announced.

## Risk line

Never state an instalment date the UP government has not announced, and never imply an application guarantees payment. Every date carries its publication and date. The page must say, in the warning box, that it is not the official portal and cannot see an application. No political framing: the scheme is covered as procedure, not as politics.
