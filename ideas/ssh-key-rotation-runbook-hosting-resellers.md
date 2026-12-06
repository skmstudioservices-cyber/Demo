# The key-rotation runbook for Indian hosting resellers

**Verdict given:** PARK · **Original score:** 26/45 · **Revival:** 4/10
**Tier:** T0 · **Window:** 21 days · **Type:** Portfolio asset
**Notion:** https://app.notion.com/p/42ed732a925f81d8a2bdcfc5d50f8580 (Draft, assigned Big Boss)

## Where it would live

skmtools — `/ssh-key-rotation/`, as a guide linked from the decoder's verdict cards. It is a page, not a tool: nothing in it computes.

## What it is

A step-by-step rotation procedure written for the person who manages forty client sites on one shared VPS: inventory the keys, generate the new one, add it before removing the old, verify, then record the date. The news peg is real — `ssh-keygen` with no arguments now produces ECDSA NIST P-384 rather than Ed25519 (OpenSSH commit `5b63da2`, 3 December 2026), and the advisory tells operators to inventory first (NSA advisory, 2 December 2026).

## How to build it

Six numbered steps, each with the exact command and the failure mode. Two screenshots at most. Half a day, and most of that is testing the commands on a real box so the page does not ship a broken `authorized_keys` edit.

## Effort

4 hours.

## How it earns

Weakly. It has no purchase intent and no arithmetic. Its job would be internal linking and dwell time for the decoder, which is a real but small return.

## Pros

- Cheap, and it answers the exact next question the decoder raises
- Resellers are a genuine buyer for the cryptographic-inventory service in the decoder's money layer
- The commands are stable and the page would not rot quickly

## Cons

- A runbook is the most crowded format on the internet; every hosting provider already has one
- No computation, so it cannot earn the "it prints its own arithmetic" authority the tools cluster runs on
- The decoder's verdict card already tells the reader to rotate; a whole page adds little
- Four hours for a page with no money path is four hours not spent on the next dated trend

## The fix

Fold the six steps into the decoder as an expandable "how to rotate" block under the verdict card, rather than publishing a separate page. If a reseller audience ever becomes a paid segment, promote it to a page then.

## reuse_as

A support doc embedded inside a tool, not a standalone page. Same for the "how do I read my result" copy that every checker in this portfolio needs.

## revisit_after

2027-03-31 — after the 15 March 2027 certificate deadline, if the reseller segment shows up in analytics.

## Keywords

`rotate ssh key` · `ssh keygen ecdsa p384` · `change ssh key without downtime` · `ssh key rotation checklist` — demand evidence: no keyword tool run this session; the only evidence is that the decoder raises the question, which is a guess about volume, not a measurement.

## Data needed

None. Commands and the OpenSSH commit reference.

## Risk

Low. One accuracy risk: any command sequence that could lock a reader out of a server must be tested end to end before publishing.
