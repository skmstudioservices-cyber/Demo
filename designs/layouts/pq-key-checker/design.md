# Key audit console

Frozen reference copy of the design used in the post-quantum key decoder. Kept so the look survives after the build moves to skmtools.

- **Source build:** `builds/tools/pq-key-checker/index.html`
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A tool whose input is **something the reader already owns and is slightly afraid of** — a key, a certificate, a bill, a contract — and whose output is a **verdict with the arithmetic visible**. The reader arrives holding the artefact and wanting one word back. The design has three jobs in order: state the rule, take the artefact, print the verdict with its working.

It is the dark sibling of `p256-certificate-clock` (same job, paper ground). Use this one when the page is a **single-shot decoder** with no countdown and no planner: one input, one verdict, one reference table. Use the paper version when the page carries two computations.

## Palette

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0b1622` | page ground, with a 32px blue-grey grid drawn by two repeating gradients at 4.5% opacity and one radial wash at the top right |
| `--surface` / `--surface2` | `#12222f` / `#16293a` | cards, then the hero panel's top stop in a 180° gradient |
| `--border` / `--border-strong` | `rgba(160,200,230,.16)` / `.34` | hairlines everywhere, then inputs and the hero outline |
| `--text` / `--text-dim` / `--text-faint` | `#e6eef5` / `#93a9bb` / `#6b8296` | body, secondary prose, mono labels |
| `--accent` | `#5fa8c9` | the kicker dot, section labels, the primary button, focus ring — the only structural colour |
| `--ok` / `--ok-dim` | `#3f9e6a` / `rgba(63,158,106,.14)` | target state, approved interim |
| `--warn` / `--warn-dim` | `#c9902a` / `rgba(201,144,42,.15)` | legacy only, unrecognised |
| `--bad` / `--bad-dim` | `#c0504a` / `rgba(192,80,74,.15)` | not on the list, malformed input |

Three rules hold it together: **cyan is structural and never a verdict**; **the three verdict colours appear only on verdicts** (a table row does not go red because its number is bad — it gets a dot); and **every number is mono and tabular** so a reader comparing two results sees digits line up.

## Type

- **Display and body:** `ui-sans-serif` system stack (no web font). H1 at `clamp(1.85rem,4.4vw,3rem)`, tracking `-.022em`, `max-width:20ch` so the headline breaks into two lines on purpose.
- **Every label, number and code field:** `ui-monospace` stack at 10.5–12.5px, uppercase, letter-spaced 0.1–0.14em. The mono is the signal that this is a console, not a blog post.
- **No web fonts are loaded at all.** The first version pulled IBM Plex from Google Fonts and claimed to be offline in the same paragraph; the fonts were removed and the system stack kept the character. Do not add a font link to a page that promises no network request.

## Structure that worked

1. **Kicker → H1 → lede** in the first 200px, with the date and the rule in the lede. A reader who bounces still learned the rule.
2. **The input panel is a raised hero**, not a form in a sidebar: one textarea, one primary button, five sample buttons. The samples are what make the tool demonstrable — nobody has to paste their own key to see it work.
3. **Verdict card, colour-coded with a 3px left border**, headline in plain words ("Not on the approved list"), reason underneath in the advisory's own wording. Colour carries the verdict; text carries the justification.
4. **Detail table under the verdict** so the answer is auditable: type read from the blob, bits, blob size, parsed detail.
5. **Three KPI tiles** for the numbers that are not about the user's key: days to the hard date (computed), the inventory examples, the 4-byte prefix that makes the decode possible.
6. **Reference table, then timeline, then method.** Rule first, then the dated story, then how the arithmetic works. The method section is the trust mechanism, so it is prose and numbered steps, not a code block.

## What not to do

- **Do not add a weighted score.** An earlier draft scored keys out of 100. It made "approved interim" look like a grade and invited people to optimise the number instead of the algorithm. A precedence-ordered rule table is more honest and easier to defend in a comment thread.
- **Do not put a countdown at the top.** The first instinct was a big days-remaining number as the hero. It buries the tool under a clock, and the clock is the secondary story here — the primary one is the reader's own key.
- **Do not name an algorithm as broken.** The advisory names none. Any copy that says otherwise is a defamation and accuracy problem, not a copy problem.
- **Do not use the verdict red for the CTA or for emphasis.** Red is reserved; spent elsewhere, it stops meaning "not on the list".
- **Do not load a web font.** See above.
