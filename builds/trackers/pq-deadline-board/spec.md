# Build spec — The post-quantum deadline board

**Concept:** The post-quantum deadline board — OpenAI and Anthropic pulled their own migration to H1 2027, and Indian regulators still have not published (skmtools)
**Slug:** `pq-deadline-board` · **Type:** trackers · **Tier:** T0 · **Score:** 39/45 · **Verdict:** SHIP NOW
**Source trend:** joint statement from OpenAI and Anthropic on recent advances in cryptography, 5 December 2026 — https://openai.com/index/joint-statement-recent-advances-cryptography/
**Window:** 21 days from 5 December 2026 (dead ~26 December 2026). **Due:** 11 December 2026. **Hard stop:** 26 December 2026.
**Built:** 8 December 2026.

## 1. What the page is, in one sentence

Every dated post-quantum deadline that touches an Indian organisation, with the weight each one actually carries, and the arithmetic that shows the certificate cliff arrives 1,022 days before the roadmap date everyone quotes.

## 2. Why this is a tracker and not an article

The board holds a **running number**: how many Indian regulators have published a binding post-quantum migration date. Today it is **0 of 5** — RBI, SEBI, IRDAI, NPCI and MeitY/CERT-In, each checked against its own instrument. That number changes the moment one of them publishes, and the page updates with a date and a note. The article version of this story (what the labs found, what CERT-In said) was written by every tech outlet on 5–7 December; the count is the part nobody keeps.

## 3. Page structure, section by section

1. **Kicker + headline** — the 1,022-day gap, stated as a number, not a mood.
2. **Lede** — three facts: labs moved to H1 2027 (5 Dec), no Indian regulator has a date, Chrome's 15 March 2027 cliff bites first.
3. **Hero block** — the running number (0 of 5) on the left; six board facts on the right (97 days, 330 CA certificates, >99% expiring in time, ~25% of unexpired TLS certificates, H1 2027, 2029).
4. **The board** — 7 dated rows + 1 undated row. Columns: date, what it is, who it binds, days remaining, kind chip (binding / browser / roadmap / voluntary), and the weight each kind carries.
5. **The calculator** — four inputs (as-of date, sector track, longest retention, P-256 in chain), six outputs, one verdict paragraph, and the working printed line by line.
6. **What actually binds an Indian organisation today** — six instruments in a table, with the "does it set a date" column doing the argument.
7. **FAQ** — six questions in `<details>` blocks, matching real query shapes.
8. **Sources with dates** — every number on the page traces to a row here.
9. **Footer** — staging, not indexed, board check date.

## 4. The data table

| Column | Value today | Source | Date |
|---|---|---|---|
| Regulators with a binding PQC date | 0 of 5 (RBI, SEBI, IRDAI, NPCI, MeitY/CERT-In) | CipherStance ("no Indian regulator has set a binding post-quantum migration date"); PQC Security (IRDAI and NPCI have issued no instrument of their own) | 7 Oct 2026; 1 Oct 2026 |
| Labs' own migration target | H1 2027, critical systems earlier | OpenAI/Anthropic joint statement | 5 Dec 2026 |
| Certificate cliff | 00:00 UTC 15 Mar 2027, Chrome 164+ | Chrome Root Program post; Google Security Blog | 3 Dec 2026 |
| P-256 CA certificates trusted by Chrome | ~330 subordinate + 3 roots, 8 CA owners | Chrome Root Program | 3 Dec 2026 |
| Share of unexpired TLS certificates affected | ~25% | Chrome Root Program | 3 Dec 2026 |
| Share of those expiring before the cutoff | >99% | Chrome Root Program | 3 Dec 2026 |
| CERT-In advisory | CIAD-2026-0063, severity Critical, no dates | CERT-In advisory PDF (via Medianama) | 4 Dec 2026 |
| CII roadmap milestones | 2027 / 2028 / 2029 | TEC, *Quantum Safe Ecosystem in India* | May 2026 |
| Non-CII roadmap milestones | 2028 / 2030 / 2033 | TEC, same report | May 2026 |
| RBI Q-SAFE committee | Constituted 25 May 2026; report due six months after first meeting; unpublished | RBI press release | 25 May 2026 |
| RBI binding clause | Para 140, "standards that are not deprecated / demonstrated to be insecure" | RBI Commercial Banks cyber directions 2026 | 31 Jul 2026 |
| SEBI instrument | CSCRF, Box Item 7 — cryptographic inventory, PQC prioritisation | SEBI CSCRF | 20 Aug 2024 |

