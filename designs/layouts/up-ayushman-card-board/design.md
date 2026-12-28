# Design — the ration-card board

**Source build:** `builds/tools/up-ayushman-card-board/index.html`
**Slug:** `up-ayushman-card-board`
**Live preview:** `/designs/layouts/up-ayushman-card-board/preview.html`
**Captured:** 2026-12-28

## What this design is for

A rule that was announced and not notified. The page has to hold two truths at once — something was said on the record yesterday, and the rule on paper has not moved — without calling the reader a fool or the government a liar. The look is a ration-card counter: a pale sage ruled sheet, a white card laid on it, and exactly two accents that never trade jobs. Green is the rule that is in force; amber is the thing that was only announced. A reader should be able to tell, without reading a word, which half of the page is safe to act on.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--ground` | `#eef2ec` | `#0f1513` | Page ground, under a 32 px ruled-line gradient (the sheet) |
| `--surface` | `#ffffff` | `#18201d` | Panels, tables, inputs, the board's left half |
| `--surface-2` | `#e3e9e0` | `#212b27` | The board's right half (output), table headers |
| `--ink` | `#14211e` | `#ecefe9` | Body text, headings, the score |
| `--dim` | `#5c6b66` | `#9aa8a1` | Labels, hints, sources, sub-lines |
| `--rule` / `--rule-2` | `#d3dbd3` / `#b6c2b8` | `#2b3531` / `#3a4641` | Hairlines, field and table borders, the ruled ground |
| `--green` | `#17694a` | `#6fc79c` | In force: the "is" top rule, the score bar at 100, a PASS, the section dot, links |
| `--green-soft` | `#dcefe4` | `#16301f` | "In force" and "Ready today" pills |
| `--amber` | `#9a5600` | `#e2a44a` | Announced, not notified: the staging bar, the "is not" top rule, the pending pill, the days-since clock |
| `--amber-soft` | `#f7e7cd` | `#33240f` | Staging bar, "announced, not notified" pills |

Two accents, one job each: **green = in force on the published list**; **amber = announced, not notified**. Green never marks a pending rule and amber never marks a settled one. The score bar switches colour on the band, not on the number.

## Type pairing

- **Display:** Palatino Linotype → Palatino → Book Antiqua → Georgia, serif. H1 and H2 only.
- **Body:** Optima → Candara → "Segoe UI" → system-ui, sans. All reading text.
- **Numerals / labels:** ui-monospace with `font-variant-numeric: tabular-nums` for the score, the clock, the formula, the weights and the self-check.
- No webfont, no external request — the page opens offline.

## Structure that worked

1. **A four-stamp dated strip** under the lede — announced, guidelines, the 2023 order date, checked. The news hook with no news lede.
2. **A three-cell clock** above the fold with a "read as of" date input that re-computes the whole page.
3. **The is / is-not two-column panel** — green top rule left, amber top rule right, four sourced items each. The single most reusable block in the page: it is how you publish an announcement that has no order behind it.
4. **A 1 : 1.12 input/output board** — four inputs on white, the score on the darker surface, with a printed working line that re-does the addition (`R = 60·1 + 30·0 + 10·1 = 70 / 100`) and names which weight each answer earned.
5. **A formula block with the weights written out** and a table that totals 100 and says the weights are ours, not the authority's.
6. **A nine-row dated rule table** with a status tag on every row — In force / Announced, not notified / Not published.
7. **A four-row channel table** that turns the score into a place to walk into.
8. **Twelve PASS/FAIL self-check cases** printed in the open.
9. **FAQ as `<details>`** — seven questions, each answer a standalone quotable sentence.
10. **Sources visible and dated**, never collapsed.

## What not to do

- Do not let the announcement read as the rule. Every sentence about the six-member condition names who said it and on what date, and says the guidelines are not published.
- Do not mark the "announced" rows green. The tag is the whole page.
- Do not promise a card. The page scores published conditions; it does not decide eligibility.
- Do not print a figure without a date — including the 3.63 crore card figure, which is a third-party guide's number and is labelled so.
- Do not put the sources inside a collapsed `<details>`.
- Do not add a third accent. Two accents, two meanings, no exceptions.
- Do not let the clock depend on the server date alone — the "read as of" input is what makes the arithmetic auditable.
- Do not let the weights read as an official score; the sentence "our heuristic, not an NHA score" stays on the page.

## Source build

`builds/tools/up-ayushman-card-board/index.html` — prototype, spec (`spec.md`) and draft (`draft.md`) in the same folder. Design frozen 28 December 2026, before promotion.
