# Is your SSL certificate caught by Chrome's 15 March 2027 deadline?

Chrome will start refusing certificates that chain through a P-256 certificate authority at 00:00 UTC on 15 March 2027 — 100 days from today. If your site is caught, visitors get a full-page warning instead of your page. And one date matters sooner: **15 December 2026**, ten days away, is the last day you can be issued a 90-day certificate from an affected CA and still have it expire before the deadline.

Here is how to tell whether your chain is caught, and what to do before either date passes.

## What Google actually announced

On 3 December 2026 the Chrome Root Program posted to the CCADB public list, and Google's security blog published the same plan: from 00:00:00 UTC on 15 March 2027, Chrome plans to block TLS server-authentication certificates that chain to a Chrome Root Store root if **any** CA certificate in that chain has an ECDSA P-256 (secp256r1) key. Roots, subordinates and cross-certificates all count. Enforcement is expected in Chrome 164 and later.

Note what is not the trigger: your own server key, your certificate's expiry date, or the day it was issued. A certificate issued years ago stops working on the deadline. One issued the week before the deadline also stops working on the deadline.

## The numbers, as Chrome published them

Chrome's own count, taken on 2 December 2026 and published the next day: about **330 subordinate CA certificates** trusted for TLS and **3 roots** in the Chrome Root Store use a P-256 key. They are operated by **8 CA owners** and account for roughly **25% of unexpired TLS certificates** trusted by Chrome.

More than **99%** of those certificates expire before 15 March 2027, which is why most site owners will never have to act: the next ordinary renewal replaces the certificate, and Chrome has told CAs to make clean chains the default, including for automated issuance. The exposure sits with long-term certificates — paid multi-year ones, enterprise fleets, internal CAs nobody has revisited, and hosts that pin an intermediate.

Independent counts are larger. A ctlogs.dev analysis reported by The Hacker News on 4 December 2026 counted 629.3 million new TLS certificates in November 2026, of which 173.2 million — 27.5% — were signed by the 64 issuing CAs whose keys use P-256. It covers one month and only the directly signing CA, so ctlogs.dev calls it a lower bound.

A survey by JP Caparas at Sulat, reported the same day, found 8 of 39 well-known sites chaining through a P-256 CA key, among them Coinbase, Signal, Visa and Intel. Six of the eight ran through Google Trust Services' WE1 intermediate, whose key is P-256 even though the root above it is P-384. Small sample, not random — but it settles the question behind most support tickets: the root is not the answer, your own key is not the answer. The intermediate is.

## Why 15 December 2026 matters more than 15 March 2027

Chrome's guidance to CA owners contains a sentence that turns into a date for everyone else: a 90-day certificate issued from a P-256 CA **on or after 15 December 2026** will still be valid on 15 March 2027, and will stop working in Chrome before it expires.

Work it backwards. 15 March 2027 minus 90 days is 15 December 2026. Issue a 90-day certificate on or before that date and it expires on or before the deadline, so nothing breaks. Issue one after it and you hold a certificate still inside its validity period when Chrome stops trusting the chain. The failure arrives as a warning, not as an expiry, which is why it catches people out.

If your certificate is up for renewal between now and March, do not renew into the same chain. Ask your host or CA, in writing, for a certificate issued from a chain with no P-256 CA key.

## How to check your own chain

You need your leaf certificate and the intermediate above it, both in the certificate details your browser shows: the padlock, "connection is secure", the certificate, then the chain tab. Read two fields on each — the public key algorithm with its curve, and the signature algorithm. The rule asks one question per certificate: is this a CA certificate whose key is EC on P-256? A leaf with an RSA-3072 key signed by an ECDSA P-256 intermediate is caught. A leaf with a P-256 key signed by an RSA intermediate is not.

The checker at the top of this page does that reading in your browser. It parses the DER, names the signature algorithm, key algorithm, curve and validity dates, flags which certificate is a CA, and scores the chain from 0 to 100 with the arithmetic shown. Nothing is uploaded and there is no network request after the page loads.

## What to do if you are affected

1. **Ask for a clean chain now, not in March.** Chrome recommends replacing affected chains with a P-384 key or RSA with a modulus of at least 3072 bits.
2. **Use these words to your host:** "a certificate issued from a chain with no ECDSA P-256 CA key". Most support desks have been briefed by their CA; the rest will recognise the phrase from Chrome's message.
3. **If you run an internal CA**, issue from a P-384 or RSA-3072 CA, disclose it in the CCADB, and replace certificates that will not expire in time.
4. **Keep key migration separate.** Moving your server key off P-256 and adding hybrid ML-KEM key agreement (X25519MLKEM768) are both recommended, and neither satisfies the chain requirement.

On 2 December 2026 the NSA, CISA and the Office of the National Cyber Director urged faster migration to post-quantum algorithms, while saying the recent advances do not present an immediate, widespread threat. Chrome's announcement claims no practical attack on P-256 exists today, and P-384 and RSA-3072 are not quantum-safe either — they are stronger classical algorithms, an interim step. Chrome's plan for quantum-resistant HTTPS is Merkle Tree Certificates, supported alongside CAs from early 2027. That is a second migration, not a reason to skip this one.

## FAQ

**My host installed a free certificate. Am I affected?**
Possibly. The issuer decides. Most free issuers chain to RSA or P-384 roots, but intermediates in wide use can be P-256 even under a P-384 root — WE1 was the example in the Sulat survey. Check the intermediate.

**Does my own P-256 key matter?**
Not for this rule. Chrome says subscriber (leaf) keys are not affected at this time: a leaf with a P-256 key keeps working as long as no CA in its chain uses P-256.

**What happens if I do nothing?**
If your chain runs through an affected CA and the certificate is still valid on 15 March 2027, Chrome 164 and later show a full-page interstitial instead of your site. For most sites the next renewal is the fix — if it comes from a clean chain.

**Why check the intermediate and not just my certificate?**
Because the rule is about the CA's key. A leaf signed by an ECDSA P-256 intermediate is caught whatever its own key type.

---

*Sources: Google Security Blog, "Keeping HTTPS Connections Safe in Chrome", 3 December 2026; Chrome Root Program, "Chrome will soon block certificate chains that include P-256 CA keys", CCADB public list, 3 December 2026 (counts as of 2 December 2026); The Hacker News, "Google Chrome to Distrust P-256 CA Keys in March 2027", 4 December 2026, citing ctlogs.dev and Sulat; BleepingComputer, 4 December 2026; NSA/CISA/ONCD joint statement on post-quantum migration, 2 December 2026.*

*Next step: if you want the chain, the hosting setup and the search visibility read together, the visibility audit at skmtools covers all three in one report.*
