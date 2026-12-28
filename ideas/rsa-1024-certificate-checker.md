# Paste a certificate, see the key — the 1024-bit RSA checker after China's passport-issuing certificates turned up with insecure keys

**Verdict:** PARK · **Original score:** 32/45 · **Revival:** 6/10 · **Tier:** T1 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/444d732a925f818d8dadfd3e402d4db0
**Source trend:** https://news.ycombinator.com/item?id=51085553 (2026-12-28)

## Where it would live

skmtools — the certificate key checker. The audit enquiry is the conversion path, as with the existing AI-visibility checker.

## What it is

The page reads a pasted PEM certificate in the browser, prints the modulus length and the signature algorithm, and gives a pass or fail against the current minimum key size. Nothing is sent to a server: no upload, no storage, no logging.

## How to build it

1) Write a DER/ASN.1 parser for the SubjectPublicKeyInfo block, or vendor a small audited one. 2) Read modulus bit length and signature algorithm. 3) Compare against the CA/Browser Forum minimum and the date that floor changed. 4) State plainly, on the page, that the certificate never leaves the browser. Eight hours — the parser is the whole job.

**Effort:** 8 hours.

## How it earns

skmtools — the audit enquiry form. No affiliate. The tool earns the visit and the trust; the enquiry is the only conversion.

## Pros

The question "is my key strong enough" has a one-number answer, the check is fully local, and the finding is already public and attributed. A 30-day window is comfortable.

## Cons

The DER parser is real work and a wrong answer on a security tool is a liability. The audience is narrow (developers and site owners) and the trend is one blog post old. Angle fit is fine; data availability is not the blocker, the parser is.

## The fix

Scope it to the single question — modulus length and signature algorithm of a pasted PEM — and refuse to give any verdict beyond the published minimum. Do not add a "secure" badge.

## Reuse as

A general "read this certificate" utility that later becomes the TLS-check companion to the existing robots.txt AI licence and AI crawler edge checker.

## Revisit after

2027-01-05 — the week after the DLA lookup ships; the card's own review date.

## Keywords

check certificate key size | rsa 1024 insecure | how to check ssl key length | weak rsa key checker | certificate key strength. No volume figure claimed: no named volume source obtained on 29 December 2026.

## Data needed

CA/Browser Forum baseline requirements on minimum key size and the date the floor changed; the hboeck.de post of 28 December 2026 for the finding; the X.509 SubjectPublicKeyInfo field itself, which the browser can read locally.

## Risk

Report the finding as attributed fact — it is Hanno Böck's analysis, not ours. Do not name a certificate authority as negligent. State plainly that the tool reads a public certificate the user supplies and sends nothing to a server.
