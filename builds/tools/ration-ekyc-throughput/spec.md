# Build spec — Ration e-KYC shop throughput check

**Concept:** Karnataka ration card e-KYC closes 30 November — the fair-price-shop finder
**Notion card:** https://app.notion.com/p/425d732a925f81f6b971fb9e7188031b
**Target site:** rationcardofficernearme
**Target path:** `/karnataka-ration-card-ekyc-deadline-30-november/`
**Tier:** T2 (future-dated, date known) · **Window:** 2 days (29–30 Nov 2026) · **Score:** 41/45
**Source trend:** https://www.daijiworld.com/news/newsDisplay?newsID=1334970 (11 Nov 2026)

## The one-sentence forced connection

rationcardofficernearme is the only site in the portfolio whose entire promise is "find the ration office or fair price shop near you", so a deadline that sends lakhs of people to a counter is the exact moment its audience needs it.

## What the page is

A deadline tool, not a news post. Three jobs in this order:

1. **Say how long is left** — one number, computed from the device clock against 30 November 2026.
2. **Answer "will my district get through the queue"** — the calculator: pending beneficiaries ÷ (shops × days left), compared with what one counter can physically do.
3. **Send the reader to the nearest shop or office** — the map money page, and the app route for anyone the arithmetic says will not make it.

The asset nobody else has is the arithmetic. Every outlet has reported the date. Nobody has published "Udupi needs 490 verifications per shop per day against a capacity of 300".

## Page structure, section by section

| # | Section | Content | Job |
|---|---|---|---|
| 1 | Masthead | Kicker "Karnataka · PDS e-KYC · deadline 30 Nov 2026"; H1 "Two days. 20,532 shops. Can your district finish?"; dek with the calculator promise | Stop the scroll with three numbers |
| 2 | Clock band | Days left (live), the department's no-extension quote attributed to Daijiworld 11 Nov 2026 | Urgency, sourced |
| 3 | Calculator | District select (36 rows, shop counts prefilled), pending input, shops, days, minutes per person, hours open; four result tiles; capacity bar; verdict paragraph; 296-tick shop strip; collapsible arithmetic | The linkable asset |
| 4 | National bar | 71.52 crore of 78.65 crore = 91% (PIB, 12 Nov 2026), with both denominators stated | Context, and the quota of "big number" |
| 5 | District table | Shops and e-PoS shops per district (live ahara report), with the pending figure where a district office has published one | The reference table people bookmark |
| 6 | What this page will not say | No ration is cancelled for Aadhaar failure; attributed to the UP Additional Commissioner (Supply) via ETV Bharat, 14 Oct 2026 | Brand safety, in-page |
| 7 | If you will not make it | Anna Seve app steps, papers to carry, Karnataka One/Grama One, helpline 1967 | Action |
| 8 | Sources | Every number with its outlet and date | Trust |
| 9 | Money block | Nearest fair price shop / ration office map, district pages | Conversion |

## Data table (columns and sources)

| Column | Where it comes from | Date | Note |
|---|---|---|---|
| Deadline = 30 Nov 2026 | Daijiworld, "Karnataka extends APL, BPL ration card e-KYC deadline to Nov 30" | 11 Nov 2026 | Department: no further extension |
| Deadline history (30 Sep → 20 Oct → 10 Nov → 30 Nov) | dishalu.in, updated | 13 Nov 2026 | Shows the deadline has moved three times; useful for the "do not wait" argument |
| Fair price shops per district (36 rows, total 20,532) | ahara.karnataka.gov.in, `stat_fps_attendance_rpt.aspx` | read 29 Nov 2026 | State's own live report |
| Shops with e-PoS per district (20,493) | same report | read 29 Nov 2026 | A shop without e-PoS cannot do e-KYC |
| Udupi pending = 2,42,496 + 47,680 = 2,90,176 | Vartha Bharati, Udupi | 22 Nov 2026 | Two cohorts, summed; say so |
| Dakshina Kannada + Udupi pending > 1.24 lakh | Udayavani | 17 Nov 2026 | Not split by district; shown as a note, not a number |
| State pending ≈ 39 lakh | Daijiworld | 11 Nov 2026 | Prefills the "whole state" preset |
| Shops open 06:00–22:00; helpline 1967 | The Hindu | 24 Jul 2026 | Justifies the 10-hour capacity default |
| 71.52 crore e-KYC of 78.65 crore (91%) as on 30 Sep 2026 | PIB, "One Nation, One Ration Card" | 12 Nov 2026 | Also 76.97 crore Aadhaar-seeded = 92.9% |
| Anna Seve in all 31 districts; e-KYC every 5 years | Asianet Newsable | 11 Nov 2026 | Method detail |
| 2 minutes per person | **Our assumption, labelled as ours** | — | Editable in the form |

**Do not add** a per-district pending figure that no district office has published. The empty cells are the honest state of the data and are labelled as such in the table.

