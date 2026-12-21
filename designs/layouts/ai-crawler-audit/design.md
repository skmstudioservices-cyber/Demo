# Design — instrument panel on oxidised copper paper (`ai-crawler-audit`)

**Source build:** `builds/tools/ai-crawler-audit/index.html`
**Captured:** 2026-12-21 · **Promoted to:** skmtools `/tools/ai-crawler-audit/` (pending)
**Preview:** `preview.html` (the whole page, offline) · **Styles:** `theme.css` (the extracted style block)

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--paper` | `#f4f1e9` | `#141311` | Page ground — warm grey, not cream; reads as paper stock rather than stationery |
| `--panel` | `#fbf9f3` | `#1b1a17` | The two instrument panels only. Nothing else gets a surface |
| `--ink` | `#15181c` | `#f2ece1` | Body, headings, the 2px masthead rule, the `pre` background |
| `--dim` | `#6a655c` | `#9c9385` | Dek, column headers, consequence text, method prose |
| `--rule` | `#ded7c9` | `#332e27` | Every hairline: panel borders, table rows, fact strip |
| `--accent` | `#a4522a` | `#d9845a` | Oxidised copper. Kicker, the one primary button, the score bars, the "tag" labels |
| `--accent-soft` | `#f3e3d9` | `#33221a` | Class pills, inline `code` |
| `--ok` / `--ok-soft` | `#2c6b46` / `#e2ece5` | `#6fb98c` / `#1d2c23` | Crawler verdict: allowed |
| `--block` / `--block-soft` | `#8f2f1f` / `#f6e2dc` | `#e0796a` / `#331f1b` | Crawler verdict: blocked |
| `--inherit` / `--inherit-soft` | `#8a6a1f` / `#f3ead4` | `#d3ae5c` / `#2f2718` | Crawler verdict: reached via `User-agent: *` |

Three verdict colours, one accent. The accent never means "good" — it means "this is the thing you are looking at". Green, red and amber belong to the data alone, which is why a reader can scan the ledger column and see the shape of their file before reading a row.

## Type pairing

- **Display and body:** system sans (`ui-sans-serif, -apple-system, "Segoe UI", Roboto`). One family, no webfonts, so the preview opens offline and matches `external_requests: []`.
- **Every number, token, label and eyebrow:** `ui-monospace` (`--mono`). The H1 is the only display element in sans; the score, the four weight labels, the crawler tokens, the kicker and the table headers are all mono.
- **Scale:** H1 `clamp(1.75rem, 4.2vw, 2.65rem)` at `-0.025em`; score `3.6rem` at `-0.05em`; panel headers `10.5px` with `.16em` tracking, uppercase.
- The rule: **if it is a measurement, it is mono; if it is a sentence, it is sans.** That single rule does most of the work on this page.

## Structure that worked

1. **A three-fact strip under the masthead, each fact carrying its own date in a copper micro-label.** 1,380 points / 34.9% / 14.7%. It is the only part of the page a journalist can lift verbatim, and it costs 60 pixels.
2. **A 2px ink rule under the masthead instead of a box.** It separates without adding a surface, which keeps the panel count at three and makes the panels mean something.
3. **Two panels side by side: input left, output right, at 1 : 1.08.** The output panel is slightly wider because the answer is longer than the question. Same trick as the tabulation sheet, different proportions.
4. **The score decomposed into four bars, each labelled "earned / available".** A single big number is a black box; four labelled bars with the denominator printed are an audit the reader can perform. This is what makes the tool citable rather than merely useful.
5. **The ledger table is the page's real content, and it is allowed to be wide.** Thirteen rows, four columns, horizontal scroll on a phone. The consequence column is `--dim` at `0.79rem` so the verdicts stay the only saturated colour in the table.
6. **The generated block is the only dark surface on the page.** `--ink` background, `12.4px` mono, `1.66` leading. A code block that looks like a terminal earns a copy; a code block that looks like body text does not.
7. **The self-test block, near-black, above the footer.** Thirteen assertions re-run through the page's own `compute()` on load, printed PASS or FAIL with a tally. It turns "the arithmetic is right" from a claim into a visible fact — and it caught a real error during this build (the split block scores 95.0 alone, 100.0 with llms.txt; the draft said 95.0 for both).
8. **Fact strip, panels, block, method, self-test: five surfaces, five different jobs.** Nothing repeats.

## What not to do

- **Do not use the accent for a status.** Copper is "look here"; the moment it also means "blocked", the ledger column stops being scannable.
- **Do not put the formula in prose.** It is a mono block with the weights exposed, because the whole claim of the page is that the number is printed, not asserted.
- **Do not let the score bars animate on every keystroke.** `0.25s` on width only; anything longer makes typing in the textarea feel broken.
- **Do not add a fifth panel.** The page is an instrument with two inputs and two outputs; a third panel turns it into a dashboard and the eye stops knowing where to start.
- **Do not ship the self-test as a hidden dev tool.** It is the proof, so it sits in the page, in the same type as everything else, with its tally visible.
- **Do not use cream.** `#f4f1e9` at that temperature is what stops this reading as another stationery template; the hub already has two of those.
