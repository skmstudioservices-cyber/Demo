# Build spec — Aadhaar document rule checker

**Concept (Notion):** Marriage certificate, QR birth certificate, no PAN — the December 2026 Aadhaar document rules, sorted by the change you need
**Notion card:** https://app.notion.com/p/433d732a925f8199a28dd72f121c922b
**Target site:** digipincode-india (with aadhaarcenternearme city pages as the second surface)
**Target path:** `/aadhaar-document-rule-checker/`
**Type:** `tools` — a checker that prints a document list, a fee and a trip count
**Tier:** T0 · **Score:** 38/45 · **Verdict:** SHIP NOW
**Built:** 2026-12-12 · **Publish by:** 2026-12-14 · **Hard stop:** 2027-01-26 (45-day window)

---

## 1. What the page is, in one line

Pick the change you are making and the page prints the document list UIDAI's own schedules name for that case, the fee that applies under the charge sheet, and how many counter visits it will take — including the second trip for an affidavit you cannot buy at the counter.

## 2. Why it is a page and not an article

Every outlet that covered this in December printed a list. None of them printed *your* list. The searcher's actual question is not "what are the new Aadhaar rules" — it is "what do I carry on Monday for a surname change, and will they turn me away". A list of 30 documents answers nothing; a five-line list keyed to one change answers it.

The second reason is arithmetic. A readiness percentage, a fee and a trip count are things a person can act on, and things an AI answer can quote. An article cannot be quoted as a number.

## 3. Page structure, section by section

| # | Section | What it holds | Why it is there |
|---|---|---|---|
| 1 | Masthead | Kicker (List IV · SOP 18 Sep 2026), H1, freshness stamp "Rules read 12 December 2026", lede | The date of verification is part of the promise on a rules page |
| 2 | Three facts strip | Nothing changed in December · PAN is not on the list · Two name cases need an affidavit | Kills the three wrong beliefs a reader arrives with, before the tool |
| 3 | The checker | Inputs left, result right, one shared border | The trust event. Free answer, no email gate |
| 4 | The 15 name cases | Annexure A of the 18 September 2026 SOP, cases (a)–(o) | The reference table for anyone who wants the whole map |
| 5 | What the update costs | UIDAI charge sheet, 1 Oct 2025 – 30 Sep 2028, with every waiver condition | Fee tables are the most-linked block on an Aadhaar page |
| 6 | FAQ | Five questions, `<details>` blocks | Schema target and AI-answer target |
| 7 | Sources and disclaimer | Nine numbered sources with dates; "the counter decides" | Defamation and advice risk sits here |

Mobile: the checker stacks, the result panel keeps its tinted surface so the eye still knows which side is the output. Tables scroll horizontally inside a bordered wrapper.

## 4. The computation

**Inputs and their weights.** Each required document carries a weight set by how far in advance it must be arranged, not by how important it is:

| Kind | Weight | Why that weight |
|---|---|---|
| A List IV proof document (PoI, PoA, PoR, PDB) | 1.0 | You either hold it or you go and get it — one errand |
| A secondary supporting photo ID (required only when the certificate has no photograph) | 1.0 | A second errand, discovered late by most people |
| An affidavit (Annexure B, C, D, E or F) | 1.5 | Must be sworn before a notary; cannot be produced at the counter |
| A Gazette notification | 2.0 | Weeks of lead time; the longest pole on the page |
| The update form | 0.25 | Issued free at the counter — shown as a note, not a checklist item |

**Formula.**

```
required_weight = Σ weight(d) for every document the case needs
held_weight     = Σ weight(d) for every document the user ticked
readiness_%     = 100 × held_weight / required_weight          (1 decimal)
fee             = Σ of the applicable charge-sheet lines
trips           = 1 + (missing > 0 ? 1 : 0) + (name change AND name updates used ≥ 2 ? 1 : 0)
```

**Verdict bands.** 100 = "Ready — one trip". 80–99.9 = "One gap left". 50–79.9 = "Two trips likely". Below 50 = "Do not go yet".

**Fee rules.** Demographic update ₹75 when done separately (free only when combined with a biometric update that is not a Mandatory Biometric Update). Address update ₹50 through myAadhaar, ₹75 at a centre. Document update ₹0 through myAadhaar until 14 June 2027, ₹75 at a centre. Biometric ₹125, free as the first MBU between 5 and 7 and the first or second between 15 and 17; the 7–15 waiver lapsed on 30 September 2026. Enrolment ₹0.

**Stated sample run.** Surname change after marriage; 18+; certificate carries no photograph; no name updates used; the user holds the marriage certificate and an old-name photo ID.

```
required = 1.0 (certificate) + 1.0 (old-name photo ID) + 1.5 (Annexure D) = 3.5
held     = 1.0 + 1.0 = 2.0
readiness = 100 × 2.0 / 3.5 = 57.1%
fee       = ₹75 (demographic update, done separately)
trips     = 1 + 1 (the affidavit is missing) = 2
```

Verified by running the page's own script in Node against a stubbed DOM: `readiness 57.1 · fee ₹75 · trips 2`. A second run — Gazette case, two name updates already used — returns `66.7% · ₹75 · trips 3`.

