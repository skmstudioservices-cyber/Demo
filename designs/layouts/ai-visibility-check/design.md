# Blueprint audit — a scored-checklist design

**Source build:** `builds/tools/ai-visibility-check/index.html` (1 Dec 2026)
**Preview:** `preview.html` · **Tokens:** `theme.css`
**Use it for:** any page where a user answers a short list of yes/no questions and gets a weighted score — checkers, audits, readiness tests, compliance self-assessments, eligibility screens.

## What it is

A drafting sheet, not a dashboard. Faint graph-paper grid on the page, hairline rules instead of cards, monospace everywhere a number or a label appears, and exactly one large number on the page: the score. It looks like something a surveyor filled in, which is what makes a self-assessment feel like a measurement rather than a quiz.

## Palette

| Token | Light (default) | Dark | Role |
|---|---|---|---|
| `--bg` | `#eef1f4` | `#0f171d` | the sheet |
| `--grid` | `rgba(22,33,43,.055)` | `rgba(214,229,236,.05)` | graph-paper lines, 32px pitch |
| `--surface` | `#f8fafb` | `#16212b` | panels, table body |
| `--surface-2` | `#e7ecf0` | `#1c2a35` | input wells, dial track, method box |
| `--border` | `rgba(22,33,43,.14)` | `rgba(214,229,236,.16)` | hairlines |
| `--border-strong` | `rgba(22,33,43,.28)` | `rgba(214,229,236,.32)` | panel outlines, segmented control |
| `--ink` | `#16212b` | `#e4edf2` | text |
| `--dim` | `#5b6b78` | `#93a6b3` | labels, tests, captions |
| `--teal` | `#0b5c6b` | `#4fb6c6` | the instrument: arc, section numbers, method rule |
| `--sienna` | `#a8562b` | `#e08a5c` | the deficit: failing points, low bands, CTA top rule |
| `--moss` | `#2f6b46` | `#74c79b` | the pass: high band, completed rows |
| `--gold` | `#8a6a1f` | `#d9b45f` | the unverified flag only |

Three colours with three jobs: teal is the instrument, sienna is the deficit, moss is the pass. Gold appears once, on the "not sure" flag, and nowhere else — that restraint is what makes it read as a warning.

## Type

- **Body:** `"IBM Plex Sans", "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif`. Headline weight 600, letter-spacing `-0.022em`, line-height `1.04`, capped at `19ch` so it breaks into two or three short lines.
- **Mono:** `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` — every weight chip, every point value, every section number, every label, every table figure, with `font-variant-numeric: tabular-nums`.
- **No webfonts.** Both families are named first and fall back cleanly. The build has to open offline with no network requests and look the same; the character comes from the mono/sans split and the tracking, not from a download.
- **No serif anywhere.** A serif would make it read as an article, and this is not an article.

## Structure that worked

1. **Graph-paper background in one declaration** — two `linear-gradient` layers at `0 0/32px 32px` over the base colour. No image, no SVG, no cost, and it instantly reads as a worksheet.
2. **Score board as a two-column instrument panel** — a 190px SVG dial on the left, the band label plus band headline plus a four-segment scale strip on the right. The scale strip (0–39 / 40–59 / 60–79 / 80–100) is the single best element on the page: it tells the user what "30" means without a paragraph.
3. **Weight chip beside each question** — `25 pts` in a hairline box, inline after the question. The user learns which failure is expensive before they fix anything, so the fix order never has to be explained.
4. **Fix list sorted by points, not by page order** — rank number in mono on the left, action and how in the middle, `+N points` right-aligned in sienna. A `done` variant flips the same row to moss for the all-clear state.
5. **Result panel with the formula printed under it** — the number, then the caption, then `after = clicks × (1 − share × loss)` in mono, then the sourced constant named in the same sentence. A printed formula is what makes a tool quotable and checkable.
6. **Evidence table with a source column wide enough to hold a full citation** — 31 / 16 / rest. Never a footnote marker; the source travels in the row.
7. **Method box with a left rule in the instrument colour** — the formula, then all six weights as a list, then one honest sentence about what the weights are not. This is the block an AI answer lifts.

## What not to do

- **Do not add a nav bar, a cookie banner or a chat widget.** The page is one job. Every chrome element added above the dial costs the score's prominence.
- **Do not animate the arc on a loop.** It transitions on change only. A dial that spins on load reads as a slot machine.
- **Do not colour the band by score value alone.** The band string drives the colour, so "Thin" and "Invisible" share the sienna deficit colour on purpose — they are the same message at different volumes.
- **Do not put the weights in a tooltip.** The chip is the argument; hiding it hides the design.
- **Do not use `Rating` or `AggregateRating` schema on the score.** It is computed from the user's own answers, not a review of anything, and marking it up invites a manual action.
- **Do not soften the failure language.** "Invisible" is the honest band name and it is the reason the page gets shared.
- **Do not exceed two accents plus one flag.** The moment a fourth colour appears the worksheet becomes a dashboard.

## Reuse notes

The segmented control, the dial, the weighted-fix list and the printed-formula panel are four independent components; lift them separately. The dial takes a 0–100 value and a band key. The fix list takes an array of `{weight, action, how, unverified}` and sorts itself. The exposure panel is a generic `value × (1 − a × b)` calculator — it fits any "what is this costing me" page (dead stock, idle staff hours, unclaimed input credit).
