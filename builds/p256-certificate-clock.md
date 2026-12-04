# Build spec + publish-ready draft — The 100-day certificate clock (skmtools)

**Trend:** Chrome stops trusting ECDSA P-256 CA keys from 15 March 2027 (Google Security Blog, 3 Dec 2026; Chrome Root Program / CCADB, 3 Dec 2026).
**Site:** skmtools.pages.dev · **Type:** Portfolio asset · **Verdict:** SHIP NOW · **Score:** 38/45
**Prototype:** `prototypes/p256-certificate-clock.html` (self-contained, opens offline, makes no network request)

---

## 1. Build spec

### Page structure

1. **H1** — Is your SSL certificate caught by Chrome's 15 March 2027 deadline?
2. **Clock strip** — days to 15 March 2027, computed live, plus the date it was checked against.
3. **Checker** — paste-a-certificate box, three buttons (check / sample P-256 CA / sample RSA CA), verdict cards.
4. **What Chrome is actually changing** — four short paragraphs, the published counts.
5. **What each verdict means** — 3-row table (affected / check the CA / not affected).
6. **Dates that matter** — 5-row dated table.
7. **Questions** — 5 FAQs (free hosting, leaf key, do nothing, NSA vs Chrome, why the intermediate).
8. **CTA** — skmtools visibility audit.
9. **Sources footer** — Google blog, CCADB message, BleepingComputer, all dated.

### The data table (columns and sources)

| Column | Source |
|---|---|
| CA certificates with a P-256 key: ~330 subordinate, 3 roots | Chrome Root Program, CCADB public list, 3 Dec 2026 |
| CA owners affected: 8 | same |
| Share of unexpired Chrome-trusted TLS certificates: ~25% | same |
| Share of those expiring before 15 Mar 2027: >99% | same |
| Enforcement date and version: 00:00 UTC 15 Mar 2027, Chrome 164+ | Google Security Blog, 3 Dec 2026 |
| Recommended replacement: P-384 or RSA-3072+, hybrid X25519MLKEM768 | Google Security Blog, 3 Dec 2026 |
| Last safe issue date for a 90-day cert: 15 Dec 2026 | Chrome Root Program, 3 Dec 2026 |

### Copy blocks

- **Headline:** Is your SSL certificate caught by Chrome's 15 March 2027 deadline?
- **Subhead:** Paste a certificate and this page names its key, its curve and its signature algorithm in your browser. Nothing is sent anywhere.
- **Quotable line:** About 330 subordinate CA certificates and 3 roots in Chrome's store use a P-256 key — 8 CA owners, roughly 25% of unexpired trusted certificates, and more than 99% of those expire before the deadline.
- **CTA:** Get the visibility audit — chain, hosting and search, in plain language.

### SEO

- **Title (≤60):** P-256 Certificate Checker | Chrome's 15 March 2027 Deadline
- **Meta (≤155):** Paste your SSL certificate and see if it carries a P-256 key or ECDSA P-256 signature — the two things Chrome stops trusting on 15 March 2027.
- **Schema:** `WebApplication` + `FAQPage` + `HowTo` for the three-step check.
- **Internal links:** skmtools audit page, the visibility-audit service page, the "is my site secure" checklist if it exists.

### AI visibility

- One quotable statistic (330 / 3 / 8 / 25% / >99%), stated once, in a sentence that can be lifted whole.
- A method paragraph: "this page reads the DER of the certificate you paste and reports the signature algorithm OID and the subject-public-key OID".
- A dated table (the dates block) that an answer engine can cite.
- `FAQPage` schema; add `llms.txt` to skmtools listing this page and the audit page.

### Outreach list

- **BleepingComputer / Help Net Security / The Register** — they covered the announcement on 4 Dec; a working checker is the missing artefact.
- **CA Security Council and CCADB mailing-list regulars** — practitioners who will link a checker.
- **Indian SMB communities** — r/IndiaBusiness, r/developersIndia, local hosting resellers, Nasscom SME forums.
- **WordPress/WHMCS hosting resellers in India** — they need to explain this to clients and will link the checker.
- **Small niche bloggers** — Indian web-agency blogs writing "why is my site showing a warning".

---

## 2. Publish-ready draft

### Is your SSL certificate caught by Chrome's 15 March 2027 deadline?

