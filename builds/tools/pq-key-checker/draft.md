# Is your SSH key on the list?

**Target:** skmtools.pages.dev `/pq-key-checker/` · **Word count:** ~1,050 · every statistic carries a source and a date.

---

On 2 December 2026 the US National Security Agency published a press release telling operators of national security systems to "immediately accelerate the transition to post-quantum cryptography", and with it an advisory titled *Immediate Actions to Push Toward Post-Quantum* (NSA, 2 December 2026). The release says "Frontier SI companies have engaged with the U.S. government to responsibly disclose recent discoveries that impact the security of some cryptographic systems currently in use."

It names no broken algorithm. That is the detail most of the coverage skipped.

The next day, 3 December 2026, OpenSSH developer Damien Miller committed a change that switches `ssh-keygen`'s default key type from Ed25519 to ECDSA NIST P-384, and raises the default ECDSA key size from 256 to 384 bits (OpenSSH commit `5b63da2`, 3 December 2026). A second commit the same day moved the hybrid ML-DSA-44/Ed25519 signature to the front of the algorithm preference order. On 4 December the project added `ssh-mldsa87-p384` composite keys, neither enabled by default. The changes are in OpenBSD-current and the portable tree, and not yet in a stable release (Linuxiac, 6 December 2026).

On 5 December 2026, OpenAI and Anthropic published a joint statement saying that, while testing unreleased models, each company "separately found weaknesses in some of the cryptography that protects the internet", that "the weaknesses are in the underlying mathematics and have always existed", that they "do not affect NIST's post-quantum standards", and that they "aren't an immediate threat to the public" (OpenAI, 5 December 2026). Both companies said they are pulling their own migration forward to the first half of 2027.

Three documents, four days, and one question in front of anyone who runs a server: what is my key actually made of?

## The answer is in the key, not in the policy

Most people cannot answer that about their own keys. `~/.ssh/id_ed25519.pub` looks like a label, a wall of base64 and an email address. The label can be edited by hand and is frequently wrong. The blob cannot lie: it is the key.

So this page decodes the blob. Paste one line and it reports three things:

- **the key type read from inside the key**, not the label in front of it, so a renamed or mislabelled key still gets classified correctly;
- **the bit strength**, computed from the modulus for RSA and from the curve name for ECDSA;
- **a verdict** against the advisory's inventory list, in the advisory's own words.

Nothing is uploaded. The page makes no network request at all — open the file with the wifi off and it still works. That matters when the input is a cryptographic key.

## What the advisory actually asks you to inventory

Step one of the advisory is a list, and it is checkable. Operators should record which algorithms each system uses, "particularly checking for algorithms not approved in CNSA 2.0 or CNSA 1.0 (e.g., DSA, elliptic curves other than P-384 or P-521 for ECDH or ECDSA, EdDSA, deprecated Diffie-Hellman groups, pairing-based cryptography)" (NSA advisory PP-26-4956 v1.0, 2 December 2026).

Step three sets a floor: "Verify the use of RSA 3K or P-384 as the base size for roots", with the footnote that "2K may be required for legacy support in certain instances" (same advisory). RSA 3K means 3,072 bits.

That is the whole rule table this page implements, and nothing more:

| Key type | Bits | Status | What to do |
|---|---|---|---|
| `ssh-mldsa*` | — | Target state | Where the advisory points |
| `ecdsa-sha2-nistp384`, `nistp521` | 384 / 521 | Approved interim | Stopgap, not quantum-resistant |
| `ssh-rsa` 3072 and above | 3072+ | Approved interim | Stopgap |
| `ssh-rsa` 2048 | 2048 | Legacy only | Dated exception with an owner |
| `ssh-ed25519` | 256 | Not on the list | EdDSA is named in the examples |
| `ecdsa-sha2-nistp256` | 256 | Not on the list | "Curves other than P-384 or P-521" |
| `ssh-dss` | 1024 | Not on the list | DSA is named; retire it |

"Not on the list" is not the same as "broken". The distinction is the entire point of this page, and it is the reason to be careful with the story rather than excited about it.

## Why this lands in India this week

The advisory is addressed to national security systems. Most Indian businesses are not one. Two things still make it their problem.

The first is the default. Every developer who ran `ssh-keygen` on a current OpenBSD-current or portable build after 3 December 2026 got a P-384 key without asking for one. Anyone on a stable release still gets Ed25519 — which the advisory names. Both groups think they have "an SSH key" and neither knows which.

The second is the certificate clock. Chrome stops trusting ECDSA P-256 certificate-authority keys from 15 March 2027 (Google Security Blog, 3 December 2026). That is the same curve question, asked of the certificate chain rather than the key, and it lands on the same small set of issuing CAs that Indian small-business sites buy from. The sibling build in this portfolio, the P-256 certificate clock, counts down to it.

