# Build spec — Surya Ghar Archive Clock

**Concept:** PM Surya Ghar stopped taking applications — the queue nobody in the portfolio can track (NEW NICHE: rooftop solar)
**Slug:** `surya-ghar-archive-clock` · **Build type:** `tools` (a calculator)
**Tier:** T1 · **Score:** 40/45 · **Verdict:** BUILD NEXT
**Built:** 20 December 2026 · **Publish by:** 23 December 2026 · **Hard stop:** 31 March 2027 (the 1 crore target date)
**Source trend:** MNRE press release, PIB, 18 December 2026 — <https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351419>
**Notion card:** <https://app.notion.com/p/43ad732a925f813abd4feac181172dd8>
**Prototype:** `index.html` · **Draft:** `draft.md`

---

## 1. What this page is, and what it deliberately is not

It is a **date calculator on a published rule**. MNRE's Office Memorandum of 23 November 2026 sets two archiving conditions — fifteen days from submission without a vendor, forty-five days from vendor selection without an installation. The page takes two or three dates and returns the day an application becomes archivable, the days remaining, and which announced round catches it.

It is **not** a scheme-status page. An earlier card in the same trend (`18-december-surya-ghar-applications-stopped`, score 27, WEAK, revival 4) was killed on exactly this point: a status page is a daily-verification liability on a portal that changes without notice. Its own fix line said *"start with the subsidy-slab and payback calculator, which is arithmetic and does not expire, and never with the scheme status, which does."* This build is that fix applied to the sharper rule: the archiving clock, which is arithmetic, is dated, and does not need re-checking every morning.

**What the page must never print:** a reopening date, a slot count, a subsidy amount, or the word "closed" as its own claim. The status belongs to MNRE and is reported as theirs.

## 2. The forced-connection sentence

> This works because **skmtools** exists to be a free browser tool that prints its own arithmetic, and this page is arithmetic on a rule MNRE has already published.

One sentence, no strain. The card's own type is "New niche", and the niche is new — but the *host surface* is not: skmtools is the portfolio's tool surface and the only property that can carry a household calculator without pretending to be a solar site. `electricityofficernearme` was rejected as a host: it is a discom-office finder, and a subsidy clock on it would be a different site wearing the wrong name.

## 3. Page structure, section by section

| # | Section | What it does | Why it is in this order |
|---|---|---|---|
| 1 | Masthead | Kicker names the rule and its date; H1 is the searcher's own question, with `archived` in the accent colour; four chips state the boundaries (arithmetic only, no status, no reopening date, works offline) | The reader arrives anxious and needs to know in four seconds that this page will not waste their time on scheme politics |
| 2 | The docket (left) | Submission date, vendor-selected toggle, vendor date (revealed only when needed), count-from date, four one-tap worked examples | Two fields visible, a third only if it applies — the form never asks for a date that cannot change the answer |
| 3 | Computed result (right) | Verdict word, the archive date as the headline sentence, three KPIs, a grace-used bar with its arithmetic spelled out | The answer arrives before any explanation. The bar is the shareable image |
| 4 | The rule | Two lanes, 15 and 45, side by side, plus the note that one replaces the other | Explains the verdict without re-asking the reader to trust it |
| 5 | The queue | Ten-row table: eight stated figures with publication and date, two derived figures tagged `derived` | This is the citation table. A journalist needs the numbers in one screen |
| 6 | Method | The full formula as monospace text, with the weight table | A page that shows its arithmetic is the page that gets cited instead of paraphrased |
| 7 | Self-test | Four worked examples re-computed on every page load, PASS/FAIL | Makes the page auditable instead of trusted |
| 8 | FAQ | Four `<details>` blocks, one per real question | Feeds FAQPage schema; catches long-tail queries |
| 9 | Sources | Three sources, each with publication and date | Every number above is traceable in one click |

## 4. The data table

Columns: `Figure | Value | Source and date | Kind`. `Kind` is `stated` or `derived`, and a derived row must show its arithmetic in the source cell.

