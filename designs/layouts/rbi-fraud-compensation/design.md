# Design — the ₹25,000 board

**Source build:** `builds/tools/rbi-fraud-compensation/` · live at `/builds/tools/rbi-fraud-compensation/`
**Captured:** 19 December 2026 · **Files:** `preview.html` (the whole page), `theme.css` (the extracted style block)

A paper-and-ink editorial look for a statutory calculator: a warm cream ground, a single terracotta accent, serif for anything a person says out loud, monospace for anything a machine computed. It is built for a page whose job is to be quoted — the numbers read like a printed table, not a dashboard.

## Palette

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#f6f2e9` | `#17150f` | Page ground — warm cream, never white |
| `--bg2` | `#efe9db` | `#1f1c15` | The radial wash at the top of the page |
| `--surface` | `#fffdf7` | `#221e17` | Panels, result card, tables |
| `--surface-2` | `#f9f5ea` | `#1b1812` | Recessed: the arithmetic block, inputs |
| `--ink` | `#1e1b16` | `#f2ebdd` | Headlines and body |
| `--ink-2` | `#403a30` | `#ddd3c1` | Standfirst, table cells |
| `--dim` | `#6f6553` | `#a1957f` | Labels, captions, mono kickers |
| `--rule` | `#ddd2bb` | `#3a3327` | Hairlines between everything |
| `--accent` | `#a83a1c` | `#e08055` | Terracotta — the hero number, kickers, the arithmetic's left rule |
| `--accent-soft` | `#f2e2d8` | `#3a2419` | Tag backgrounds |
| `--green` / `-soft` | `#3f6b3a` / `#e2ebdb` | `#9dc08b` / `#26301f` | Pass state, zero-liability tag |
| `--amber` / `-soft` | `#96650f` / `#f5e8ce` | `#dcb268` / `#332816` | Partial state, the caution note |
| `--red` / `-soft` | `#8f2f24` / `#f4ded9` | `#e08a7c` / `#3a211d` | Fail state, "not eligible" |

Two neutrals do the work and one accent does the pointing. The status colours appear only inside result tags and the arithmetic block — never as decoration.

## Type pairing

- **Display and body:** `"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif` — a system serif stack, so the page opens offline with no font request and no layout shift. Headline at `clamp(2.05rem, 5.2vw, 3.35rem)`, tracking `-.022em`, max-width `19ch` so the headline always breaks in the right place.
- **Interface:** `"Gill Sans", "Gill Sans MT", Optima, "Segoe UI", Candara, Calibri, sans-serif` — used for body copy and labels at 17px/1.6.
- **Data:** `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace` — every rupee figure, every date, every kicker, every table head, with `font-variant-numeric: tabular-nums` so digits line up in a column.

The three-way split is the whole typographic idea: serif = what the rule says, sans = what we tell you about it, mono = what the arithmetic produced. A reader can tell which is which before reading a word.

## Structure that worked

1. **Masthead → clock strip → calculator.** Three facts (`1 January 2027`, `5 calendar days`, `₹25,000`) sit in a three-cell strip directly under the standfirst, separated by hairlines rather than cards. Each cell is independently quotable, which is the point of the page.
2. **Inputs left at 340px, result right at fluid width.** The result is the larger column at every breakpoint. Below 820px it stacks with inputs first.
3. **The arithmetic block is the hero, not the number.** A mono block with a 3px terracotta left rule prints every substituted line — gross, less recoveries, net, × 0.85, min(cap), then each of the six gates with `pass` in green or `FAIL` in red, then the answer. The reader can audit the page instead of trusting it.
4. **The funding-split table sits inside the result card**, captioned with the paragraph number. It answers "who pays" in the same screen as "how much".
5. **Self-test table at the bottom** runs six fixed cases through the same functions and prints expected, computed and pass/fail. It doubles as the QA harness and as evidence for a sceptical reader.
6. **Collapsible FAQ with a `+` / `–` marker** instead of a chevron, in mono, terracotta — keeps eight questions from becoming a wall.

## What not to do

- **Do not add a fourth typeface or a web-font link.** The page's promise is that it opens offline and computes in the browser. One `<link>` to Google Fonts breaks that promise and adds a render-blocking request.
- **Do not turn the result into a big coloured card.** The moment the number sits on a tinted gradient it reads as an estimate. It sits on the same paper as everything else; only the type size says it matters.
- **Do not round the ₹29,412 threshold to ₹30,000.** The whole credibility of the page rests on printing 85% of ₹29,412 = ₹25,000.20 rather than tidying it away.
- **Do not add a second accent.** The green/amber/red are states, not accents. A blue "learn more" button beside the terracotta hero number splits the eye.
- **Do not put the disclaimer only in the footer.** The result panel carries its own line — "the bank must establish that the loss is bona fide" — because that is where a reader decides to act on the number.
- **Do not gate the calculator behind an email.** A page built to be cited cannot ask for an address first.

## Reuse

The shell is generic to any statutory-arithmetic calculator: inputs panel, result card with a printed arithmetic block, a route table, a clock table, a self-test, a sources table. `theme.css` carries the whole system; drop the `.arithmetic`, `.hero` and `.split-table` blocks into any page that has to show its working.
