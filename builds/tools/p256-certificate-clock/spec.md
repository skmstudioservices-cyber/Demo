# Build spec — The P-256 certificate clock (skmtools)

**Trend:** Chrome stops trusting ECDSA P-256 certificate-authority keys from 00:00 UTC, 15 March 2027 (Google Security Blog, 3 Dec 2026; Chrome Root Program, CCADB public list, 3 Dec 2026).
**Site served:** skmtools.pages.dev (tools cluster) — a free browser tool that prints its own arithmetic, which is what SKM-Studio already claims.
**Tier:** T2 Upcoming, date known · **Window:** 100 days to enforcement, 10 days to the issuance cut-off · **Score:** 40/45 · **Verdict:** SHIP NOW.
**Build:** `builds/tools/p256-certificate-clock/index.html` — self-contained, opens offline, no network request after load.
**Type:** tools (it computes: it parses DER and scores a chain).

---

## 1. Page structure

| # | Section | Job | Notes |
|---|---|---|---|
| 0 | Kicker + H1 + lede | Say the date in the first line | "Chrome stops trusting P-256 certificate authorities on 15 March 2027" |
| 1 | Three clock cards | Frame it as a countdown before any reading | 10 days to issue · 100 days to enforcement · today's date |
| 2 | The checker | The free answer, the trust event | Textarea + two samples + clear. Per-certificate cards, then one score with the arithmetic |
| 3 | The renewal planner | The second question people actually have | Validity in days + issue date → last safe issue date, exposure days, days left |
| 4 | What is changing | The facts, in four paragraphs | Every count attributed to Chrome, dated 2–3 Dec 2026 |
| 5 | Numbers table | The citable block | 11 rows, source and date in the third column |
| 6 | Calendar | Four dated rows | 15 Dec 2026 · 15 Mar 2027 · rolling renewal · MTCs |
| 7 | How to read your result | Four score bands | Stops the score being read as a compliance verdict |
| 8 | FAQ | Six real questions | Feeds FAQPage schema |
| 9 | CTA | The money page | skmtools visibility audit |
| 10 | Sources footer | Provenance | Five named sources with dates |

## 2. The data table (columns and sources)

| Column | Source | Date |
|---|---|---|
| Subordinate CA certificates trusted for TLS with a P-256 key (~330) | Chrome Root Program, CCADB public list | count as of 2 Dec 2026, published 3 Dec 2026 |
| Roots in the Chrome Root Store with a P-256 key (3) | same | same |
| CA owners operating them (8) | same | same |
| Share of unexpired Chrome-trusted TLS certificates affected (~25%) | same | same |
| Share of those expiring before 15 Mar 2027 (>99%) | same | same |
| Enforcement: 00:00 UTC 15 Mar 2027, Chrome 164+ | Google Security Blog + Chrome Root Program | 3 Dec 2026 |
| Recommended replacement: P-384 or RSA-3072+, hybrid X25519MLKEM768 | Chrome Root Program | 3 Dec 2026 |
| New TLS certificates in November 2026 (629.3 million) | ctlogs.dev analysis, reported by The Hacker News | 4 Dec 2026 |
| Share signed by the 64 issuing CAs whose keys use P-256 (173.2 million, 27.5%) | same — third-party analysis, counts one month of issuance and the directly signing CA only, so a lower bound | 4 Dec 2026 |
| Well-known sites chaining through a P-256 CA, in a non-random sample of 39 (8) | JP Caparas, Sulat, reported by The Hacker News | 4 Dec 2026 |
| Last safe issue date for a 90-day certificate (15 Dec 2026) | derived from the Chrome Root Program rule that a 90-day certificate issued on or after 15 Dec 2026 is still valid on 15 Mar 2027 | 3 Dec 2026 |

**Sample certificates** are test fixtures generated with OpenSSL 3.0.22 on 5 Dec 2026 (one EC P-256 self-signed CA, one RSA-2048 leaf signed by it, one RSA-2048 self-signed CA). They are not real certificates and the private keys are throwaway.

## 3. The computation

```
score = 50 x [a CA certificate in the chain carries a P-256 key]
      + 40 x min(E, 365) / 365      E = days the last-expiring pasted certificate
                                       stays valid past 2027-03-15 (0 if none does)
      + 10 x [no CA certificate was pasted, so the chain cannot be cleared]

capped at 100. Bands: 0 Clear · 1-29 Watch · 30-69 Act now · 70-100 Urgent.
```