| Figure | Value | Source and date | Kind |
|---|---|---|---|
| Households targeted by 31 March 2027 | 1,00,00,000 | MNRE press release, PIB, 18 Dec 2026 | stated |
| Active non-ULA applications | 72,00,000 | MNRE press release, PIB, 18 Dec 2026 | stated |
| Households sanctioned under the ULA model | 28,00,000 | MNRE press release, PIB, 18 Dec 2026 | stated |
| New non-ULA applications being accepted | none | MNRE press release, PIB, 18 Dec 2026 | stated |
| Rooftop installations facilitated, as of 17 Dec 2026 | 62,90,000 | The Hindu, 18 Dec 2026 | stated |
| Applications showing on the dashboard | 93,00,000+ | The Hindu, 18 Dec 2026 | stated |
| Archiving grace, no vendor named | 15 days | Office Memorandum 23 Nov 2026, via Livemint 19 Dec 2026 | stated |
| Archiving grace, vendor named | 45 days | Office Memorandum 23 Nov 2026, via Livemint 19 Dec 2026 | stated |
| 72 lakh + 28 lakh | 1,00,00,000 | This page's addition of rows 2 and 3 | **derived** |
| Applications not yet installed | 30,10,000 | This page's subtraction: 93,00,000 − 62,90,000 | **derived** |

**Not in the table, on purpose:** search volume for the target phrases. No named volume source was obtained, so no figure is printed. A blank is honest; an invented number is not.

**Data the Data Collector still owes:** the four scheduled archiving rounds after 30 December 2026 (if MNRE names any), and the state-wise count of files each round caught — the second is the number a journalist would actually ask for, and it is not published.

## 5. Copy blocks

**Headline (H1)**
> Will your PM Surya Ghar application be archived?

**Subhead**
> Two dates decide it: fifteen days after you submitted without naming a vendor, or forty-five days after you named one without the installation finishing. Enter your dates and this page computes the day your application becomes archivable, how many days are left, and which of the announced rounds catches it.

**The quotable line** (the one a journalist lifts)
> Under MNRE's 23 November 2026 memorandum, an application becomes archivable fifteen days after submission if no vendor is named — or forty-five days after a vendor is named if the installation is not done. Naming a vendor does not extend the fifteen days; it replaces them with forty-five measured from the selection date.

**Second quotable line** (the derived figure)
> 72 lakh active non-ULA applications plus 28 lakh sanctioned under the ULA model is exactly the 1 crore target — and 93 lakh applications against 62.9 lakh installations leaves 30.1 lakh not yet installed.

**Call to action** (one, and it is not a sale)
> Check your own two dates before the next round. The page stores nothing and sends nothing.

**Boundary line** (must appear near the CTA)
> This page does not tell you whether the scheme is open, when slots return, or what the subsidy is. Those are MNRE's to publish, and the portal is the only place to read them.

## 6. SEO

