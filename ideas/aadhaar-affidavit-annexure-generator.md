# The Annexure D affidavit, pre-filled — the form that decides whether the counter takes your surname change (PARK: needs the SOP annexure text first)

**Verdict:** PARK · **Original score:** 34/45 · **Revival:** 6/10 · **Tier:** T0 · **Window:** 45 days
**Notion card:** https://app.notion.com/p/433d732a925f8199a28dd72f121c922b
**Source trend:** https://www.bhaskarenglish.in/local/gujarat/news/uidai-aadhaar-enrolment-update-rules-marriage-certificate-norms-139931558.html

## Where it would live

digipincode-india, as a companion to /aadhaar-document-rule-checker/. The checker tells you the affidavit is missing; this would be the thing you print.

## What it is

UIDAI's 18 September 2026 name SOP makes an affidavit mandatory for two of its fifteen cases: Annexure D for a surname change after marriage or divorce, Annexure B (or C for a minor) for a data-entry error. The SOP publishes the annexure forms. The searcher's next query after learning they need one is 'annexure D affidavit format aadhaar' — and the results are blogs re-typing the form badly.

## How to build it

A one-page generator: type your old name, the new surname, the marriage or divorce date, and the declarant's details; the page prints the Annexure D text in the SOP's own wording, ready to print on stamp paper and swear before a notary. No server, no upload, everything in the browser. 6 hours, most of it transcribing the annexure exactly.

**Effort:** 6 hours.

## How it earns

Feeds the same click path as the checker: affidavit → 'find a notary or an Aadhaar centre near you' → aadhaarcenternearme city page → listing enquiry. A notary listing is a plausible second lead-gen surface.

## Pros

The exact document the rule creates a demand for; zero competition from the outlets, which all describe the affidavit and none generate it; the transcript must be verbatim, which is a moat against a lazy rewrite; sits directly behind a build that already ships.

## Cons

A generated legal declaration is a liability if the wording drifts from the SOP by one clause. The annexures are published as images inside a PDF, so transcription is manual and needs a second pair of eyes. Nothing stops a reader swearing a defective affidavit and blaming the page.

## The fix

Ship it as a transcription, not a template: print the annexure text as UIDAI published it, with the fill-in fields in a different weight, and a line above the form saying this is a copy of the SOP annexure and the notary decides the wording. Get the transcription checked against the PDF by a second reader before it goes live.

## Reuse as

A free 'affidavit pack' for cyber cafés and Common Service Centres, who fill these forms daily for walk-in customers. That is also the paid version: a ₹199 printable pack covering Annexures B, C, D, E and F.

## Revisit after

2027-01-15

## Keywords

annexure d affidavit aadhaar | aadhaar surname change affidavit format | affidavit for name change after marriage aadhaar | annexure b affidavit aadhaar | aadhaar name change affidavit notary — no volume obtained this run; treat as qualitative

## Data needed

The verbatim text of Annexures B, C, D, E and F from UIDAI's SOP for updating name in Aadhaar (signed 18 September 2026, published on uidai.gov.in as a PDF). A second reader to check the transcription line by line.

## Risk

High on wording, low on brand safety. A declaration is a legal instrument: a wrong clause could void an affidavit. Must say the notary and the counter decide, and must never offer to notarise, e-sign or file anything.

## Why this revival score

6 — the demand is certain because the rule creates it, and the build is six hours. Held back only by the transcription risk: it needs the SOP annexure text read off the PDF by a second person, which is a Data Collector job, not a build job.
