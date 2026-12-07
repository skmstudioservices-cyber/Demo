# Build spec — India's post-quantum readiness board (skmtools)

**Concept:** India's post-quantum readiness board — how many of the country's top domains pass a PQ handshake
**Type:** Portfolio asset · **Verdict:** SHIP NOW · **Score:** 40/45 · **Tier:** T0 · **Window:** 206 days
**Target site:** skmtools → `/pq-readiness-india/` · **Money page:** skmtools `/audit/` enquiry
**Source trend:** https://openai.com/index/joint-statement-recent-advances-cryptography/ (5 Dec 2026)
**Publish by:** 20 Dec 2026 · **Hard stop:** 15 Mar 2027 (Chrome's P-256 CA trust change)

---

## 1. Why this page exists

Four dated things landed inside 72 hours, and they point at the same question from different directions:

| Date | What landed | Source |
|---|---|---|
| 2 Dec 2026 | Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, Oracle sign a joint statement backing an accelerated NIST PQC migration | Anthropic, 2 Dec 2026; Google Security Blog, 3 Dec 2026 |
| 4 Dec 2026 | CERT-In advisory: inventory cryptographic assets, prioritise quantum-vulnerable public-key systems, migrate in four phases | CERT-In, reported by Moneycontrol 4 Dec 2026 and ET 5 Dec 2026 |
| 5 Dec 2026 | OpenAI and Anthropic disclose cryptographic weaknesses their models found, state they do not affect the NIST PQC standards, and pull their own migration into H1 2027 | OpenAI, 5 Dec 2026 |
| 3 Dec 2026 | Chrome confirms 15 March 2027 as the date it stops trusting ECDSA P-256 CA keys | Google Security Blog, 3 Dec 2026 |

The coverage that followed was either global (arewepostquantum.com, Quantum Guard for Mac, both launched on Product Hunt on 5 Dec 2026) or vendor-shaped. **Nobody built the Indian version**: which Indian entities are affected, which Indian deadline binds them, and what a defensible score looks like. That gap is the page.

## 2. Page structure, section by section

1. **Kicker + H1 + lede** — the claim in the headline, the two dates in the lede, the tool promised in the second sentence.
2. **Clock strip** — three counters computed on load: 78 days to Windows P-256 root removal (23 Feb 2027), 98 days to Chrome and Edge CA trust (15 Mar 2027), 1,120 days to TEC's CII/BFSI full-adoption milestone (31 Dec 2029). The as-of timestamp prints under it, so a screenshot always carries its date.
3. **The scorer** — entity-type selector (BFSI/CII, other enterprise, website only), six weighted inputs on a 0–3 segmented control, live result panel with the score, the band, the binding date and the full arithmetic string.
4. **The board** — five illustrative profiles scored by the same function, with the mean printed underneath. Labelled illustrative, not a scan.
5. **The dated ladder** — eleven rows, every one with its source and date.
6. **Four figures** — the four numbers that make the case, each with its source and its date, in a two-column block.
7. **Method** — the formula, the weight justification, the bands, and what the score is not.
8. **Sources** — eleven entries, dated.
9. **CTA** — the P-256 certificate clock and the key checker, both already built.
10. **Footer** — the honesty line: a failed PQ handshake is not a vulnerability.

## 3. The data table

The board's columns, and where each value comes from:

| Column | Type | Source | Status |
|---|---|---|---|
| domain | text | Defined Indian domain set: top 50 banks, top 20 insurers, 20 PSUs, 36 state government portals, 10 payment switches | **To collect** |
| sector | select | BFSI / PSU / government / payments / media | To collect |
| negotiated key-exchange group | text | TLS 1.3 ClientHello offering X25519MLKEM768 first; record the group the server selects | **To collect** — TLS scan |
| certificate signature algorithm | text | Leaf certificate plus every CA in the chain | **To collect** — TLS scan |
| P-256 CA in chain | boolean | Any issuing CA key on ECDSA P-256 | **To collect** — CT log lookup |
| days to 15 Mar 2027 | computed | Fixed date minus scan date | Computed |
| score | computed | The six-input formula, scored from the scan plus a desk check of published policy | Partly computed |
| source + scan date | text | Every row carries the exact timestamp of its scan | To collect |

**The honest status:** the scan is the one thing this build cannot do. It needs an outbound TLS client against ~136 Indian domains, a defined and repeatable method, and a timestamp per row. That is a Data Collector job, routed below. Until it lands, the board ships with five **illustrative profiles** and says so in the copy, in the table caption and in `meta.json`.

## 4. The formula

```
score = 30 × (keyAgreement / 3)
      + 20 × (certificateChain / 3)
      + 15 × (inventory / 3)
      + 15 × (timeline / 3)
      + 10 × (vendorTerms / 3)
      + 10 × (agility / 3)
```

Weights sum to 100. Each input is scored 0 (absent), 1 (partial), 2 (in progress), 3 (done).

| Input | Weight | Why this weight |
|---|---|---|
| Key agreement | 30 | The only control that protects traffic today and defeats harvest-now-decrypt-later. CERT-In's first migration phase. |
| Certificate chain | 20 | The only input with a hard, browser-enforced, dated deadline (15 Mar 2027). |
| Cryptographic inventory | 15 | CERT-In's first ask, and TEC's first milestone: you cannot migrate what you have not listed. |
| Migration timeline | 15 | Maps the entity to its sector milestone — 2027/2028/2029 for CII and BFSI, 2028/2030/2033 otherwise. |
| Vendor PQC terms | 10 | TEC recommends CBOM in procurement from FY 2026-27, mandatory from FY 2027-28. Third-party risk is most of the risk. |
| Crypto agility | 10 | The only durable property. When the next algorithm lands, agility is what makes the swap cheap. |

**Bands:** 0–24 not started · 25–49 early · 50–74 in flight · 75–89 advanced · 90–100 ready.

**Worked sample (the page's default state):** key agreement 3, certificate chain 0, inventory 2, timeline 3, vendor terms 1, agility 0.

```
30 × (3/3) = 30.00
20 × (0/3) =  0.00
15 × (2/3) = 10.00
15 × (3/3) = 15.00
10 × (1/3) =  3.33
10 × (0/3) =  0.00
                ─────
total          58.33  →  58 / 100, band IN FLIGHT
```

Verified twice: the shipped page's own `score()` under Node returns 58.3333 → 58, and an independent Python implementation of the same weights returns 58.3333 → 58.

## 5. Copy blocks

- **Headline:** India has a 2027 deadline, a 2029 deadline, and no binding rule. Where does your entity sit?
- **Subhead:** On 4 December 2026 CERT-In told Indian organisations to inventory their cryptography and start moving to post-quantum algorithms. On 15 March 2027 Chrome stops trusting certificate authorities that use an ECDSA P-256 key. This page scores your entity on six weighted inputs, prints the arithmetic, and names the date that binds you.
- **Quotable line:** CERT-In asked for a cryptographic inventory on 4 December 2026; Chrome enforces a certificate change on 15 March 2027; TEC wants CII and BFSI fully post-quantum by 31 December 2029 — and no Indian regulator has yet made any of it binding.
- **CTA:** Score your entity, then run the two checks that matter before 15 March 2027.

## 6. SEO

- **Title (54 chars):** Post-Quantum Readiness India | Score Your Entity in 60s
- **Meta (137 chars):** CERT-In's 4 Dec 2026 advisory makes a cryptographic inventory urgent. Score your Indian entity on six weighted inputs and see the date that binds you.
- **H1:** as above.
- **URL:** `/pq-readiness-india/`
- **Schema:** `WebApplication` (name, applicationCategory `BusinessApplication`, offers price 0 INR, featureList) + `FAQPage` with the five questions from the draft + `HowTo` for the three-step self-check.
- **Internal links:** `/p256-certificate-clock/`, `/pq-key-checker/`, `/audit/` (money page), `/ai-visibility-check/` (sibling tool).
- **Keywords targeted:** post-quantum readiness India · does my bank support post-quantum · PQ handshake test · TLS 1.3 hybrid key exchange · India post-quantum migration · CBOM India · CERT-In post-quantum advisory.
- **Demand evidence:** none obtained. No keyword tool was run and Search Console shows no impressions for this cluster. This page is built on the trend and the policy calendar, not on measured demand — stated plainly so nobody plans traffic against it.

## 7. AI visibility plan

- **The one quotable statistic:** 27.5% of the 629,300,970 certificates issued in November 2026 chain to a CA key on ECDSA P-256, and none of them has a post-quantum key (ctlogs.dev, 3 Dec 2026).
- **The method paragraph** is section 7 on the page, in prose, with the formula as a plain code block so it survives extraction.
- **The table** carries `<th>` scope and a caption naming it illustrative — the single most important honesty control on the page.
- **Schema** as above; the FAQ answers are written as complete sentences that stand alone when quoted.
- **Crawlability:** the page is static, no client-side rendering needed for the prose, no `llms.txt` required — the answer is in the HTML, and the tool is an enhancement.

## 8. Outreach list (named)

| Who | Why they would cite it | Angle to pitch |
|---|---|---|
| **MediaNama** | Covers Indian policy and internet infrastructure with a technical read; the CERT-In advisory is squarely theirs | "CERT-In told Indian firms to inventory crypto on 4 Dec. Here is the score for a typical Indian bank." |
| **The Ken** | Long-form on Indian business and technology; a scored board is their kind of artefact | The gap between the 2029 roadmap and what BFSI has actually done |
| **FactorDaily / Inc42** (fintech desks) | Indian startup and fintech readers asking what compliance will cost | "Six inputs, one score, and the 78-day certificate clock" |
| **Hasgeek / Rootconf community** | India's practitioner security community; they will argue with the weights in public, which is the point | Publish the weights and invite the correction |
| **ISACA Mumbai / Bangalore chapter newsletters** | Compliance audience that needs a defensible checklist | The CBOM and the procurement clause |
| **CISO Platform (India)** | Practitioner forum with a newsletter | The four CERT-In phases mapped to a score |
| **BleepingComputer / Help Net Security** | Already covering the 15 March 2027 change; they lack an India cut | "Chrome's deadline hits 27.5% of certificates — what that means for Indian banks" |
| **ctlogs.dev** | Published the 27.5% figure; a link both ways is natural | Offer the India breakdown of their number |
| **KavachQ / CipherStance** (Indian PQC consultancies) | Both already publish Indian regulatory explainers; a free scorer is complementary, not competing | Link exchange on the regulatory timeline |
| **r/india_cybersecurity, r/netsec** | Practitioner reach | Post the method, not the product |

## 9. Risk line

A failed post-quantum handshake is **not a vulnerability**. Most of the internet still fails it, and saying otherwise would be both wrong and defamatory. The page reports the group a server negotiated and the timestamp of the observation, never a verdict on the entity's security. No named Indian bank, insurer or government portal is called insecure, in the build, the draft or the meta. The 1.07%-style figures from other cards do not appear here at all. The OpenAI and Anthropic findings are reported as the companies describe them, with the contested framing (Mozilla's "classical cryptanalysis" reading, CNBC's lattice-cryptography reading) attributed to whoever said it.

## 10. Routing

| Job | Agent | Why | Order |
|---|---|---|---|
| TLS scan of the defined Indian domain set, with a timestamp per row | **Data Collector** | The board's real data does not exist yet. Firecrawl cannot do a TLS handshake; this needs a scripted client and a repeatable method. | 1 |
| Visual pass and the promoted page design | **Design** | The layout is frozen at `designs/layouts/india-pq-readiness/`; Design adapts it to skmtools' own tokens. | 2 |
| Publish at `/pq-readiness-india/`, carry the schema, link from `/audit/`, drop the noindex | **Dev** | The build is static and self-contained; Dev owns the move into the site's stack. | 3 |

## 11. Promotion

Dev rebuilds the page in skmtools' own stack at `/pq-readiness-india/`, carries the `WebApplication` + `FAQPage` + `HowTo` schema from section 6, links it from `/audit/` and from `/p256-certificate-clock/`, drops the `noindex` tag, and adds it to the sitemap. The owner promotes; the agent never marks the card Shipped or Approved.
