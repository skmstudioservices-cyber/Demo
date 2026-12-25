# Paper roll-call

Frozen reference copy of the design used in the CUET-PG 2027 paper checker. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/cuet-pg-2027-paper-checker/index.html` (built 2026-12-25)
- **Preview:** `preview.html` (the whole page, working, offline)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is to **strike things off a list** — papers, exams, schemes, forms, routes, codes that a rule change has cancelled, merged or added. The reader arrives holding one item and wants a yes/no before anything else. The look is a register: a ruled page, a code field, and a verdict band that answers in the first screen.

It is not for a page that compares two numbers (use `assessment-ledger`) or that prints a receipt (use `gold-chain-true-cost`). Here the answer is a **status**, and the arithmetic exists to show why the cut was defensible.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#eceee7` | `#101613` | page ground; a fixed 34px repeating rule at low contrast gives it the feel of a roll-call register |
| `--surface` | `#fbfcf7` | `#17201c` | panels, tables, the checker body |
| `--surface-2` | `#e2e7dc` | `#1e2a24` | input fields, stat tiles, table heads, the printed working |
| `--surface-3` | `#d5dccd` | `#25332c` | reserved — hover and pressed states |
| `--ink` | `#16241f` | `#e7ece6` | body text, the 3px rule bar under the header and above the footer |
| `--dim` | `#5c6a63` | `#93a49a` | labels, hints, method prose, sources |
| `--rule` / `--rule-strong` | `#cdd5c9` / `#a9b3a5` | `#2b3a33` / `#3d5046` | hairlines, then the panel border and the 3px offset shadow |
| `--cut` | `#9b1c1c` | `#e07a6e` | **discontinued** — the verdict band, the dropped-code column, the word "cut" in the H1 |
| `--cut-soft` | `#f6dcda` | `#31191a` | the discontinued band background |
| `--keep` | `#14603f` | `#6fd09a` | **kept** — the "not on the discontinued list" band, the examinable tile, the self-check line |
| `--keep-soft` | `#d7eadf` | `#16281f` | the kept band background |
| `--new` | `#0e5a6b` | `#6fc4d6` | **new paper** — COQP23 only |
| `--new-soft` | `#d3e7ec` | `#13262b` | the new-paper band background |
| `--amber` | `#a85f0a` | `#d99a4e` | **merged** — the amber verdict band, the kicker, group headings in the table |
| `--amber-soft` | `#f3e5cd` | `#2c2113` | the merged band background |

One rule: **the four status colours are the only colour on the page, and each means exactly one status.** Red is discontinued, green is kept, amber is merged, teal is new. The moment amber also colours a link, it stops meaning "merged".

## Type

- **Display:** `"Bricolage Grotesque","Avenir Next Condensed","Arial Narrow","Segoe UI",sans-serif` — condensed grotesque at `clamp(1.9rem,5vw,3rem)`, line-height 1.05, tight tracking; the words "survive the cut" sit in `--cut`.
- **Body:** `"Avenir Next","Segoe UI","Helvetica Neue",sans-serif` at 16px/1.6.
- **Every code, number, label and working line:** `ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,monospace` with `font-variant-numeric: tabular-nums`. A paper code is never set in the proportional face.
- **No webfonts, no CDN, no external request at all.** The page must open offline and in a school computer lab. The stacks degrade to Arial Narrow / Segoe UI / system mono.
- **No gradients, no glow, no animation.** Depth is a flat `3px 3px 0 var(--rule)` offset on panels, which reads as a card on a ruled register.

## Structure that worked

- **The ruled background.** `repeating-linear-gradient` at 34px, at low contrast in dark mode. It costs nothing and instantly makes the page feel like a printed list rather than a dashboard.
- **The stamp strip under the H1** — six one-line facts, the last one in `--cut` and carrying the live day count. It answers "what changed" before the reader has scrolled.
- **One input, one verdict band, four states.** The band changes colour, tag and sentence for discontinued / merged / new / not-on-the-list, and for an invalid code it says what a valid code looks like instead of failing silently.
- **The merged state names the destination code** — "HUQP03 → HUQP04" is the answer, not "this paper was merged".
- **The budget panel reuses the same classifier** for four codes at once, so the checker and the arithmetic can never disagree. The working is printed under the tiles: one line per code with its weight, then the combination count and the factorial.
- **The clock computes from `Date.now()` in IST** (UTC+5:30, no DST) rather than trusting the reader's timezone; a passed date flips to "closed" and dims.
- **A self-check line that runs on load** — group counts 23+26+13+41+5+1 = 109 and 157−43−6+1 = 109, and the table really holds 43 discontinued and 6 merged-away codes. It turns red if any of those fail. A page that proves its own arithmetic gets cited.
- **A `<datalist>` on the code field** so the 50 cut codes autocomplete, with sample chips for the four states a reader is most likely to hit.
- **The cut table grouped with sticky group rows** (Acharya 25, M.Tech 7, Humanities 7, Science 4), inside a 520px scroll box, with a sticky header row.

## What not to do

- Do not add a fifth status colour. There are four states and four colours; a fifth makes the band ambiguous.
- Do not drop the "not on the discontinued list — confirm on the bulletin" caveat. The page carries the cut, not the full 109-paper list, and saying so is what keeps it honest.
- Do not rewrite the NTA's line about discontinued subjects. Quote it and stop — no admission or eligibility advice, no "you should apply to X".
- Do not print the 7,511 / 7,14,621 figures without the Times of India attribution and the 25 December 2026 date. They are a newspaper's analysis of NTA data.
- Do not put the tool behind an email gate; the list is public and the link is the point.
- Do not let the verdict band be a toast or a hover card. It has to be in the flow, `role="status"`, and readable by a screen reader.
- Do not set a paper code in the proportional face — `HUQP05` in Avenir reads as a word.
- Do not hard-code the countdown. The days must be computed, or the page is wrong the day after it ships.
