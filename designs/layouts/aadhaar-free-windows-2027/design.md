# The brass ledger

Frozen reference copy of the design used in the Aadhaar Free Windows 2027 build. Kept so the look survives after the build moves to its real site.

- **Source build:** `builds/tools/aadhaar-free-windows-2027/index.html`
- **Preview:** `preview.html` (the whole page, working, no network)
- **Tokens:** `theme.css` (the extracted style block, ready to copy)

## When to use it

A page whose job is **pricing a small set of dated waivers for one reader's own combination**. Three countdown cards on top, a two-column calculator under them, a bill ticket that prints its own substitution, and a six-date ladder that recomputes the same selection later.

Use it for any "which deadline applies to me, and what does missing it cost" page — a fee waiver, a subsidy window, a free-update offer, a filing concession. It is not for a single absolute answer with no dates behind it (use a plain calculator layout), and not for a running number (use a board or tracker layout).

## Palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f1efe9` | `#11151a` | bone paper ground, under a faint 30px hairline ledger rule at 1.8% ink |
| `--paper` | `#fffefb` | `#181d24` | panels, cards, tables, the bill ticket |
| `--paper-2` | `#e9e5da` | `#212832` | input backgrounds, table headers, the arithmetic panel, the self-test strip |
| `--ink` | `#1a2129` | `#e8eef5` | body text, the 2px dateline band, the footer rule |
| `--dim` | `#5d6773` | `#95a2af` | labels, captions, source list, `.why` reasons |
| `--rule` / `--rule-2` | `#d6d2c6` / `#bfb9a8` | `#2a323d` / `#3b4653` | section rules and table borders, then the heavier rule on inputs |
| `--brass` | `#8a5a12` | `#d9a441` | the one structural accent — kicker, section numerals, the italic in the H1, the 3px card top border, the arithmetic panel's left rule, links, the progress bar |
| `--brass-soft` | `#f0e4cb` | `#33280f` | table row hover |
| `--open` / `--open-soft` | `#2e6b4f` / `#dfeee5` | `#8ec4a2` / `#1c2c23` | "waived" tag, the dateline dot, the amount-saved line |
| `--closing` / `--closing-soft` | `#96570d` / `#f7ead2` | `#e0aa5c` / `#30260f` | the callout block only — the stand-alone-MBU rule |
| `--shut` / `--shut-soft` | `#8e2b2b` / `#f6dede` | `#e2877f` / `#331a19` | "payable" tag, a closed window card |

Two rules that make it work: **brass is structure, the green and the red are the data** — brass never appears on a verdict, and a status colour never appears on a heading, a link or a button; and **green is not "good"** — it means "the waiver is open", which is a fact about a date, not a judgement about the reader.

## Type

- **Display, H1, the day counts, the bill total:** Iowan Old Style, falling back to Palatino Linotype, Palatino, Georgia. The H1 runs at `clamp(2rem,5.2vw,3.4rem)` and the total at `clamp(2.6rem,6vw,3.5rem)`; both carry `letter-spacing:-.015em`.
- **Body:** Segoe UI, falling back to Candara, Optima.
- **Labels, inputs, all figures, footnotes:** the system mono, uppercase with 0.1–0.2em tracking at 9–11px.
- **No web fonts are loaded.** A CDN font would cost the "opens offline" claim, which is the whole point of a hub prototype.

## Structure that worked

1. **A 2px ink dateline band across the top**, carrying the reading date on the left and the source-and-disclaimer on the right. Putting "UIDAI charge sheet, 28 Sep 2026 · not a UIDAI page" in the masthead means nobody can quote the page out of context.
2. **Three countdown cards with a 3px brass top border**, each a big serif day-count over a mono date, a one-line note on what happens after, and a thin progress bar showing the share of the year left. The days are counted from the visit date the reader sets, so the cards move with the calculator — that coupling is the idea.
3. **A two-column calculator, inputs left, bill ticket right, ticket sticky.** The ticket carries a 3px brass top border rather than a shadow; that marks the interactive block precisely and costs nothing to render.
4. **A bill table with a waived/payable tag and a one-line reason under every line.** The reader sees *why* a line is free before reading a sentence about it, and the reason text is generated from the same function that produced the amount.
5. **An arithmetic panel that substitutes the reader's own numbers** (`total = 0 + 75 + 0 = ₹75 · standard = ₹225 · waived = ₹150`), so the method paragraph writes itself and can never disagree with the result.
6. **A six-date waiting ladder recomputed on load by the same `bill()` function** — one code path, so the table and the tool cannot drift apart.
7. **One callout, in the closing colour, for the single rule that catches people** (a stand-alone MBU cannot be clubbed). Not three callouts — the page earns exactly one.
8. **A 22-assertion self-test strip in the footer** printing how many of its own assertions passed. It is the page's own receipt.

## What not to do

- Do not load a Google Fonts link into this layout. The page's offline claim is the reason it can be pasted into any site.
- Do not let brass carry a status. Brass is structure; "waived" and "payable" live in the green and red tags only.
- Do not paint a closed window red for the reader. Red here means "the fee applies", not "you failed".
- Do not put the tag above the line label. The line and its price are the answer; the tag is a reading aid, and reading them in the wrong order turns a fee calculator into a warning.
- Do not state a date without the document that carries it. Every waiver date on the page has a source line with a date beside it.
- Do not fill a missing number with an estimate. If a figure is not sourced, the page does not print it.
- Do not drop the dateline band on mobile. It is the disclaimer; the H1 is the headline.
- Do not gate the calculator behind an email field. A fee calculator that asks for an email is a page that gets neither the email nor the link.
