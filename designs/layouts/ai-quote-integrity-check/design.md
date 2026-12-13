# Design — Instrument panel (diagnostic that prints its own arithmetic)

**Source build** `builds/tools/ai-quote-integrity-check/index.html` · 13 December 2026
**Slug** `ai-quote-integrity-check` · **Type** `tools`

## What this look is for

A page that takes messy human input and returns one number the reader can argue with. Dark, instrument-like, hairline rules, mono numerals. It reads as a measurement, not a brochure — which is what makes a score believable enough to screenshot and share.

## Palette

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0b0e13` | Page canvas. Near-black with a blue cast, not pure black — pure black kills the hairline rules |
| `--panel` | `#121722` | Cards, score box, formula block |
| `--panel2` | `#161c28` | Nested blocks inside a card (prompt rows) |
| `--ink` | `#e6edf3` | Body and headings |
| `--mut` | `#8b98a9` | Labels, captions, source lines |
| `--rule` | `#1f2735` | Every border and divider. One rule colour only |
| `--amber` | `#f5b83d` | The single accent: eyebrow, focus ring, left rule on prompts, primary button |
| `--pass` | `#34d399` | PASS state only |
| `--warn` | `#fbbf24` | WARN state and the 40–84.9 score bands |
| `--fail` | `#f87171` | FAIL state and the bottom band |

Semantic colours are used **only** on status. Nothing decorative is green or red — the moment a green border means "nice card" the score stops reading.

## Type pairing

- **Display:** `Georgia, "Times New Roman", serif` — H1 and section H2 only. A serif headline over mono numerals is what makes this feel like a lab report rather than a dashboard.
- **UI and body:** `system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
- **Numerals, labels, code:** `ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`
- **Eyebrows and section labels:** mono, 11px, `letter-spacing: .14–.18em`, uppercase, `--mut` or `--amber`

No webfont is loaded. The whole page is self-contained and opens offline; a Google Fonts request would break both properties.

## Structure that worked

1. **A four-stat strip directly under the headline.** Each stat is a big mono number plus a sentence with its source and date. It is the block a journalist lifts and the block that establishes the page's honesty in the same breath — one of the four stats is "1 researcher, not peer-reviewed".
2. **Steps numbered 1-2-3 in the H2s.** The reader always knows whether they are reading or doing.
3. **The inputs and the readout are separate sections, but the readout is always visible below.** Score in a 220px box, three supporting figures in a 3-up grid beside it — the number first, the evidence second.
4. **A per-row table with a contribution column and an inline drift bar.** The bar is `min(100%, |drift| × 2)` wide, coloured by status. A reader can see *which* question cost them the points, which is the whole reason they trust the total.
5. **The formula printed in a `<pre>`-like block, with the worked sample immediately under it.** Every input and weight is on the page. This is the block AI answers quote.
6. **The limits paragraph styled as a note with a left rule, not a small-print footnote.** Brand-safety as layout: the caveat is as legible as the claim.
7. **One CTA, amber, at the end of the diagnosis** — after the reader has a number they want fixed, not before.

## What not to do

- **Do not use colour decoratively.** A green badge on a neutral card teaches the reader that colour means nothing.
- **Do not animate the score.** A number that counts up reads as a marketing page. It should appear settled.
- **Do not put the formula behind a "methodology" link.** On this page the method *is* the product; hiding it removes the reason to cite the page.
- **Do not load a webfont, an analytics tag or a library.** The promise is "computes in your browser, nothing leaves the tab", and one external request makes that sentence false.
- **Do not let the sample be lorem ipsum.** The sample is a real worked answer set with real arithmetic; the reader checks the page by pressing one button.
- **Do not stack more than one accent colour.** Amber plus three semantic states is already at the limit.
- **Do not use the dark canvas for a long-form article.** This look holds a tool. Over 1,500 words of prose it becomes tiring; the draft for this build is set in a light reading style instead.

## Reuse

Take `theme.css` as-is for any page whose job is *measure something and show the arithmetic*: a checker, a scorer, a diagnostic, a coverage index. Swap `--amber` for another single accent and the panel keeps working. The stat strip and the contribution table are the two components worth lifting into other builds.
