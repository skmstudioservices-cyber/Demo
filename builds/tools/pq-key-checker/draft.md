# Publish-ready draft — Is your SSH key on the list? (skmtools)

**Target:** skmtools.pages.dev `/pq-key-checker/` · **Word count:** ~980 · **Every statistic carries a source and a date.**

---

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
