# Post-quantum cryptography in India: the deadlines, the 2027 certificate cliff, and the 1,022 days between them

*Draft for skmtools. Every figure carries its source and date. Nothing here says an algorithm is broken.*

---

On 5 December 2026, OpenAI and Anthropic published a joint statement: researchers at both companies had separately found weaknesses in some of the cryptography that protects the internet, while testing models that have not been released. The findings "aren't an immediate threat to the public" and do not affect NIST's post-quantum standards. Both are "aggressively bringing forward the migration" of their own systems "from several years out to the first half of 2027", critical systems finishing earlier. (OpenAI, 5 December 2026.)

Two days earlier, Chrome's Root Program had already set a date that binds far more organisations than either lab does: from 00:00 UTC on **15 March 2027**, Chrome intends to reject any TLS certificate whose chain includes a CA certificate with an ECDSA P-256 key. Affected sites get a full-page interstitial, and the change applies regardless of when a certificate was issued or when it expires. (Chrome Root Program, 3 December 2026.)

On 4 December, India's Computer Emergency Response Team issued advisory **CIAD-2026-0063**, rated **Critical**: inventory your cryptographic assets, prioritise systems running RSA, Diffie-Hellman and elliptic-curve cryptography, plan a time-bound migration to ML-KEM-1024 and ML-DSA-87 run in hybrid with classical algorithms. It sets no dates. (CERT-In, 4 December 2026.)

One line: a critical recommendation, a national roadmap, a browser deadline — only the last has a date.

## 0 of 5

We checked each instrument against its own text, not a news summary. As of 8 December 2026:

- **CERT-In** — CIAD-2026-0063, 4 December 2026, Critical severity, no date. (CERT-In.)
- **RBI** — its Q-SAFE committee (25 May 2026) reports within six months of its first meeting; unpublished. The binding cyber directions of 31 July 2026 (para 140) require algorithms from standards "not deprecated / demonstrated to be insecure": a future deprecation becomes a compliance question, with no date named. (RBI, 25 May 2026; 31 July 2026.)
- **SEBI** — the CSCRF of 20 August 2024 names post-quantum risk in risk assessments and, in Box Item 7, asks for a cryptographic asset inventory with critical assets prioritised for PQC migration. No date. (SEBI, 20 Aug 2024.)
- **IRDAI and NPCI** — no instrument of their own. NPCI's MD and CEO sits on RBI's Q-SAFE committee, which is participation in someone else's process. (PQC Security, 1 October 2026.)

The count is **0 of 5**. CipherStance reached the same conclusion in October 2026: a roadmap date is not a regulator deadline. (CipherStance, 7 October 2026.)

## The roadmap, and why it is not a rule

The National Quantum Mission roadmap of May 2026, carried by TEC, sets two tracks. Critical information infrastructure — government, strategic, defence, power, telecom, transport and BFSI — should build foundations by 2027, migrate high-priority systems by 2028 and reach full post-quantum adoption by 2029. Everyone else: 2028, 2030, 2033. It also recommends a vendor cryptographic bill of materials from FY2026-27, mandatory through procurement from FY2027-28 — a recommendation to buyers, not a duty on vendors. (TEC, *Quantum Safe Ecosystem in India*, May 2026.)

Planning targets, not rules: nobody can be fined for missing 2029 today.

## The date that does bite: 15 March 2027

Chrome counted the exposure first. As of 2 December 2026, roughly **330** subordinate CA certificates and **3** roots it trusts carry a P-256 key, run by **8** CA owners and covering about **25%** of the unexpired TLS certificates Chrome trusts. More than **99%** of those expire before 15 March 2027, so ordinary renewal carries most sites across. (Chrome Root Program, 3 December 2026.)

The risk sits in the remainder, and in chains that renew automatically from the same P-256 CA. Chrome's sharpest example: a 90-day certificate issued from a P-256 CA on or after **15 December 2026** is still valid on 15 March 2027 and stops working before it expires. Issued on 15 December, it expires on 15 March — the same day.

For an organisation on India's CII track, that is **1,022 days** before the 2029 full-adoption milestone — 15 March 2027 to 31 December 2029. The date you were probably quoted is more than two and a half years after the one that puts a warning page in front of your customers.

## What to do, in the order the dates do it

1. **Check the chain, not the leaf.** Chrome: *Connection is secure* → *Certificate is valid* → *Details*, then inspect each intermediate and the root. If any CA certificate lists `EC` with `prime256v1`, `secp256r1` or `P-256`, your chain is in scope. (Chrome Root Program, 3 December 2026.)
2. **Fix the chain before 15 March 2027.** Move issuance to a CA whose full chain carries no P-256 CA key — P-384 or RSA-3072 and above. Ask your CA or host to make that chain the default for automated issuance, so routine renewals migrate you without a decision.
3. **Turn on TLS 1.3 with X25519MLKEM768**, with P-384 as the interim key exchange where hybrid cannot yet be deployed — CERT-In asks for both. (CERT-In, 4 December 2026.)
4. **Automate issuance**, as CERT-In asks, with ACME-style lifecycle management: in a year where a browser may move a date earlier with less notice, a manual renewal calendar is the failure mode.
5. **Then the inventory.** A cryptographic bill of materials, systems ranked by internet exposure, data sensitivity, secrecy lifespan and regulatory scope — CERT-In's own ordering, and the only way to answer "are we late" with a number.

## The harvest-now problem, stated plainly

CERT-In names harvest-now-decrypt-later as the reason the transition cannot wait for a working quantum computer: traffic recorded today can be decrypted later. Exposure depends on how long your data must stay confidential, not on when a machine arrives. A 12-year retention on the CII track outlives the 2029 milestone by about 8.9 years; 8 years on the non-CII track, by about 0.9. (Retention minus days-to-milestone ÷ 365.25.)

## FAQ

**Is there a binding post-quantum deadline in India?**
No. CERT-In's advisory is Critical and recommends a time-bound strategy without a date. The roadmap gives years, not dates, and no sector regulator has adopted them as a rule. (CERT-In, 4 Dec 2026; TEC, May 2026; CipherStance, 7 Oct 2026.)

**What happens to my site on 15 March 2027?**
If any CA certificate in your chain uses an ECDSA P-256 key, Chrome intends to show a full-page warning; with HSTS the site is unreachable in Chrome. Leaf certificates with P-256 keys are unaffected — only CA certificates in the chain. (Chrome Root Program, 3 December 2026.)

**Does this mean P-256 is broken?**
No such claim is made here, by Google or by the labs. OpenAI and Anthropic say the findings "aren't an immediate threat to the public", have not published the mathematics, and say NIST's standards are unaffected. Google has not linked its P-256 decision to the undisclosed discovery. (OpenAI, 5 December 2026; BleepingComputer, 4 December 2026.)

---

*Sources, all dated: OpenAI/Anthropic joint statement, 5 Dec 2026 · CERT-In CIAD-2026-0063, 4 Dec 2026 · Chrome Root Program and Google Security Blog, 3 Dec 2026 · TEC, Quantum Safe Ecosystem in India, May 2026 · RBI Q-SAFE, 25 May 2026 · RBI cyber directions, 31 Jul 2026 · SEBI CSCRF, 20 Aug 2024 · CipherStance, 7 Oct 2026 · PQC Security, 1 Oct 2026 · Medianama, 7 Dec 2026 · Moneycontrol, 4 Dec 2026.*

*A record and arithmetic, not legal, security or compliance advice.*