On 3 December 2026 Google's Chrome Root Program set a date that most Indian small-business websites have not noticed: from **00:00 UTC on 15 March 2027**, Chrome will reject any certificate whose chain to a trusted root includes a certificate authority key using ECDSA P-256.

That is not a warning about a future quantum computer. It is a change to how Chrome decides whether the padlock on your site is real.

#### What Chrome published

The numbers came out the day before the announcement, in a message to the CCADB public list. About **330 subordinate CA certificates** and **3 roots** in the Chrome Root Store use a P-256 key. They are operated by **8 CA owners** and account for roughly **25% of unexpired TLS certificates** trusted by Chrome.

The reassuring part: more than **99%** of those certificates expire before 15 March 2027, so ordinary renewal moves most of the web without anyone lifting a finger. The exposure sits with certificates issued for long terms — paid multi-year certificates, enterprise-managed fleets, and internal CAs that nobody has looked at since they were created.

Enforcement is expected in Chrome 164 and later. A certificate issued before the deadline stops working on the deadline.

#### What is not affected

Your own server's key is not the problem. Chrome said subscriber (leaf) keys are not affected at this time: a P-256 leaf key keeps working as long as no CA certificate in its chain uses P-256. Every other key type is also untouched for now.

Chrome recommends replacing affected chains with a P-384 or RSA-3072 key, and adopting hybrid ML-KEM key agreement (X25519MLKEM768) in the same change, because the P-256 distrust is an interim step on the way to post-quantum authentication via Merkle Tree Certificates.

#### How to check your own chain in two minutes

1. Open your certificate details in the browser (the padlock, then "connection is secure", then the certificate).
2. Note the key type of your own certificate, then do the same for the intermediate above it.
3. If any CA certificate in the chain shows an EC key on the P-256 curve, you are in the affected group.

Or paste the PEM into the checker on this page: it reads the certificate in your browser, names the signature algorithm and the public-key curve, and tells you which side of the line you are on. Nothing is uploaded.

#### If you are affected

Ask your certificate authority or hosting provider for a certificate issued from a chain with no P-256 CA — Chrome's guidance to CAs is to stop issuing from P-256 CAs immediately and make compliant chains the default. If you run your own internal CA, issue from a P-384 or RSA-3072 CA before 15 December 2026, which is the last date a 90-day certificate can be issued and still be expected to work past the deadline.

#### The wider context, briefly

On 2 December 2026 the NSA, CISA and the Office of the National Cyber Director urged organisations to speed up migration to post-quantum algorithms, after AI developers disclosed findings affecting deployed cryptography. Their joint statement also said the recent advances do not present an immediate and widespread threat. Chrome's P-256 change is a separate, dated, practical step in the same direction — and the one with a countdown you can act on today.

#### FAQ

**My host gave me a free certificate. Am I affected?** Most free issuers chain to RSA or P-384 roots. Check the intermediate anyway.

**Does my own P-256 key matter?** Not for this rule. Leaf keys are not affected at this time.

**What happens if I do nothing?** If your chain runs through an affected CA, Chrome 164+ shows a full-page warning instead of your site.

**Is this the NSA warning?** Related, not the same. The NSA asked for faster post-quantum migration; Chrome set a certificate-trust date.

**Why check the intermediate and not just my certificate?** Because the rule is about the CA's key, not yours.

*Sources: Google Security Blog, "Keeping HTTPS Connections Safe in Chrome", 3 December 2026; Chrome Root Program message to the CCADB public list, 3 December 2026; BleepingComputer, 4 December 2026; NSA/CISA/ONCD joint statement, 2 December 2026.*

---

## 3. Money layer

- **Click path:** checker → "what your chain means for search visibility" → skmtools audit form → paid audit (₹ one-off) → retainer for SSL + hosting + listings.
- **Gate:** the checker is free and ungated; the PDF report ("chain + hosting + search, one page") captures the email.
- **Adjacent business ideas:** (a) a ₹499 "certificate and hosting health" one-off report for Indian SMBs; (b) a reseller white-label version for web agencies who need to answer client panic in March.
- **Follow-ups that keep the page alive:** a March 2027 "what actually broke" tracker; a post-deadline page on Merkle Tree Certificates; an annual TLS/hosting health check page.
