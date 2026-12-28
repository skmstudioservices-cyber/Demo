# Build spec — Is this loan app in the RBI's 3,207-entry directory?

**Slug:** `rbi-loan-app-directory-check`
**Type:** tools (checker)
**Target site:** skmtools
**Target URL path:** `/tools/rbi-loan-app-directory-check/`
**Tier:** T0 · **Score:** 37/45 · **Verdict:** BUILD NEXT (built this run as the top-scoring unblocked Draft card)
**Built:** 29 December 2026 · **Publish by:** 1 January 2027 · **Hard stop:** 12 January 2027
**Source trend:** https://economictimes.indiatimes.com/industry/banking/finance/govt-blocks-674-fraudulent-loan-apps-3207-listed-in-rbi-directory/articleshow/137116207.cms (28 December 2026)

---

## 1. Why this page exists (one line a journalist can quote)

The RBI's own directory of Digital Lending Applications held 3,207 entries as on 22 December 2026, and no page in the Indian web lets you search it and print the date of the pull beside the answer.

**The forced connection:** skmtools is the portfolio's free-tool surface, and a one-box lookup over an official regulator's list is exactly the shape of tool it already ships (AI-visibility checker, AEM readiness index, GMP link audit).

---

## 2. Page structure, section by section

| # | Section | Job | Copy / content |
|---|---|---|---|
| 0 | Staging bar | Tells the reviewer this is not live | "Staging build · noindex · sample directory data · not yet on skmtools" |
| 1 | Masthead | H1, lede, four dated stamps | H1, subhead and the stamps below in §4 |
| 2 | Clock strip (3 cells) | Prints the age of every number | Days since 22 Dec 2026 (the directory count); days to 1 Jan 2027 (the recovery rules); a "read as of" date input that moves both |
| 3 | The checker | The tool: search box + three checkboxes → score | Two-column board: inputs left, output right. Output prints R / 100, the band, and the full arithmetic line |
| 4 | Three-row block | What the directory proves, does not prove, where to complain | "It proves / It does not prove / Where to complain" — see §4 copy blocks |
| 5 | The 1 January 2027 rule table | The second half of the story | Five rows, each with the paragraph number, the effective date and the RBI directions as source |
| 6 | The door check | A four-question interactive for a recovery visit | Counts "x of 4" and prints one of three lines |
| 7 | The complaint ladder | The proof block | Nine dated rows: NCRP complaints by year, 674 blocked, 3,207 entries, 8 NBFCs, Ombudsman series |
| 8 | Self-check | The arithmetic tested on load | 21 assertions printed in the open, pass count in the last line |
| 9 | FAQ | Six `<details>`, first one open | See §4 |
| 10 | Sources | Every number with its date and house | Six dated bullets |
| 11 | Disclaimer block | Legal guard rail | "It does not say an app is safe, and it does not say an app is fraudulent" |

**Order rule:** the tool sits above every table. A reader who wants one answer never scrolls past a reference table.

---

## 3. The data table — columns and sources

### 3.1 The directory pull (Data Collector's job — the one missing dataset)