Two clocks, one inventory. The SSH key is the half you can check in ten seconds.

## What to do this week, in four steps

**Inventory, don't panic.** Run `ls ~/.ssh/*.pub` on your laptop and `cat /etc/ssh/ssh_host_*_key.pub` on each server, and paste each line into the decoder. Twenty keys is a normal answer for a small team. The advisory's first step is exactly this: "Inventory where cryptography is currently used" (NSA advisory, 2 December 2026).

**Write down the two dates you now own.** The day you finish the inventory, and the day your last non-compliant key is retired. A key with no retirement date is a key that survives the next audit.

**Generate the stopgap, not the destination.** A P-384 key is approved interim and takes one command: `ssh-keygen -t ecdsa -b 384`. It is not quantum-resistant, and the page will keep saying so, because a tool that flatters its user is a tool nobody quotes.

**Watch the two moving parts.** OpenSSH has not shipped these defaults in a stable release yet (Linuxiac, 6 December 2026), so the key your team generates next month may differ from the one it generates today. And the certificate half of the same question has a hard date: 15 March 2027 (Google Security Blog, 3 December 2026). A team that finishes the SSH inventory in December has until March to do the certificates properly.

## Frequently asked questions

**Is my key broken?** No. The advisory names no broken algorithm and the joint statement calls the findings "not an immediate threat to the public" (OpenAI, 5 December 2026). The discoveries are in the underlying mathematics of some systems, and no one has published which. This page answers a narrower, answerable question: is your key on the published inventory list.

**Does OpenSSH now generate a post-quantum key by default?** No. The default became ECDSA P-384, which is approved interim and not quantum-resistant (OpenSSH commit `5b63da2`, 3 December 2026). The hybrid ML-DSA-44/Ed25519 signature now leads the preference order, which is the direction of travel, not the default.

**My key says `ssh-rsa` but it is 4096 bits. Am I fine?** You are on the approved interim list, not the target. RSA is not quantum-resistant either. The advisory's floor exists to stop a 2048-bit key being read as equivalent.

**Will rotating my key break anything?** Not until you remove the old public key from `authorized_keys`. Generate the new key, add it, test the login, then remove the old line.

**Why should I trust a page that runs in my browser?** You should not trust it. You should check it. The Method section prints the bit-length formula, and `ssh-keygen -l -f id_ed25519.pub` prints the same bit count for the same key. If the two disagree, the page is wrong and you should tell me.

**Is this security advice?** No. It is arithmetic over a public key and a quotation of a published list. Read the advisory itself — it is short, and it is linked below.

## Check your key

Paste it at [skm-lab.pages.dev/builds/tools/pq-key-checker](https://skm-lab.pages.dev/builds/tools/pq-key-checker/) — or on skmtools once this is promoted. Five sample keys are loaded so you can watch the decode work before you use your own.

If the answer is "not on the list", the fix is one command and ten minutes. If it is "approved interim", you have bought time, not safety. And if the answer is "target state", you are already where the advisory is pointing, and you can stop reading.

---

**Sources**

1. NSA, press release, 2 December 2026 — https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/
2. NSA, advisory "Immediate Actions to Push Toward Post-Quantum" (PP-26-4956 v1.0), 2 December 2026 — https://www.aha.org/system/files/media/file/2026/12/national-security-agency-cybersecurity-advisory-immediate-actions-to-push-toward-post-quantum-december-2026.pdf
3. OpenSSH commit `5b63da2`, "switch default key type generated to ECDSA NISTP384", 3 December 2026 — https://github.com/openssh/openssh-portable/commit/5b63da24d3
4. Linuxiac, "OpenSSH Adopts New Cryptographic Defaults", 6 December 2026 — https://linuxiac.com/openssh-adopts-new-cryptographic-defaults/
5. OpenAI and Anthropic, joint statement on recent advances in cryptography, 5 December 2026 — https://openai.com/index/joint-statement-recent-advances-cryptography/
6. TechCrunch, 5 December 2026 — https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/
7. Ars Technica, "The NSA's six steps to prepare for post-quantum cryptography", 3 December 2026 — https://arstechnica.com/gadgets/2026/12/the-nsas-six-steps-to-prepare-for-post-quantum-cryptography/
8. Infosecurity Magazine, 3 December 2026 — https://www.infosecurity-magazine.com/news/nsa-immediate-postquantum/
9. Google Security Blog, P-256 distrust date, 3 December 2026 — recorded in `builds/tools/p256-certificate-clock/spec.md`
