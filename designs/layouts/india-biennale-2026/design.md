# India Biennale '26 venue planner (museum catalogue, paper and terracotta)

Frozen reference copy of the design used in a build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/india-biennale-2026/index.html`
- **Preview:** `preview.html` (the whole page, working, computes offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A reference board that has to hold a long list and a calculator at once — venues, centres, branches, stations, monuments — where the reader arrives with a date and a constraint rather than a question. It reads as a printed exhibition catalogue: numbered plates, a hairline rule every 34 pixels, a serif headline, and monospace numerals in every table so the columns align without a grid.

Also the right look for any page where a city is the subject rather than a company. It is deliberately un-dashboard-like: no cards with rounded corners, no shadows, no accent colour used for decoration.

## Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#f4eee1` | `#16140f` | Page ground; warm cream, faintly ruled |
| `--paper-2` | `#efe7d6` | `#1c1913` | Inputs, formula block, recessed surfaces |
| `--card` | `#fffdf6` | `#211d16` | Panels and tables |
| `--ink` | `#1b1811` | `#f2ead9` | Body text; brown-black, never pure black |
| `--ink-2` | `#453f31` | `#cfc5ae` | Standfirst and secondary prose |
| `--dim` | `#7b7361` | `#9a9080` | Labels, captions, source list |
| `--rule` / `--rule-2` | `rgba(27,24,17,.15)` / `rgba(27,24,17,.28)` | `rgba(242,234,217,.14)` / `.26` | Hairlines; two weights so structure reads without boxes |
| `--terra` | `#9d3c1f` | `#d9714a` | Primary accent: kicker, route highlight, links, focus |
| `--sage` | `#4f6047` | `#9db08e` | The verdict strip's left border and ground |
| `--gold` | `#8f6f1d` | `#d8b45c` | "Coming soon" status tags |
| `--terra-soft` | `#f0dfd5` | `#3a2118` | Rows the route passes through |

The page ground carries a 34-pixel horizontal rule (a 1-pixel `--rule` line in a repeating background) plus one radial wash of terracotta behind the masthead. No gradient mesh, no glow.

## Type pairing

- **Display:** `"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif` at 400 weight, tight tracking, up to 3.1rem. It carries the H1 and every `h2`.
- **Body:** `"Gill Sans", "Gill Sans MT", Calibri, "Trebuchet MS", sans-serif` at 16px / 1.62 — a humanist sans that sits under the serif without competing with it.
- **Labels and every number:** `ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`, 9.5–12px, letter-spaced 0.1–0.2em, uppercase. All table numerals are `tabular-nums`.

No webfonts. That is deliberate: the page opens offline, has zero external requests, and loads instantly on a phone outside a monument where the network is a queue of tourists.

## Structure that worked

1. **Two-line masthead, then four figures in a single ruled strip.** The strip is a 1-pixel grid gap on a rule-coloured background, so it reads as a printed table of contents, not as four KPI cards.
2. **Numbered plates.** Each section opens with `Panel I`, `Panel II`, `Panel III`, `Panel IV` in 10px mono. It gives a long page an order without a sticky nav.
3. **The calculator above the reference table.** The answer comes before the data that produced it, so a phone reader gets the number in the first scroll.
4. **One table per job.** The route table is short and always visible; the venue table is the same 22 rows inside a 460px scroll box with a sticky header. Long lists do not push the page length.
5. **Route rows marked by a 3-pixel inset left border plus a tinted ground.** No icons, no badges. The mark is in the row, not beside it.
6. **Method and sources as a two-column block at the bottom** — formula in a monospace `<pre>` on the left, dated sources as a list on the right. This is the part that earns the citation, so it is styled to be read rather than tucked into a footnote.
7. **A verdict strip in sage** under the calculator, restating the result in a sentence with the arithmetic in it.

## What not to do

- Do not add a map. The coordinates are the data; a map would put a tile request on an offline page and hide the arithmetic behind a canvas.
- Do not round the corners or add shadows. The whole design depends on sharp 1-pixel rules; one 4-pixel radius makes it look like a template.
- Do not use `--terra` for body text or for a second heading level. It is for the kicker, the links, the focus ring and the route mark only.
- Do not put the venue table above the calculator. The reader came for "how many fit", not for a directory.
- Do not colour-code the clusters. Six colours would fight the terracotta and turn a catalogue into a dashboard; the cluster is a text column.
- Do not add a live clock or an auto-refreshing "today". The date input is the clock, and it must stay under the reader's control so the page is still correct next week.
- Do not load a webfont for the serif. The offline requirement is a feature, not a compromise.