## 5. The computation (and its weights)

```
days(x)   = round((Date.parse(x+"T00:00:00Z") − Date.parse(asof+"T00:00:00Z")) / 86400000)
nearest   = min(days(e)) over rows that apply to the chosen sector
centre    = Σ(weight_i × days_i) / Σ(weight_i)          over the same rows
gap       = days(full-adoption milestone) − days(cliff)
windows   = floor(nearest / 90)
exposure  = retention_years − days(full-adoption)/365.25
dies_on   = min(asof + 90, 2027-03-15)
```

**Weights, and why each one:** `binding = 1.0` (a regulator direction with a date — no row uses this today, which is the finding), `browser = 0.9` (a vendor behaviour that breaks a live site on a stated day), `roadmap = 0.6` (a national strategy milestone with a year, not a rule), `voluntary = 0.3` (a company's promise about its own systems).

**Worked sample** — as-of 2026-12-08, CII track, 12-year retention, P-256 in chain:

- nearest = days(2027-03-15) = **97**
- centre = (0.9×97 + 0.6×388 + 0.6×754 + 0.6×1119) / 2.7 = 1443.9 / 2.7 = **534.78**
- gap = 1119 − 97 = **1,022**
- windows = floor(97/90) = **1**
- exposure = 12 − (1119/365.25) = 12 − 3.0637 = **+8.94 years**
- 90-day certificate issued 2026-12-15 expires **2027-03-15** — the cliff day itself.

## 6. Copy blocks

- **H1:** The date that breaks your website arrives 1,022 days before the date you were told about
- **Subhead:** Every dated post-quantum deadline that touches an Indian organisation, the weight each one carries, and the arithmetic for your own profile.
- **Quotable line (for a journalist):** "India has no binding post-quantum deadline. It has a browser deadline: 15 March 2027, when Chrome stops trusting ECDSA P-256 certificate authorities — 1,022 days before the 2029 roadmap date."
- **Second quotable line:** "Chrome counted 330 subordinate CA certificates and 3 roots using P-256 keys, covering about 25% of the unexpired TLS certificates it trusts. More than 99% of those expire in time. The work is in the remainder."
- **CTA (primary):** Run the arithmetic on your own profile
- **CTA (secondary, money):** Have the chain checked against your estate — skmtools audit
- **Disclaimer line, always visible:** No regulator has set a date; the labs say the findings are not an immediate threat to the public; nothing here says an algorithm is broken.

## 7. SEO

- **SEO title (formula: Target Keyword | Benefit or Searcher's Outcome):** `Post-Quantum Cryptography India: Deadlines, 2027 Certificate Cliff | Your Migration Date`  (60 chars at the front, outcome after the pipe)
- **Meta description (156 chars):** `No Indian regulator has set a post-quantum deadline. Chrome's 15 March 2027 certificate cliff arrives 1,022 days first. Run the arithmetic on your own estate.`
- **H1:** as above.
- **Primary keyword:** `post quantum cryptography india`
- **Compact keyword set, with demand evidence:**
  - `post quantum cryptography india` — direction only; no keyword tool connected this run.
  - `pqc migration deadline 2027` — direction only.
  - `is my website post quantum ready` — direction only.
  - `ml-kem india banks` — direction only.
  - `quantum safe encryption for business india` — direction only.
  - `cert-in quantum advisory` — evidenced by the 4–7 December coverage wave (Moneycontrol 4 Dec, ET 5 Dec, Medianama 7 Dec, TOI 7 Dec, DQ India 7 Dec).
  - `ecdsa p-256 chrome march 2027` — evidenced by the 3–4 December coverage wave (Ars Technica, BleepingComputer, The Decoder).
  - **Validation step:** pull Search Console for skmtools and the near-me cluster for these shapes after 7 days live. All volume figures are unverified until then.

## 8. Schema markup (JSON-LD, three blocks)

1. `FAQPage` — the six `<details>` questions, verbatim.
2. `Dataset` — name "Post-quantum migration deadlines affecting Indian organisations", temporalCoverage 2024-08-20/2033-12-31, `isBasedOn` the TEC report and the Chrome Root Program post, `dateModified` on every refresh.
3. `Article` with `about` → `DefinedTerm` "Post-quantum cryptography", `citation` array of the eight sources, `datePublished`, `dateModified`.

Do not mark up the calculator's outputs as `Dataset` values — they are user inputs, not published data.

## 9. Internal links (money path)

| From | To | Anchor |
|---|---|---|
| The board | `skmtools` `/audit/` | "have your certificate chain checked" |
| The certificate section | skmtools AI-visibility checker | "what else is quietly costing you clicks" |
| The HNDL paragraph | skmtools `/audit/` paid tier | "cryptographic inventory, done for you" |
| FAQ on ML-KEM | skmtools PQ readiness board | "score your entity on six inputs" |
| Sibling assets | `builds/tools/p256-certificate-clock/`, `builds/tools/pq-key-checker/`, `builds/tools/india-pq-readiness/` | "the certificate clock", "is your SSH key on the list", "the readiness board" |

The chain: searcher lands on the board → reads their own number → the certificate cliff is the only dated job → skmtools audit is the paid answer. No email gate on the calculator; the gate sits on "email me the board with my numbers".

## 10. Named outreach list

| Who | Why they would cite it | What to send |
|---|---|---|
| **Medianama** (Soumyarendra Barik, tech policy desk) | Ran the CERT-In explainer on 7 Dec 2026 and the RBI GFF piece on 11 Sep 2026; covers the "no date" gap as a policy story | The 0-of-5 count and the one-line method |
| **The Quantum State** (quantumstate.news) | Its 6 Dec 2026 piece already asks "whether CERT-In or India's government will set binding deadlines" — the board is the standing answer | The board URL plus the 1,022-day figure |
| **CipherStance** | Published the "a roadmap date is not a regulator deadline" analysis on 7 Oct 2026 | The board as the live version of their table |
| **PQC Security** (pqc-security.org) | Ran the SEBI/IRDAI/RBI/CERT-In comparison on 1 Oct 2026 | The regulator count, refreshed |
| **DQ India** | 7 Dec 2026 piece asked "are Indian companies ready for quantum threats" — the board answers with arithmetic | The calculator, not the essay |
| **Moneycontrol** (business desk) | Broke CERT-In's advisory on 4 Dec 2026 and C-DoT's financial-sector trials on 7 Dec 2026 | The CII 2027/2028/2029 ladder against the 2027 cliff |
| **Communications Today** | Covered CIAD-2026-0063 on 7 Dec 2026 | The website-operator checklist, condensed |
| **KavachQ** (kavachq.in) | Runs a PQC readiness product for Indian banks; would link a neutral deadline reference | The board, offered as a reference not a competitor |
| **Bruce Schneier's blog comments** | Not for outreach — do not approach. Any claim about P-256 being broken is unverified and stays out. | — |

## 11. Refresh rules

- Re-check the five regulators **weekly** until one publishes a date. Change the count, change the date, add a row to the change log at the foot of the page.
- Re-check the Chrome date **monthly** — Google has said it may move it earlier with less notice.
- When a regulator publishes: the "0 of 5" number changes, the `binding` weight gets its first row, and the weighted centre of gravity jumps. Announce it; that is the second wave of links.

## 12. Risk

Brand-safety 4/5. Two sentences must never be paraphrased: the labs say the findings "aren't an immediate threat to the public"; the NSA says the threat is not immediate and widespread. Never state or imply that RSA, ECDSA or ML-KEM is broken — the second finding is unpublished and unnamed. Every claim about what a regulator requires is attributed to that regulator's own instrument. No advice: this is a record and arithmetic.
