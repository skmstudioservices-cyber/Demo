# Half the AI benchmarks are broken - the five-field eval worksheet for an Indian small business (skmtools)

**Verdict:** WEAK · **Original score:** 26/45 · **Revival:** 5/10 · **Tier:** T1 · **Window:** 45 days  
**Notion card:** https://app.notion.com/p/43bd732a925f812daf9ce865b7f6e60e  
**Source trend:** https://hamel.dev/blog/posts/evals/ (2026-12-18)

## Where it would live

skmtools, as a panel inside the existing AI-visibility checker. Not a blog post on SKM-Studio and not a new domain.

## What it is

Hamel Husain and Antaripa Saha published 'Lies, Damned Lies, and AI Benchmarks' on 18 December 2026 (Hacker News, 422 points). The documented cases: an agent passed all 52 hidden tests of DeepSWE and scored 0 because the grader overwrote the file it had modified; 1,856 of RTEB's 1,998 documents were exact duplicates and dropping one task moved Qwen3-Embedding-8B from 1st to 15th; benchmark vendors including Scale, Mercor, Surge and LMArena also sell training data and RL environments to the labs they rank; Arena raised $200M at a $3.1B valuation; individual benchmark tasks sell for $50 to $10,000. Epoch AI reviewed 19 benchmarks and judged 12 flawed; METR estimates about half of test-passing SWE-bench Verified PRs would be rejected by maintainers.

## How to build it

Ship it as a five-field worksheet inside the AI-visibility checker, not as a page: what the task is, what a wrong answer costs, who grades it, whether the grader is also the vendor, and when the eval was last re-run. Each field is a text box; the tool prints a one-page brief the owner can hand to a vendor. Four hours, reusing the checker's existing form.

**Effort:** 4 hours.

## How it earns

skmtools audit enquiries. The worksheet is a lead magnet for the AI-visibility checker, not a page with its own money path.

## Pros

The source is excellent, dated and checkable, with named cases and numbers. skmtools already has the buyer and the form. A worksheet is more defensible than an opinion piece and gets quoted by the same people who read the essay.

## Cons

Purchase intent 1/5 - nobody buys because a benchmark is broken. The searcher here is a developer reading Hacker News, not an Indian small business with a budget. skmtools' audience is the latter, and the overlap is thin.

## The fix

Stop at the worksheet. Do not write the explainer article - the essay already exists and would outrank a summary of itself.

## Reuse

**reuse_as:** A vendor-eval worksheet, printed as a one-page PDF from the checker - the kind of artefact a small business forwards to three AI vendors and which carries the skmtools URL on every page.

**revisit_after:** 2027-03-31 - or immediately if the AI-visibility checker starts getting enquiries from buyers who mention model choice.

## Keywords

how to test ai model yourself · ai benchmark problems · llm eval checklist · choose llm for business india. Demand: no Search Console evidence on skmtools for any of these (window 1 Nov - 2 Dec 2026); no third-party volume estimate obtained for this run.

## Data needed

The essay's cited cases and figures (Hamel Husain, 18 Dec 2026). Epoch AI's 19-benchmark review. METR's SWE-bench Verified estimate. Arena's $200M raise at a $3.1B valuation. Each number must be quoted with its source and date inside the worksheet.

## Risk

Names benchmark vendors (Scale, Mercor, Surge, LMArena) and a named AI lab. Every claim must be attributed to the essay or to the vendor's own published relationship, and the vendors dispute the framing. No allegation of fraud, no claim that any specific benchmark was deliberately falsified.

## Revival score

**5/10** — 5 - a strong essay with a weak page. It becomes worth building only as five fields inside the existing AI-visibility checker, which is a tool, not an article.