**Title (formula: Target Keyword | Benefit or Searcher's Outcome)**
```
PM Surya Ghar application archived | Check your 15 and 45-day clock
```

**Meta description** (157 characters)
```
Enter two dates and see when your PM Surya Ghar application becomes archivable under MNRE's 15-day and 45-day rule — plus the round that catches it.
```

**H1:** `Will your PM Surya Ghar application be archived?`
**URL:** `https://skmtools…/tools/surya-ghar-archive-clock/`

**Compact keywords targeted** (no volume figure is claimed for any of them; none was sourced)

| Phrase | Intent | Why this page matches it |
|---|---|---|
| pm surya ghar application archived | informational, urgent | The H1 is the phrase |
| surya ghar 15 days vendor selection | rule lookup | Lane one, stated as a rule with its date |
| surya ghar 45 days installation rule | rule lookup | Lane two |
| pm surya ghar application status 2026 | status check | The calculator answers the part of it that is arithmetic, and names what it will not answer |
| pm surya ghar new application 2026 | re-application intent | FAQ 3 answers it without inventing a date |
| surya ghar application date lost | consequence lookup | FAQ 2 and the archiving note |

**Schema markup** — `WebApplication` + `FAQPage` + `BreadcrumbList`, all on the same page:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "PM Surya Ghar Archive Clock",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any browser",
      "description": "Computes the date a PM Surya Ghar application becomes archivable under MNRE's Office Memorandum of 23 November 2026, using the 15-day and 45-day rules.",
      "featureList": "Archive date, days remaining, grace used, next scheduled archiving round",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "datePublished": "2026-12-20",
      "dateModified": "2026-12-20",
      "citation": [
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351419"
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Does a selected vendor reset the fifteen days?",
          "acceptedAnswer": { "@type": "Answer", "text": "It replaces them. Once a vendor is named, the applicable condition in MNRE's Office Memorandum of 23 November 2026 is the 45-day installation clock measured from the selection date, not the 15-day unmatched clock." } },
        { "@type": "Question", "name": "Is my application gone if it is archived?",
          "acceptedAnswer": { "@type": "Answer", "text": "The one consequence stated in the memorandum is that an archived applicant loses the original application date. Whether a file can be revived is not asserted here." } },
        { "@type": "Question", "name": "When do new PM Surya Ghar applications open again?",
          "acceptedAnswer": { "@type": "Answer", "text": "No confirmed reopening date exists in the public record this page was built from, dated 18 and 19 December 2026. MNRE's reported position is that slots will be notified on the national portal." } },
        { "@type": "Question", "name": "Why does the calculator ask for a count-from date?",
          "acceptedAnswer": { "@type": "Answer", "text": "Because the answer changes as the calendar moves. Setting it to 30 December 2026 shows which files the last scheduled round of the year would catch; setting it to today shows where an application stands now." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Tools", "item": "https://skmtools.pages.dev/" },
        { "@type": "ListItem", "position": 2, "name": "PM Surya Ghar archive clock", "item": "https://skmtools.pages.dev/tools/surya-ghar-archive-clock/" }
      ]
    }
  ]
}
```

## 7. Internal links (and the honest state of the money page)

| Link | Anchor | Why |
|---|---|---|
| skmtools audit enquiry | "what else is worth checking on your own paperwork" | The only conversion the portfolio actually owns |
| skmtools `/ai-visibility-check/` | "free tools that print their arithmetic" | Same premise, different question; keeps a session alive |
| SKM-Studio | "India-first data products and free browser tools" | Brand surface for a household audience |
| **Not linked** | installer lead-gen | There is no solar surface, no installer relationship and no way to verify a lead. The card says so itself. Do not pretend otherwise |

**Money layer, stated plainly.** This build earns links and an email list, not leads. Two adjacent offers that would work if the audience is ever wanted: (1) a slot-notification alert by email, gated at the alert and not at the calculator; (2) a paid "installer comparison" table only once installers are verifiable. Follow-ups that keep the page alive after the archiving rounds end: refresh the round dates when MNRE names new ones; add a second tab for the subsidy-slab arithmetic the killed card asked for.

## 8. Outreach list — named, with the reason each would care

| Who | Why them, specifically | The one sentence to send |
|---|---|---|
| **Livemint** (broke the archiving rule, 19 Dec 2026) | They reported the rule and the round dates; a calculator that turns the rule into a per-household date is the natural follow-up asset for their piece | "We built the 15/45-day clock your 19 December story describes, so a reader can see which round catches their own file." |
| **The Hindu** data desk (62.9 lakh vs 93 lakh, 18 Dec 2026) | They published the gap between applications and installations; the derived 30.1 lakh is their number, restated | "Your 62.9 lakh against 93 lakh leaves 30.1 lakh not yet installed — we made that subtraction a table row anyone can check." |
| **Mercom India** | Trade publication that covers rooftop solar policy weekly and cites calculators | "A dated, arithmetic-only clock on the November archiving memorandum — no scheme-status claim." |
| **PV Magazine India** | Runs policy explainers with data tables; would use the two-lane rule table | "The two archiving lanes, with the rule's date and the round dates, in one table." |
| **Mongabay India** | Covers rooftop solar adoption and household-level impact | "Household-level consequence of the archiving rule, computed rather than asserted." |
| **Down To Earth** | Policy-and-people beat; will want the household view, not the market view | "What the 45-day clock means for a household that has already paid a vendor." |
| **JMK Research** | Publishes rooftop solar capacity and installation analysis; the 62.9 lakh figure is in their lane | "Cross-check our derived 30.1 lakh against your installation series." |
| **Carbon Copy** | Climate newsletter that links tools over takes | "A free offline calculator, no signup, no scheme-status claim." |

Send in that order. The first two are the only ones where the asset answers a question their own copy raised.

## 9. Risk line

No confirmed reopening date exists. Never print a reopening date, a slot count or a subsidy amount the portal has not published. State the 15-day and 45-day rules as MNRE's Office Memorandum of 23 November 2026, with the date. Never claim a household has lost money. Archiving is reported as a condition being met, never as a fact about an individual file. No investment commentary on module makers. No subsidy-eligibility advice.

## 10. Handoff

| Job | Agent | Why |
|---|---|---|
| Confirm the next archiving rounds after 30 Dec 2026, and whether any round has published a count of files archived | **Data Collector** | The page's `next_round` field currently ends at 30 Dec 2026 and says so; one sourced date extends it |
| Carry the palette and the grace bar into the skmtools build | **Design** | The grace bar is the shareable element; it should not be re-invented |
| Rebuild in skmtools' own stack at `/tools/surya-ghar-archive-clock/`, add the JSON-LD, add to sitemap | **Dev** | The hub file is a specification, not the production artefact |
