# Build spec — Is your SSH key on the list? (skmtools)

**Trend:** NSA advisory "Immediate Actions to Push Toward Post-Quantum" and press release, 2 December 2026 (nsa.gov). OpenSSH changes the `ssh-keygen` default key type from Ed25519 to ECDSA NIST P-384, 5 December 2026 (github.com/openssh/openssh-portable). Joint statement from Anthropic and OpenAI on recent advances in cryptography, 5 December 2026, 592 points on Hacker News.
**Site:** skmtools.pages.dev · **Type:** Portfolio asset · **Verdict:** SHIP NOW · **Score:** 39/45
**Prototype:** `prototypes/pq-key-checker.html` — self-contained, opens offline, makes no network request.

---

## 1. Build spec

### Page structure

1. **H1** — Is your SSH key on the list?
2. **Lede** — the three dates in one sentence: NSA advisory 2 December, OpenSSH default change 5 December, and what it means for a team running servers in India.
3. **Input panel** — one textarea, one primary button, five sample-key buttons. The samples are real generated keys so the tool can be demonstrated without anyone pasting their own.
4. **Verdict card** — colour-coded (approved interim / legacy only / not on the list / target state), with the reason quoted from the advisory.
5. **Decoded detail table** — key type read from the blob, strength in bits, blob size in bytes, parsed detail (modulus bytes and exponent length for RSA, curve name and point size for ECDSA).
6. **Three KPI tiles** — days to 15 March 2027 (live, formula printed), the six key families in the NSA inventory list, and the 4-byte length prefix that makes the decode possible.
7. **Reference table** — every key type against its post-2 December status, with the action for each.
8. **Method** — the five-step computation, written so a reader can reimplement it.
9. **FAQ** — six questions, in the draft.
10. **Sources footer** — every claim dated and linked.

### The data table (columns and sources)

| Column | Source |
|---|---|
| Key type as written in the blob | Decoded from the pasted key — the 4-byte length-prefixed first string of the OpenSSH wire format |
| Strength in bits | RSA: bit length of the modulus after stripping leading zero bytes. ECDSA: curve name mapped to 256/384/521. Ed25519: 32 bytes = 256 bits |
| Post-2 December status | NSA advisory, 2 December 2026 — the inventory list of algorithms not approved under CNSA 2.0 or CNSA 1.0 |
| Action | NSA advisory steps 1–6; OpenSSH 10.6 release note for the ML-DSA signature |
| Days to 15 March 2027 | `ceil((Date.UTC(2027,2,15) − now) / 86400000)` — printed in the page |

### Copy blocks

- **Headline:** Is your SSH key on the list?
- **Subhead:** On 2 December 2026 the NSA told operators to inventory every key that is not P-384, P-521, RSA-3072 or ML-DSA. Three days later OpenSSH changed what `ssh-keygen` gives you by default. Paste a public key and this page decodes it, counts its bits, and tells you where it stands.
- **Quotable line:** "The answer is in the key, not in a policy document — `ssh-ed25519` is 256 bits and the 2 December advisory puts EdDSA on the inventory list, while `ssh-keygen` on a current build now hands you P-384."
- **CTA:** Run the free visibility audit on skmtools — it checks what Google and AI answers can read of your site, the same way this page checks what a server will accept of your key.

### SEO

- **Title:** `SSH Key Checker — Is Your Key Still Approved After the 2 December NSA Advisory?` (62 characters before the site name)
- **Meta description:** `Paste an OpenSSH public key and see its type, its bit strength and whether it survives the 2 December 2026 NSA post-quantum advisory. Runs in your browser; nothing is uploaded.` (188 characters)
- **Schema:** `WebApplication` with `applicationCategory: SecurityApplication`, `offers.price: 0`, `isAccessibleForFree: true`, plus a `FAQPage` block over the six questions below.

### Internal links to money pages

- skmtools `/audit/` — the visibility audit enquiry form (primary conversion).
- skmtools `/ai-visibility-checker/` — the adjacent free tool, same audience, same browser-only promise.
- The P-256 certificate clock build — the server-side half of the same story.
- digipincode — not linked. It has no standing on a key question.

### Outreach list

| Who | Why they would care |
|---|---|
| Hacker News (Show HN) | The 5 December front page was four consecutive post-quantum posts. A tool that answers the reader's next question is the natural Show HN that week. |
| Bruce Schneier's blog (Schneier on Security) | He is the origin of the "P-256 is broken" claim the whole wave rests on. A tool that shows what the advisory actually lists is a useful corrective to his own caveat. |
| Filippo Valsorda | His reading of the advisory is the one being argued about. The tool implements the inventory list literally, which is exactly the distinction he draws. |
| The Register, The Record, VentureBeat | All three covered the advisory on 2–4 December and none published a reader-facing checker. |
| Indian developer newsletters (Pointer, The Last Week in AWS India, Hasgeek) | The Indian angle — CA issuance, bank TLS, UPI endpoints — has not been written. |
| r/sysadmin, r/netsec, r/developersIndia | Each had a thread on the OpenSSH default change on 5 December. |
| eMudhra and the CCA India subscriber base | The commercial CA audience has a direct interest in which keys its subscribers are still running. |

---

## 2. Publish-ready draft

### Is your SSH key on the list?