## 5. Data table, columns and sources

| Column | What it holds | Source | Date |
|---|---|---|---|
| Case reference | SOP case letter (a)–(o) | UIDAI SOP for updating name in Aadhaar, Annexure A | signed 18 Sep 2026 |
| Change type | The words a person uses, not the SOP's words | Built for this page | — |
| Document required | The exact document named in the SOP or List IV | SOP Annexure A; Schedule II List IV | 18 Sep 2026; in force 7 May 2026 |
| Document class | PoI / PoA / PoR / PDB / affidavit / Gazette | List IV column headings | in force 7 May 2026 |
| Weight | 1.0 / 1.5 / 2.0 / 0.25 | This page's own rule, stated above | — |
| Fee | The charge-sheet line that applies | UIDAI Aadhaar Enrolment and Update charges; OM of 19 Sep 2025 | 1 Oct 2025 – 30 Sep 2028 |
| Waiver condition | What makes the fee zero, or why it is not zero | Charge sheet footnotes; UIDAI enrolment FAQ | last updated 16 Sep 2026 |
| Channel | Centre-only or myAadhaar | myAadhaar service list; UIDAI app FAQ | read 12 Dec 2026 |
| Limit | Two name updates, then the exception route | UIDAI FAQ; regulation 19(3) | last updated 16 Sep 2026 |

**Data the page must never carry:** a list of centres with opening hours (they change weekly and the owner cannot refresh them), any claim that a specific document will be accepted on the day, and any tax or legal opinion.

## 6. Copy blocks

**Headline (H1):** Which Aadhaar document do you *actually* need?

**Subhead (lede):** Pick the change you are making. This page prints the document list UIDAI's own schedules name for that case, the fee that applies, and the number of counter visits it will take — including the two trips nobody warns you about.

**The quotable line (for a journalist, and for an AI answer):**
> UIDAI's document list came into force on 7 May 2026 and the name rules were signed on 18 September 2026. A surname change after marriage or divorce needs two things a photocopy cannot give you: a proof of identity and the Annexure D affidavit. PAN is not on the list at all.

**Second quotable line:**
> Two Aadhaar name updates in a lifetime, then the Gazette. That is the rule most people discover at the counter.

**Call to action (below the result panel):** Find the centre that can do this change near you → aadhaarcenternearme city page for the reader's city.

**Footer disclaimer:** What this page is. A calculator over published rules. It adds up weights and fees; it does not decide your case. Only UIDAI updates Aadhaar, and the operator at the counter decides whether a document is acceptable. Nothing here is legal, tax or eligibility advice.

## 7. SEO

**Title tag (formula: `Target Keyword | Benefit or Searcher's Outcome`):**
`Aadhaar document checker | Print the exact list for your change, the fee and the trips`
(88 characters — trim to `Aadhaar document checker | The exact list, fee and trips` at 57 if the CMS truncates.)

**Meta description (152 characters):**
`Pick your Aadhaar change and get the exact document list from UIDAI's List IV and 2026 name SOP, the fee under the charge sheet, and how many counter trips it takes.`

**H1:** Which Aadhaar document do you *actually* need?

**Compact keywords the page targets:**

| Phrase | Demand evidence |
|---|---|
| aadhaar name change after marriage documents | Qualitative. No Search Console property in the portfolio covers Aadhaar queries; no third-party volume obtained for this build. Treat as qualitative, per portfolio.md (5 Dec 2026). |
| aadhaar surname change marriage certificate | Qualitative |
| aadhaar correction documents list 2026 | Qualitative |
| aadhaar child enrolment birth certificate qr code | Qualitative |
| aadhaar update documents required | Qualitative |
| aadhaar centre near me | Qualitative here; the portfolio's standing on "near me" queries is measured elsewhere (toiletsnearme 9,661 impressions on "washroom near me", Search Console 1 Nov – 2 Dec 2026) |

No volume figure is printed because none was obtained this run. Do not invent one.