| Column | Type | Source | Notes |
|---|---|---|---|
| `app_name` | text | RBI public directory, "DLA's deployed by Regulated Entities" (rbi.org.in → Citizen's Corner), linked from the RBI homepage | Search on this column only |
| `regulated_entity` | text | same | The claim the directory actually makes |
| `platform` | text | same | Android / iOS / website; one entry per platform |
| `date_added` | date | same, where published | Blank if the row carries no date |
| `grievance_officer` | text | same | Name, email, phone as filed |
| `pull_date` | date | set at pull time | **Printed beside every answer.** Today it is 22 December 2026 for the count, not for the rows |

**Pull note (read this before scraping):** the directory is served through an SAP BusinessObjects open-document viewer on data.rbi.org.in, not as a static table — a plain `curl` returns the viewer shell, not rows. Two routes: (a) render the viewer headless and read the table across its pages, or (b) request the underlying file from RBI's CIMS reporting team. Route (a) is the one to try first. **Do not** substitute a third-party parse as the published dataset — the card's risk line says reproduce only the RBI's own directory.

### 3.2 The static tables on the page (already verified, dated)

| Figure | Number | House | Date |
|---|---|---|---|
| Entries in the RBI DLA directory, as on 22 Dec 2026 | 3,207 | Ministry of Finance statement (PTI / ET) | 28 Dec 2026 |
| Directory operational since | 1 Jul 2025 | RBI press release PR 2025-2026/288 | 8 May 2025 |
| Fraudulent loan apps blocked, to 30 Nov 2026 | 674 | PIB, MHA reply in Rajya Sabha | 23 Dec 2026 |
| NBFC registration certificates cancelled, 3 years | 8 | Finance Minister in Parliament (The Hindu) | 28 Dec 2026 |
| NCRP loan-app complaints 2023 / 2024 / 2025 / Jan–Oct 2026 | 29,142 / 34,203 / 54,771 / 66,772 | PIB, MHA reply in Rajya Sabha | 23 Dec 2026 |
| RBI Ombudsman "Recovery / Unfair practices" FY24 / FY25 / FY26 | 8,024 / 13,145 / 24,964 | FM's Lok Sabha reply (Business Standard) | 28 Dec 2026 |
| RBI Ombudsman digital-lending complaints FY24 / FY25 / FY26 | 1,396 / 1,343 / 2,278 | FM's Lok Sabha reply (Business Standard) | 28 Dec 2026 |
| Recovery directions issued / effective | 6 Aug 2026 / 1 Jan 2027 | RBI press release + 9 amendment directions | 6 Aug 2026 |
| Distinct app names in the directory (third-party parse) | about 1,230 | gocredit.money — **third-party estimate** | checked 21 Dec 2026 |

---

## 4. Copy blocks

**SEO title** (formula: `Target Keyword | Benefit or Searcher's Outcome`):
`RBI loan app list check 2027 | Is this app in the RBI directory?`
(59 characters.)

**H1:** Is this loan app in the RBI's own directory — and does the rest of the check clear?

**Subhead:** The Reserve Bank publishes a directory of Digital Lending Applications filed by regulated banks and NBFCs. It held 3,207 entries as on 22 December 2026. This page searches it, then scores the three other things a listing does not tell you.

**Quotable line** (the sentence a journalist lifts):
> A listing in the RBI's directory proves one thing only — that a regulated lender has reported the app to the RBI. The RBI publishes it "as is", without further validation.

**The two-answer rule (never a third verdict):**
- "Found in the directory as on [pull date] — listed against the regulated entity named below."
- "Not found in this directory as on [pull date]."

**Call to action** (one, at the foot of the page, above sources):
> Need to know whether your business is visible where your customers are searching? Run the free skmtools visibility audit.

**Disclaimer block:**
> What this page is. An arithmetic checker. It does not say an app is safe, and it does not say an app is fraudulent. It prints what the RBI's own directory contains, dated, and scores three checks the reader answers for themselves. Not financial, legal or investment advice. If an app has already taken money or is harassing you, go to cybercrime.gov.in or call 1930.

---

## 5. The formula (what the prototype computes)

```
R = 45·L + 20·N + 20·K + 15·D          (weights total 100)

L  = 45  exact name match in the directory pull
     20  partial match (substring, or every query word appears in the entry name)
      0  no match
N  = 20  the lender named inside the app / in the Key Facts Statement is the entity the directory names
K  = 20  a Key Facts Statement (APR, total repayment, cooling-off period) was shown before signing
D  = 15  the app did not ask for contacts, photos, files or call logs
```

Bands: **85–100** Checks clear · **60–84** One check missing · **20–59** Not confirmed · **0–19** Red flags.

Clock: `days_since = (read_as_of − 2026-12-22)`, `days_to_rules = (2027-01-01 − read_as_of)`, both in whole days at UTC midnight.

**Sample run:** query "Kiran Finserv Personal Loan" (an exact row in the sample), lender match ticked, Key Facts Statement not ticked, no contacts access ticked → L = 45, N = 20, K = 0, D = 15 → R = 45 + 20 + 0 + 15 = **80 / 100** → band "One check missing". Self-check on load: **21 / 21 assertions pass.**

---

## 6. Schema markup (JSON-LD, to be added on promotion)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "name": "RBI loan app directory check",
      "url": "https://skmtools.pages.dev/tools/rbi-loan-app-directory-check/",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any",
      "isAccessibleForFree": true,
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "description": "Search the RBI's public directory of Digital Lending Applications and score the four checks a borrower can run. Directory held 3,207 entries as on 22 December 2026."
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type":"Question","name":"Does a listing in the RBI directory mean the app is safe?","acceptedAnswer":{"@type":"Answer","text":"No. The RBI publishes the list as filed by regulated entities on its CIMS portal, without further validation. It answers one question only: is this app associated with a regulated bank or NBFC?"}},
        {"@type":"Question","name":"What changes on 1 January 2027?","acceptedAnswer":{"@type":"Answer","text":"Nine RBI amendment directions dated 6 August 2026 take effect. They require an identity card at the door (454X), restrict calls and visits to 08:00-19:00 (454Y(4)), list eight harsh practices including posting borrower details on social media (454Z), and require a dedicated recovery-grievance mechanism (454AA)."}},
        {"@type":"Question","name":"My app is not in the directory. Is it fake?","acceptedAnswer":{"@type":"Answer","text":"Not proven, but it is a serious warning. Google Play requires Indian personal-loan apps to be in the RBI directory (Finance Ministry, 28 December 2026). Search the lender name on the app's compliance page too."}}
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type":"ListItem","position":1,"name":"skmtools","item":"https://skmtools.pages.dev/"},
        {"@type":"ListItem","position":2,"name":"Tools","item":"https://skmtools.pages.dev/tools/"},
        {"@type":"ListItem","position":3,"name":"RBI loan app directory check","item":"https://skmtools.pages.dev/tools/rbi-loan-app-directory-check/"}
      ]
    }
  ]
}
```

---

## 7. Internal links (to money pages)

| Where | Anchor | Target |
|---|---|---|
| CTA block above sources | "free skmtools visibility audit" | skmtools audit enquiry form |
| After the disclaimer | "more free browser tools" | skmtools tools index |
| In the FAQ, Q2 | "check your own business listing" | skmtools visibility audit |
| Optional, only if the site already has one | "RBI Ombudsman complaints" | the existing rbi-fraud-compensation tool on the hub, once it is on skmtools |

No affiliate, no lead sale, no loan referral. The page must not carry a loan-app ad of any kind.

---

## 8. Outreach list (named, with why)

| Who | Why they would cite it |
|---|---|
| **The Hindu — business desk** (Gowri Lakshmi, filed the 28 Dec Parliament story) | Already running the NCRP series 29,142 → 66,772; this page prints the same series dated beside a working lookup |
| **Business Standard — economy desk** | Published the RBI Ombudsman series on 28 Dec; the page reuses their own numbers with the date |
| **The Economic Times — ET Online** | Ran the source story (3,207 entries, 674 blocked); the lookup is the next click they cannot offer |
| **Moneycontrol — personal finance** | Writes loan-app safety explainers monthly; the tool is a free embeddable asset |
| **FACTLY / Alt News fact-check desks** | Loan-app claims are a standing check; a dated directory search is the first step of their workflow |
| **The Ken / Fintech Biz News** | Fintech trade readers who quote complaint data |
| **cybershitty.com** (published a how-to on the same directory, 28 Nov 2026) | Small niche guide site that already links the directory; a working search is a better link target than the RBI page |
| **DigitalLending.in** | Independent DLA directory site; may link the checker as a cross-reference |
| **r/IndiaInvestments, r/personalfinanceindia** | Where "is this loan app legit" is asked weekly; answer with the tool, not an essay |
| **Quora: "Is this loan app genuine?" threads** | Same question, evergreen |
| **Consumer VOICE / CUTS Delhi** | Consumer bodies campaigning on digital lending; the 1 January rule table is a handout |

Outreach is one email each, sent the day after publish, with the URL and the one quotable line. Do not mass-mail.

---

## 9. Promotion and refresh

- Lift `index.html` into skmtools at `/tools/rbi-loan-app-directory-check/`, strip the staging bar and the `noindex` meta, add the site header/footer, add the JSON-LD from §6.
- **Replace the 24 sample rows with the Data Collector's dated pull**, and print `pull_date` beside every answer and in the H1 stamps.
- **Refresh trigger:** every time the directory is re-pulled, and on 1 January 2027 when the recovery directions take effect (change the clock label from "days to" to "in force since").
- Re-check the 3,207 count monthly — it moves with every filing.
- Follow-ups that keep the page alive: a monthly "directory delta" note (entries added/removed), the 1 January 2027 rule table as a standalone reference, and the Ombudsman complaint series refreshed when the RBI annual report lands.

---

## 10. Risk line (carried from the card, unchanged)

Never call an app fraudulent or safe. Reproduce only the RBI's own directory, print the date of the pull, and link to rbi.org.in. Attribute the 674 blocked figure to the Ministry of Finance / MHA with its date. No borrowing advice of any kind — the page prints a list and the official route, not a recommendation. Any app named as blocked must be quoted from the government statement, never inferred. No naming of individuals.

**Money-adjacent bar:** the page is arithmetic and official routes. No "best loan app", no rate comparison, no affiliate.
