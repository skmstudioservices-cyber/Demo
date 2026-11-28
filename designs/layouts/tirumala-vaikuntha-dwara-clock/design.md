# Temple gate clock

Frozen reference copy of the design used in the Vaikuntha Dwara Darshan Ticket Clock build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/trackers/tirumala-vaikuntha-dwara-clock/index.html`
- **Preview:** `preview.html` (the whole page, working — append `?now=2026-11-28T18:37` to freeze the clock on a test instant)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose subject is **a sequence of deadlines you can miss**. Not one deadline (that is `fee-clock-ledger`) and not one calculation (that is `paper-ink-calculator`) — six or eight dated moments in a fixed order, where the reader needs to know which one is next and what happens if they miss it.

The hero does the framing: one named window, one ticking number, one line of instruction. Under it, the sequence becomes a numbered ladder rather than a table, because a ladder shows order and a table does not.

It also suits anything with a **day-by-day eligibility matrix** underneath — quotas, permits, exam windows, visa slots.

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f8f3e9` | `#16120e` | page background, warm cream |
| `--bg-2` | `#f2ebdc` | `#1b1611` | alternate table rows |
| `--surface` | `#fffdf7` | `#211b15` | cards, ladder, table body |
| `--surface-2` | `#f6f0e3` | `#2a221a` | table head, inputs, neutral chips |
| `--ink` | `#241c16` | `#f3e9db` | body text |
| `--dim` | `#71634f` | `#a5957f` | labels, meta, secondary lines |
| `--rule` / `--rule-2` | `#e3d8c3` / `#cdbfa3` | `#362d23` / `#4a3d2e` | hairlines, then the heavier rule for headers and inputs |
| `--accent` | `#9c2f16` | `#e0794a` | kumkum red — the hero's top border, the kicker, section numbers, the arrow |
| `--gold` / `--gold-soft` | `#b8860b` / `#f7ecd2` | `#dcae5c` / `#2f2617` | an upcoming window; also the test-clock banner |
| `--go` / `--go-soft` | `#3f6b4a` / `#e3ede2` | `#8fbd94` / `#1e2a1e` | a window that is open right now — the only green on the page |
| `--shut` | `#8b2a1a` | `#e0836d` | a route that does not exist on the chosen day |

The discipline that makes it work: **green means "you can act now" and nothing else.** Red is structure, not alarm. A page where every state is a colour has no states.

## Type

- **Display:** Iowan Old Style → Palatino → Charter → Georgia. The H1 is `clamp(1.95rem, 5.2vw, 3.1rem)` at weight 400 with `-0.015em` tracking, and one italic clause in `--accent`.
- **Body:** IBM Plex Sans → Segoe UI → Candara, 16px / 1.62.
- **Numbers, dates, chips, labels:** JetBrains Mono → SF Mono → Menlo. The hero countdown is mono at `clamp(2.1rem, 7.4vw, 3.5rem)` with `tabular-nums`, so the digits never shift as they tick.
- **No web fonts.** The whole thing degrades to Georgia and the system mono, which is what keeps it usable offline and in a printout.

## Structure that worked

1. **A deadline inside the H1.** "Six windows open between 28 November and 8 December. Miss one and the date moves." The headline is the urgency; nothing else has to argue for it.
2. **A freshness stamp in the masthead, not the footer.** `Schedule checked 28 November 2026 · Source TTD release, 27 November 2026 · All times IST` sits under the standfirst. On a deadline page, the date of verification is part of the promise.
3. **Hero clock with a 3px accent top border.** The border is the only thick rule on the page, so the eye lands there first even before the numbers load.
4. **The ladder, not a table, for the sequence.** Number in serif at low contrast, name, mono date line, status chip right-aligned. The row that is open right now is tinted green and carries `closes in 2d 5h`.
5. **A date picker instead of a second table.** "Pick your darshan day" returns yes/no rows with the reason attached. This is the single best conversion element on the page: the reader gets a personalised answer in one click, and the answer is why they stay.
6. **The matrix as the reference layer.** Ten rows, five route columns, filled dot or empty ring, Ekadasi and Dwadasi tinted. It sits below the picker for the people who want to see everything at once.
7. **A dashed-rule callout for what the source does not say.** "What TTD has not published" builds more trust than another paragraph of certainty.
8. **Three stat tiles between hero and ladder.** Percentage elapsed, days to the main day, and the 46-hour gap the page computed itself. The third tile is the finding; the first two are context.

## What not to do

- **Do not put a price or a quota size anywhere** unless the source states it. The empty cell is the honest cell, and the callout exists to explain the emptiness.
- **Do not use red for "closed" or "passed".** A passed window is normal, not a failure; use `--dim` and 62% opacity. Red is reserved for the accent and for a route that genuinely does not exist.
- **Do not animate the countdown beyond the digit change.** No pulsing, no glow, no flipping cards. A ticking number is already alive.
- **Do not use a serif for the countdown digits.** Georgia's figures are not tabular and the layout jitters every second.
- **Do not let the ladder rows collapse into cards on mobile.** They stay rows, with the chip and countdown wrapping under the title — a card stack loses the sense of sequence.
- **Do not use this palette for a money page.** The cream and kumkum red read as devotional and editorial; on a loan or fee calculator they read as a temple, which is the wrong promise.

## Reuse notes

- The `?now=` freeze parameter is part of the design, not a debug leftover: it makes any countdown screenshot-able and every claim checkable. Keep it in any page built from this.
- The tick loop is a single `setInterval(renderClock, 1000)` and it is skipped when the clock is frozen. Copy that shape rather than adding per-element timers.
