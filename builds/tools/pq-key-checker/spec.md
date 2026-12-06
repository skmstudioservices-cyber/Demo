# Build spec — Is your SSH key on the list? (skmtools)

**Trend:** The NSA's post-quantum advisory and the OpenSSH default-key change, five days apart.
**Site served:** skmtools (tools cluster) — free browser tools that answer one question and print their own arithmetic.
**Type:** tools (it decodes and computes) · **Tier:** T0 Breaking · **Score:** 42/45 · **Verdict:** SHIP NOW
**Built:** `builds/tools/pq-key-checker/` — self-contained, opens offline, zero external requests.
**Hub URL:** https://skm-lab.pages.dev/builds/tools/pq-key-checker/
**Publish by:** 8 December 2026 · **Hard stop:** 15 March 2027 (the certificate clock)

---

## 1. Page structure

| # | Section | Job | Notes |
|---|---|---|---|
| 0 | Kicker, H1, lede | Put the date and the question in the first two lines | "On 2 December 2026 the NSA told operators to inventory every key that is not P-384, P-521, RSA-3072 or ML-DSA." |
| 1 | Input panel | The whole product: one textarea, one button, five sample keys | Samples are real generated keys, so the tool can be demonstrated without anyone pasting their own |
| 2 | Verdict card | Colour-coded answer, quoting the advisory's own words | Four states: target state · approved interim · legacy only · not on the list |
| 3 | Decoded detail table | Prove the answer: type read from the blob, bits, blob size, parsed detail | The bit formula is printed in the Method section |
| 4 | Three KPI tiles | Days to 15 March 2027 (computed live), the 5 inventory examples, the 4-byte length prefix | The day count is the only live number; it is computed, not typed |
| 5 | Reference table | Every key type against its status | 8 rows, one action per row |
| 6 | Timeline | Five days, four documents, every date sourced | This is the block a journalist quotes |
| 7 | Method | Five steps, written so a reader can reimplement the decode | The trust mechanism: the arithmetic is public |
| 8 | FAQ | Six questions | Feeds FAQPage schema |
| 9 | CTA | skmtools visibility audit | The money page |
| 10 | Footer | Provenance and the "not advice" line | Every claim dated and linked |

## 2. The data table (columns and sources)

| Column | What it holds | Source | Date |
|---|---|---|---|
| Key type | The first length-prefixed string inside the base64 blob, not the label in front of it | Decoded from the pasted key (OpenSSH wire format) | n/a — computed |
| Strength in bits | RSA: bit length of the modulus after stripping leading zero bytes. ECDSA: curve name → 256/384/521. Ed25519: 32 bytes = 256 bits | Computed by the page | n/a — computed |
| Post-advisory status | Target state / approved interim / legacy only / not on the list | NSA advisory "Immediate Actions to Push Toward Post-Quantum" (PP-26-4956 v1.0) | 2 Dec 2026 |
| The inventory list | DSA · EdDSA · elliptic curves other than P-384 or P-521 for ECDH or ECDSA · deprecated Diffie-Hellman groups · pairing-based cryptography | Same advisory, step 1 | 2 Dec 2026 |
| RSA floor | "Verify the use of RSA 3K or P-384 as the base size for roots"; footnote: 2K "may be required for legacy support in certain instances" | Same advisory, step 3 | 2 Dec 2026 |
| OpenSSH default | `ssh-keygen` with no key type now generates ECDSA NIST P-384; default ECDSA size raised 256 → 384 bits; hybrid ML-DSA-44/Ed25519 moved first in the signature preference order | OpenSSH commit `5b63da2` (Damien Miller) | 3 Dec 2026 |
| Composite types | `ssh-mldsa87-p384` and `ssh-mldsa87-p384-cert` added, neither enabled by default | OpenSSH commits | 4 Dec 2026 |
| Joint statement | Unreleased models found weaknesses in "the underlying mathematics"; "not an immediate threat to the public"; does not affect NIST PQC standards; both firms move their own migration to H1 2027 | OpenAI / Anthropic joint statement | 5 Dec 2026 |
| Certificate cliff | Chrome stops trusting ECDSA P-256 CA keys, 00:00 UTC | Google Security Blog; recorded in `builds/tools/p256-certificate-clock/` | 3 Dec 2026 (event 15 Mar 2027) |
| Migration horizon | Large organisations to have a plan by 2028 and finish by 2035 | NCSC timeline, reported by Infosecurity Magazine | 3 Dec 2026 |

**Sample keys** were generated for this page with OpenSSL/ssh-keygen and are throwaway fixtures. They are not anyone's real key. The page never transmits a key: it has no network call at all.

## 3. The computation

```
blob        = base64_decode(second whitespace field of the first line)
readStr(o)  = (n = uint32_be(blob[o..o+4]); bytes = blob[o+4 .. o+4+n]; next = o+4+n)

keyType = readStr(0).bytes                       # read from inside the blob, never the label

ssh-rsa:        e = readStr(o); n = readStr(o.next)
                bits = bitLength(n)              # strip leading 0x00 bytes, then
                                                 # (len - leadingZeros - 1) * 8 + bit_length(first byte)
ssh-ed25519:    bits = 32 * 8 = 256
ecdsa-sha2-*:   curve = readStr(o).bytes; bits = {nistp256:256, nistp384:384, nistp521:521}[curve]
ssh-dss:        bits = bitLength(p)
*mldsa*:        target state, no bit count

verdict = classify(keyType, bits, curve) against the advisory list
days_to_2027_03_15 = ceil((Date.UTC(2027,2,15) - now) / 86400000)
```

**Classification weights.** There is no weighted score — the verdict is a rule table, not a sum, and saying so is the point. The four rules, in order of precedence:

