# Is your site post-quantum ready - the PQ badge checker for Indian small-business sites (skmtools)

**Verdict:** WEAK · **Original score:** 28/45 · **Revival:** 7/10 · **Tier:** T4 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/430d732a925f8194b983d8442720ee01
**Source trend:** https://productlist.info/daily/2026-12-08 (2026-12-08)

## Where it would live

skmtools, beside the existing AI-visibility checker. The mechanics fit a checker site exactly; the audience does not.

## What it is

Two post-quantum checker products launched on 8 December 2026 - arewepostquantum.com and Quantum Guard for Mac (ProductList daily, 8 December 2026) - which says the category is forming rather than formed. The asset: paste a domain, read the TLS handshake, and report which key-exchange group was negotiated and whether it is classical or hybrid PQC, with the date checked. Then hand the site owner a badge.

## How to build it

1) A Cloudflare Worker that opens the TLS connection and records the negotiated group. 2) A result page with three states: classical, hybrid, PQC. 3) A dated badge image plus an embed snippet. 4) A short explainer on why 'harvest now, decrypt later' matters to a site that stores customer data. 8 hours.

**Effort:** 8 hours.

## How it earns

skmtools audit enquiry, weakly. The honest revenue is sponsorship of the badge page by a certificate authority or a hosting brand, not a lead.

## Pros

- Four seconds of engineering per check, and the result is verifiable by anyone
- The badge is a self-distributing link: every embed is a citation
- T4 structural, so there is no window to miss
- Nobody in India has built the India-facing version

## Cons

- No buyer in the portfolio: small businesses do not buy quantum readiness
- The category may stay a developer curiosity for two more years
- Badge fatigue - the owner already runs a visibility badge
- Two competitors launched the same week, so the differentiation is thin

## The fix

Ship it as a free badge, not a product. Give the badge away, keep the check on skmtools, and let the embeds carry the links. Re-score as a money asset only when CERT-In publishes PQC migration guidance for Indian entities.

## Reuse as

A free one-field checker with an embeddable dated badge - exactly the 'small free tool as lead magnet' shape the ideas library is built for.

## Revisit after

2027-02-01 - re-score if CERT-In publishes PQC guidance, or if the badge picks up 50 embeds

## Keywords

is my website post quantum ready; post quantum cryptography checker; TLS certificate quantum safe; PQC migration checklist india - no volume figure obtained this run, so none is printed

## Data needed

The target site's negotiated TLS key-exchange group (public, readable at handshake); the NIST PQC standard list (ML-KEM, ML-DSA, SLH-DSA); CERT-In guidance once published.

## Risk

Low. Never call a site insecure - report only which group the handshake negotiated and the date checked. A security claim about a named business is the one way this becomes a legal problem.

## Revival score

7/10 — The highest-revival weak card of the run: the mechanic is four seconds of work, the standard is public, and a badge gives it a distribution loop. Held at 7 because the buyer is wrong - a CISO, not the small business skmtools sells to - so it earns links before it earns money.
