# Mile-marker planner — warm paper, a lane rule, amber pins on a route strip

Frozen reference copy of the design used in the rest-stop planner build. Kept so the look survives after the build moves to restareanearme.

- **Source build:** `builds/tools/rest-stop-planner/index.html`
- **Preview:** `preview.html` (the whole page, working, no network)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is **one computed plan along a line** — a route, a schedule, a delivery, a queue, a timeline. The design assumes the reader has a distance or a duration and wants it turned into markers. The hero is a clock, the second hero is a strip with pins on it.

It suits travel, logistics, shift planning and anything measured in kilometres or minutes. It does not suit a browsing page: there is one input block, one answer, and one table, and no card grid to wander through.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#f4f1e9` | `#111315` | page ground, overlaid with a fixed 80px repeating lane rule at 5.5% amber so the page reads as road, not as paper |
| `--ground-2` | `#eae5d9` | `#171a1c` | reserved |
| `--card` | `#fffdf7` | `#191c1f` | calculator shell, fact cells, CTA block |
| `--card-2` | `#f8f4ea` | `#1f2326` | inputs, the method panel, the route bar |
| `--ink` | `#16181a` | `#ece7dc` | body, H1, the segmented control's pressed state |
| `--dim` | `#62655f` | `#95998f` | labels, lede, notes, footer |
| `--rule` / `--rule-2` | `#ded7c7` / `#c9c0ab` | `#2a2f31` / `#3a4144` | hairlines, then input and header rules |
| `--mark` | `#b8620f` | `#e08a3c` | amber — the H1 highlight, the section ticks, every stop pin, the focused input ring |
| `--mark-soft` | `#f5e6d3` | `#31231a` | the H1 highlight wash |
| `--lane` | `#2f6b52` | `#6fae8e` | road-sign green, used for exactly one thing: a rest deficit under 40 |
| `--lane-soft` | `#e2ece5` | `#1b2a23` | the deficit bar's trough |
| `--warn` | `#a63a2a` | `#d0755f` | the deficit bar once it passes 40 |

Three colour rules, each with one meaning. **Amber marks a stop** — the H1 highlight, the section ticks, the pins, the focus ring, and nothing decorative. **Green means the plan is fine**, amber-red means it is not; that is the only thing the bar communicates. **Ink is structure** — the header rule is 2px of it, the totals row is 2px of it, the pressed segment is a solid fill of it.

Light-first, unlike the night-almanac layout. A page about a daytime drive reads wrong on a dark ground; the dark theme is a real second value for every token, not an inversion.

## Type

- **Display and H1:** the system grotesque at weight 800, `clamp(1.9rem,4.8vw,3.1rem)`, tracking −0.032em. The italic slot is used for a highlight instead of a change of voice: `em` is set roman, amber, with an `inset box-shadow` underline at 0.18em, which is cheaper and crisper than a border-bottom.
- **Headings H2/H3:** the same grotesque at 750/700. No serif anywhere on the page — that is what separates this layout from the night almanac and the museum catalogue, both of which are serif-led.
- **Every number:** system mono with `font-variant-numeric: tabular-nums` — the arrival clock, the km marks, the score, the minutes column. Digits must not shift as the reader types.
- **Labels:** mono, 9–10.5px, uppercase, 0.12–0.2em tracking. Same as the rest of the library.
- **No web fonts.** The page has to open offline on a highway with no signal; that is the whole point of the product.

## Structure that worked

1. **A 2px ink rule under the header.** Heavier than every other layout in the library, which all use 1px. It makes the top of the page feel like the top of a form.
2. **Four-fact strip in a 1px-gap grid.** `display:grid; gap:1px; background:var(--rule)`. Reused from the night almanac because it works: four numbers that read as one table.
3. **A 3px amber top border on the calculator shell, no shadow.** Third layout to use it. Still the cheapest way to say "this block is the tool".
4. **The answer as a clock, then a verdict sentence, then a bar.** Order matters: the reader gets the arrival time before any explanation, then one sentence of judgement, then a 9px bar for the reader who only wants a colour.
5. **A route strip with real pins.** A 34px bar, a 3px ink line through it, square ink pins for start and end, amber round pins for stops, positioned as a percentage of total elapsed time. No SVG, no chart library — absolutely positioned spans, which is also why it works offline.
6. **The plan table ends in a totals row with a 2px ink top border.** The table is the artefact readers screenshot; give it a bottom that looks finished.
7. **The method panel substitutes the reader's own numbers.** Every line is `name = expression = value`, in mono, `white-space:pre-wrap`. The page cannot disagree with itself and cannot go stale.
8. **Segmented control instead of a select for the one binary input** (one driver / two drivers), because a two-option select is a wasted tap on a phone.

## What not to do

- **Do not put the calculator below the fold on mobile.** The lede is long on purpose; the calculator must still start inside the second screen. Keep the fact strip to four cells, never six.
- **Do not add a fifth input to the left pane without collapsing the two-column pair.** The pane is built from `.two` pairs and a lone field leaves a gap that reads as a bug (the `#spacer` div is a stopgap; delete it if a real fifth field arrives).
- **Do not colour the stop pins by stop type.** One colour, one meaning. The type belongs in the table's text column.
- **Do not use the green for anything except "the plan is fine".** The moment it decorates something, the bar stops being readable at a glance.
- **Do not animate the score bar beyond the 180ms width transition.** A page that jumps while the reader types feels broken, not alive.
- **Do not add a map.** A map needs tiles, tiles need network, and network is the thing this page is designed to survive without.
