# DigiPIN field sheet

Frozen reference copy of a design used in a staging build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/digipin-code-converter/index.html` (9 December 2026)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A converter or decoder where the reader has to believe the output before they trust the page. The design does three jobs in order: prove the tool is correct (the green self-test strip), let the reader type (numbered panels), then explain the mechanism underneath (prose sections with a figure). Use it for anything that converts between two representations, or that has to show its own verification.

Do not use it for editorial articles or for anything where the number is the story rather than the working. The panel numbers and the mono key–value blocks imply "this is an instrument, check it yourself".

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f6f2e8` | `#14150f` | page ground; warm survey paper, never white |
| `--paper-2` | `#efe9db` | `#191b14` | input fields, table headers, hover rows |
| `--card` | `#fffdf7` | `#1e201a` | panels |
| `--ink` | `#191a16` | `#eeeade` | headings, values, the big code |
| `--ink-2` | `#3d3f38` | `#cfcbba` | body copy |
| `--dim` | `#6d6f64` | `#9a9b8d` | labels, captions, metadata |
| `--rule` / `--rule-2` | `#d8d1bf` / `#c3b9a2` | `#33362b` / `#454839` | hairlines; `--rule-2` for the heavier frame |
| `--saffron` | `#b0521a` | `#e08a4c` | the single accent: kicker, italic in the H1, primary button, pull-quote rule |
| `--postal` | `#1f6b45` | `#7fb894` | verification and success only |
| `--flag` | `#8d2f22` | `#d3877a` | warnings and errors only |

Two accent families, each with one meaning, and neither used decoratively. Saffron is the page's voice; green is "checked"; red is "this reveals something".

The page background is three stacked layers: a 28 px graph-paper grid at 9% opacity, a saffron radial wash in the top-right corner, and the paper colour underneath. That grid is what makes it read as a field sheet rather than a blog post, and it costs two gradients.

## Type pairing

- **Display:** Iowan Old Style → Charter → Palatino → Georgia (serif). H1, H2, the pull quote. Set at weight 400, tight tracking (-0.02em) and a 22-character measure on the H1 so the sentence breaks in the right place.
- **Body:** Optima → Candara → Gill Sans → Segoe UI (humanist sans). 16 px, 1.62 line height. The humanist sans is deliberately not Inter/Roboto — it has calligraphic terminals that sit well against the serif.
- **Data:** the platform monospace stack. Every number the page computes is mono and `tabular-nums`, so a column of cell widths lines up and can be audited by eye.

No web fonts. The whole page is one file with zero external requests, so the stack has to survive offline — hence four fallbacks per family rather than a `<link>`.

## Structure that worked

1. **Verification before input.** The green strip runs India Post's two published examples on load and prints match/mismatch. Putting proof above the tool is what makes the rest believable, and it doubles as the block an AI answer or a journalist will quote.
2. **Numbered panels.** `01` / `02` / `03` in solid ink chips, each with a serif heading and a dim one-sentence note. A reader always knows which instrument they are looking at.
3. **One output shape, repeated.** A big mono code, a one-line metadata strip, then a `<dl>` of key–value rows. The same three elements in all three panels means the eye learns it once.
4. **The generated table is the explanation.** The ten-row prefix ladder, rebuilt on every keystroke, turns an abstract code into "each character is a sixteenth of the cell".
5. **SVG figure on a strict grid.** The 4 × 4 label grid is drawn with 16 rects and 16 text nodes at fixed coordinates — no library, no CDN, and it prints correctly.
6. **`<details>` for the FAQ.** Six questions, first one open. Keeps the prose sections short without hiding them.

## What not to do

- **Do not put a map on it.** A map would need tiles, which breaks the offline promise, and it adds nothing: the page's whole claim is that the arithmetic is enough.
- **Do not use the saffron for status.** It is the page's voice. Once it also means "warning", the green/red pair stops carrying meaning.
- **Do not raise the grid opacity above ~10%.** At 14% the graph paper competes with the mono tables and the page looks like graph paper with text on it rather than text on paper.
- **Do not set the big code in the serif.** It is data, it is copied by hand, and the mono makes character-level confusion visible.
- **Do not add a "locate me" button.** Browser geolocation prompts on load and, in a page that promises no network requests, reads as a contradiction. Preset coordinate buttons do the same job without a permission dialog.

## Reuse

Any two-way converter with a published specification: pincode ↔ district, IFSC ↔ branch, GSTIN ↔ state code, UTM ↔ lat/long. Keep the self-test strip — it is the part that makes the page citable.
