# The 3 December bank strike — which branches and ATMs are open

**Slug:** `bank-strike-3-december-branch-map`
**Verdict:** WEAK · **Original score:** 38/45 · **Revival:** 2
**Tier:** T1 · **Window:** 3 days · **Type:** Portfolio asset · **Status:** Draft
**Due date was:** 3 December 2026 · **Killed:** 4 December 2026

## What it was

A same-day board for the 3 December 2026 bank strike: which banks were participating, which branches stayed open, which ATMs were re-filled, and what a customer with a cheque or a pension withdrawal could do instead. `banksnearme` was the host, which is a genuine fit — the site already answers "where is my branch".

## Why it is a kill as a page

- The strike was a one-day event and the window was three days. On 4 December the page answers a question nobody is asking.
- Strike participation is announced by unions the evening before, per bank and per state. A static page built on the morning of the strike is wrong by noon in at least one state.
- The library already holds `bank-branch-open-today-idbi-strike.md` for the same shape on a different bank — one record for this pattern is enough.

## The fix, if the shape is worth keeping

Do not publish a strike page. Publish the **checker**: "is my branch open today" driven by a holiday and strike calendar, which is what `builds/tools/bank-holiday-checker/` already does. A strike is one more row in that dataset, not a page of its own.

## Reuse

`reuse_as`: an extra data source for the existing bank-holiday-checker — union strike dates appended as calendar rows, with the announcing union named and dated.

## Revisit

**Never as a page.** If strike data is ever collected properly, it feeds the holiday checker. That is a one-hour data job, not a build.
