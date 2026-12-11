# Chennai water clock — ledger theme

**Source build:** `builds/tools/chennai-water-clock/index.html`
**Frozen:** 2026-12-11 · **Preview:** `designs/layouts/chennai-water-clock/preview.html`
**Type:** single-column civic ledger — a number, its arithmetic, and its sources on one page

---

## What this look is for

A page that reports a published figure and does arithmetic in front of the reader. It is built for the
case where the design has to do the credibility work: a reader arriving from a news link, on a phone, in
a hurry, deciding in four seconds whether to trust a number they have never seen before.

It reads as a printed ledger, not a dashboard. Dotted leaders between label and value, a rule under every
row, no shadows except one very soft one on the panels. Nothing glows, nothing animates on load, nothing
counts up.

---

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--paper` | `#f7f4ec` | `#101614` | Page background — warm paper, not white |
| `--surface` | `#fffdf7` | `#17201d` | Panel fills, one step lighter than paper |
| `--surface-2` | `#f1ece0` | `#1d2724` | Panel headers, table row hover, bar track |
| `--ink` | `#17211f` | `#eae7dc` | Body text — near-black with a green cast, never pure black |
| `--dim` | `#5d6b66` | `#9aa8a2` | Secondary text, labels, notes |
| `--rule` | `#ddd6c4` | `#2b3733` | Hairlines, panel borders |
| `--rule-strong` | `#c8bfa8` | `#3a4843` | Table rules, input underlines, dotted leaders |
| `--teal` | `#0f4c4a` | `#6fb3ad` | Primary accent — the main computed figure, links, section labels |
| `--teal-soft` | `#e4ece8` | `#1a2b28` | Method callout, focus state, badge fill |
| `--rust` | `#a83a1c` | `#d9764a` | The warning figure (runway) and the warning block |
| `--rust-soft` | `#f6e6df` | `#2e1f18` | Warning block fill |
| `--gold` | `#8d7026` | `#c3a45c` | Panel tags, the "assumption" chip, pull-quote rule |
| `--gold-soft` | `#f0e8cf` | `#2a2418` | Chip fill |

Three accents with three separate jobs: **teal = the answer**, **rust = the thing that will run out**,
**gold = something the reader should treat as an assumption**. That mapping is the whole colour system.
Do not add a fourth.

Both themes are defined; light is in `:root`, dark under `prefers-color-scheme: dark`. The dark palette is
a green-black, not a blue-grey — it keeps the paper/ledger metaphor when the lights go off.

---

## Type pairing

| Role | Stack | Why |
|---|---|---|
| Display and body | `"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif` | A real old-style serif at 17px/1.62. Reads as a printed record, not a web app. Every machine has one of these, so there is no webfont request. |
| Labels, figures, kickers | `ui-monospace, "SF Mono", "Cascadia Mono", "Roboto Mono", Menlo, Consolas, monospace` | Tabular figures with `font-variant-numeric: tabular-nums` so columns of numbers align. The mono also marks anything machine-derived: every output, every unit, every section label. |

**The rule that makes it work:** if it is a *number the page computed*, it is mono. If it is a *sentence
about that number*, it is serif. A reader learns the distinction in two scrolls without being told.

No webfonts anywhere. `external_requests: []`. The page opens offline and looks identical.

---

## Structure that worked

1. **Masthead with a number in the H1.** `Chennai's reservoirs hold 98.9 days of water.` The headline is
   the finding, not a topic. Kicker above it carries place, build date and the promise "every number dated".
2. **Three-metric strip directly under the masthead**, separated by dotted verticals rather than cards.
   It reads as a newspaper fact box, and it gives a shareable unit before any scrolling.
3. **Panels numbered `01 —`, `02 —`, `03 —`** in mono caps, with a tag on the right naming what the panel
   does (`Live arithmetic`, `Parity checker`, `Context, not advice`). The tag stops the reader expecting
   the panel to give advice it will not give.
4. **Inputs as underlined fields, not boxes.** No border, no radius, a 1.5px rule underneath. It keeps the
   form from looking like a form, which matters when the form is the credibility device.
5. **Outputs as a ledger with dotted leaders.** Label left, value right, leader between. This single
   pattern is what makes the page feel like a record instead of a calculator, and it survives a 320px screen.
6. **A fill bar with the reading date pinned to it.** `--bar-mark` sits at the current fill and carries a
   tiny mono date label. It is the only graphic on the page and it answers "how bad is this" in one glance.
7. **A rust-coloured "what this is not" block after the calculator.** The caveat sits inside the tool's
   own panel, not in a footer. Placing the limitation where the number is produced is what earns the trust.
8. **Sensitivity table before the data table.** The reader who wants to argue meets the derivative first.
9. **Data table with a source cell that has a second, dimmer line.** `<td>` carries the figure,
   `<span class="src">` carries where it came from. One row, two registers.
10. **Method in a `--teal-soft` block with a 3px left rule**, then one italic pull quote at
    `clamp(1.15rem, 2.6vw, 1.42rem)`. Exactly one pull quote per page.
11. **FAQ as native `<details>`**, first one open, `+`/`−` markers via `::before` on a mono glyph. No JS.

---

## What not to do

- **Do not add a countdown.** The obvious temptation with this data is a ticking clock to the zero date.
  It converts a utility into a scare and it is the single thing that would make the page unpublishable.
  A date, stated once, is the honest form.
- **Do not put the value and the unit in the same span.** The `.v` and `.u` split is what lets numbers
  right-align cleanly at every width. Merging them breaks the ledger.
- **Do not swap the serif for a sans.** The whole credibility argument rests on the page looking like a
  printed record. A geometric sans turns it into a startup calculator and the numbers look less true.
- **Do not load a webfont.** The page must open from a file with no network. If you want a different
  serif, pick one that is already on the machine.
- **Do not use `--rust` for anything except the figure that will run out.** It is a signal, and a signal
  used twice is decoration.
- **Do not add a fourth accent.** Teal, rust and gold each map to one meaning. A fourth colour has no job.
- **Do not drop the `min-width: 0` on grid and flex children.** The long source URLs in the footer will
  blow the layout out on a 360px screen without it.
- **Do not convert the panels to cards with shadows and radius.** The soft shadow on `.panel` is the only
  elevation on the page. More of it and the ledger reads as a SaaS dashboard.

---

## Reuse notes

Drop `theme.css` in, keep the class names (`.ledger-row`, `.panel`, `.metric`, `.field`, `.badge`,
`.bar`), and the page works for any "one published number, its arithmetic, and its sources" build:

- a reservoir or dam level with a days-of-storage figure
- a scheme's remaining budget divided by its burn rate
- an exam's seats divided by the applications still arriving
- a licence or certificate expiry, counted from a published date

The pattern that transfers is **three-metric strip → numbered panel with inputs → ledger outputs →
what-this-is-not block → sensitivity → data table with sources → method → FAQ**. It is a generic shape for
any number a reader has a reason to distrust.
