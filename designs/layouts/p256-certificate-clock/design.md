# Blueprint checker

Frozen reference copy of the design used in the P-256 Certificate Clock build. Kept so the look survives after the build moves to skmtools.

- **Source build:** `builds/tools/p256-certificate-clock/index.html`
- **Preview:** `preview.html` (the whole page, working)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A tool whose answer is **a verdict on something the reader already owns** — a certificate, a contract, a form, a bill. The reader arrives holding the artefact, not looking for an essay. The design has to do three things in order: say what the rule is, take the artefact, print a number with its arithmetic visible.

It is the sibling of `paper-ink-calculator` (one answer to one input) and `fee-clock-ledger` (a countdown with a table). This one carries **two** computations on one page — a parser and a planner — so it needs a shared surface that does not look like two products. The grid ground does that work: everything sits on the same technical drawing.

## Palette

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f1f2ee` | page background, with a 26px blue-grey grid drawn by two repeating linear-gradients at 4.5% opacity |
| `--paper-2` | `#e8eae4` | result panel, table head, inline `code` — one step darker than the page, never a different hue |
| `--card` | `#fbfbf8` | the checker shell, the tables, the clock cards |
| `--ink` | `#141f28` | body text; a cool near-black, not pure black |
| `--dim` | `#5d6b73` | labels, mono captions, table sources |
| `--rule` / `--rule-2` | `#cdd3ce` / `#b3bcb8` | hairlines, then the heavier rule for inputs and verdict borders |
| `--navy` | `#1e3a5f` | the primary button, the clock's top border, the CTA panel |
| `--gold` | `#a8801f` | the section numbers, the kicker dot, the CTA button — one warm accent against the cool ground |
| `--stop` / `--stop-bg` | `#9e2b25` / `#f6e6e4` | the "P-256 CA — the trigger" flag, the Urgent band |
| `--wait` / `--wait-bg` | `#8a5a12` / `#f7eeda` | Act now, and the "leaf key is P-256, not a trigger" flag |
| `--go` / `--go-bg` | `#2f6b45` / `#e7f0e8` | Clear, and any flag that says "not a trigger" |

Two rules hold the palette together: **gold is structural, never a verdict** (it numbers sections and marks the one call to action), and **the three verdict colours are only ever used on verdicts** — a table row does not get to be red because its number is big.

## Type

- **Display:** Instrument Serif, falling back to Iowan Old Style, Palatino, Georgia. H1 at `clamp(2.1rem,5.2vw,3.2rem)` with `-.015em` tracking; the big score at `2.5rem` and the clock numbers at `2.7rem`, both `tabular-nums` so digits do not shift as values change.
- **Body:** IBM Plex Sans, falling back to Segoe UI, DejaVu Sans, Verdana.
- **Labels, fields, certificate fields, the arithmetic:** JetBrains Mono at 9.5–12.5px, uppercase, letter-spaced 0.1–0.2em. The mono carries every number that must be copied — a certificate expiry, an OID name, a computed date.
- No web fonts are loaded. Offline the page falls to Palatino and DejaVu, and it still reads as a technical document rather than a template.

## Structure that worked

1. **Three clock cards before anything else.** Two are dates that move; the third says which date the page is computing from, taken from the device clock. Printing the "as of" date beside a countdown is what stops a saved copy lying.
2. **A two-column checker with the input on the left and the verdict on the right, sharing one border.** The verdict panel is tinted (`--paper-2`) so the eye knows which side is output, and on mobile it stacks below with the tint intact.
3. **The arithmetic printed under the score, one row per input, label left and points right.** Every number in the total is visible as a line above it. This is the whole difference between a tool and a black box, and it is what makes the page quotable.
4. **Certificate cards in a definition grid, not a table.** Six short fields per certificate (key, signature, valid from, expires, role, flag) survive a 320px phone; a six-column table does not.
5. **A status flag on every certificate, in words.** "P-256 CA — the trigger" and "leaf key is P-256 — not a trigger" teach the rule while reporting the result. A colour alone would not.
6. **A second calculator in the same visual grammar.** The planner reuses the two-column shell and the mono arithmetic, so the page reads as one instrument with two dials rather than two pages stapled together.
7. **Tables last, with the source and date inside the third column.** The reader who wants the citation does not have to scroll to a footer to find it.
8. **A band table that explains the score.** Four rows mapping score ranges to what to do. It stops a 0–100 number being read as a compliance certificate.

## What not to do

- Do not put the CTA, an ad or a newsletter box above the checker. The free answer is the trust event.
- Do not hide the arithmetic behind a "details" toggle. A score with no visible sum is a claim, not a calculation.
- Do not colour the leaf's P-256 key red. It is not a trigger, and a false red teaches the wrong rule to the person who will then argue with their host.
- Do not use the grid ground on a text-heavy page. It is a technical-drawing cue; under 2,000 words of prose it becomes wallpaper.
- Do not animate the countdown or the score. A number that moves on its own reads as a marketing timer.
- Do not let the two-column shell stay two columns below 720px. Stack it and keep the tinted output panel — the tint is what tells a phone user which half is the answer.
- Do not ship a sample certificate that cannot be parsed by the page's own parser. The samples are the demo; a broken one is the whole tool looking broken.