On 2 December 2026 the US National Security Agency published an advisory titled *Immediate Actions to Push Toward Post-Quantum*. Its press release says "Frontier SI companies have engaged with the U.S. government to responsibly disclose recent discoveries that impact the security of some cryptographic systems currently in use" (NSA, 2 December 2026).

Three days later, on 5 December, OpenSSH merged a change that switches `ssh-keygen`'s default key type from Ed25519 to ECDSA NIST P-384 (github.com/openssh/openssh-portable, 5 December 2026). The same day, Anthropic and OpenAI published a joint statement on recent advances in cryptography, and it reached the top of Hacker News with 592 points.

Neither document says a specific algorithm is broken. What the advisory does say is precise, and it is a list: inventory everything not approved under CNSA 2.0 or CNSA 1.0, and the examples include DSA, EdDSA, "elliptic curves other than P-384 or P-521 for ECDH or ECDSA", deprecated Diffie-Hellman groups and pairing-based cryptography.

That is a checkable question, and most people running a server in India cannot answer it about their own keys. So this page answers it from the key itself.

#### What the tool does

You paste one line — the contents of `~/.ssh/id_ed25519.pub`, or `id_rsa.pub`, or whatever your hosting provider gave you. The page base64-decodes the blob, reads the length-prefixed strings inside it, and reports:

- the **key type as written inside the blob**, not the label in front of it, so a key that was renamed still gets classified correctly;
- the **bit strength**, computed from the modulus for RSA (leading zero bytes stripped, then the bit length of the first significant byte) and from the curve name for ECDSA;
- a **verdict** against the 2 December list, with the advisory's own wording as the reason.

Nothing is uploaded. The page makes no network request at all — you can open the file with your laptop in airplane mode and it still works.

#### The five answers you will get

**Ed25519 — not on the list.** 32 bytes, 256 bits, and EdDSA is named in the advisory's inventory examples. This is the default on almost every Linux distribution shipped in the last five years, which is exactly why OpenSSH changed its own default four days after the advisory.

**ECDSA P-256 — not on the list.** The advisory says "elliptic curves other than P-384 or P-521". P-256 is the single most common curve in Indian banking and government TLS, and it is the curve the P-256 certificate clock in this same portfolio is counting down to on 15 March 2027.

**ECDSA P-384 and P-521 — approved interim.** On the list. Still classical, so still a stopgap.

**RSA-3072 and above — approved interim.** The advisory gives RSA 3K as the root-certificate floor. RSA-4096 passes.

**RSA-2048 — legacy only.** The advisory tolerates it "in exceptional cases". Treat that as a dated exception with an owner and a migration date, not as a clean bill of health.

#### Why an Indian team should care this week, not next year

The advisory is addressed to National Security Systems, which most Indian businesses are not. The reason it still matters here is the certificate chain, not the server. India's certificate market is dominated by a small number of licensed CAs, and a large share of small-business sites run an end-entity certificate issued under a P-256 intermediate. The 15 March 2027 date in Chrome's root programme hits those chains regardless of what the NSA says about anyone's SSH key.

Two clocks, one question: what cryptography is my infrastructure actually using? The SSH key is the half you can check in ten seconds.

#### Frequently asked questions

**Is my key broken?** No. The advisory names no broken algorithm and stresses that the discoveries pose "no immediate and widespread threat". It tells operators to inventory and plan. The distinction between "broken" and "not on the approved list" is the whole point — Bruce Schneier's own post carries the caveat that cryptographers use a different definition of broken than everyone else, and Adam Back argues the curve list simply restates 2016 policy.

**Does OpenSSH now generate a post-quantum key by default?** No. It changed the default to P-384, which is on the approved list but is not quantum-resistant. OpenSSH 10.6 adds a hybrid ML-DSA signature (`ssh-mldsa44-ed25519`), which is the actual target state.

**I use GitHub. Does this affect my SSH key to GitHub?** GitHub has no post-quantum SSH authentication as of 5 December 2026, and a GitHub engineer in community discussion #214623 said internal technical limits are stopping it with no date given. The practical stopgap is P-384 or RSA-4096.

**Will this break my existing connections?** Changing your own key breaks nothing on the server until you remove the old public key from `authorized_keys`. Rotate, test, then remove.

**Is this legal or security advice?** No. It is arithmetic over a public key and a quotation of a published list. Read the advisory yourself; it is seven pages and it is linked below.

**Why should I trust a page that runs in my browser?** You should not trust it — you should check it. The method section prints every step, including the exact bit-length formula, so you can reproduce the result with `ssh-keygen -l -f id_ed25519.pub`, which prints the same bit count.

---

## 3. Money layer

- **Primary route:** skmtools `/audit/` — a free visibility audit, then a paid enquiry. The tool is the top of the funnel; the audit is the conversion.
- **Adjacent offer:** a one-off "cryptographic inventory" service for Indian SMBs and hosting resellers, priced per domain, delivered as a dated spreadsheet. Same buyer as the certificate clock.
- **Follow-ups that keep the page alive:** (1) a quarterly re-check of the OpenSSH default and the Chrome root programme dates; (2) a companion page listing which Indian CAs can issue a P-384 end-entity certificate today; (3) an annual "state of the approved list" post each time CNSA 2.0 milestones move.
