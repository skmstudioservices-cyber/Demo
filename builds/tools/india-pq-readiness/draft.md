# India has a 2027 deadline, a 2029 deadline, and no binding rule. Where does your entity sit?

*Publish-ready draft for `/pq-readiness-india/` on skmtools. Every figure carries its source and its date. Word count: 1,192 (body copy, excluding headings and the source line).*

---

In the first week of December 2026, four things happened that most Indian organisations have not joined up.

On **2 December**, Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle signed a joint statement backing the US government's call to accelerate the migration to the NIST post-quantum standards. (Anthropic, 2 December 2026; Google Security Blog, 3 December 2026.)

On **3 December**, Chrome named the date: from **15 March 2027** it stops trusting certification authority keys that use ECDSA P-256, and shows a full-page interstitial to anyone visiting a site whose chain still ends at one. Microsoft said Edge follows by the same date, and Windows removes P-256 root certificates earlier, on **23 February 2027**. (Google Security Blog, 3 December 2026; Microsoft, reported by ctlogs.dev, 3 December 2026.)

On **4 December**, CERT-In published an advisory telling Indian organisations to build an inventory of their cryptographic assets, prioritise the systems running quantum-vulnerable public-key algorithms, and migrate in four phases — public-facing systems first, then trust anchors and HSMs, then internal and partner back ends, then the low-risk remainder. It named ML-KEM-1024 for key establishment, ML-DSA-87 for signatures, and LMS or XMSS for firmware and code signing. (CERT-In, reported by Moneycontrol, 4 December 2026, and The Economic Times, 5 December 2026.)

On **5 December**, OpenAI and Anthropic disclosed that their models had found weaknesses in some of the cryptography protecting the internet. Both said the findings do not affect the NIST post-quantum standards and are not an immediate threat to the public, and both pulled their own migration into the first half of 2027. (OpenAI, 5 December 2026.)

## The gap between the calendar and the rulebook

India has a dated ladder. The Telecom Engineering Centre's quantum-safe roadmap puts critical infrastructure and BFSI on an accelerated track: foundations by 2027, high-priority migration by 2028, full post-quantum adoption by **31 December 2029**. Every other enterprise gets 2028, 2030 and 2033. (TEC, *Quantum-Safe Ecosystem in India*, 2026.)

There is no binding rule underneath it. As of October 2026 no Indian regulator had set a binding post-quantum migration date. The RBI's 2026 cyber directions require bank encryption drawn from standards not "deprecated / demonstrated to be insecure / vulnerable" — a clause that turns deprecation into a compliance question, but sets no post-quantum date. (RBI Master Directions, 31 July 2026, para 140; CipherStance, 7 October 2026.) The RBI's Q-SAFE committee was constituted on 25 May 2026 and reports six months after its first meeting. (RBI, 25 May 2026.)

So an Indian bank, insurer, PSU or state portal is being asked to move on a schedule no regulator will enforce, while a browser enforces a different deadline in 98 days.

## What the rest of the web has already done

The transport layer moved faster than most people assume. Cloudflare reports that **73% of browser-generated connections to its network are already post-quantum encrypted**. (Cloudflare, 3 December 2026.)