The leaf's own P-256 key scores nothing on purpose: Chrome says subscriber keys are not affected, and a score that punished them would teach the wrong lesson.

Planner: `last_safe_issue = 2027-03-15 - validity_days`; `exposure = max(0, issue_date + validity_days - 2027-03-15)`.

**Sample run (the "affected" button):** leaf RSA-2048, expires 2027-06-01, signed by a P-256 CA that expires 2028-01-08.
- Trigger fires: 50.
- E = 2028-01-08 − 2027-03-15 = 299 days → 40 × 299/365 = 32.8.
- A CA certificate was pasted, so no incompleteness points: 0.
- **Total 82.8 → Urgent.**

## 4. Copy blocks

- **Headline (H1):** Chrome stops trusting P-256 certificate authorities on 15 March 2027
- **Subhead:** Paste a certificate chain and this page reads it in your browser — key, curve, signature, expiry — then scores how exposed the chain is, with the arithmetic shown.
- **Quotable line:** About 330 subordinate CA certificates and 3 roots in Chrome's store use a P-256 key — eight CA owners, roughly 25% of unexpired trusted certificates, and more than 99% of those expire before the deadline.
- **Second quotable line:** The last date a 90-day certificate from a P-256 CA can be issued and still expire before the deadline is 15 December 2026.
- **CTA:** Get the visibility audit — chain, hosting and search, in plain language.

## 5. SEO

- **Title (58 chars):** `P-256 Certificate Checker | Chrome's 15 March 2027 Deadline`
- **Meta (152 chars):** `Paste a certificate chain and this page names its key, curve, signature and expiry, then scores its exposure to Chrome's 15 March 2027 P-256 deadline.`
- **H1 keyword:** "P-256 certificate", "Chrome 15 March 2027".
- **Schema:** `WebApplication` (applicationCategory: SecurityApplication, offers: price 0, INR) + `FAQPage` (the six questions) + `HowTo` (paste, read, act) + `Dataset` is not appropriate — no dataset is published.
- **Internal links:** skmtools `/audit/` (money page), `/ai-visibility-check/` (the other free tool), the "is my site secure" checklist if it exists, `bharatlive` as a brand surface for the announcement post.
- **AI-visibility plan:** one liftable sentence carrying five numbers (the quotable line); a method paragraph naming exactly what is parsed (signature algorithm OID, subject-public-key algorithm OID, named-curve OID, validity dates, basicConstraints cA bit); the dated numbers table; FAQPage schema; add this page and `/audit/` to skmtools' `llms.txt`.

## 6. Named outreach list

| Who | Why they care | What to send |
|---|---|---|
| BleepingComputer (security desk) | Covered the announcement 4 Dec 2026 with no working checker | The link plus the one-line method: "reads the DER locally, no upload" |
| The Hacker News (thehackernews.com) | Published the ctlogs.dev 27.5% analysis and the Sulat survey | The chain scorer, offered as the follow-up artefact |
| Ars Technica security desk | Ran the "Chrome will stop trusting popular HTTPS certificates" piece 4 Dec 2026 | The 15 Dec issuance cut-off, which their piece does not lead with |
| Help Net Security | Daily security briefing, links tools | Short pitch: free, offline, no signup |
| CA Security Council / CCADB public-list regulars | The practitioners who will argue about the rule | The scoring model and its weights, for critique |
| Google Trust Services WE1 users | Six of the eight surveyed sites ran through WE1 | The checker, with WE1 named as the example |
| Indian hosting resellers and WHMCS/CPanel shops | They must answer client panic in March 2027 | A white-label ask: embed the checker, we credit the source |
| r/developersIndia, r/IndiaBusiness, r/webdev | Practitioners with client sites | A comment answering "how do I check my chain", link in the second reply |
| Small Indian web-agency blogs | Write "why is my site showing a warning" posts | The checker as the linked reference |
| cPanel/Plesk community forums | Threads about certificate replacement | The planner, which answers "when must I re-issue" |

## 7. Money layer

- **Click path:** checker → "what your chain means for search visibility" → skmtools audit form → paid audit → retainer (SSL + hosting + listings).
- **Gate:** the checker is free and ungated. The one-page PDF report ("chain, hosting, search") captures the email.
- **Adjacent business:** (a) a ₹499 "certificate and hosting health" one-off report for Indian SMBs; (b) a white-label reseller version for agencies answering client panic in March 2027.
- **Follow-ups that keep the page alive:** a March 2027 "what actually broke" tracker; a post-deadline Merkle Tree Certificate explainer; an annual TLS/hosting health check.
