# The declaration sheet

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

**Source:** `builds/tools/play-trader-status-checker/index.html` (30 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A compliance checker where the reader has to accept a verdict they did not expect. The look is a printed government form: ruled paper ground, sans headings, serif body copy, monospace figures, and a numbered panel for each step. Use it for anything that turns a published rule into a score, a date count or a yes/no — a threshold checker, a deadline clock, an eligibility gate.

Do not use it for a news explainer or a tracker that holds one running number. The numbered panels and the mono score block say "this is an instrument, check it yourself", which is wrong for prose.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#edf0ec` | `#0f1512` | page ground; cool pale green-grey form paper |
| `--ground-2` | `#e3e8e2` | `#151d19` | inputs, table headers, hover rows |
| `--card` | `#fffefb` | `#18211c` | panels |
| `--ink` | `#15201b` | `#e9efe9` | headings, values, the score |
| `--ink-2` | `#33423b` | `#c3cfc7` | body copy |
| `--dim` | `#5f6b63` | `#93a198` | labels, captions, metadata |
| `--rule` / `--rule-2` | `#cdd6ce` / `#aebbb0` | `#2b3730` / `#3c4b42` | hairlines; `--rule-2` for the heavier frame |
| `--pine` | `#14584a` | `#6fb39f` | the structural accent: stamp, kicker, weights, the non-trader verdict, links |
| `--amber` | `#9a5a06` | `#d9a05a` | the deadline and the "unclear" band only |
| `--flag` | `#8f2b1c` | `#d98b7d` | the "trader looks likely" verdict and a passed deadline only |

Three accents, one meaning each: pine is the page's voice, amber is time pressure, red is consequence. The ground carries a 32 px ruled-paper gradient at 7% opacity plus one amber radial wash top-right — that is what makes it read as a form rather than a blog.

## Type pairing

- **Display:** `"Avenir Next","Century Gothic","Trebuchet MS","Segoe UI",Calibri,sans-serif` — bold, tight tracking (-0.025em), 24-character measure on the H1. A geometric sans on a serif body is the deliberate flip of the usual editorial pairing.
- **Body:** `Georgia, Charter, "Palatino Linotype", Palatino, "Book Antiqua", serif` at 16.5 px / 1.62. The serif body is what makes the page read as a printed notice.
- **Data:** platform monospace with `tabular-nums` on every computed number (score, days, weights).

No web fonts, no external requests — the page must open offline, so every family has three fallbacks.

## Structure that worked

1. **Self-test strip above the tool.** Green strip under the masthead prints "10 of 10 assertions passed" and lists them. Proof before input is what makes a scored verdict believable, and it is the block an AI answer quotes.
2. **Numbered panels** (`01`–`06`) in solid ink chips, each with a sans heading and a one-line dim note.
3. **Two-column output** inside one panel: the big mono score with a bar and the banded verdict on the left, the fired-criteria list on the right. Input and output stay on one screen.
4. **Weights printed on the inputs.** The 30/20/25/25 is inside each checkbox row, so the reader can audit the arithmetic without scrolling to the formula.
5. **The gate is a select, not a checkbox.** EEA/UK distribution overrides the score, and the override prints in an amber block — the one place amber is allowed to shout.
6. **Three clock cells** — deadline, display date, phase — from one editable read-as-of date. Same three-element shape in every cell.
7. **`<details>` FAQ**, first one open.

## What not to do

- **Do not colour the score bar by band.** The verdict text carries the band; a red bar next to "non-trader looks right" reads as an error.
- **Do not use the serif for the score or the dates.** They are data, copied by hand, and mono keeps the digits checkable.
- **Do not add a "share your result" button.** It implies storing or sending an answer to a legal-status question.
- **Do not add a login, a Play Console link that pretends to check your account, or a "we'll declare it for you" CTA.** The page is arithmetic only, and the copy must keep saying so.
- **Do not raise the ruled-line opacity above ~8%.** At 12% the lines compete with the mono tables.
- **Do not print a search-volume figure.** None was sourced; the page stays silent rather than quoting an estimate.

## Reuse

Any rule-to-score checker: "is my app a trader", "does my loan need a co-applicant", "which slab am I in". Keep the self-test strip and the printed weights — they are the parts that make the page citable.