The origin servers have not. In October 2026 only **18.32%** of the origin servers Cloudflare connects to supported X25519MLKEM768, against 98.13% supporting classical X25519. (Cloudflare Radar, October 2026, compiled by TechnologyChecker, 29 November 2026 — a third-party aggregation of Radar's endpoint, not a Cloudflare statement.)

An independent December census of the 10,000 most-linked domains found **64%** negotiating post-quantum key exchange across the 9,411 it could reach — 98% of the Cloudflare-hosted ones and 41% of the nginx ones. (checkpostquantum.com, December 2026 report, snapshot 6 December 2026, 12:57 UTC.)

Authentication — the part Chrome is about to enforce — has barely started. Of the **629,300,970** certificates issued in November 2026, **27.5%** chain to an issuing CA whose key is ECDSA P-256, from 64 such CA keys. **None** of the month's certificates carries a post-quantum key. (ctlogs.dev, 3 December 2026, from Certificate Transparency.)

The Indian picture: the browser half is mostly solved by your CDN, the server half is mostly not, and the certificate half has a hard date attached.

## Score your own entity

The board on this page turns that into one number. Six inputs, each scored 0 to 3 — absent, partial, in progress, done — weighted so a perfect score returns exactly 100:

- **Key agreement, weight 30.** Does your server negotiate X25519MLKEM768 with a modern browser? The only control that protects traffic today.
- **Certificate chain, weight 20.** Does any CA key in your chain use ECDSA P-256? The only input with a browser-enforced date.
- **Cryptographic inventory, weight 15.** Do you hold a CBOM — algorithms, certificates, keys, protocols? CERT-In's first ask.
- **Migration timeline, weight 15.** Is your plan mapped to your sector's TEC milestone, with dates and an owner?
- **Vendor PQC terms, weight 10.** Do your contracts require a CBOM and a PQC roadmap from suppliers?
- **Crypto agility, weight 10.** Can you swap a key-exchange group or a signature algorithm in staging?

Worked example, from the page's default state: key agreement done (3), certificate chain absent (0), inventory in progress (2), timeline done (3), vendor terms partial (1), agility absent (0).

30 × (3/3) = 30.00, plus 20 × (0/3) = 0.00, plus 15 × (2/3) = 10.00, plus 15 × (3/3) = 15.00, plus 10 × (1/3) = 3.33, plus 10 × (0/3) = 0.00. **Total 58.33, which rounds to 58 out of 100 — band "in flight."**

That is roughly where a well-run private bank lands: the engineering its CDN gave it for free is done; the paperwork and the certificate work are not. The score is not a security rating. It measures whether you can show your work when asked.

## Two things to do in the next 98 days

First, run a key-exchange test against your own domain and record the group it selects. Second, check whether any CA key in your certificate chain uses ECDSA P-256. The first tells you whether your traffic is protected today; the second, whether Chrome still trusts you on 15 March 2027.

Neither is a penetration test. A failed post-quantum handshake is not a vulnerability — most of the internet fails it.

## Questions

**Is my bank post-quantum ready?**
The transport leg probably is, if it sits behind a CDN that enables hybrid key exchange by default. The certificate chain probably is not: 27.5% of November 2026's certificates chain to a P-256 CA, and none carries a post-quantum key. (ctlogs.dev, 3 December 2026.)

**What happens on 15 March 2027 if I do nothing?**
Chrome shows a full-page interstitial to visitors whose chain ends at an ECDSA P-256 CA key. Sites on HTTP Strict Transport Security would not be reachable in Chrome at all. (Google Security Blog, 3 December 2026.)

**Does CERT-In's advisory make this mandatory?**
It directs organisations to inventory and migrate across four phases, but carries no statutory deadline. The TEC milestones — 2027/2028/2029 for CII and BFSI, 2028/2030/2033 otherwise — are roadmap targets. (TEC, 2026; CipherStance, 7 October 2026.)

**Did AI break encryption?**
No. OpenAI and Anthropic said the weaknesses are in the underlying mathematics, do not affect the NIST post-quantum standards, and are not an immediate threat to the public. Mozilla reads the advance as classical cryptanalysis on ordinary computers; CNBC described it as a potential breakthrough against lattice-based systems. Both claims are reported as their makers stated them. (OpenAI, 5 December 2026; Mozilla, 3 December 2026; CNBC, 6 December 2026.)

---

**Score your entity, then run the two checks that matter before 15 March 2027.**

*Sources: CERT-In advisory, 4 Dec 2026 · Joint statement, 2 Dec 2026 · OpenAI + Anthropic statement, 5 Dec 2026 · Google Security Blog, 3 Dec 2026 · Cloudflare, 3 Dec 2026 · Cloudflare Radar via TechnologyChecker, 29 Nov 2026 · checkpostquantum.com, 6 Dec 2026 · ctlogs.dev, 3 Dec 2026 · TEC, Quantum-Safe Ecosystem in India, 2026 · RBI, 25 May 2026 and 31 Jul 2026 · NIST FIPS 203/204/205, 13 Aug 2024.*
