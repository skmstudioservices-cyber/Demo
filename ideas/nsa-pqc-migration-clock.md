# The post-quantum migration clock — the NSA advisory, costed per stack

**Slug:** `nsa-pqc-migration-clock`  
**Verdict given:** PARK · **Original score:** 33/45 · **Revival score:** 7/10  
**Tier:** T1 · **Window:** 120 days · **Status in pipeline:** Draft  
**Notion card:** https://app.notion.com/p/428d732a925f813ca0c2e66410ef2672 (the skmtools-hosted variant; this record is the own-domain variant)

## Where it would live

NEW NICHE for the standalone version. A skmtools-hosted variant ('Is your domain post-quantum ready — the TLS handshake checker', BUILD NEXT 35) already exists in the pipeline; this record is the own-domain variant, parked until that one proves demand.

## What it is

The NSA published an advisory on 2 December 2026 telling operators of national security systems to immediately accelerate the move to post-quantum cryptography. Hacker News carried it at 2,412 points, the day's top story, and Cloudflare followed on 3 December committing to being fully post-quantum in 2027. Every practitioner now needs the same thing and nobody has published it: a plain table of what to change, in what order, and how long each step takes.

## How to build it

Two parts. First a static table: layer (TLS terminator, SSH, VPN, code signing, secrets store, certificate authority), current state, the PQC option, effort in days, and the primary source for each row. Second, and this is the reason to build it at all, a checker that takes a hostname, completes a TLS handshake, reads the negotiated key-exchange group, and reports 'negotiates X25519MLKEM768' or 'does not negotiate a PQC group'. The handshake is a dozen lines of Python and needs no third-party service.

**Effort:** 10 hours.

## How it earns

No money page and no audience today. The realistic route is the free checker as a lead magnet for a paid migration checklist, or an agency-service landing page for small Indian SaaS teams who cannot afford a security consultancy. Neither is worth building until the checker has traffic.

## Pros

- Genuine technical authority is available: the check is mechanical and verifiable, so the output is a fact rather than an opinion
- The audience is exactly the audience that links: infrastructure engineers and security writers cite working tools, not essays
- Rebuildable every quarter as the CNSA 2.0 deadlines approach and Cloudflare's 2027 commitment lands
- The tool is small and permanent — a handshake checker does not go stale the way a news post does

## Cons

- No portfolio site has standing on cryptography; forcing this onto a near-me directory would be indefensible
- Security advice that is wrong is actively harmful, which raises the accuracy bar above anything else in this pipeline
- The searcher is a developer, not a buyer — purchase intent is thin and monetisation is speculative
- Ten hours is the largest build in this run for the least certain return

## The fix

Do not build it as a page on an existing site. Build the handshake checker alone, on its own domain, with the migration table as supporting content — and only after the existing eight-a-day pipeline is clear. Until then it stays parked.

## If it ships as a tool instead

A free 'is this endpoint post-quantum?' checker: paste a hostname, get the negotiated group and a yes/no. That is the whole product; the migration table is the page it sits on.

## Revisit

2027-03-01

## Keywords

post quantum cryptography migration; pqc readiness check; is my website post quantum; ml-kem ml-dsa; nsa pqc advisory 2026; cnsa 2.0 timeline. No volume figure claimed — no keyword tool was queried this run.

## Data needed

NSA advisory text (2 Dec 2026); CNSA 2.0 algorithm set; Filippo Valsorda's analysis (2 Dec 2026); Cloudflare's 2027 commitment (3 Dec 2026); OpenSSH post-quantum documentation. Per-layer effort estimates are the owner's own judgement and must be labelled as such.

## Risk

Low brand safety, high accuracy risk. Every claim cites a primary source with a date. Never state that a system 'is secure' — only what group it negotiates. No advice framed as a compliance guarantee.

## Source trend

https://crosswalk.to/crosswalk/hn-news
