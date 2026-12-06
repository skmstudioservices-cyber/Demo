# Which Indian CAs can issue a P-384 certificate today — the issuance matrix

**Verdict given:** PARK · **Original score:** 31/45 · **Revival:** 6/10
**Tier:** T2 · **Window:** 100 days to 15 March 2027 · **Type:** Portfolio asset
**Notion:** https://app.notion.com/p/42ed732a925f81b1b1aff2628eefbe64 (Draft, assigned Big Boss)

## Where it would live

skmtools — `/p384-ca-matrix/`, linked from both the P-256 certificate clock and the post-quantum key decoder. Not digipincode: a pincode page has no standing on certificate policy.

## What it is

A table of every CCA-licensed Indian certificate authority, with one question answered per row: can it issue an end-entity certificate on ECDSA P-384 today, or only on RSA and P-256? The Chrome Root Program stops trusting P-256 CA keys on 15 March 2027 (Google Security Blog, 3 December 2026), and the NSA advisory asks operators to "verify the use of RSA 3K or P-384 as the base size for roots" (NSA advisory PP-26-4956 v1.0, 2 December 2026). An Indian small business reading either document ends up at the same practical question, and nobody has published the answer as a table.

## How to build it

One row per CA. Columns: CA name, root key algorithm and size, whether P-384 end-entity issuance is offered, whether RSA-3072+ is offered, the date checked, and the source page. The data comes from each CA's own product pages and its CPS, plus the CCADB public list for the roots. Ten to twelve rows, so the table is small and the sourcing is the work.

## Effort

5 hours, most of it on the phone or in CPS documents. Zero engineering.

## How it earns

Indirect but strong. It is the page an Indian web host, a reseller or an agency links to when a client asks "who can give me a P-384 certificate". It routes to the skmtools audit and to the certificate clock, and it is the natural companion page for the outreach in the decoder's spec.

## Pros

- A purchase-intent question with a short, checkable answer: who can sell me this
- Every row carries a date and a source page, so the page is defensible line by line
- Sits between two builds that already exist, so the internal linking is free
- Indian CA coverage is exactly the gap: the international coverage is all about Let's Encrypt and DigiCert

## Cons

- Vendor product pages change without notice, so the table needs a monthly check or it goes stale silently
- Naming a CA as "cannot do P-384" is a factual claim about a named company and needs the date and the source page on every row
- The owner has no relationship with any of these CAs, so there is no affiliate path — the money is the audit, not the certificate
- Ten rows is a thin page unless the sourcing is genuinely better than anyone else's

## The fix

Build it only after the decoder is promoted, and make the checked date the most prominent column. If a CA will not confirm in writing, the row says "not confirmed as of [date]" — never "cannot".

## reuse_as

A "who can sell me X, today, with a date" reference table. The same shape ports to EV charger installers, FASTag issuers or any regulated product where the searcher needs a supplier, not an explainer.

## revisit_after

2026-12-20 — after the decoder is promoted and before the January certificate-renewal wave.

## Keywords

`p384 certificate india` · `ecdsa p384 certificate authority india` · `which ca issues p384` · `p256 certificate replacement india` · `buy ecdsa certificate india` — demand evidence: no keyword tool run this session; the demand argument is the dated 15 March 2027 deadline (Google Security Blog, 3 Dec 2026), not a volume figure.

## Data needed

Root key algorithm and size per CA (CCADB public list) · P-384 end-entity issuance offered, yes/no (each CA's product page and CPS) · RSA-3072+ offered · date checked · source URL per row.

## Risk

Medium. Every row is a factual claim about a named company. Date it, link it, and use "not confirmed" rather than a negative. No claim that any CA is insecure.
