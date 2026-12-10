# Cobalt audit console

Frozen reference copy of the design used in the SETU scoreboard. Kept so the look survives after the build moves to skmtools.

- **Source build:** `builds/tools/setu-scoreboard/index.html`
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)
- **Hub:** https://skm-lab.pages.dev/builds/tools/setu-scoreboard/

## When to use it

A page whose job is to **grade the reader against a published external index** and print the arithmetic that produced the grade. The reader arrives with a vague worry ("are we behind on X?") and leaves with a number, a band name, and the list of what they answered no to.

It is the **self-audit** shape: a short weighted questionnaire, a dark score panel, then the published benchmark the score is measured against. Use it when the source story supplies a set of failure percentages from a named survey — the benchmark table is what makes the score feel earned rather than invented.

Do not use it when the reader's input is a rupee amount or a date. Those want an input row and a ledger, not a questionnaire.

## Palette

| Token | Value | Use |
|---|---|---|
| `--bg` | `#f6f7f9` | page ground — cool paper grey, light-first, deliberately colourless so the score panel is the only dark object |
| `--card` | `#ffffff` | the question card. One card holds all seven questions; seven cards would read as seven tasks |
| `--ink` / `--muted` | `#12161c` / `#5b6672` | body, then the "why this question" line under every label |
| `--line` | `#dfe4ea` | hairline under every question row, and the table rules |
| `--accent` | `#0b5cd5` | cobalt: the pressed Yes/No segment, the failure bars, the milestone spine, links. One structural colour, no second accent |
| `--accent-soft` | `#e8f0fd` | the provenance stamp pill, and nothing else |
| `--good` | `#0d6b3f` | the one bar that shows a pass (the 33% that have an inventory). Green appears exactly once on the page |
| `--warn` | `#b4341c` | declared in the tokens, used for the low-band text colour |

The score panel is `#0f1720` with `#eef2f7` text — a near-black slab, not a coloured card. Four rules hold the page together: **the ground stays neutral so the one dark panel is the focal point**; **cobalt is the only structural colour**; **green marks a pass once and never decorates**; **every number is mono and tabular**, so two runs line up digit for digit.

## Type

- **Sans:** `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. H1 at 30px, `-0.01em` tracking, dropping to 25px under 520px. Lede capped at 62ch.
- **Mono:** `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` for the printed arithmetic, the weight chips (`20 pts`), the table figures and the footer. `font-variant-numeric: tabular-nums` on every figure cell.
- **The pairing is the argument:** the questions are prose in sans, the working is mono. A reader who skims sees the dark panel and the mono line and still gets the story.

## Structure that worked

1. **The headline is the survey's failure, not the framework's name.** "RBI says two-thirds of Indian financial firms cannot list their own encryption. Can you?" — the second sentence is what makes it a tool rather than an article.
2. **One card, seven rows, weight on the right.** `.q` is `flex` with the weight in a `nowrap` chip. The weight sitting beside the question is the trust move: the reader can see that the inventory is worth 20 and the policy 15 before answering anything.
3. **Yes/No segmented switches, not checkboxes.** Two buttons with `aria-pressed`, so the "no" answer is recorded rather than inferred from an empty box. A checkbox makes "unanswered" and "no" the same state, which is wrong for a score.
4. **The dark panel prints its own arithmetic.** `sum of yes weights = 15 + 20 = 35 / 100` plus `answered yes: 2 of 7`. The working is text, not a progress bar, because the point is that the number is checkable.
5. **The benchmark table is a bar table, not a chart.** A CSS-width bar inside a table cell, 84% to 21%, with the one passing row in green. No chart library, no canvas, no request.
6. **Bands named after stages, not scores.** "Not started / inventory phase / migration-ready / ahead of the deadline" maps each score to a deadline milestone, so the band is advice and not a grade.

## What not to do

- **Do not gate the score behind an email.** The score is the link magnet. Capture on the downloadable board pack instead.
- **Do not label the weights as official.** They are ours. If a page ever drops that line, the page becomes a false claim about a regulator.
- **Do not add a second accent colour for the bands.** Colour the band text inside the dark panel and leave the table cobalt/green only.
- **Do not turn the seven questions into a form with a submit button.** The score has to move on every click, or the page reads as a survey.
- **Do not use a `<label for>` without a control.** This build was corrected for exactly that — the question text is a `<span class="lb">` because the buttons carry their own accessible names.
