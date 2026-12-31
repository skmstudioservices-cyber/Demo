# California's AI Transparency Act turns on 1 January 2027 — the provenance duty, and the 60-second check on whether your image carries a C2PA tag (skmtools)

**Verdict:** WEAK · **Original score:** 20/45 · **Revival:** 3/10 · **Tier:** T2 · **Window:** 30 days
**Notion card:** https://app.notion.com/p/447d732a925f818992bed6c84a459ab7
**Source trend:** https://reclaimthenet.org/california-outlaws-ai-tools-without-image-tagging (2026-12-31)

## Where it would live

skmtools — beside the AI-visibility checker; the audit enquiry is the nearest money page.

## What it is

A single-file checker: drop an image or paste a URL, read the C2PA / Content Credentials manifest and print what the file says about its origin, with a one-line note on which California duty starts 1 January 2027 and that it is a US state law.

## How to build it

Read §22757.3.1 and §22757.3.2 on leginfo.legislature.ca.gov and AB 853 (Stats. 2025, Ch. 674); write the checker against a public C2PA reader; test on three known images. 6 hours.

**Effort:** 6 hours.

## How it earns

skmtools audit enquiry — the AI-visibility checker is the nearest surface; a provenance checker sits beside it as a free tool.

## Pros

Dated and statutory: operative 1 January 2027. The tool shape is small and reusable. Hacker News picked the story up on 31 December 2026 (48 points).

## Cons

Angle fit 2/5 — a US state law for an Indian audience. No demand evidence. The HN headline ('California outlaws free AI tools that won't tag your pictures') overstates the statute.

## The fix

Do not build a page about California. Build a neutral 'does this image carry provenance data' checker for any image, and mention the California date in one line.

## Reuse as

A C2PA / Content Credentials checker — one input, one output, reusable for any provenance question.

## Revisit after

2027-06-30 - or when skmtools next ships an AI-visibility tool.

## Keywords

ai image metadata check | c2pa check | content credentials verify | is this ai generated image | california ai transparency act. No volume source obtained on 31 Dec 2026 - no figure claimed.

## Data needed

Cal. Bus. and Prof. Code §22757.3.1 and §22757.3.2 (operative 1 Jan 2027, added by AB 853, Stats. 2025, Ch. 674); §22757.2 disclosure verification tool as amended by SB 1000 (Stats. 2026, Ch. 861, effective 30 Sep 2026); the 'large online platform' threshold of 2,000,000 unique monthly users; a public C2PA reader for testing.

## Risk

Low. It is a US state law — say so in the first line and never imply an Indian obligation. No legal advice; quote the section and the operative date.

## Revival reason

3 — a real, dated rule change with a clean statutory text (Cal. Bus. and Prof. Code §22757.3.1, operative 1 January 2027) and a natural tool shape (drop an image, read its C2PA tag). It stays weak because it is a California law read by an Indian small-business audience, and skmtools has no Search Console rows on provenance queries. It becomes worth building only if an AI-visibility product is already shipping on skmtools, where a checker sits beside the audit tool.
