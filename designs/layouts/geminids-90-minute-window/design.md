# Night almanac — brass on blue-black, one computed block per screen

Frozen reference copy of the design used in the Geminids 90-minute build. Kept so the look survives after the build moves to issspotter.

- **Source build:** `builds/tools/geminids-90-minute-window/index.html`
- **Preview:** `preview.html` (the whole page, working, no network)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is **one computed answer about a time of day**, where the reader has already agreed to wait for a number. The whole layout is arranged so the answer lands above the fold: a big serif clock range, one line of plain-language verdict, then four supporting figures, then the arithmetic.

It suits anything with a dark sky or a night theme — sky events, launch windows, festival moonrises, night-time transport. It does not suit a page where the reader arrives to browse; there is no card grid here, and nothing to browse.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#f2efe7` | `#0c1115` | page ground, warmed by two fixed radial washes (brass top-right, sage top-left) so it is never a flat void |
| `--ground-2` | `#eae6dc` | `#111820` | reserved for full-bleed bands |
| `--card` | `#fffdf8` | `#151d24` | calculator shell, fact strip cells |
| `--card-2` | `#f7f3ea` | `#1a242c` | inputs, the four-figure grid, the chart trough, the method panel |
| `--ink` | `#171a1c` | `#eae5da` | body and the big clock |
| `--dim` | `#5f6a70` | `#8e9ca3` | labels, lede, caveats |
| `--rule` / `--rule-2` | `#ddd7c9` / `#c8c0ae` | `#26333c` / `#33434e` | 1px structure, then the heavier input and header rules |
| `--accent` | `#8a5f14` | `#d9a441` | brass — the chosen window, the H1 italic, the CTA, every `dt`-to-answer link |
| `--accent-soft` | `#f1e6cd` | `#2a2317` | reserved |
| `--moon` | `#3f6f68` | `#7fa8a1` | sage-teal, used for exactly one thing: the Moon is above the horizon |
| `--bad` | `#a04a33` | `#c4735a` | reserved; not used on this page |

Two rules make it work. **Brass means "this is the answer"** — it is on the chosen window, the verdict keyword, and the section bullets, and nowhere it would read as decoration. **Sage means "the Moon is up"** — one meaning, one colour, so the chart can carry two facts at once without a legend lookup.

Dark-first on purpose: a page about the night sky reads wrong on cream. The light theme is a real fallback for print and for daylight readers, not an afterthought — every token has a light value and the accents darken rather than lighten.

## Type

- **Display, H1, big clock, fact values:** Iowan Old Style → Charter → Palatino → Georgia. The H1 is `clamp(1.95rem,4.6vw,3.05rem)` at weight 400 with −0.015em tracking; the clock is `clamp(2.1rem,6vw,3.4rem)` with `font-variant-numeric: tabular-nums` so digits do not shift as the window changes.
- **Body:** IBM Plex Sans → Segoe UI → Candara.
- **Labels, all figures, the method panel, footnotes:** the system mono, uppercase at 9–10.5px with 0.12–0.2em tracking.
- **No web fonts are loaded.** The trade is deliberate and is the same one the AI Click Share layout made: a CDN font would break the "opens offline" claim, and this page is often opened on a phone with no signal, outdoors, at night.

## Structure that worked

1. **H1 that contradicts the news.** "The Geminids peak at 7:30 pm. Over India, that is the worst minute to go out." The serif italic on *worst* is the only emphasis on the page. A headline that argues with the calendar is what makes the page quotable.
2. **Four-fact strip in a 1px-gap grid.** `display:grid; gap:1px; background:var(--rule)` gives hairlines without border-collapse hacks, and the cells read as one table rather than four cards.
3. **A 3px brass top border on the calculator, no shadow.** It marks the interactive block more precisely and more cheaply than elevation. This is the second layout in the library to use it; it keeps working.
4. **The answer as a clock range, not a sentence.** `00:50 → 02:20` at 3.4rem, with a mono caption stack to its right, baseline-aligned with `align-items:flex-end`. The reader gets the answer before reading a word.
5. **Four supporting figures in the same hairline grid as the fact strip.** Reusing one pattern twice is what makes the page feel built rather than assembled.
6. **48 bars at 15 minutes.** Bar height is the modelled rate, brass is the chosen window, a sage base is the Moon up. No axis, no library, no chart dependency — a flex row of divs with inline heights, which is also why it works offline.
7. **The method panel substitutes the reader's own numbers.** Five numbered lines ending in the meteors-per-hour figure, in `white-space:pre` mono. Any calculator in this library should do this: the page then cannot disagree with itself, and cannot go stale.
8. **The city table is computed at load.** 26 rows, no data file, no refresh job. A table that cannot rot is worth more than a table that is merely correct today.
9. **Caveats before sources.** "What this page does not know" gets a full section; the sources collapse into `<details>`. Readers trust a page that names its blind spots more than one that lists its citations first.

## What not to do

- Do not put the accent on the bars that are *not* selected. Brass is the answer; using it for the general rate inverts the meaning silently.
- Do not add a third colour for twilight. Two states plus the answer is the whole chart; a fourth makes the reader hunt for a distinction that is not there.
- Do not round the bars or give them a gradient. Flat tops read as data; rounded tops read as a dashboard widget.
- Do not load a Google Fonts link into this layout. Offline is the product.
- Do not let the method panel wrap. It is `white-space:pre` with `overflow-x:auto` on purpose — wrapping substituted equations makes them unreadable.
- Do not move the caveats below the sources. The order is the argument.
- Do not reuse this palette for a daytime page. The brass-on-blue-black is doing semantic work; on a daytime topic it becomes decoration.
