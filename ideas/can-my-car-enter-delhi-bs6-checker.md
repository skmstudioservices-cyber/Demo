# Can my car enter Delhi? — the BS-IV / BS-VI border rule checker

**Verdict given:** PARK · **Notion score:** 31/45 · **Revival score:** 6/10
**Tier:** T2 · **Type:** New niche · **Pipeline status:** Draft · **Window when proposed:** 62 days

## Where it would live

NEW NICHE — there is no vehicle, RTO or auto-buying property in the portfolio. The only near fit is cngpumpsnearme, and that site already carries four CNG cards, so this would become a section of one of them rather than a page.

## What it is

From 1 November 2026 to 31 January 2027, a car registered outside Delhi that does not meet BS-VI cannot enter the capital. BS-IV and older petrol and diesel are covered; CNG, electric and specified emergency vehicles are exempt (India Today, 4 November 2026). Half the drivers crossing the border do not know which side of that line their own car is on. The page would take a registration year, a fuel type and a registration state, and return one line: allowed, not allowed, or exempt.

## How to build it

One form, three inputs, one answer, plus a table of the border posts and what is checked at each. The logic is trivial. The content is not — it has to be built from the notification, not from news copy.

**Effort:** about 4 hours once the notification is in hand.

## How it makes money

None directly. The only natural route is CNG retrofit lead gen, which cngpumpsnearme already monetises through four other cards.

## Pros

- The search is real and the answer is binary — the best shape for a snippet
- The behaviour behind it is measurable: CNG conversion enquiries rose up to 50% in Noida, Ghaziabad and Gurugram because of this rule (India Today, 4 November 2026)
- Cheap to build and cheap to keep current, because the rule has an end date

## Cons

- No host site, and the one adjacent site is already crowded
- The rule expires on 31 January 2027 and may be re-issued with different terms
- Enforcement varies by border post, so a clean binary answer can be wrong in practice
- A wrong "you can enter" answer causes a real fine for a real person

## The fix — what would make it worth building

Do not build it as a page. Build it as a **section inside the existing CNG price-ladder card** — one panel, "is your car allowed in?", with the retrofit lead gen underneath. That uses the traffic the CNG cards already have and needs no new property.

## As a reusable asset

If this never becomes a page, it can still ship as a small free tool or reference table — the kind of thing someone uses once, then browses the rest of the library from. That is worth more than a dead card: a free tool earns the visit, the visit earns the signup, the signup earns the conversion later.

**Reusable as:** a three-input eligibility checker embedded in the CNG price-ladder card, plus a border-post reference table

**Revisit after:** 2027-11-01 — the rule is seasonal. If it returns for winter 2027-28 with a published notification, and a vehicle property exists by then, build it as a page.

## Carried from the Notion card

- **Compact keywords:** can bs4 car enter delhi · delhi vehicle entry rules 2026 · bs4 ban delhi date · delhi border vehicle checking · is my car allowed in delhi (demand evidence: no named-source volume figure obtained; behavioural evidence is the 50% jump in CNG conversion enquiries, India Today, 4 Nov 2026)
- **Data needed:** the notification itself — restriction 1 Nov 2026 to 31 Jan 2027, non-Delhi BS-IV and older barred, CNG/EV/emergency exempt (India Today, 4 Nov 2026). Missing and blocking: the gazette or transport-department order, the full exemption list, and border-post enforcement practice.
- **Risk line:** Medium. Enforcement changes by order and by post, and a wrong "you can enter" causes real harm. Publish only from the notification text and date-stamp the answer.
- **Source trend:** https://www.indiatoday.in/cities/delhi/story/delhi-vehicle-curbs-drive-cng-conversion-rush-across-ncr-demand-jumps-fifty-per-cent-3032178-2026-11-04
- **Notion card:** https://app.notion.com/p/428d732a925f8119bbeccb5b3f377937

---
*Part of the parked-idea library. Nothing here is a decision to build — it is the reasoning kept so the idea can be picked up, re-scored or killed with evidence. See `ideas/README.md`.*
