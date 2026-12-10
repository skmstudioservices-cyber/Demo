# RBI says two-thirds of Indian financial firms cannot list their own encryption. Can you?

On 9 December 2026, RBI's Q-SAFE expert committee released **SETU** — 21 recommendations for banks, non-banking finance companies, payment operators and the rest of the financial sector, with a phased migration to post-quantum cryptography and **full adoption targeted for December 2029**.

The framework is thorough. The number underneath it is not comfortable.

RBI surveyed 80 financial-sector entities. **Only 33% had a cryptographic inventory in place.** Another 46% were still building one. **21% had none at all.**

That is the first finding, and it is the one that matters, because every later step in SETU — priority migration, end-to-end testing, the proposed readiness index — depends on a firm being able to answer a simple question: what encryption do we actually run, and where?

## The gap is not where you think it is

The most useful number in the survey is not the 33%. It is this one: **84% of respondents had no inventory of cryptography embedded in third-party applications, vendor products and cloud services.**

Most firms that have started can name their own TLS certificates and their own signing keys. Almost none can name the cryptography inside the payment SDK, the core banking module, the cloud key service and the three SaaS tools that touch customer data. A migration plan built on the first list looks complete and is not.

Three more numbers from the same survey:

- **56%** had not started post-quantum adoption at all.
- About **three-quarters** had not evaluated a single PQC algorithm.
- **58%** review their crypto inventory only ad hoc or never, and more than half have not assessed how complete it is.

## Why 2029 and not 2035

The dates come from the Department of Science and Technology's national quantum-safe roadmap, which SETU aligns to: build the foundations by 2027, migrate high-priority systems by 2028, and complete adoption across critical information infrastructure — BFSI included — by 2029.

SETU splits the work the same way:

- **By December 2027:** a board-approved quantum policy, a named senior executive accountable for preparedness, a complete inventory of cryptographic assets, and priority systems identified.
- **By December 2028:** migration of critical payment systems, digital banking channels, customer authentication, interbank communication and market infrastructure, with cloud and vendor dependencies assessed.
- **By December 2029:** full adoption, tested end to end at representative transaction volumes, with a financial-sector Quantum Readiness Index measuring governance, inventory, risk, migration progress, vendor readiness, testing and workforce capability.

The committee also asked for a dedicated financial-sector quantum testing laboratory, with separate pathways for innovation and for security migration. Neither the lab nor the index exists yet.

## The constraint nobody budgets for

Asked what was holding them back, respondents named system and technology readiness first (**88%**), skilled manpower second (**83%**) and vendor support third (**76%**). More than half expected the financial impact to be high or very high, driven by application upgrades and changes to hardware security modules and public-key infrastructure.

There is a second-order problem the framework is explicit about: larger post-quantum keys and heavier computation can raise latency, reduce throughput and strain HSMs, payment switches, POS terminals and handsets. India's payments system runs at high volume and low latency. A migration that works in a lab can fail at 9pm on a festival Friday.

## Where you sit, in seven questions

We built a scorer. It is seven yes/no questions, each with a published weight, and it prints its own arithmetic:

1. A board-approved quantum or cryptography policy exists — **15 points**
2. A named senior executive is accountable — **10**
3. You hold a cryptographic inventory of your own systems — **20**
4. That inventory covers vendor products and cloud services — **15**
5. The inventory is reviewed at least quarterly — **10**
6. You have evaluated at least one post-quantum algorithm — **15**
7. You have a test plan at representative transaction volumes — **15**

Total 100. The bands: 0–39 not started, 40–69 inventory phase, 70–89 migration-ready, 90–100 ahead of the deadline.

The weights are ours, not RBI's. We weighted the inventory at 20 and the vendor coverage at 15 because the survey says those are where firms actually fail. If you disagree with the weights, change them — the point is that the number is checkable, not that it is official.

## What to do on Monday

Three things, in this order, and none of them cost a project budget.

**Write down what you think your inventory is.** Half a page, from memory. Then ask your infrastructure lead for the same half page, separately. The gap between the two documents is the real starting position.

**Ask three vendors one question:** which cryptographic algorithms does your product use for data at rest, in transit and in signatures, and when will you support a post-quantum option? SETU's 2029 date is not achievable if a vendor answers "roadmap not published."

**Put the December 2027 milestone in the next board pack.** Not the 2029 date. The 2027 one, because that is the date by which the inventory has to exist, and an inventory is the only item on the list that cannot be bought.

---

## Questions people ask

**Does SETU apply to a small NBFC?**
The committee recommended that implementation be proportionate to the size, complexity, criticality and risk profile of each institution. That is a principle, not a threshold — no size cut-off has been published.

**What counts as a cryptographic asset?**
Anything that relies on a key or a certificate: TLS on your own domains, signing keys, HSM key stores, encrypted database columns, VPN and SSH keys, tokenisation services, and the cryptography baked into vendor products you do not control.

**Is the Quantum Readiness Index mandatory?**
It is proposed, not notified. SETU is a committee framework. Treat the 2029 date as the national roadmap target, not a rule with a penalty attached — yet.

**Is the score an audit?**
No. Seven yes/no questions with published weights. An audit looks at actual key material, certificate chains and vendor contracts.

**Why is this on a business-visibility site?**
Because the same skill — turning a published index into a score someone can check in two minutes — is what skmtools already does for search visibility. The scorer is free and it stays free.

---

*Sources: RBI, Report of the Expert Committee on Quantum Security (Q-SAFE) — SETU framework, released 9 December 2026; the survey of 80 financial-sector entities in §3.3 of the same report; ETBFSI's coverage of 10 December 2026. The seven questions, their weights and the four bands are SKM Studio's own and are not RBI's. Not legal, security or compliance advice.*
