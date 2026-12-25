# Is your Linux box running the backdoored anacron? CVE-2026-159651, versions 2.3-46 to 2.3-53, in one command

**Verdict:** WEAK · **Original score:** 29/45 · **Revival:** 3/10 · **Tier:** T0 · **Window:** 5 days
**Notion card:** https://app.notion.com/p/441d732a925f815fb171f06fa6735563
**Source trend:** https://openwall.com/lists/oss-security/2026/12/24/12 (2026-12-23)

## Where it would live

No host today. skmtools is a free-tools hub for Indian small businesses; this audience is Linux system administrators, mostly outside India. The honest answer is a new developer-facing site, or nothing.

## What it is

Google Security found a backdoor in Debian's anacron, present since a December 2025 commit that claimed to add hash checking. Affected versions are 2.3-46 through 2.3-53, including 2.3-50ubuntu1 shipped in Ubuntu 26.10 (Stonking) and the Kali Linux package; Debian stable (trixie, 2.3-43) is not affected. An attacker who can drop a 4 KB file matching a specific SHA-256 at /tmp/anacron-XXXXXXX gets that file run as root. CVE-2026-159651, CVSS 7.0. Debian reverted the code and released 2.3-53.1 on 24 December 2026; Ubuntu uploaded to its development series on 25 December 2026. The page is a three-line check: your anacron version, the published grep line, and what to do if it matches.

## How to build it

1) Quote the CVE and the oss-security post, not a blog rewrite. 2) One command per distro to print the installed anacron version. 3) The published check line: grep -laF 'Message-ID:1_LbOyJPOl_kNlU008ZLv4k_Uym-q9aY08ZfuTlk0B0=' /tmp/anacron-* — with the caveat the disclosure itself gives, that no match does not rule out use because the attacker owns the file. 4) The fixed version per distro and the link to the Debian and Ubuntu advisories. Two hours.

**Effort:** 2 hours.

## How it earns

Nothing. There is no buyer in this audience for the portfolio's offers and no affiliate path. It would earn links from security newsletters at best.

## Pros

- Fully documented: CVE, versions, fix version, and the check command are all published
- A clear "am I affected" answer in one line
- Strong attention: 457 points on Hacker News and a Hacker News write-up within 24 hours

## Cons

- Angle fit 2/5: no security or developer-tools site in the portfolio
- The window is hours, not days — Debian reverted and released the fix within a day
- The audience does not convert to any portfolio money page

## The fix

Do not build a page. If a developer-tools surface is ever built, this becomes a permanent "supply-chain backdoors in Debian packages" reference row, not a news page.

## Reuse as

A row in a "known backdoors in Debian packages" reference table for a future developer-facing site.

## Revisit after

2027-06-01 — only if a developer-tools site exists by then.

## Keywords

anacron backdoor | CVE-2026-159651 | anacron 2.3-53 | is my ubuntu affected anacron | anacron check command. No volume figure claimed: no keyword tool connected and no named volume source obtained on 25 December 2026.

## Data needed

CVE-2026-159651, CVSS 7.0. Affected anacron 2.3-46 through 2.3-53, including 2.3-50ubuntu1 in Ubuntu 26.10; Kali Linux shipped the affected package; Debian trixie ships 2.3-43 and is not affected; Raspbian testing ships 2.3-53 (armhf). Fixed in 2.3-53.1 (Debian, 24 Dec 2026); Ubuntu development series uploaded and a 26.10 backport in progress (25 Dec 2026). Trigger file grows to about 4,300 bytes after the hash matches. Sources: oss-security, 23-25 Dec 2026; The Hacker News, 25 Dec 2026; Hacker News item 51041924.

## Risk

Low. Quote the CVE and the oss-security post. Never claim a machine is clean because the grep returns nothing — the disclosure says the attacker can delete the file. Never reproduce the trigger script as a how-to.
