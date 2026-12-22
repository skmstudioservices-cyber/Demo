# Design — a licence deed on blueprint paper (`robots-txt-ai-licence`)

**Source build:** `builds/tools/robots-txt-ai-licence/index.html`
**Captured:** 2026-12-23 · **Promoted to:** skmtools `/tools/robots-txt-ai-licence/` (pending)
**Preview:** `preview.html` (the whole page, offline) · **Styles:** `theme.css` (the extracted style block)

## Palette

| Token | Value | Used for |
|---|---|---|
| `--ground` | `#0e2136` | Page ground. Deep slate-blue, not black — a blueprint, not a terminal |
| `--ground-2` | `#0b1a2b` | Recessed wells: the number input, the bar tracks |
| `--panel` | `#142b45` | The builder panel, the computation panel, the ledger, the limits grid |
| `--panel-2` | `#112439` | The output panel only, one step darker than its neighbour |
| `--ink` | `#ece6d7` | Body and headings — warm ivory against the cold ground |
| `--dim` | `#9fb0c2` | Dek, captions, method prose, source cells |
| `--rule` | `rgba(226,232,240,.15)` | Every visible hairline and panel border |
| `--rule-soft` | `rgba(226,232,240,.07)` | Row dividers and the 1px grid that separates KPI cells |
| `--gold` | `#d4a73a` | The one accent: kicker, seal, section labels, weights, primary button, grade letter |
| `--allow` | `#5fae8a` | Citation side: the keep tag, the reach bar, PASS |
| `--refuse` | `#d4785f` | Training side: the refuse tag, the exposure bar, FAIL, the limits headings |

Two greens/reds, one gold, and gold never carries a verdict. The accent means "this is the thing you are looking at" — the grade letter, the weight, the section you are in. The two data colours mean one thing each and are used nowhere else. That split is what lets a reader scan the 14-row ledger and see the shape of the file before reading a row.

The grid is the page's atmosphere: two 26px linear-gradients at 4.5% opacity over the ground, plus one soft gold radial at the top right. No image, no gradient mesh, no glow.

## Type pairing

- **Display:** `Rockwell, "Roboto Slab", "Bookman Old Style", Georgia, serif` — a slab, chosen because the subject is a deed. It appears only in the H1, the H2s and the grade name inside the verdict box. Everything else in serif would turn the page into an essay.
- **Body:** `ui-sans-serif` system stack. Sentences are sans.
- **Every measurement:** `ui-monospace` — the four KPIs at `2.05rem`, the weights, the tokens, the generated file at `12.1px`, the equation block, the self-test at `11.4px`, every label and eyebrow.
- **Zero webfonts.** The page has to open from `file://` on a phone with no network, and `external_requests: []` in `meta.json` is a promise the browser will keep. A slab that ships with macOS and Windows is a better guarantee than a Google Fonts link.
- **The rule:** if it is a measurement, it is mono; if it is a sentence, it is sans; if it is a title, it is slab. Three families, three jobs, no overlap.

## Structure that worked

1. **A deed header, not a masthead.** A kicker that reads like an instrument number (`LICENCE INSTRUMENT · REV. 2026-12-23`), a drawn seal (two CSS circles), and a right-aligned line naming the two specifications the file implements. It costs 40px and it tells the reader what kind of page this is before the H1 loads.
2. **The four-fact strip is a ruled band, not four cards.** `border-right` only, no gaps, no surfaces. It reads as one instrument, and each cell carries a number, a plain sentence and a dated mono label — so a journalist can lift a whole cell verbatim.
3. **Builder at 1 : 1.06 with the output on the darker surface.** The answer is longer than the question, and the file is the product, so it gets the deeper well and slightly more width.
4. **Three numbered fieldsets.** The legend numbers (`1 · Training paths to refuse`) are the page's own argument: the file has three clauses, so the form has three sections, in the order they are written.
5. **Presets that each demonstrate a grade.** Four buttons, and two of them are the punchline: *allow everything* lands on C and *refuse everything* lands on D. The reader can produce the counter-intuitive result with one click, which is worth more than a paragraph explaining it.
6. **The equation block is a gold left-rule, not a box.** Substituted arithmetic in mono, `T = 100 x 5.60 / 24 = 23.3`, recomputed on every keystroke. A reader who does not trust the tool can check it with a calculator in 20 seconds, and that is the whole point of printing it.
7. **The verdict is one sentence of plain English under the letter.** `A — citation-first licence` and then *why*, in prose. The grade is the hook; the sentence is the honesty.
8. **The ledger is the page's real content and is allowed to be wide.** 14 rows, 6 columns, horizontal scroll on a phone, sticky header. The weight column is the only gold text in the table, so the numbers you might want to argue with are the ones that stand out.
9. **The limits grid is 2 × 2 with no gaps**, so the four refusals read as one object. Each heading is in `--refuse` because each one is a cost.
10. **The self-test block is the page's own audit, printed.** Near-black well, 13 assertions, PASS/FAIL and a tally, re-run through the page's own `compute()` on load. It caught a real error here: an early draft expected training exposure of 15.3 for the worked sample, having treated a refused crawler as closed on 92% of pages instead of open on the 8% carve-out. The correct figure is 23.3, and the test failed loudly until the arithmetic was fixed.

## What not to do

- **Do not put the gold on a verdict.** The grade letter is gold, but the *meaning* is in the sentence. If the gold also meant "good", the D and F verdicts would read as praise.
- **Do not use the same accent as the sibling builds.** `ai-crawler-audit` is oxidised copper on warm grey; `aeo-readiness-index` is spruce on surveyor's paper; `winter-session-bill-runway` is ochre on drafting paper. This one is gold on blueprint. Two pages on one site sharing an accent stop being memorable, and this cluster now has four pages on one story.
- **Do not render the generated file in body type.** It is `12.1px` mono on `#08131f`. A code block that looks like a paragraph does not get copied.
- **Do not add a fifth surface.** The page has five: fact band, builder pair, computation panel, ledger, self-test. A sixth (a share card, a "what's new" strip) would flatten the hierarchy that makes the builder look like the main thing.
- **Do not animate anything on its own.** The only motion is the 0.35s bar transition when a checkbox changes, and it is disabled under `prefers-reduced-motion`.
- **Do not drop the limits section to "keep it positive".** Four of the page's strongest lines are the four things the file cannot do. Removing them is what makes a tool look like marketing.

## Source build

`builds/tools/robots-txt-ai-licence/` — self-contained, zero external requests, 13/13 self-tests passing, generated file verified line by line against the IETF draft's group syntax.
