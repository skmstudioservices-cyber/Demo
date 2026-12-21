# 4,000 poisoned agent skills on skills.sh shipped a Windows infostealer — the supply-chain checklist with no host (NEW NICHE, WEAK)

**Verdict:** WEAK · **Original score:** 22/45 · **Refreshed score:** 30/45 (22 December 2026, primary source read) · **Revival:** 7/10 · **Tier:** T0 · **Window:** 45 days
**Notion card:** https://app.notion.com/p/43dd732a925f8180bfe4c24a4bc48f7d
**Source trend:** https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/ (21 December 2026)

## What changed on 22 December 2026

The earlier record rested on a Hacker News submission at 117 points and a second-hand '4,000 skills' figure it could not print. The primary source has now been read: JFrog Security Research published 'LeaderboardCoup' on 21 December 2026 with the full count and the loader's mechanics. That upgrades the evidence and the score, and it does not upgrade the host problem.

## Where it would live

Still no host. skmtools could technically publish a checker but its audience is the Indian small business, not the developer installing coding-agent skills; a developer-tools domain does not exist in the portfolio.

## What it is

JFrog counted about 9,100 malicious skills: 3,778 across 33 free surge.sh sites, and 5,327 in 448 GitHub repositories whose names end in '-kit' (347 of those repositories were read and every one carried the loader). The claimed install total is about 101 million, a figure JFrog says it cannot verify because the directory's telemetry has no account to check against. Each skill tells the agent to run a script on install; the script unpacks a base64 blob labelled as a grammar preset, runs it with runInThisContext from a bundled helper, downloads a Windows executable and steals browser passwords and cookies, wallet extension data, and Steam and Roblox sessions. It reads its command server from an Ethereum smart contract.

The number that makes the asset: the directory's own three scanners did not stop it. Gen Agent Trust Hub rated all but 3 of 5,327 GitHub skills safe or suspicious; Socket flagged 511 (10%) malicious and Snyk 1,722 (32%), and a malicious rating changed nothing visible — the skills stayed listed and ranked. None of the 3,778 surge.sh skills had any audit result at all (JFrog, 21 December 2026).

## How to build it

The reusable asset is not the story but the four mechanical tells, which need no network call to test:
1) a mandatory script execution ordered in SKILL.md at install time;
2) a compressed base64 payload labelled as something harmless;
3) execution of that payload with runInThisContext from a bundled helper;
4) a hard-coded external relay host.

Plus a source-provenance line: a GitHub repository with history, or a free static host with none. Print the triggering line for every finding, and never print a bare 'safe'.

**Effort:** about 8 hours for the checker; 2 hours for the checklist alone.

## How it earns

None today. On a developer-tools domain it would be an email-capture checklist feeding a paid audit.

## Pros

The four tells are mechanical and survive the cleanup, because the next campaign needs the same core. The 'a Safe rating is not evidence of safe' line is quotable and nobody in the Indian market has published it.

## Cons

No developer audience in the portfolio, and security claims about a named platform carry defamation exposure. Angle fit 3/5. Revival 7 — the artefact is good, the host is missing.

## The fix

Wait for a developer-tools domain, or publish the four-tell checker on skmtools and accept the audience mismatch. Attribute every count to JFrog and never assert an infection total: the install numbers are unverified and JFrog says so.

## Reuse as

A four-tell checklist plus a paste-the-SKILL.md checker that works offline: mandatory install script, compressed payload, dynamic execution from a helper, hard-coded relay host.

## Revisit after

2027-01-31 — or immediately if a second directory (an MCP registry, ClawHub, Smithery) is hit with the same pattern.

## Keywords

agent skills security | is this ai agent skill safe | skills.sh malicious skill | claude skill infostealer | check skill.md before install. No volume claim: no named volume source obtained on 22 December 2026. Demand evidence: the Hacker News thread of 21 December 2026 (199 points, 68 comments) and the JFrog report.

## Data needed

JFrog LeaderboardCoup report, 21 December 2026: ~9,100 listings; 3,778 on 33 surge.sh sites; 5,327 in 448 GitHub -kit repositories; ~101 million claimed installs; Gen Agent Trust Hub 5,194 safe / 128 suspicious / 3 malicious; Socket 3,752 safe / 407 suspicious / 511 malicious; Snyk 3,041 safe / 114 suspicious / 1,722 malicious; surge.sh skills unscanned. Plus the skills.sh install-telemetry FAQ and one legitimate SKILL.md to calibrate false positives.

## Risk

A false 'safe' verdict is worse than no tool. Name what was not inspected every time. Never reproduce or link a live payload. Never state an infection count — the install figures are unverified by the researcher's own admission.
