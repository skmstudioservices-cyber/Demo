# Graphite readiness console

Frozen reference copy of the design used in India's post-quantum readiness board. Kept so the look survives after the build moves to skmtools.

- **Source build:** `builds/tools/india-pq-readiness/index.html`
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to **score a reader's organisation against a published rule** — a regulation, a standard, a compliance checklist — and then name the date that rule bites. The reader arrives worried and slightly defensive, and wants two things in this order: a number, and whether they are late.

It is the **scored-checklist** sibling of `pq-key-checker` (single-shot decoder, dark navy) and `p256-certificate-clock` (blueprint paper, two computations). Those two answer "what is this artefact"; this one answers "where do I stand". Use it when the output is a weighted score with visible arithmetic and a deadline, not a verdict on an object.

## Palette

| Token | Value | Use |
|---|---|---|
| `--bg` | `#111318` | page ground — graphite, near-black but warm, with one saffron radial wash at the top right and a 340px vertical lift under the header |
| `--bg2` | `#0d0f13` | the result panel's ground and the arithmetic block, so the working reads as a read-out |
| `--surface` / `--surface2` | `#181b22` / `#1e222b` | cards and the scorer panel; surface2 is reserved for raised elements |
| `--rule` / `--rule-strong` | `rgba(232,226,214,.13)` / `.28` | hairlines everywhere, then panel and input outlines |
| `--ink` / `--ink-dim` / `--ink-faint` | `#f2efe8` / `#a49e93` / `#6f6a61` | body, secondary prose, mono labels — a bone tint rather than pure grey, so the dark ground reads warm |
| `--saffron` | `#e0912f` | the kicker square, the section-label rule, the selected segment, the weight figures, the primary CTA — the only structural colour |
| `--ok` / `--warn` / `--bad` | `#84c26a` / `#e0b44a` / `#d2665b` | the score band's left border and the board's status dots, and nothing else |

Four rules hold it together: **saffron is structural and never a verdict**; **the three status colours appear only on the result panel's left border and the board's dots** — never on a table row, never on a button; **every number is mono and tabular** so two scores line up digit for digit; and **the dark ground is warm** (bone ink on graphite), which is what stops it looking like a generic terminal.

## Type

- **Display and body:** `ui-sans-serif` system stack, no web font. H1 at `clamp(1.8rem,4.2vw,2.9rem)`, tracking `-.026em`, `max-width:23ch` so the headline breaks into two lines on purpose.
- **Every label, weight, score and arithmetic line:** `ui-monospace` at 9.5–12px. The weight column is right-aligned saffron mono; the arithmetic block is a `<pre>`-style white-space block at 11.5px with 1.85 line-height so six terms and a total read as a ledger.
- **The big score** is mono at 3.3rem with `font-variant-numeric:tabular-nums`, because a score that shifts width as it changes is a score nobody trusts.
- **No web fonts.** The page promises no network request; a font link would break that promise in the same breath as making it.

## Structure that worked

1. **Kicker → H1 → lede**, and the lede carries both dates and the promise ("scores your entity on six weighted inputs, prints the arithmetic"). A bouncer still leaves knowing why the page exists.
2. **Clock strip of three counters above the tool**, not below it. Three numbers, 1px-gapped cells, no card chrome — it reads as an instrument panel, and it is the first thing that makes the page feel dated and alive. The as-of timestamp sits underneath in 11px mono, so any screenshot carries its own date.
3. **Entity-type selector as three plain buttons** above the rows. Changing it changes only the binding date and its day count, not the score — which is the honest model: the rule differs by sector, the checklist does not.
4. **Segmented 0–3 control per row**, four equal cells, selected cell solid saffron with dark text. Binary would have forced false precision; a slider would have hidden the four states. Four labelled cells also means the reader can see that "2" exists and is not a failure.
5. **Result panel with the working visible by default.** The arithmetic is not behind a "show calculation" toggle. The whole reason a compliance reader trusts a number is that they can check it, and hiding it behind a click is where trust dies.
6. **The board table with a mean printed underneath**, computed by the same function as the panel. That single sentence — "each row is the same score() function the panel above uses — nothing is hard-coded" — is what makes the board a demonstration rather than a claim.
7. **Dated ladder before the argument.** Eleven rows, source and date in every row, because the copy that follows is only as good as the calendar under it.
8. **Method section in prose with the formula as a plain block**, then the weights justified one by one, then the bands, then a paragraph on what the score is not.

## What not to do

- **Do not put the score in the hero.** The first draft led with a big "58" and a gauge. It made the page look like a horoscope and buried the two dates that actually bind a reader. The clock strip is the hero; the score is the answer to a question the reader asks by scrolling.
- **Do not colour the whole result card.** A red panel for a low score reads as an accusation. Only the 4px left border carries the band; the text stays bone.
- **Do not add a gauge or a dial.** A 0–100 score on an arc invites comparison across entities that have answered different questions. A number and a band name is all the precision the formula supports.
- **Do not let the illustrative rows look like real institutions.** They are named "Private bank A", "Insurer B", "State government portal" on purpose, the caption says illustrative, and the footer repeats it. Naming a real bank here would be a defamation problem, not a design problem.
- **Do not use saffron for a warning.** It is the structural accent; the moment it means "bad" as well as "this is the tool", neither reading survives.
- **Do not add a third accent.** The palette has one structural colour and three status colours, and the status colours are fenced.

## Reuse

Copy `theme.css`, keep the graphite-and-saffron ground, change the single accent if the product is different, and keep the three rules: status colour only on borders and dots, all numbers mono and tabular, arithmetic always visible. The 0–3 segmented control and the clock strip are the two components worth lifting as-is for any scored-checklist page.
