# Gazette form checker

Frozen reference copy of the design used in the Aadhaar document rule checker. Kept so the look survives after the build moves to digipincode-india.

- **Source build:** `builds/tools/aadhaar-document-rule-checker/index.html` (built 2026-12-12)
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose answer is **a list you must act on before a deadline** — documents to carry, forms to file, steps to complete. The reader is not browsing; they are packing. Use it when the output is a checklist plus a cost plus a count of trips, and when the authority behind the rules is a government document rather than an opinion.

It is the sibling of `paper-ink-calculator` and `fee-clock-ledger` in the library, but it does a different job: those two lead with a number, this one leads with a **procedure**. The number (readiness %) is a by-product of the list, not the point of the page.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f3f0e6` | `#111620` | page background; a 34px vertical rule grid gives it the feel of ruled gazette paper |
| `--surface` | `#fffdf6` | `#181e2a` | cards, tables, the input column |
| `--surface-2` | `#eae5d6` | `#202836` | the result panel and table headers — the tinted surface is what tells the eye which side is output |
| `--surface-3` | `#e2dcc9` | `#28313f` | the empty part of a progress bar |
| `--ink` | `#16203a` | `#eae7dc` | body text; a navy-black, not a pure black |
| `--dim` | `#5c6478` | `#98a1b3` | labels, notes, secondary text |
| `--rule` / `--rule-2` | `#d9d2bf` / `#bdb39a` | `#2a3243` / `#3d4759` | hairlines, then the heavier rule for borders and inputs |
| `--navy` | `#1e3a5f` | `#93b3da` | the single structural accent: selected radios, the readiness bar, links |
| `--gold` | `#8a6710` | `#d5b061` | section numerals, the kicker, the affidavit weight tag |
| `--ok` | `#2c6a4c` | `#86c5a1` | a complete checklist; a ticked checkbox |
| `--bad` | `#8f2b1c` | `#e69281` | a missing document, the Gazette weight tag, "do not go yet" |

Three rules that make the palette work. **The navy is structure, the gold is a label, the red is a gap** — never swap them. **Green appears only when nothing is missing**, so a green page is a finished page. **The top rule is two-tone** (62% navy, 38% gold) and it is the only decorative element on the page.

## Type

- **Display and totals:** Fraunces, falling back to Iowan Old Style, Palatino, Georgia. The H1 is set at `clamp(2rem,5vw,3.25rem)` with a tight `1.03` line-height and one italic clause in the navy — the italic is where the page's attitude lives ("*actually*").
- **Body:** DM Sans, falling back to Segoe UI and Candara.
- **Labels, tags, weights, fees:** Fragment Mono, uppercase, letter-spaced 0.09–0.19em at 9–11px. Every number on the page is mono and tabular.
- **No web fonts are required.** The stack degrades to Georgia and the system mono, so the page keeps its character offline and in a printout. Fraunces is loaded for the staging build and listed in `meta.json` as an external request.

## Structure that worked

1. **A three-fact strip between the masthead and the tool.** Each fact is one wrong belief the reader arrived with, numbered in mono (`01 — the date`). It does the work of an FAQ before the reader has touched an input, and it is the section a journalist screenshots.
2. **A freshness stamp in the masthead, not the footer.** "Rules read 12 December 2026 · charges per UIDAI sheet, 1 Oct 2025 – 30 Sep 2028" sits directly under the H1. On a rules page the date of verification is part of the promise.
3. **The case reference lives in the tool's title bar.** The right-hand corner of the tool header prints `SOP CASE (H)` and updates as the reader changes the input. It is a small thing that makes the page feel like it knows the regulation.
4. **The checklist is generated, not static.** Every row is a document with a weight tag in mono (`weight 1.5`). The reader ticks what they hold; the weight tags explain why the percentage moves the way it does.
5. **The result panel always ends on the same note.** Fee total, then trip count, then "still to arrange". A fixed column order means the reader learns the panel once and reads it in two seconds on every change.
6. **The reference tables come after the tool**, each behind a two-pixel rule and a serif H2. Anyone who wants the whole 15-case map scrolls; anyone who wants their own answer never sees them.
7. **`<details>` for the FAQ**, first item open. The open item signals that the block is interactive, and it keeps five answers inside 300px of height.

## What not to do

- **Do not put the centre finder, an ad or a login above the checker.** The free answer is the trust event, and this page's whole value is that it answers before it asks.
- **Do not show the percentage without the weights.** A number with no visible arithmetic is a black box; the weight tags are what make it checkable.
- **Do not use red for the fee.** Red means a missing document. A ₹75 bill in red reads as a penalty.
- **Do not animate the readiness bar beyond a 180ms width transition.** A bar that sweeps on its own reads as a marketing meter, and this is a government procedure.
- **Do not let the three-fact strip collapse to one column above 820px.** Three across is the point of the section; `repeat(auto-fit,minmax(232px,1fr))` handles the rest.
- **Do not round the percentage to a whole number.** 57.1% and 57% feel different to someone deciding whether to take a day off work; the decimal is the honesty.
- **Do not ship without the "what this page is" disclaimer.** The design puts it in a bordered block immediately above the sources, where a reader looking for the fine print will actually land.
- **Do not use a colour-only state for the checklist.** Ticked rows also change their checkbox and their weight tag colour; the page has to survive a monochrome printout.
