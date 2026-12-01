# Bulletin

Frozen reference copy of the design used in the IIT 6,000-seat ladder build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/iit-6000-seat-ladder/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page that **states a published number and then does arithmetic on it in public** — an entitlement, a capacity, a quota, a seat count, a budget line. The reader arrives sceptical ("sounds too good") and leaves with a number they can defend, because the assumptions are visible.

The look is a printed bulletin: a cool near-white sheet, a thick black rule at the top and under every section heading, cobalt for the figure that matters, and persimmon reserved for the one line that says *this part is not announced*. Grotesque headings in caps, mono numerals with tabular figures, and a faint 88px vertical rule running down the page like a column grid.

It is a sibling of `afcat-2027-submission-clock` (Gazette: warm paper, navy, gilt, serif) and `air-purifier-cadr` (paper-blue grid, serif headline). This one is deliberately cool, sans, and ruled — a notice sheet, not a document.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f7f8f6` | `#0e1116` | page ground; carries the 88px vertical column rule |
| `--card` | `#ffffff` | `#151a21` | calculator shell, tables, CTA |
| `--sunk` | `#eef1ee` | `#1b212a` | result panel and table headers — the "output" surface |
| `--sunk-2` | `#e3e8e3` | `#232b36` | secondary recessed blocks |
| `--ink` | `#12161c` | `#eceff3` | body text and every 2–6px rule |
| `--dim` / `--faint` | `#5a6472` / `#8b939e` | `#a3acba` / `#79828f` | standfirst, labels, sources |
| `--rule` / `--rule-2` | `#d8dcd9` / `#b9c0bd` | `#262d37` / `#3a434f` | hairlines, then input borders |
| `--blue` | `#1f4bd8` | `#7d9bff` | the one figure that matters, active bar, links |
| `--blue-soft` | `#e6ecfb` | `#1a2340` | inactive bars |
| `--signal` | `#c2410c` | `#f08a5d` | "not announced" column, the assumption callout, the CTA spine |

Two rules: **cobalt is the number, never decoration** — the headline figure, the selected bar, links; and **persimmon is always a caveat** — anything the model assumes or the source has not published.

## Type

- **Headings:** a grotesque stack — `"Aptos Display", "Segoe UI Variable Display", "Segoe UI", -apple-system, Helvetica, Arial, sans-serif`, weight 800, uppercase for H2, `letter-spacing:-.028em` on the H1 and `+.01em` on the small mono labels. No serif anywhere.
- **Numbers, labels, tables:** mono stack, `font-variant-numeric: tabular-nums`; the hero figure is 4.3rem at `-.06em` so it reads as a ledger total, not a headline.
- **Labels:** mono, uppercase, 9px, `letter-spacing:.14em`.
- No web fonts. The page keeps its character offline, in a printout, and inside a CMS block.

## Structure that worked

1. **A masthead that opens with a 6px rule and closes with a 3px one.** It frames the standfirst as a bulletin, and it costs two lines of CSS.
2. **A four-source freshness stamp, uppercased, with a persimmon left border.** Four dated sources in one line is the whole credibility argument on an announcement story.
3. **A four-tile stat strip whose fourth tile is live.** 6,000 / 3,000 / 23 / days-to-exam. The live tile is the one people screenshot.
4. **Calculator split with a shared 2px frame, result panel recessed.** The result panel ends on a caveat pinned with `margin-top:auto`, so the page always finishes on honesty rather than a number.
5. **A ten-bar ladder under the calculator.** It makes a ramp visible in a way a table cannot: 250 in year one against 2,500 at full build-out.
6. **The weight table immediately after.** Every figure, its weight, its source — with the two assumptions in bold, in the same table as the published numbers. Mixing them is the point: the reader can see which is which.
7. **Known / not-announced in a two-column bordered block.** The "not announced" column carries the persimmon heading and is the section journalists lift.
8. **Sources last, each with a date, third-party compilations labelled.**

## What not to do

- Do not put the assumption sliders in a modal or behind a "advanced" toggle. The ramp assumption is the honest content of the page; hiding it turns the tool into a false precision machine.
- Do not print a cutoff, a closing rank or a "chance of admission". The model has no data for it, and the caveat line is what makes the number defensible.
- Do not colour the whole result panel by category. One figure in cobalt, one caveat in persimmon, everything else in ink.
- Do not drop the source dates from the masthead to save space. An undated capacity number is a liability.
- Do not let the ladder scroll on desktop — ten bars fit; `min-width:520px` plus `overflow-x:auto` only bites on mobile, which is correct.
- Do not reuse this palette for a countdown or a risk board; those already have their own (Gazette, Station board). Bulletin is for capacity arithmetic.