**Schema.** `WebApplication` + `FAQPage` + `HowTo` on the same URL:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "Aadhaar document rule checker",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "description": "Prints the UIDAI document list, the fee and the counter trips for a chosen Aadhaar change.",
      "dateModified": "2026-12-12"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Is a PAN card accepted for an Aadhaar name change?", "acceptedAnswer": { "@type": "Answer", "text": "No. PAN is not on List IV of Schedule II, so it is not a proof of identity, address, relationship or date of birth for an Aadhaar update." } },
        { "@type": "Question", "name": "How many times can I change my name in Aadhaar?", "acceptedAnswer": { "@type": "Answer", "text": "Twice in a lifetime by presenting a document from UIDAI's list. A third change needs UIDAI's exception route through the Regional Office, with a Gazette notification for a first or full name change." } },
        { "@type": "Question", "name": "Can an Aadhaar name change be done online?", "acceptedAnswer": { "@type": "Answer", "text": "No. myAadhaar handles address and document updates only. A name, gender or date-of-birth change is done at an Aadhaar Seva Kendra or an enrolment and update centre, at Rs 75." } },
        { "@type": "Question", "name": "Does the Aadhaar centre have to accept my document?", "acceptedAnswer": { "@type": "Answer", "text": "No. Submission does not guarantee an update. UIDAI processes a change only after verification and validation, and the counter decides whether a document is acceptable." } }
      ]
    },
    {
      "@type": "HowTo",
      "name": "Find the documents you need for an Aadhaar change",
      "step": [
        { "@type": "HowToStep", "name": "Name the change", "text": "Identify which of UIDAI's 15 name cases, or which field change, applies to you." },
        { "@type": "HowToStep", "name": "Collect the listed documents", "text": "Each case names a proof of identity, a proof of relationship, an affidavit or a Gazette notification." },
        { "@type": "HowToStep", "name": "Pay the charge-sheet fee", "text": "Rs 75 for a demographic update, Rs 125 for a biometric update, free in the stated waiver bands." },
        { "@type": "HowToStep", "name": "Attend the centre", "text": "Carry originals. A name, gender or date-of-birth change is not available online." }
      ]
    }
  ]
}
```

**AI-visibility plan.** The one quotable statistic is the readiness percentage and the trip count — both are computed, so an AI answer can restate them. The method paragraph is section 4 of this spec, reproduced on the page as the "What this page is" note. The table of 15 cases is the crawlable spine; keep it as real `<table>` markup, not an image. Ship a `llms.txt` line for the page: `Aadhaar document rule checker — prints the document list, fee and counter trips for 12 Aadhaar changes. Rules: List IV (7 May 2026), name SOP (18 Sep 2026), charge sheet (1 Oct 2025 – 30 Sep 2028).`

## 8. Internal links (to money pages)

| Anchor text | Target | Placement |
|---|---|---|
| Find the Aadhaar centre near you that handles this change | aadhaarcenternearme city page | Below the result panel, after the trip count |
| Aadhaar centre in <city> — address, timing, what they do | aadhaarcenternearme city pages | Footer block, city list |
| The pincode page for your area | digipincode-india `/pincode/<code>` | In the FAQ answer about where to apply |
| Aadhaar fee clock — what an update costs after 31 December | builds/tools/aadhaar-fee-clock (once promoted) | Fee table footnote |
| Every dated rule change in January 2027 | bharatlive rule-change index (once built) | Footer, "what else changes" |

## 9. Named outreach list

Each of these covered the story in December 2026 or runs a money section that would use a document checker. None has been contacted.

| Outlet / person | Why they would care | The ask |
|---|---|---|
| LiveMint Money desk | Ran the Aadhaar name-correction explainer on 5 Oct 2026; a calculator is a natural follow | A link from the explainer to the checker |
| Financial Express Money | Ran "30+ documents" on 12 May 2026 when List IV took effect | Update the piece with the trip-count angle |
| Outlook Money | Ran "simplified documents and child-friendly updates" on 13 May 2026 | The child-enrolment branch of the checker |
| Moneycontrol personal finance | Runs a standing Aadhaar fee explainer | The fee table, as a citation |
| eDefines (Floyd Sherman) | Published a 20-minute reading of the 18 Sep 2026 SOP on 8 Dec 2026 — the closest page on the web to this one | Reciprocal link; they have the depth, this has the arithmetic |
| TeamLease RegTech | Tracks the amendment regulations as a compliance product | Cite the regulation date; they cite the tool |
| IndiaCustomerCare (g.indiacustomercare.com) | Runs a name-change guide updated 12 Oct 2026 | A link to the checker from the "documents" section |
| r/IndiaTax, r/india | Repeated "which document for Aadhaar name change" threads | Answer with the tool, not a sales pitch — community rules first |
| TaxGuru | Publishes amendment summaries within a day | A one-paragraph note with the regulation link and the tool |

## 10. Money layer

- **Click path:** checker result → "find the centre that can do this change near you" → aadhaarcenternearme city page → centre listing → listing enquiry.
- **Gate:** none. A rules page that gates its answer earns no links and no AI citation.
- **Follow-ups that keep it alive:** (1) the fee table refresh when the 30 September 2028 slab changes or the 14 June 2027 myAadhaar waiver lapses; (2) an "affidavit format" download page for Annexure B, D and E; (3) a January 2027 refresh when the rule-change index ships.
- **Two adjacent offers:** a paid "document pack" PDF for cyber cafés and CSCs that fill these forms daily; a ₹499 listing for Aadhaar Seva Kendra operators on the near-me city pages.

## 11. Risk

Arithmetic only. The page must not tell anyone what to declare, whether they are eligible, or whether a document will be accepted. It quotes the regulation, names the SOP, and says three times that the counter decides. No named official, no allegation, no advice on a legal or eligibility question. Brand safety: clean — no death, disaster, communal or political content.

## 12. Promotion

Copy `index.html` to digipincode-india at `/aadhaar-document-rule-checker/`, drop the noindex meta, add the JSON-LD above, add the URL to `sitemap.xml` and `llms.txt`, point the CTA at the aadhaarcenternearme city page for the reader's city, and add the internal links in section 8. Keep the freshness stamp; update it whenever the charge sheet or the SOP changes.
