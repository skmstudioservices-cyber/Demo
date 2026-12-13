# Is your router one of them? The mt_wifi lookup that cannot honestly be built yet (NEW NICHE)

**Verdict:** WEAK · **Original score:** 24/45 · **Revival:** 4/10 · **Tier:** T0 · **Window:** 14 days
**Notion card:** https://app.notion.com/p/435d732a925f815d950bd9b3c68f430f
**Source trend:** https://www.openwall.com/lists/oss-security/2026/12/12/5

## Where it would live

NO FIT. No portfolio site touches networking hardware. skmtools audits a small business's search and AI visibility; the near-me cluster serves facility addresses; digipincode serves pincodes and paperwork. None of them has standing on a Wi-Fi driver.

## What it is

A researcher published flaws in MediaTek's proprietary mt_wifi access-point driver, which ships in stock firmware from GL.iNet, ASUS, Xiaomi, TP-Link, Cudy and others: a WPA2/WPA3 authentication bypass, a WPA3 SAE master-key recovery that takes about 10 seconds of offline compute on one capture, a pre-authentication denial of service, and plaintext frames accepted before the handshake completes. CVE-2025-20674 is among them. The model-level question every reader has - is my router affected - is the one thing the publication does not answer, because the researcher did not identify individual models.

## How to build it

The asset would be a brand-and-model lookup: brand, model, chipset, firmware version, whether that firmware carries the fix. Building it means 1) taking the researcher's list of tested firmware versions, 2) mapping each to the models that ship it from each vendor's own support pages, 3) a firmware-version checker the reader runs themselves. 12 hours, and roughly half the rows would be 'not published'.

**Effort:** 12 hours.

## How it earns

None. There is no router affiliate, no security product and no consulting offer in the portfolio, and a leaked-key page attracts the wrong links.

## Pros

- 'is my router affected' is a specific, one-sentence, high-intent query
- The affected brands are the brands Indian homes actually buy, so the Indian audience is real
- A model table is the exact shape an AI answer quotes
- The underlying research is public, dated and attributed

## Cons

- Angle fit 1/5 - no host with any standing in networking hardware
- Data availability 2/5 - the researcher did not publish a model list, so the table would be built from vendor firmware pages that are incomplete
- Hacker News attention is not Indian search demand, and no volume figure was obtained
- A page about working key-recovery code invites the wrong audience

## The fix

Do not build the lookup. If a hardware or home-network surface is ever acquired, this becomes its first table - and only once a vendor or the researcher publishes a model list. Until then the honest output is one paragraph inside a security roundup, not a page.

## Reuse as

A 'is my firmware current' checker: model in, latest firmware version and release date out, with a link to the vendor's own download page. Works for any router, needs no vulnerability at all, and is a small free tool rather than a page.

## Revisit after

2027-03-31 - by when either the researcher or a vendor will have published a model list, or the story is dead

## Keywords

is my router affected mediatek (no measured volume) | wpa3 hack 10 seconds (none) | cve-2025-20674 (none) | gl-inet flint 2 vulnerability (none) | xiaomi router wifi hack (none)

## Data needed

The researcher's write-up and the oss-security post for the tested firmware versions; each vendor's own support pages for which models ship mt_wifi 7.6.x; MediaTek's bulletin for affected SDK versions. No exploitation detail reproduced.

## Risk

Security claims must be attributed to the researcher and dated, and the proof-of-concept code must never be reproduced or linked as instructions. No claim of exploitation in the wild - none of the reporting verifies any. Model rows must say 'not published' rather than infer from a chipset.
