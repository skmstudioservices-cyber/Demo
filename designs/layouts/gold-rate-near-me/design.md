# Bullion counter (brass on warm paper, mono rate board)

Frozen reference copy of the design used in the gold rate board build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/trackers/gold-rate-near-me/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to **reconcile several published numbers for the same thing** — eight boards, five brokers, four tickers. The design's spine is a sorted table where the extremes are marked on the row edge, so the reader sees the spread before reading a sentence. Use it when the story is a *disagreement between sources*, not a single fact.

It sits next to `paper-ink-calculator` and `aadhaar-fee-clock` in family, and differs from both in one structural way: **two calculators in sequence** — one that reconstructs the number from first principles, one that spends it on a purchase — with the comparison table between them doing the persuasion.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f7f2e8` | `#16130f` | page background, with two faint radial washes (brass top-left, sage top-right) so it is a space, not a void |
| `--paper-2` | `#efe7d8` | `#1e1a15` | table head, recessed strips |
| `--card` | `#fffdf7` | `#211c17` | every panel, table body, calculator shell |
| `--ink` | `#1c1814` | `#f2ead9` | body text |
| `--ink-2` | `#4a423a` | `#cfc4b2` | standfirst, step lists, FAQ answers |
| `--dim` | `#7d7264` | `#9c9081` | timestamps, notes, source lines |
| `--rule` | `#ddd2be` | `#332c24` | every hairline; also used as the 1px grid gap between panels |
| `--brass` | `#9a6b2f` | `#d3a05a` | the one accent: kicker, section numbers, links, italic in the H1 |
| `--brass-soft` | `#f0e3cb` | `#2e2418` | row hover, tag backgrounds |
| `--up` | `#a3341f` | `#e0705a` | the dearest row's edge, the "dearest" tag |
| `--down` | `#3f6b4a` | `#7fb08d` | the cheapest row's edge, the "cheapest" tag, derived-rate tags |

Two rules that keep it honest: **brass is never used on a money figure** — money is always ink or ink-2 in mono, so the accent marks structure rather than price; and **red/green are only ever used for the extremes of a comparison**, never for decoration, so a red edge always means "this is the expensive one".

## Type

- **Display:** Iowan Old Style, Palatino, Book Antiqua, Georgia — a book serif at `clamp(2rem,5.4vw,3.5rem)`, weight 400, `letter-spacing:-.022em`, with one italic word in brass. No web font: the page must open offline, so the stack degrades to Georgia and keeps its character.
- **Body:** the same serif at 17px/1.62. Deliberate: a price board that reads like a newspaper column is trusted more than one that reads like a dashboard.
- **Every figure:** system mono with `font-variant-numeric: tabular-nums`, so digits do not shift as a calculator input changes. Hero values at `clamp(1.05rem,2.6vw,1.5rem)`; table numbers right-aligned.
- **Labels:** mono, uppercase, `letter-spacing:.12–.2em`, 9.5–11px.

## Structure that worked

1. **Four-cell hero strip**, built as a 1px-gap grid on the rule colour so the cells read as one ruled panel rather than four cards. Two cells carry a 2px brass top border to mark them as the story (`24K Mumbai`, `Spread`), two do not.
2. **One sorted table with edge marks.** `box-shadow: inset 3px 0 0` on the cheapest and dearest rows. Cheaper than badges, survives dark mode, and does not add a column.
3. **Two calculators in a `1fr 1.15fr` grid** with a 1px rule gap: inputs left, result right. The result column leads with one large mono figure and then a five-line step list, so the arithmetic is visible rather than asserted.
4. **The comparison table recomputes on every keystroke** and sorts itself. This is what makes the page a tool instead of an article: the reader's own weight and making charge decide the ranking.
5. **`<details>` FAQ** with a mono `+`/`–` marker via `summary::after`, no emoji, no icon font.
6. **Sources as a two-column list** with the read time in mono under each name. Provenance is part of the design, not an afterthought at the bottom.

## What not to do

- **Do not put a chart on this page.** A line chart of eight numbers that are not a time series would imply a trend that does not exist. The table *is* the visualisation.
- **Do not load a web font.** The whole point is that the file opens from a USB stick. The serif and mono stacks are chosen so the offline version looks the same as the online one.
- **Do not let the calculators fetch a price.** Every figure is a captured snapshot with a timestamp; a live fetch would make the page wrong in a way it cannot recover from, and would break the offline requirement.
- **Do not soften the disclaimer.** The rates are indicative and every publisher says so. A page that appears to promise a price is a page that gets a complaint.
- **Do not use brass for the cheapest/dearest marks.** Brass means structure; the comparison needs red and green, and mixing the three makes the hierarchy unreadable.
