# Who actually honours 'no AI training' — the signal-adoption board, vendor by vendor (PARK)

**Verdict:** PARK · **Original score:** 33/45 · **Revival:** 7/10 · **Tier:** T4 · **Window:** 365 days
**Notion card:** https://app.notion.com/p/43cd732a925f8134b082eb890cca7e29 (no separate card — filed as a PARK alternative of the 21 December 2026 AI-crawler build)
**Source trend:** https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler (2026-11-04)

## Where it would live

skmtools, at /reference/ai-training-optout-signals/ - a reference table, not a post. It sits under the audit tool and is linked from its method section.

## What it is

One row per operator, four columns: does it honour a robots.txt token (and which), does it honour a general machine-readable no-training signal (and which draft), since what date, and what the operator's own page says verbatim. Anthropic's row is already documented: as of 30 October 2026 it began recognising a machine-readable no-training signal based on the IETF aipref working group's draft, and a robots.txt rule naming ClaudeBot overrides it (Anthropic Help Center, page dated 4 November 2026). OpenAI's row is the contrast: two independent robots.txt tokens, no general-signal commitment on the crawler page read on 21 December 2026.

## How to build it

1) Read and date the six operator pages: OpenAI, Anthropic, Google, Apple, Meta, Perplexity. 2) Quote, do not paraphrase, the sentence that commits or declines. 3) One row per operator, with the read date in a column of its own. 4) A 'not stated' value, never a blank and never a guess. 4 hours after the reads.

**Effort:** 4 hours.

## How it earns

None directly. It is the page a journalist links to when they write about opt-out signals, and that link lifts the audit tool. Secondary: it is the natural email-capture page for a monthly signal-change alert.

## Pros

Nobody has it as a dated table. Every claim is one vendor sentence, so the page cannot be wrong if it quotes. It is evergreen, so it survives the trend by years. It makes the audit tool more credible by association.

## Cons

Six vendors, six page reads, and the pages change without notice - the table rots silently. Vendor commitments are not enforcement, and a table of promises can read as a table of guarantees if the caveat is buried.

## The fix

Print the read date in every row and a single line above the table: 'a commitment is not a control'. Re-read all six quarterly, and date the edition in the H1 so a reader can see how old it is.

## Reuse as

The same six-row table becomes the 'what each operator promises' block inside the audit tool's method section - the reference table is reusable whether or not it ever gets its own URL.

## Revisit after

2027-02-28

## Keywords

does anthropic honour no ai training | content-signal ai training opt out | aipref ietf signal | which ai companies respect robots.txt | opt out of ai training 2026. No volume claim: no named volume source obtained on 21 December 2026.

## Data needed

OpenAI crawler docs; Anthropic Help Center article 8896518 (4 November 2026); Google's Google-Extended documentation; Apple's Applebot-Extended documentation; Meta's external agent documentation; Perplexity's bot page. Each read and dated by hand - Perplexity's was not read in this run and must not be guessed.

## Risk

Medium. A vendor commitment stated as a guarantee is a false claim about a third party. Quote verbatim, date every row, and say plainly that a published policy is not a technical control. No operator's intent should be characterised.