## The arithmetic (as implemented)

```
R    = P / (S × D)        people each shop must verify per working day
C    = (60 / t) × H       people one counter can take per day
load = R / C
days_needed = P / (S × C)
app_share   = max(0, 1 − C / R)
```

Weights: P, S and D each divide (weight 1). t is inverse (halving it doubles C). H is linear in C.

Bands: load ≤ 60% green "feasible"; 60–100% amber "feasible only if nothing goes wrong"; > 100% rust "the counters cannot absorb this queue".

**Sample run:** P = 2,90,176, S = 296, D = 2, t = 2 min, H = 10 h
→ R = 2,90,176 ÷ 592 = **490.16 → 490 per shop per day**
→ C = 30 × 10 = **300**
→ load = 490.16 ÷ 300 = **163%**
→ days needed = 2,90,176 ÷ 88,800 = **3.27 days** against 2 → short by 1.27
→ app share = 1 − 300 ÷ 490.16 = **38.8% → 39%** must verify off-counter

## Copy blocks

**SEO title (formula: Target Keyword | Benefit or Searcher's Outcome)**
`Ration Card e-KYC Last Date 30 November | Check If Your District Can Finish`

**Meta description (152 chars)**
`Karnataka's ration card e-KYC closes 30 November 2026. Enter your district and see how many verifications each fair price shop must do per day.`

**H1**
`Two days. 20,532 shops. Can your district finish?`

**Sub-headline**
Karnataka moved the ration-card e-KYC deadline to 30 November and says it will not move again. Here is what that deadline actually asks of one fair price shop.

**The quotable line (for journalists and AI answers)**
> Udupi's 2,90,176 pending beneficiaries would need 490 e-KYC verifications per fair price shop per day to finish by 30 November. One counter, at two minutes a person over ten open hours, can take 300. The queue needs 3.3 days and has 2.

**Call to action (primary)**
Find the fair price shop that serves your card →

**Call to action (secondary, for the over-capacity reader)**
Not going to make the counter? Do it on the Anna Seve app tonight — here is the four-step route.

**Call to action (money)**
Ration office near me: district-wise addresses, timings and the 1967 helpline →

## Schema markup

- `FAQPage` with the six questions in the draft's FAQ block.
- `HowTo` for the Anna Seve route (4 steps, no tool, no cost).
- `Dataset` is tempting for the district table but the shop counts are read from a live government report, so use `Table` inside the article body and a `citation` pointing at ahara.karnataka.gov.in instead of claiming a published dataset.
- `Article` wrapper with `datePublished`, `dateModified`, `about` → `GovernmentScheme` "e-KYC under NFSA".

## Internal links (money path)

1. `/karnataka-ration-card-ekyc-deadline-30-november/` → **ration office near me** (district hub) — every district row links to its district page.
2. District hub → **fair price shop map** filtered to that district.
3. Inline: **Aadhaar centre near me** for the Aadhaar-mobile-link step that blocks most e-KYC failures.
4. Inline: **post office near me** as the fallback where a Grama One centre is closed.
5. Footer of the tool: **all states e-KYC deadline board** (parked idea, `ideas/ration-ekyc-state-deadline-board.md`).

## Named outreach list

| Who | Why they would cite it | What to send |
|---|---|---|
| Daijiworld (Bengaluru desk) | Broke the extension; the throughput number is their story continued | The Udupi arithmetic, one paragraph, no ask |
| Vartha Bharati (Udupi) | Published the 2,90,176 figure this page turns into a verdict | "Your 22 November number implies 490 a day per shop" |
| Udayavani (Karnataka) | Running the DK/Udupi pending count | District table offer |
| The Hindu, Karnataka bureau (Darshan Devaiah B. P.) | Wrote the e-PoS automation piece; the calculator quantifies it | The capacity-versus-queue comparison |
| Deccan Herald, Bengaluru | Statewide PDS coverage | Same |
| Prajavani / Vijaya Karnataka (Kannada) | Largest reach with the actual audience; needs a Kannada version of the tool | Offer translated copy, not a link request |
| r/bangalore, r/karnataka, r/IndiaSpeaks | People asking "is the 30 Nov deadline real" | Answer the question in-thread, link the tool only where it adds the number |
| Local PDS/dealer associations (Karnataka Ration Dealers' Association, via the 22,000-distributor figure reported 23 Nov) | Dealers need the queue number to argue for staff | One-page PDF of the district table |
| Anna Bhagya / PDS watchers on X (state food-security researchers) | They track completion rates | The calculator plus the source list |

## Build and window

- Effort: 4 hours. Window: 2 days. Publish by **30 Nov 2026 10:00 IST**; hard stop 2 Dec 2026, after which the page becomes an archive and the clock should read "window closed".
- After the deadline the same page survives as the template for every other state's deadline (see the parked idea).