1. key type contains `mldsa` → **target state** (post-quantum signature).
2. `ssh-ed25519`, `sk-ssh-ed25519@openssh.com` → **not on the list** (EdDSA is named in the advisory's inventory examples).
3. `ecdsa-sha2-*` with curve `nistp384` or `nistp521` → **approved interim**; any other curve (P-256 included) → **not on the list**.
4. `ssh-rsa` with bits ≥ 3072 → **approved interim**; below 3072 → **legacy only**. `ssh-dss` → **not on the list**.

**Sample run, stated in full.** `ssh-rsa` sample: the modulus field is 257 bytes, first byte `0x00`, next byte `0xDA` = `11011010` (8 significant bits). bits = (257 − 1 − 1) × 8 + 8 = 2048 → below the 3,072 floor → **legacy only**. Same decode on the other four samples: `ssh-ed25519` → 32 × 8 = 256 → **not on the list**; `ecdsa-sha2-nistp256` → curve `nistp256` → 256 → **not on the list**; `ecdsa-sha2-nistp384` → 384 → **approved interim**; `ssh-rsa` 513-byte modulus with a leading `0x00` → (513 − 1 − 1) × 8 + 8 = 4096 → **approved interim**. An independent Python decode of the same five blobs returns 256 / 256 / 384 / 2048 / 4096, matching the page exactly.

## 4. Copy blocks

- **Headline:** Is your SSH key on the list?
- **Subhead:** On 2 December 2026 the NSA told operators to inventory every key that is not P-384, P-521, RSA-3072 or ML-DSA. The next day OpenSSH changed what `ssh-keygen` gives you by default. Paste a public key and this page decodes it, counts its bits, and tells you where it stands.
- **Quotable line:** "The answer is in the key, not in a policy document: `ssh-ed25519` is 256 bits and EdDSA is on the advisory's inventory list, while `ssh-keygen` with no arguments now hands you P-384 — approved interim, not post-quantum."
- **CTA:** Run the free visibility audit on skmtools — it checks what Google and AI answers can read of your site, the same way this page checks what a server will accept of your key.

## 5. SEO

- **SEO title:** `SSH Key Checker | See If Your Key Is Still Approved After 2 December` (formula: target keyword | searcher's outcome)
- **Meta description:** `Paste an OpenSSH public key and see its type, its bit strength and whether it survives the 2 December 2026 NSA post-quantum advisory. Runs in your browser; nothing is uploaded.` (188 chars)
- **Schema:** `WebApplication` — `applicationCategory: SecurityApplication`, `operatingSystem: Any`, `offers.price: 0`, `isAccessibleForFree: true` — plus a `FAQPage` block over the six questions in the draft. Add `SoftwareApplication.softwareHelp` pointing at the Method section.
- **Canonical:** `https://skmtools.pages.dev/pq-key-checker/`

## 6. Internal links to money pages

| Target | Anchor | Why |
|---|---|---|
| skmtools `/audit/` | "free visibility audit" | Primary conversion. Same audience, same browser-only promise |
| skmtools `/ai-visibility-checker/` | "check what AI answers say about your site" | Adjacent free tool, second-step engagement |
| `builds/tools/p256-certificate-clock/` | "the certificate half of the same clock" | The 15 March 2027 cliff, already built |
| digipincode | not linked | A pincode page has no standing on a key question |

## 7. Outreach list

| Who | Why they would care | Ask |
|---|---|---|
| Hacker News (Show HN) | The story reached the front page twice in five days on its own; a checker answers the next question the thread asks | Show HN post, link the hub build |
| Ars Technica security desk | Published "The NSA's six steps to prepare for post-quantum cryptography", 3 Dec 2026, with no reader-facing tool | One line: "a decoder that classifies your own key" |
| Infosecurity Magazine | Covered the advisory on 3 Dec 2026 and the NCSC's 2028/2035 timeline | News peg for a follow-up |
| TechCrunch / The Verge / AP | All three covered the 5 Dec joint statement; none published a checker | Reader utility for a follow-up |
| Linuxiac | Broke the OpenSSH default change on 6 Dec 2026 | The key-type decoder is the missing companion |
| The Register (security) | Covers OpenSSH defaults and CA policy | Story angle: what the new default actually gives you |
| r/sysadmin, r/netsec, r/developersIndia | Where the default change is being discussed by the people affected | Answer threads with the tool, not a link drop |
| Indian CA community (eMudhra, CCA India subscribers) | Their subscribers are running these keys; the 15 March 2027 cliff is theirs | Vendor-agnostic explainer offer |
| skmtools newsletter list | Warm audience, one-click conversion to the audit | One send, tool first |

## 8. Money layer

- **Primary route:** skmtools `/audit/` — free visibility audit → paid enquiry. Click path: tool → CTA → audit form → enquiry.
- **Adjacent offer:** a one-off cryptographic-inventory service for Indian SMBs and hosting resellers, priced per domain, delivered as a dated spreadsheet. Same buyer as the certificate clock.
- **Gating:** free, no email. The tool is the link magnet; gating it would kill the citations that make it one.
- **Follow-ups that keep the page alive:** (1) a quarterly re-check of the OpenSSH default and the Chrome root programme dates; (2) a companion page listing which Indian CAs can issue a P-384 end-entity certificate today; (3) an annual "state of the approved list" post each time a CNSA 2.0 milestone moves.

## 9. Risk line

Highest in this run. No one has named the affected algorithm. The advisory names none and the joint statement says only "the underlying mathematics". So: report the OpenSSH default change as fact, report the joint statement as attributed to OpenAI and Anthropic, and never tell a reader their key is compromised. This page answers "is my key on the published list", which is a different and answerable question. No allegation against any CA or company.
